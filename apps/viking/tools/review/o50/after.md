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

**What it found on origin/main** (`census`: 16 of 82 looks in their levels; `play`: 90 of 378 things, both motions; `bun tools/glance/glows.ts`
on the archive gives the same lists). The glow is the same with reduced motion in every case below but the plough's and the nesting gull's:

| Look or thing | Where | State | Its glow frame by frame (origin/main) | Why it changed | Now, one colour |
|---|---|---|---|---|---|
| Gull on the wing | Langkaia, Rådhuset, Slottet, Akerselva, Bygdøy | its wing beat | plum's light, plum, the level's first neon, its second (Bygdøy: orange three frames in four, the plum's light the fourth) | the wing in the plum ramp, the crest and the sheen in the level's two neons, all about the same area: the frame decided | **plum**, its wings' (the glamour's magenta-plum) |
| Crow | Akershus, Holmenkollen, Ekeberg, Gamle Oslo, Vigelandsparken, Korketrekkeren, Bjørvika | its wing beat | plum's light three frames in four, plum the fourth (Bjørvika: hot pink and the plum's light) | the mantle's light against the wings' plum as the wing covers it | **plum**, its head's, wings' and tail's (hot pink at Bjørvika, whose lean turns plum hot pink) |
| Salmon | Akerselva | its leap | the level's first neon (acid green) on the steps it shows only its pink flanks over the water, plum once its back is out | pink is not the glamour's, so a frame with none of the glamour fell back on the level's first neon | **plum**, its back's |
| Squirrel | Nordmarka (Ekeberg's was steady) | still, breathing | orange, orange's light | the breath moves a row: the two oranges' areas cross | **orange**, its coat's |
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
frame; only its colour and its shape (the shape follows the frame, as it should). The lights' pass (props, signs, lamps, the far view) found
no prop whose light changes colour or blinks within a state:
- Bjørvika's welder's torch is pale blue at rest and magenta while it warns and welds (a state's change), and at rest it flickers with motion
  (a welding arc; held still with reduced motion, as order 41 made it). Its sparks fall. Left as they are.
- Østensjøvannet's sun rises through its far shore's lights (the level's sunrise, order 16): a light that moves, not one that blinks.
- Langkaia's 3D printer's head and a mooring light on the water move (the tool, keyed by place, saw each pass a place twice); the encore's
  lightning bolts' two strokes and far windows of two layers stand at one place each: two lights, not one that changes.
With reduced motion nothing changes but the welder's torch between rest and work.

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
The census test costs under a second (the census is walked once for the file); the palette walk's records nothing measurable.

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
src/render/night.test.ts` failed three of 32 on origin/main and with `freshRings` left out of the mend, and passes now; the five files of the
order in one process pass (48 tests).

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

**Upright byte-identical**: all 16 upright pictures (two sizes, notch and not, two languages, the card and the maze's list) and all 16 of the
maze's list on its side are byte-identical with origin/main's; the 8 of the opening card on its side differ, as meant
(`shots/card-844x390-before-after.png`, `shots/card-667x375-before-after.png`, origin/main on the left; every picture in `card/main`, `card/wip`
(the sticky button alone) and `card/wip2` (as built)).

Found and not mended: upright at 360 x 640 with a notch and home bar the card overflows by a little and its button's foot stands 2 px under
the card's (552 to 608 against 606); the order asked for upright to stay byte-identical. The scrollbar's gutter shows in headless Firefox
(a phone's scrollbar lies over the card).

## Measures

MEASURES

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
  not one frame of it. Every rule it holds passes on the new frames. Its time: see the measures.
- **Item 2's other names**: the order named `warning`, `palette`, `upright` and `props`' tests; `palette.test.ts` alone before
  `night.test.ts` reproduces it; on origin/main `warning`, `upright` and `props` each before `night.test.ts` pass (9, 6 and 10 tests), `palette` before it fails three of 32.
- **The lights' pass, keyed by place**: its first form called two pieces at one place (a bolt's strokes) a change and a light that moves a
  blink; it now compares what is lit at a place step by step and lists a place lit in two runs or more as blinking, which still lists the
  printer's head and the mooring light (they move): read by hand above.
- **Not checked**: anything at speed, on a real phone, or heard. The phone pictures are headless Firefox at a pixel ratio of 3.
