# Order 50: steady glows, and small things found

Built on branch `steady-glows` on 29 November 2026 (`docs/games/orders/50-steady-glows.md`). Lars has not played: no route, box, frame
count, speed, timing, heart, enemy placement or word changed (no line of `game/story.ts` or of the maze's `i18n.ts`; nobody real drawn or
quoted). The plans of 28 November were not touched. Pictures in `~/.cache/claude-scratch-larshansen/o50/shots/` (not committed); scratch
scripts in `~/.cache/claude-scratch-larshansen/o50/bin/`.

## 1. Glows that change colour with the beat

After dusk every invader has a soft glow of its own neon under its red outline (`glows` in `alive/glamour.ts`), made once a shape. Its
colour was the commonest of the glamour's colours in each frame's shape (`hueOf`), so where a frame changed which colour was commonest the
glow changed with it, frame by frame, with reduced motion too (the frames are how a look reads, and reduced motion keeps them).

**The tool** (`apps/viking/tools/glance/glows.ts`, committed; order 49's `bin/glowhue.ts` was not): three passes.

- `census`: every look in every level it is met (`census(true)`, the walk the figures' page and `alive/natural.test.ts` make), each state's
  frames' glow as the page works it out, and the glamour's colours summed over the state (to choose by numbers).
- `play`: every level and the encore played by its route, every step, with reduced motion and without, every enemy, what is thrown, the
  troll and the bosses drawn through `outlined` on a document whose canvases draw nothing, each shape's glow as `glows` works it out,
  grouped by the thing and its state (winding up, moving or still, a jumper leaping or under; a boss's phase and hits). About a minute.
- `lights`: every light each scene registers after dark (`render/lightcensus.ts`) at sixteen steps (600 to 720), under its own sky and at
  night, with reduced motion and without: a place whose light changes colour or size, or that blinks. About eight minutes.

A glow's colour does not depend on the sky (the sky decides only whether it is drawn: after dusk, at the alpha of its phase), so what the
census and the play find holds under each level's own sky and at night alike; the lights' pass takes both.

**What it found on origin/main** (`census`: 16 of 82 looks in their levels; `play`: 90 of 378 things, both motions; `bun tools/glance/glows.ts`
on the archive gives the same lists). Every case below changed with reduced motion too, but the plough's (its lights all on then) and the
nesting gull's rising (one frame then):

| Look or thing | Where | State | Its glow frame by frame (origin/main) | Why it changed | Now, one colour |
|---|---|---|---|---|---|
| Gull on the wing | Langkaia, Rådhuset, Slottet, Akerselva, Bygdøy | its wing beat | plum's light, plum, the level's first neon, its second (Bygdøy: orange three frames in four, the plum's light the fourth) | the wing in the plum ramp, the crest and the sheen in the level's two neons, all about the same area: the frame decided | **plum**, its wings' (the glamour's magenta-plum) |
| Crow | Akershus, Holmenkollen, Ekeberg, Gamle Oslo, Vigelandsparken, Korketrekkeren, Bjørvika | its wing beat | plum's light three frames in four, plum the fourth (Bjørvika: hot pink and the plum's light) | the mantle's light against the wings' plum as the wing covers it | **plum**, its head's, wings' and tail's (hot pink at Bjørvika, whose lean turns plum hot pink) |
| Salmon | Akerselva | its leap | the level's first neon (acid green) on the steps it shows only its pink flanks over the water, plum once its back is out | pink is not the glamour's, so a frame with none of the glamour fell back on the level's first neon | **plum**, its back's |
| Squirrel | Nordmarka (Ekeberg's was steady orange, and is) | still, breathing | orange, orange's light | the breath moves a row: the two oranges' areas cross | **orange**, its coat's |
| Sledger | Korketrekkeren | still, and riding | orange, orange's light, in turn (both coats) | the jolts move the kid a row | **orange**, its sledge's and its scarf's |
| Brazier | Akershus | its flames (four frames, also with reduced motion) | plum three in four, magenta the fourth | the iron basket's plum against the fire's magenta | **magenta**, its own light, the fire's |
| Nesting gull | Østensjøvannet | rising off its nest to dive (two frames, one with reduced motion) | acid green and electric blue in turn; on its nest electric blue | a white bird: only the sheen's two neons and its crest | **the level's first neon** (acid green there), its crest's, as the code always said a white gull glows |
| The plough | Gamle Oslo | driving (not with reduced motion: its lights are all on then) | hot pink and lime as the stage lights chase along its bonnet | its stripe is pink over lime, the same length; the lit stage lights tipped it | **hot pink**, its stripe's |
| Loki's jaws | the encore | the bite, coming up out of the ring | lime for their first three steps (only the crest is up), then hot pink | the crest's lime alone | **hot pink**, the head's |

Steady already, and checked: every other look in every level (66 of 82), the troll in each phase, the serpent in each phase, Loki himself in
each phase and stage (his glow changes as he loses his hair and his jacket, between states, as the order allows), and everything thrown.

**The mend** (`render/sprite.ts`, `alive/glamour.ts`, `alive/foes.ts`): a drawing may ask for its glow, `glowing(colour)` (in the level's lean,
as its frames' letters are), inside an outlined drawing; the shape kept for it carries that colour (`Sprite.hue`) and `hueOf` takes it before
the commonest. A look drawn from frames names it once (`Looks.glow`, passed by `drawFoe`): the gull, the crow, the squirrel, the brazier;
the others ask in their own drawing (the nesting gull and the sledger through `drawFoe`'s `glow`, the salmon, the plough, Loki's jaws with
`glowing`). A state's change may still change a glow (it changes nothing here but Loki's stages). Without a page (the census, the figures'
tool) the asked colour is handed to `noPage.glow`, so the census notes it on each frame (`Drawn.glow`).

**Strength**: every glow is drawn at one alpha (three layers of a fifth, at 0.8 or 0.9 by the sky), so its strength never changed with a
frame; only its colour and its shape (the shape follows the frame, as it should). **The props**: the lights' pass (every light a scene
registers, `--part=lights`, sixteen steps, the night and each level's own sky) found no prop's or sign's light that changes colour, size or
blinks with reduced motion, but one state's change: Bjørvika's welder's torch is pale blue at rest and magenta while it warns and welds.
With motion these move or blink by what they are, and each is still with reduced motion (it reads `view.reduced`); left as they are:
- Gamlebyen's quay torches flicker, and their reflections lie on the water in broken streaks that move a little.
- Bjørvika's cranes' red warning lights blink (on half of every 80 steps); its welder's torch flickers at rest (a welding arc) and its
  sparks fall.
- Korketrekkeren's level crossing's signals blink while its barrier warns.
- Langkaia's 3D printer's head and a mooring light on the water move (the pass, keyed by place, sees each pass a place twice).
None of them is the glamour's glow (ADR 0054: what gives light is lit, a flame flickers). The pass's first form, keyed by place and taking the
union over the steps, also called the encore's lightning bolts' two overlapping strokes and far windows of two layers one light changing size,
and Østensjøvannet's sun rising through its far shore's lights (the level's sunrise, order 16) a change; it now compares what is lit at a
place step by step.

**Held by tests**, each shown to fail on a planted fault:
- `alive/natural.test.ts` (the census it already walks): within a state, still or moving, every frame that draws a shape glows in one colour,
  in every level a look is met (163 states of 82 looks in their levels). Planted: the gull's and the crow's `glow` taken off; it named all twelve of their levels'
  looks ("gull@langkaia moving: #f07ccb #c23a8f #ff2d95 #2a2aff", ...).
- `render/palette.test.ts` (the walk along every route it already makes): every enemy, the troll and the bosses (the largest shape each
  outlines) glow in one colour through each state as the route finds them. The walk now sets the frames' clock as the page does each frame
  (`clock.t`, in `shadows`), so a flyer beats its wings in it (before, every flyer was drawn in one frame all the way); every palette rule
  holds on the new frames. Planted: the nesting gull's and the plough's asked glows taken off; it named the three nesting gulls ("winding
  up: #9ae62a #2a2aff") and the plough's three rounds ("drive, 0 hits: #ff2d95 #c8ff2a").
- `levels/encore.test.ts`: Loki's jaws glow hot pink at every step as they come up, bite and sink. Planted: their `glowing` taken off ("#c8ff2a"
  besides).
The census test costs under a second (the census is walked once for the file); what the palette walk records adds nothing measurable.

**Pictures** (`shots/glows/<look>-<level>.png`): each thing at night in place at four times (390 x 844, the page under `auto` at the route's
own steps), four frames of its beat side by side, origin/main above and the branch below; the steps chosen where origin/main's glow changed
(`bin/glowplaces.ts`, `bin/glowsheet.py`): the gull at Langkaia and at Bygdøy, the crow at Akershus and at Bjørvika (him standing at the
start, past the opening words: `bin/crowbj.ts`), the brazier, the salmon, Nordmarka's squirrel (three frames), the sledger, the nesting gull,
the plough, Loki's jaws.

## 2. A test that depends on its neighbours

**What it was**: `render/palette.test.ts`'s walk draws every enemy through `outlined` on a stand-in document (canvases that draw nothing),
and `outlined` notes every outline it copies for the frame's glow after dark (`invaders` in `render/sprite.ts`) and keeps every shape it
makes. Its `afterAll` took the stand-in away and left the outlines noted and the shapes kept. `render/night.test.ts` then draws Vålerenga's
lane's dark, whose glow over the dark (`overTheDark`) walks the noted outlines, and made their glow with no document: "ReferenceError:
document is not defined", its three tests failing. `palette.test.ts` followed by `night.test.ts` is enough to show it; alone, and in the full
suite (where another file's drawing forgets the outlines first), it passed. The same thing had happened twice before
(`alive/thrown.test.ts`, `render/reduced.test.ts`), each mended in its own file.

**The mend, at the root**: the palette file leaves things as it found them. What it noted and kept goes with the stand-in (`freshRings`,
`forgetShapes`, and the document put back as it was, not deleted), and at the end the view, the drawing target and the frames' clock it set
are put back. `render/talk.test.ts` left its stand-in document behind (a later file drawing through `outlined` would take it for a browser)
and the words' canvas and the view: it puts them back too. Nothing reordered. Shown: `bun test src/render/palette.test.ts
src/render/night.test.ts` failed three of 32 on origin/main and with `freshRings` left out of the mend, and passes now; the five files the
order named, in its order in one process, failed three of 48 on origin/main and pass now (49: the palette file's new test).

## 3. Frognerseteren's dragon heads

Looked at on a phone (`tools/glance/hand.ts`, a pixel ratio of 3, touch) at 390 x 844 and 844 x 390, by day, in the level's evening and at
night, at the level's start (x 72) and in front of the house (x 312). Upright they stand clear at both ends of the ridge; on its side at
those two places they stand at the bar's foot and behind the place's name (the camera's, as order 49 said), a neck and part of a head showing.
**They did not read as carved dragon heads**: a neck one or two pixels wide and a small head with a beak read as a bird (a heron) on a pole.

**Redrawn in the same prop** (`dragonHead` in `alive/props.ts`, 16 x 20 to 18 x 20; the calls in `levels/korketrekkeren.ts` unchanged): a
neck four pixels thick growing out of the ridge's end and leaning out, a long head with its jaws open, the upper jaw's tip curled up, a tongue
curling out between them, an eye, a crest curling back off its crown; the same weathered carving (`carvedWood`), lit on the side the light
falls with its own lit tone (the old map's digits stopped one tone short of it, so the carving had no lit side). Drafts on the way
(`shots/dragon/drafts/`, at eight and two times on the roof's top rows, `bin/dragondraft.py`): a stubby head on a post (read as a dog's), the
thicker neck with a beak (still a bird), a neck with a beam along the ridge and curls (noise at a phone's size), a spikier jaw and tongue
(read as a broken branch). The one kept reads as a carved beast's head with its jaws open; on its side at those places it is as hidden as
before.

**Pictures** (`shots/dragon/`): `start-before-after-3x.png` (the start, on its side and upright, by day and at night, old on the left),
`house-upright-before-after-2x.png` (in front of the house upright, by day, at night, in the evening, old over new),
`house-side-before-after-2x.png` (on its side), `phone-before/`, `phone-after/` (the whole screens), `sheet-before-after-4x.png` (the figures'
sheet).

## 4. The opening card on a notched phone on its side

Looked at with `tools/glance/hand.ts` (touch, a pixel ratio of 3) at 844 x 390 and 667 x 375 with a pretended notch and home bar
(`&safe=sides`: 47 each side, the home bar 21) and without, upright at 390 x 844 and 360 x 640 (`&safe=upright` and without), in English and
Norwegian; origin/main's build and the branch's.

**Before**: order 42 had kept the card's foot off the home bar's strip by letting the card scroll, which put its one button under the card's
fold: at 844 x 390 the button's foot 3 px under the card's (14 px with the notch), at 667 x 375 only its top 6 px of 56 showed with the notch,
17 without; a player had to scroll the card to find it. The maze's level list inside the page keeps its foot off the strip and scrolls; its
only button (Close) is at its top, its rows are the targets: left as it is.

**The mend** (the viking page's own stylesheet, `apps/viking/src/styles.css`; not the kit's chrome, not the front page's): on a short screen
(`@media (max-height: 500px)`, a phone on its side) the opening card's words scroll inside it under a hairline and its button stays at its
foot (`position: sticky`), always in reach without scrolling, and the card is wider (up to 40 em, clear of a notch either side, where it was
32 em), so fewer lines need the scroll. After: the button at 300 to 356 in a card ending at 369 (844 x 390, notch), 311 to 367 of 380
(plain), 285 to 341 of 354 and 296 to 352 of 365 at 667 x 375; at 844 x 390 all the words fit but a line or two, at 667 x 375 the last
paragraph is under the hairline. It moved a touch target on that screen only (up 16 to 63 px): the planner's call on Lars's behalf,
recorded in `docs/games/handbook/conversations.md` with how to undo (take the block out).

**Upright byte-identical**: all 16 upright pictures (two sizes, notch and not, two languages, the card and the maze's list; retaken from the
final build, `card/wip3`) and the 8 of the maze's list on its side are byte-identical with origin/main's; the 8 of the opening card on its side differ, as meant
(`shots/card-844x390-before-after.png`, `shots/card-667x375-before-after.png`, origin/main on the left; every picture in `card/main`, `card/wip`
(the sticky button alone) and `card/wip2` (as built)).

Found and not mended: upright at 360 x 640 with a notch and home bar the card overflows by a little and its button's foot stands 2 px under
the card's (552 to 608 against 606); the order asked for upright to stay byte-identical. The scrollbar's gutter shows in headless Firefox
(a phone's scrollbar lies over the card).

## Measures

As run on the Pi on 29 November (scratch scripts in `~/.cache/claude-scratch-larshansen/o50/bin/`; origin/main as an archive of `9f5d606`
in `o50/main`, built into `o50/dist-main` and served on 5184, the branch's build in `o50/dist-wip` on 5186).

- **Run files**: the sloppy player on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main and on the branch
  (`runs-main.sh`, `runs-branch.sh`): **17 of 17 byte-identical** (`sloppy/*/md5.txt`).
- **The maze**: `packages/maze/tools/runs.ts` on both: all 18 runs' fingerprints identical, the ghosts written byte-identical, origin/main's
  seven ghosts replayed on the branch each ending in the finish.
- **Tests**: `bun test` green in all four: `apps/viking` 557 pass, 0 fail (554 on origin/main: three new, the census's glow test in
  `alive/natural.test.ts`, the walk's in `render/palette.test.ts`, the jaws' in `levels/encore.test.ts`); `packages/maze` 264,
  `packages/pixelkit` 157, `apps/landing` 18. Changed tests: those three files, and `render/talk.test.ts` (it puts its stand-in back).
- **tsc**: clean inside `apps/viking`, `apps/landing`, `apps/iron-maze`, `packages/maze` and `packages/pixelkit`, and from the repository's
  root with the workspace's TypeScript 5.9.3 on each (`-p`).
- **Build**: `bun run build` at the root clean (every app).
- **Sizes** (GNU gzip of the built files, origin/main to the branch): the first script **55,985 to 56,014 bytes** (+29: `glowing`, the
  shape's asked colour and its place in the key in `render/sprite.ts`; "56.05 kB" to "56.08 kB" as vite measures it). Grown: the stylesheet
  4,636 to 4,725 (+89: the opening card on a short screen), `feel`'s file 51,858 to 51,932 (+74: `hueOf` taking the asked colour, `commonest`,
  `glow` on the looks, the gull's and the crow's), the encore's 18,833 to 18,852 (+19: the jaws), Gamle Oslo's 15,544 to 15,557 (+13: the
  plough), Akerselva's 11,026 to 11,038 (+12: the salmon), Akershus's 6,508 to 6,519 (+11: the brazier), the shared looks 3,415 to 3,425
  (+10: the squirrel), Østensjøvannet's 8,169 to 8,178 (+9: the nesting gull). Every other file within 6 bytes (its imports' hashed names).
- **Front page**: the 28 pictures **28 of 28 byte-identical** (`docs/games/handbook/scripts/frontgate.sh` against
  `/tmp/shots-before-jernhaugen`, the front page built from the branch; the kit is untouched).
- **Pictures of every level** (`cmp.sh`, `diffsum.py`): every place of order 48's look-first table from both builds (200 on its side by day,
  under its sky and natural; 124 upright by day and under its sky) and every day place on its side again at night (76), 400 pictures:
  **362 byte-identical**; the 38 that differ, each where a steadied glow or the dragon heads stand (one box of about 1,500 pixels a figure
  on its side, about 375 upright: the glow round it), `work/diffsum.txt`:
  - **By day**: Korketrekkeren upright at its start (the dragon heads, 129 px), and Nordmarka at column 180 on its side and upright (its
    squirrel's glow over the level's own dark under the trees, which is there by day too). Every other picture by day and every natural
    one byte-identical.
  - **Under the level's own sky** (evening, twilight, night): Bjørvika's crow, Ekeberg's crow, Korketrekkeren's sledger (and upright at
    its start the dragon heads in the evening), Langkaia's gull at columns 120 and 180, Gamle Oslo's crow, Nordmarka's squirrel,
    Østensjøvannet's three nesting gulls.
  - **At night**: Akershus's brazier and crow (columns 0, 60, 240), Bjørvika's crow, Bygdøy's gull, Ekeberg's crow, Holmenkollen's crow,
    Korketrekkeren's sledger, Langkaia's gull, Gamle Oslo's crow, Nordmarka's squirrel, Østensjøvannet's nesting gulls, Rådhuset's gull
    (half under the bar), Slottet's gulls at columns 60, 120 and 180, Vigelandsparken's crow (at the bar's foot).
  Akerselva, Gamlebyen, Stortinget and the encore: every picture byte-identical (no steadied figure in view there; the encore's jaws come
  only in the fight). A sample at three times, origin/main on the left: `shots/places-differ-3x.png`.
- **LEVELS.html's pictures** (`tools/pictures.ts`): origin/main's build reproduces all 23 committed ones byte for byte; from the branch's
  two changed and were committed: `10-nabolaget` (its crow at night glows in its plum where that frame glowed its mantle's lighter pink) and
  `13-korketrekkeren` (the dragon heads). Their alt texts say so. The FACTS block, rerun, is unchanged.
- **The page of every figure** (`bun tools/figures.ts`, into `~/.cache/claude-scratch-larshansen/o50/figures/`; origin/main's in
  `figures-before/`): 129 sheets, as before. **Changed**: `prop-dragon head` (the new head). Every other sheet and `figures.json`
  byte-identical (the glow is not on the sheets: they are by day).
- **The cards** (`cardshots.sh`, `cardside.sh`): of 32 pictures of the opening card and the maze's level list at four sizes, notch and not,
  both languages, the 8 of the opening card on its side differ, as meant; the other 24 byte-identical (the 16 upright retaken from the final
  build; the maze's list on its side from the build before the card was widened, a rule on `.card.story` alone).
- **Reduced motion**: nothing new moves. The glows were the only thing here that changed with reduced motion (it does not now); the card's
  button does not move as the words scroll; the dragon heads are still.
- **The suite's time** (`suite.sh`: the branch and origin/main in turn, alone, the preview servers stopped), three times each:
  the branch 277.3, 279.3 and 276.4 s, origin/main 269.5, 283.4 and 279.7 s the same hour (a third pair run as the first pair differed by
  8 s): a mean of 277.7 s against 277.5 s; 557 tests against 554. The three changed test files alone, twice each: 31.3 and 30.5 s against
  29.7 and 29.5 s (+1.3 s).

## For Lars to judge

- **The glows after dark**: the gulls and crows now glow plum through their wing beat (Bygdøy's gull glowed orange most of its beat, the
  crows the plum's lighter pink), the brazier magenta like its fire (it glowed plum), the nesting gull on its nest green, its level's first
  neon (it glowed blue), the plough pink. Is one colour calmer, and is each the right one?
- **The dragon heads at Frognerseteren**: carved dragons now, on your phone upright? On its side they are mostly behind the bar where you
  stand in front of the house.
- **The opening card on a phone on its side**: the button standing over the card's last words, the words scrolling under a hairline, the
  card wider. Does "To the line" read as the way on, and is it found?
- None of it has been seen on a real phone or at speed.

## Departures, doubts, found and not fixed

- **The glow's colours are chosen, not worked out**: a look names its glow (its glamour colour, or its own light) where its frames disagree;
  the summed areas the tool prints were near ties for the gulls (plum 33, hot pink 31, the plum's light 30), so the choice is by what the
  look is (its wings, its fire, its crest), written beside each. A new look whose frames disagree fails the census test until it names one.
- **Glows that were steady changed colour too**, so that one look glows one colour in every level and state: the nesting gull on its nest
  (blue to green), Bygdøy's gull (mostly orange to plum), the crows (mostly the plum's light to plum), the brazier (mostly plum to magenta).
  Night pictures differ there; by day nothing.
- **The palette test's walk sets the frames' clock now** (it was left wherever the last file had put it), so it sees every flyer's beat,
  not one frame of it. Every rule it holds passes on the new frames. With the glow's records, the three changed files take about 1.3 s
  more (see the measures).
- **Item 2's other names**: the order named `warning`, `palette`, `upright` and `props`' tests; `palette.test.ts` alone before
  `night.test.ts` reproduces it; on origin/main `warning`, `upright` and `props` each before `night.test.ts` pass (9, 6 and 10 tests), `palette` before it fails three of 32.
- **The lights' pass, keyed by place**: its first form called two pieces at one place (a bolt's strokes) a change and a light that moves a
  blink; it now compares what is lit at a place step by step and lists a place lit in two runs or more as blinking, which still lists the
  printer's head and the mooring light (they move): read by hand above.
- **Not checked**: anything at speed, on a real phone, or heard. The phone pictures are headless Firefox at a pixel ratio of 3.
