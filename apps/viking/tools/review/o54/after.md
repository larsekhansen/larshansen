# Order 54: what answers him

Built on branch `what-answers-him` on 30 November 2026 (`docs/games/orders/54-what-answers-him.md`). Lars has not played: no route, box,
frame count, speed, timing, heart, enemy placement or word changed (no line of `game/story.ts`; nobody real drawn or named). The plans of
28 November were not touched. Pictures in `~/.cache/claude-scratch-larshansen/o54/` (not committed: `strips/final/`, `shots/`); scratch
scripts in `~/.cache/claude-scratch-larshansen/o54/bin/`.

## 1. Look first

Done: `before.md`, a row a level and the encore, from the walk's pictures at 390 x 844 by day and under each level's sky, and from a census
that draws every path along each route with the clock running (what lives) and him moved (what answers), with motion and with reduced motion
(`bin/census.ts`, `bin/censum.py`; the numbers in `work/census-main.txt`). The ranking, poorest first: Holmenkollen, Akershus, Korketrekkeren,
Vigelandsparken, Bygdøy (all 3), Nordmarka, Rådhuset, Gamlebyen (2).

## 2. Fill the poorest

Done for all eight of the ranking's top, each finished before the next, in its order. Every answer is drawing only, from the props kit's new
kinds (`alive/answers.ts`, in `feel`'s file), registered and drawn in the level's own file:

| Level | What answers him now | How it reads | Its strip (`strips/final/`) |
|---|---|---|---|
| Holmenkollen | **Snow off the spruces** behind the path: passing one, or landing near it, it lets go of the snow on its middle tiers, a dozen flakes in the snow's white and shade falling through its needles to its foot (a clump at first, breaking to flakes); again once he has been away five seconds. **Snow off the old spruce's branches** (the map's ledges up to the nook): landing on one shakes its snow down. **His footprints in the path's snow**: a dent of the snow's own shade every stride, both feet where he lands, the last forty kept, each a copy of a piece (as rectangles, two a print, they cost 52 a frame with the snow falling); none on the ice | the place he walks through keeps his passing; a winter forest's own sound picture | `holmenkollen-shed-1` (the spruce at column 16), `holmenkollen-shed-2` (at 76), `holmenkollen-shed-old` (landing on the old spruce's branch, staged: the route does not climb it), `holmenkollen-prints-1` |
| Akershus | **Jackdaws on the merlons** of three wall walks (the outer wall, the wall by the gate, the inner wall), three each: they sit and peck now and then, lift off one after another as he comes along the walk within 40 px or lands near them, fly off away from him, and are back eight seconds after he has gone. **Grass in the joints at the merlons' foot and in the ward** bends aside from his middle as he walks through and springs back past upright | the fortress's own small crows; ramparts with grass | `akershus-flock-1` to `-3`, `akershus-stems-1` to `-4` |
| Korketrekkeren | **Powder off the run's bank** at its three bumps and four bends: thrown up and back the way he came as the sledge goes by, settling (none within two tiles of a low branch, which hurts). **Coal tits on the old fence's posts** below the run lift off as he comes past and are back once he has long gone | a sledge run's spray; the spruce forest's small bird | `korketrekkeren-shed-1`, `korketrekkeren-flock-1` |
| Vigelandsparken | **Petals off the rose beds**: passing every other bed, it lets three go in its lighter pinks (never its deep red, nor near the warning's), fluttering down behind him the way he came and lying on the gravel three seconds (four off every bed lying five seconds cost 48 rectangles a frame where the order allows 40). **Sparrows on the courtyard's hedge** lift off as he comes through and come back | the rose garden in summer; the park's sparrows | `vigelandsparken-shed-1`, `vigelandsparken-flock-1` |
| Bygdøy | **The rope barriers round the Oseberg ship**: a rope he brushes past on the floor under it, or lands by, swings (its sag deepening and easing three or four times over a second and a half) and hangs still again. The ropes are drawn over the ship hall's wall piece now, not in it, each from the same sine | a museum's velvet rope; the one thing on the hall's floor | `bygdoy-rope-1` |
| Nordmarka | **The ferns at the trees' feet** (each tree's four fronds, now with leaflets on every other row, a tone lighter) bend aside as he walks through them in his headlamp and spring back. **Rings on the bog's pools** where he lands on the bank by one | the forest floor under the lamp; the marsh | `nordmarka-stems-1`, `nordmarka-ripple-1` |
| Rådhuset | **Sparrows on the square's lamps' hats** (at columns 12, 46, 66) and **pecking on the promenade** (two little flocks) lift off as he comes by and come back. Rings on the harbour where he lands on the quay's edge were tried and taken out: the ferry lies at the quay's edge and the harbour's own sparkle covers its surface, and they did not read (`shots/tried/`) | Rådhusplassen's small birds | `radhuset-flock-1` to `-3` |
| Gamlebyen | **Weeds in the park and on the ruin's top** bend aside as he walks through them and spring back; none where a stone rises | the ruins' grass | `gamlebyen-stems-1` |

Each strip: thirteen frames, every sixth step, from 18 steps before the route sets the answer off to 54 after (before he arrives, as he
passes, after), cropped round the answer at four times (four screen pixels an art pixel, 96 x 60 art pixels a frame), by day (`day/`), with
reduced motion (`reduced/`: the still) and, for the three levels whose own sky is not the day's, under it (`own/`: Nordmarka's twilight,
Korketrekkeren's evening, Gamlebyen's night); each in place at 390 x 844 at its middle moment (`shots/inplace-day/`, `inplace-own/`,
`inplace-reduced/`). The strips are in `shots/strips/` too, and each answer's sheet (frames 0, 2 ... 12 of its strips by day, with reduced motion and under
its own sky) is `shots/sheet-<level>-<kind>-<n>.png`; what was tried and taken out is in `shots/tried/`.

**The rules, and how each is held:**

- **Nothing reads as a danger, a thing to take or a tell.** Every answer's colours stand 10 or more off every role's by day (the warning red,
  the paint, a coin's copper, gold and glint, the use cyan, the bosses' violet, the calm pale, his own), and off the warning red, the paint
  and what he takes under the level's own sky, and 8 or more off every neon; the place's own colours (its snow, its bog's water) are held off
  his and the calm pale as the place is (`alive/answers.test.ts`). The sparrows are a greyer brown than a real one: its chestnut came
  within 6.0 of a skilling's copper rim at night and 8.0 by day; the coal tit's white cheek a cooler pale (7.4 from the coin's glint at night).
  No answer where it would look like a level's own warning: no dust and no rings at Gamlebyen (its closing walls throw dust, its sinking
  stone stirs the water, its serpent rises in a ring of foam), no powder within two tiles of Korketrekkeren's low branches, no rings where a
  pad or bundle sinks (Bygdøy's, Østensjøvannet's). The birds are 7 x 4, unoutlined, and fly away from him.
- **Nothing changes physics, boxes, timing or what a run file records.** An answer reads the play and never writes it: what it remembers is
  worked out every step by `stepAnswers` from his place, his feet and his landing, called by `render/feel.ts`'s step (and set at rest by its
  `reset`); a level begun again starts them at rest. No random number is drawn: where a flake starts and how a bird flies is a hash of the
  answer and its number. `alive/answers.test.ts` plays every level's scripted route and, after every step of the rules, steps every answer
  (and every fourth step draws them) and holds the play's state the same after them as before (his body, hearts, lives, skilling, the
  events, the sheep, the enemies): so a run with them is a run without them, step for step; and `Math.random` was not called once. The sloppy player's run files: see "Measures".
- **With reduced motion each is still or a single change of state without movement**: no flake, petal, powder or ring is drawn, no stem
  bends, no rope swings; a flock is gone at once and back at once, those two changes long apart; a print appears where his foot came down and
  stays. `render/reduced.test.ts` part 8 stages every answer's cause (far away, walking through its place or landing by it, far away again
  until a flock is home) with reduced motion, recording its drawing every step.
- **Lives in feel's file or the level's own**: `alive/answers.ts` is in `feel`'s file (`vite.config.ts` sends `src/alive/` there); each
  level's list and its two calls are in its own file. The first script carries none of it (see "Measures").
- **Sound**: none. No sound of these families (wings, snow, leaves, grass, a rope, a ring on water) exists in the kit's synth, and the order
  allows no new one.
- **A test for each kind** (`alive/answers.test.ts`, 4 tests; `render/reduced.test.ts`, one more): it fires on its cause and not before (him
  far away 40 steps: nothing), and stops (him gone long enough: at rest, and drawn as at rest; prints stop being made); a run with them and
  without records the same; colours. **Shown to fail on planted faults** (each put back): a flock that never comes home ("akershus: jackdaws
  on the outer wall did not stop", and the other flocks); a write to his speed on landing in `stepAnswers` ("akershus: the play changed at step
  117", Rådhuset at 429, Holmenkollen at 253, Nordmarka at 221, Bygdøy at 76, ...); a jackdaw in the warning red ("is 0.0 from the warning red", by day and under every sky);
  with reduced motion a stem that bends ("akershus: grass on the outer wall's walk: drawn 9 ways with reduced motion", and every tuft) and a
  flock that flies ("akershus: jackdaws on the outer wall: 109 changes ..."). A first version of the colour test exempted every colour the
  level already paints and let the red jackdaw through (Akershus paints the warning red); the exemption is now only from his and the calm
  pale.

## 3. The table again

Marked as in `before.md`: **1** something of the place answers him (beyond its mechanics) and nothing at arm's length is quiet for long (under
60 columns); **2** one of the two is missing; **3** neither. The longest quiet stretch is measured again by the same census, the answers
stepped as play steps them (`work/census-wip.txt`).

| Level | Added (order 54) | Longest quiet stretch, before and after | Mark | What it has left, and why |
|---|---|---|---|---|
| Holmenkollen | snow off the spruces and the old spruce, his prints | 134 (5 to 138) to **48** (157 to 204) | 3 to **1** | the quiet left is the jump's hill and the hollow under its tower, where he rides the lift and the inrun: the place's machinery answers there |
| Akershus | jackdaws on three walls, grass | 125 (7 to 131) to **67** (151 to 217) | 3 to **2** | the walls from the inner wall's end to the keep (columns 151 to 217): a fourth flock and more grass would have done it; left for a later round, named |
| Korketrekkeren | powder off the bank, coal tits | 124 (29 to 152) to **40** (157 to 196) | 3 to **1** | the stretch after the crossing, where the low branches are (nothing that could be read as theirs) |
| Vigelandsparken | petals, sparrows | 91 (104 to 194) to **52** (4 to 55) | 3 to **1** | the gate and the path to the bridge (statues come awake there: the place's own drama) |
| Bygdøy | the rope barriers | 62 (153 to 214) to **31** (169 to 199) | 3 to **1** | one answer only: inside the museum hall little else could answer him; on its decks and piers the bundles' and the water's own warnings stand |
| Nordmarka | ferns, rings on the bog | 87 (131 to 217) to **30** (155 to 184) | 2 to **1** | the troll's clearing, where the dark and the troll are the place |
| Rådhuset | sparrows on the lamps and the promenade | 70 (4 to 73) to **29** (129 to 157) | 2 to **1** | the towers' foot behind the fountain; the bells there already sway and ring under him |
| Gamlebyen | weeds in the park and on the ruin | 60 (32 to 91) to **20** (50 to 69) | 2 to **1** | one kind only: dust and rings are its warnings' |
| Langkaia | none (the first script's level) | 31 | 1 | its gull on the jetty's post, as before |
| Akerselva, Slottet, Stortinget, Ekeberg, Bjørvika | none | 6, 18, 30, 32, 30 (unchanged) | 2 | lively (water, crowds, trains, gusts, hooks) but answering only through their mechanics; the order asked for six to eight levels and these were not at its top |
| Gamle Oslo, Østensjøvannet, the encore | none | 24, 37, 4 | 1 | as before |

## Measures

As run on the Pi on 30 November (scratch scripts in `~/.cache/claude-scratch-larshansen/o54/bin/`; origin/main as an archive of `103962b`
in `o54/main` with the checkout's `node_modules` copied in, built into `o54/dist-main` and served on 5184; the branch's final build in
`o54/dist-wip` on 5186).

- **Run files**: the sloppy player on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main and on the branch
  (`runs-main.sh`, `runs-branch.sh`): **17 of 17 byte-identical** (`sloppy/*/md5.txt`).
- **The maze**: `packages/maze/tools/runs.ts` on both: all 18 runs' fingerprints identical, the ghosts written byte-identical, origin/main's
  seven ghosts replayed on the branch each ending in the finish.
- **Front page**: the 28 pictures **28 of 28 byte-identical** (`docs/games/handbook/scripts/frontgate.sh` against `/tmp/shots-before-jernhaugen`,
  the front page built from the branch; the kit and the front page are untouched).
- **tsc**: clean inside `apps/viking`, `apps/landing`, `apps/iron-maze`, `packages/maze` and `packages/pixelkit`, and from the repository's
  root with the workspace's TypeScript 5.9.3 on each (`-p`).
- **Build**: `bun run build` at the root clean (every app).
- **Tests**: `bun test` green in all four: `packages/pixelkit` 157, `packages/maze` 264, `apps/landing` 18, `apps/viking` 562 pass, 0 fail
  (557 on origin/main: `alive/answers.test.ts` four, `render/reduced.test.ts` one). Every new test shown to fail on a planted fault (item 2).
- **Sizes**: the first script **56,012 to 56,010 bytes** by GNU gzip of the built file (`gzip -c` of the root build's, as every order has
  measured it; its raw length the same, 138,474: only the chunks' hashed names it carries changed; nothing of order 54's drawing is in it:
  `alive/answers.ts` is in `feel`'s file, each level's list in its own; builds on the way measured 56,007 to 56,018 by the names alone).
  Grown (GNU gzip of each file, origin/main to the branch): `feel`'s file 54,703 to 58,487 (+3,784: the answers' kinds, the birds, the
  grass), Akershus's 8,394 to 8,755 (+361), Vigelandsparken's 10,582 to 10,844 (+262), Korketrekkeren's 9,834 to 10,079 (+245), Rådhuset's
  8,728 to 8,971 (+243), Gamlebyen's 20,037 to 20,269 (+232), Holmenkollen's 9,311 to 9,540 (+229), Nordmarka's 12,706 to 12,886 (+180),
  Bygdøy's 14,319 to 14,408 (+89), `?debug`'s 6,949 to 6,966 (+17: a strip's frame size and its trigger at a world x); every other file
  within 8 bytes (its imports' hashed names).
- **Cost a frame** (`tools/glance/perf.ts` at 390 x 844 on both builds, 212 places: every walk place of the eight levels by day and under
  its sky, and every answer's place in place at its middle moment, by day and under its sky): **no place draws more than 18 rectangles more**
  (Vigelandsparken's sparrows flying off over petals on the path, +18; snow off Holmenkollen's first spruce with prints behind him, +12;
  Korketrekkeren's powder, +12; Vigelandsparken's petals falling, +12; the old spruce's branch, +10); 181 places draw the same, 24 fewer
  (Nordmarka 41 to 72 fewer at every place: its ferns are copies now where they were rectangles). Copies a frame: at most +21 (Gamlebyen's
  weeds, each tuft a copy), +0 to +20 elsewhere. Two places first measured over the order's +40 (Holmenkollen's snow with prints as two
  rectangles each, +52; Vigelandsparken's sparrows over four petals off every bed lying five seconds, +48) were mended before the last
  measure: a print is a copy of a piece, every other bed lets three petals go that lie three seconds. Nothing is drawn at rest but copies.
- **Pictures of every level** (`walkdiff.py`): the walk (every level every 22 columns at 390 x 844, by day and under its sky) from both
  builds, 380 pictures each: **320 byte-identical**; the 60 that differ (by day and under the sky alike), each where an answer stands:
  Akershus columns 22 to 110 (the grass on the wall walks and in the ward, the jackdaws on the merlons), Gamlebyen 22 to 88 (the weeds),
  Nordmarka 0 to 198 (every tree's ferns, redrawn as tufts with leaflets), Rådhuset 0 to 66 (the sparrows on the lamps and the promenade),
  Holmenkollen 0 and 154 (a print or two where he stood a step on the path's snow), Korketrekkeren 66 and 88 (the coal tits on the old
  fence), Vigelandsparken 132 and 154 (the sparrows on the hedge), Bygdøy 154 (a rope he stood under, swinging). No other level differs
  anywhere. The walk was taken from the build before the last changes to the powder's colours and the rings' crest (neither is drawn at
  rest) and before the harbour rings were taken out; eleven of its places taken again from the final build are byte-identical to it.
- **LEVELS.html's pictures** (`tools/pictures.ts` from the final build): of the eight levels' nine pictures retaken, five changed and are
  committed: `02-akershus` (grass on the wall walk), `03-radhuset` (two sparrows on the lamp's hat), `05-holmenkollen` (a print in the snow),
  `07-nordmarka` (the ferns in his headlamp), `16-gamlebyen` (weeds on the wall's top); their words say so. Bygdøy's, Vigelandsparken's,
  Korketrekkeren's and Gamlebyen's dawn came out byte-identical. The FACTS block is unchanged (`tools/facts.ts`: no level's geometry changed).
- **The page of every figure** (`bun tools/figures.ts`, into `~/.cache/claude-scratch-larshansen/o54/figures/`; origin/main's in
  `figures-before/`): 176 sheets where there were 170. **New** (6): `answer-jackdaw`, `answer-sparrow`, `answer-coal tit`, `answer-grass`,
  `answer-fern`, `answer-rope`. **Changed**: none (the other 170 byte-identical); in `figures.json` the six and their states in both languages.
- **Reduced motion**: nothing new moves (`render/reduced.test.ts` part 8, and the scenery walk, which draws the answers at rest).
- **The suite's time** (`suite.sh`: the branch and origin/main in turn, alone, nothing else running): the branch 264.9 and 260.8 s, origin/main
  262.6 and 265.0 s the same hour, 562 tests against 557: about the same (the order allowed 5 s more). The new tests cost about 4 s alone (the
  routes walked with the answers, 3.3 s); the first version, which walked every route twice and drew every level whole for its colours,
  cost 18 s and was made cheaper before the measure.

## For Lars to judge

- Do the birds read as birds of the place (jackdaws on the fortress, sparrows in town, coal tits in the forest) and never as something to
  stomp? They are small, unoutlined, and fly away from him.
- Do the footprints in Holmenkollen's snow read as footprints, the snow off the spruces as snow, the powder off Korketrekkeren's bank as
  spray? Are they seen at all at a phone's size and at speed?
- The petals lying on Vigelandsparken's gravel, the rings on Nordmarka's bog: seen at a phone's size, or too small?
- Do the grass, the weeds and the ferns bending read as plants pushed aside, or as flicker?
- Bygdøy's rope barriers swinging: a museum's rope, or nothing anybody notices?
- None of it makes a sound: should it (a flutter of wings, a soft thump of snow)? Nothing of that family exists yet.
- None of it has been seen at speed or on a real phone; the motion only in stepped strips.

## Departures, doubts, found and not fixed

- **The first commit's file name**: the order said `docs/games/orders/53-the-what-answers-him.md`; the launching message said
  `docs/games/orders/54-what-answers-him.md`, which matches every other order's numbering; it is there.
- **Bygdøy and Gamlebyen got one answer each**, where the order asked for two or three: inside Bygdøy's ship hall only the rope barriers could
  answer him, and on its decks and water the bundles' own warning (water slopping up before one sinks) is what rings on water would look like;
  at Gamlebyen dust is the closing walls' warning, the water stirring the sinking stone's, a ring of foam the serpent's. Said rather than
  stretched.
- **Akershus is still 2**: 67 quiet columns from the inner wall's end to the keep.
- **The census sees the answers only where its five places a view come near them**: an answer that needs a landing (rings, the old spruce's
  branches) is not counted by it. The numbers are a floor of what answers him.
- **Bygdøy's ropes moved out of the hall's wall piece**: the hall's pictures are otherwise as they were; each rope at rest is the same pixels
  as before (the same sine), drawn as a copy over the piece.
- **Nordmarka's ferns gained leaflets** on every other row (the old drawing had one band of three on its second row): they were redrawn as
  tufts of the kit's `plant` to bend, and read more as ferns.
- **Not taken**: a window or lamp that warms as he passes after dark (a light that changes with where he is would need the lights' census and
  colours asked again, ADR 0054); a flag stirred by his dash (a level's flags are the checkpoints, which answer him with their tick already);
  a bell that swings more (Rådhuset's already sways and rings while he stands on it); anything in Langkaia (the first script's level).
- **Which build each picture is from**: the strips and pictures in place were taken from the branch's build of the batch; those of the answers
  changed after it were taken again from the final build (Korketrekkeren's powder, Nordmarka's rings, Vigelandsparken's petals and sparrows,
  Holmenkollen's prints, whose picture in place came out byte-identical: a print copied is the same pixels as its two rectangles). The walk was
  checked the same way (eleven places byte-identical from the final build).
- **Not checked**: anything at speed, on a real phone, or heard. The pictures at 390 x 844 are at a pixel ratio of 1.
