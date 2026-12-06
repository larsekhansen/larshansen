# Order 65: loose ends nobody is waiting for: what was done

Built on branch `loose-ends` from `origin/main` at `a285e97` (after order 64, PR #112) on 5 and 6 December 2026. Lars has not played;
nothing was retuned: no route, box, speed, timing, heart, coin, door, enemy placement, enemy behaviour or word, in the levels or in the
maze (`game/story.ts`, `packages/maze/src/i18n.ts` and every words file untouched; the fault kept in `game/faults.test.ts` kept). What
changed: two stylesheet rules, where the encore's talk panel stands, three birds' resting places and which of Slottet's crowd lift a
flag, a pixel table the map's look exports for a tool, tests and tools, and the docs.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o65/`: `shots/handback/` (each thing before
and after, in place and at four times where it changed), `shots/help/`, `shots/encore/`, `shots/rest/`, `shots/mound/`, `shots/strips/`
(the pictures behind them, origin/main's build as `main-*` and this branch's as `wip-*`), `figures/` and `figures-main/` (the page of
every figure from both), `levels-main/`, `levels-wip/` (LEVELS.html's pictures from both), `sloppy/`, `runs/` (the run files and the
maze's runs, both checkouts), `timing/` (every suite run's JUnit report and the pair runs), `work/` (logs, lists, planted faults' output),
`docs/` (the pages of addresses), `bin/` (the scratch scripts: `archive.sh`, `build.sh`, `serve.sh`, `runs.sh`, `suite.sh`, `checks.sh`,
`levels.sh` and `pairdoc.sh` after order 64's; `ba.py`, before beside after, cropped and scaled; `near65.ts`, what of play stands between
two x in a level; `pairs.sh` and `which.sh`, a slow test's time after each file, or each part of one, before it; `phonestrip.ts`,
order 64's), `main/` (origin/main unpacked, built and served on 5186 and 5187; this branch's build on 5184 and 5185).

## Item by item

| Item | Done? |
|---|---|
| 1. Two places where chrome lies over something | Done: the help line under a card, both pages; the encore's talk panel clear of him (ADR 0057 amended), with a test on the frame test's walk shown to fail on the old code |
| 2. What only a census holds, held by the suite | Done, all four, each shown to fail on a planted fault: what lies over a target; the cards; Ekeberg's fjord upright; signs' boards, checkpoints' flags and cannons in the resting rule (they did not all pass: what did not is shown and mended by drawing, ADR 0051 amended) |
| 3. The map's pieces on the page of every figure | Done: six new sheets (four of the map's, two of the mound's), none changed |
| 4. The mound's things left at 2 | Looked at, all four kept, each with why (below) |
| 5. The reduced-motion test's second, the frame test's seven | Found, both: the frame test's from the reduced-motion test before it (no one part of it, no heap it left), mended at its root by running its walk in workers (18.7 s in the suite to 10.0); the reduced-motion test's from the palette and warning tests before it (order 56's cause), not there in the suite as it runs now (45.2 and 47.3 s in two suite runs, 46.3 alone) and not mended: no small mend |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, for-lars: two lines new and one word changed), DESIGN, ADRs 0051, 0056 and 0057 amended (and their lines in the index), LEVELS.html's Bjørvika picture retaken, this file |

## 1. Two places where chrome lies over something

**The help line under the mound's level list** (`o64/walk.md`). Before his first move the level list stands over the help line, and on
a phone on its side its two ends peeped out round the list ("Dra" and "ds.", in both pages; at 360 x 640 the list covers it whole). Now,
while a card is up in the mound (the level list, the card after a level, the maze's own page's finish card), the help line does not show,
and it is back as it was when the card goes: one rule in each page's stylesheet (`.stage:has(> .card:not([hidden])) > .help`,
`visibility: hidden`; in the viking page only under `body.in-maze`, so nothing outside the mound changes). No control moves, no word
changes; the line still goes at his first move; a browser without `:has` shows it as before (ADR 0056 amended). Before and after at 844 x
390 and 360 x 640, both pages, both languages, as a phone opens them (`tools/links.ts`): `shots/help/{main,wip}-{844x390,360x640}-{en,nb-NO}/`
(the list at level 1 and with every record, the finish card staged, and the start without a card, where the line still shows: byte for
byte as before); the hand-back's `1a-help-line-inplace-844x390.png`, `1a-help-line-x4-844x390.png` (the line's ends round the list at
four times, gone after), `1a-help-line-inplace-360x640.png`. At 360 x 640 the list already covered the line: the pictures with the list are
byte for byte as before there, and the finish card staged differs (the line was under its foot).

**The encore's talk panel over him** (`o60/after.md`, fault 9: "Careful. That jacket was rented." at 667 and 844 on its side). Order
47's panel kept the room it found for a line while the line showed, so on a phone on its side, where it stands under the bar, he could
jump up into it. Now it has order 60's rule for bubbles (`placePanel` in `render/talk.ts`; ADR 0057 amended):
- a line's first frame takes the first place clear of him (his box grown by the six pixels the panel keeps from the pad and the bar), in
  order 47's order, then the same places at a room's left end and at its right end; where none is clear of him, the first;
- while the line shows it keeps that room, its portraits as large as fit there (as order 47 kept it); where the place was chosen for him
  it keeps that very place;
- if he comes into it, it moves once to the first other place clear of him and keeps it to the line's end; where there is none, or it
  has moved already, it stays and he is drawn over it (the page draws him on the words' canvas after the panel, as it always did).

The page hands the encore's art its view each frame (`back`), and the panel reads him from it (`show.him` in `levels/encore.ts`): no byte
of the first script. Upright nothing moves (the panel stands under the floor, where he never is). A first version kept the exact place
(its portraits' size too) from a line's first frame; a stepped page draws once before the pad's room is made and once after, and there it
kept 48-pixel portraits where a phone shows 56: keeping the room as order 47 did took it out (`lessons.md`).

Pictures, as a phone opens the encore stepped through its fight (`docs/encore.md`, steps 1076 to 1200): `shots/encore/{main,wip}-{844x390,
667x375}-{en,nb-NO}/`. All of them are byte for byte as before but the moment at step 1081 at 667 x 375 in both languages, where the
stepped page's one frame has him in the panel's room under the bar: before, the words over him; after, the panel at the room's left end
with Loki's portrait alone (no room for the hero's there clear of him). `shots/handback/1b-talk-panel-inplace.png` (844 x 390 and 667 x
375, both languages), `1b-talk-panel-x4-667x375.png`. Consecutive stepped frames from step 1074 at 844 x 390 (order 64's `phonestrip.ts`,
`1b-talk-panel-strip-844x390.png`) show no difference: the stepped page's snapped camera keeps him under it there; the walk's eased camera
is where the fault was found and is held.

**The test** (`game/frame.test.ts`): its walk (the pad's, order 21's) plays the encore now too, to the fight's end with every rune held,
under every check the walk holds (the pad, the words, the bar's lift and jolt: all pass); and at every step a line in his own voice is up,
at 360 x 640 and 390 x 844 upright and 667 x 375 and 844 x 390 on its side, with a notch and without, both languages, the panel placed as
the page places it (`placePanel`, the screen as `screenNow` has it, the words in the widest font) lies over him only where it has moved for
him once already in that line or no place clear of him was there, and it moves to another room at most once a line. Shown to fail on the
old code: `PLANT=stay` places it by the rule before (the room kept, him not asked): "844x390@3 en, step 1075: "Careful. That jacket was
rented." over him (panel 186, 45, 658, 157, him 452, 143, 480, 179)" and seven more (every notch, both languages), the moment order 60's
census found. `render/talk.test.ts` holds the rule on a made-up screen: away from him it stands where order 47 put it; with him in that place
on a line's first frame it takes another; he comes into it: it moves once and never back; with no place clear of him it stays.

**Order 60's census for the encore** (`tools/words.ts --only=encore`, five sizes, both languages, with and without a notch, both builds;
`census/words-main/`, `census/words-wip/`): origin/main's build has the panel over him in 6 frames (order 60's fault 9, at step 1080 of
the route: 667 x 375 with and without a notch and 844 x 390 with one, both languages); this branch's in 1, and that one is what remains by
the rule: at 667 x 375 with a notch either side, in English (the longer line), he stands on the stage's roof in the middle of the room under
the bar and no place is clear of him (Loki's portrait alone at either end still meets him), so the panel stays and he is drawn over its
words (`shots/handback/1b-talk-panel-remains-667x375-notch.png`, the same picture from both builds). No other fault of any kind in either
build's census of the encore.

## 2. What only a census held, held by the suite

Each shares a walk or a recorder already made, each was shown to fail on a planted fault; their cost is in the suite's time below.

1. **What lies over a target** (order 62's census measured it, the suite did not). The bar's model (`render/barmodel.ts`) places the rune
   slots now (`over`): they are `position: relative` for their ticks, so the page paints them after the site's links (`z-index: 0`) and
   over the sound (a static button). The frame test's targets test holds every target 44 px tall where a thumb aims, across the middle
   third of its width with nothing over it, the sound as the disc it is (`answersTall`). Against order 62's census: the map's sound at 360 x
   640 44.3 px (the census 44), the links over the runes at 390 with a notch 46 (46). Shown to fail: `PLANT=over` wraps the map's bar on its
   side as order 61 had it (the run's row under the links): 48 faults, "667x375, the map: link Gamle Oslo answers 35 px tall where a thumb
   aims, the rune slots over the rest" and on (the census found 35 to 36); with the runes' 8 px of order 62 taken out (a scratch run) the
   sound answers 36.3 (the census 36).
2. **The cards, measured as the bar is** (order 62 left them to the census). `cardModel` in `render/barmodel.ts` lays a card out from the
   stylesheets: its top (`max(22%, bar + 10px)`, the bar's foot from the bar's model), how far down it reaches (`max-height`), how wide it may
   be (a level's card's `max-width`, the opening card's `width`, wider on a short screen), its buttons (their least size and padding, their
   words in the widest font, their row's gap; centred, wrapped where a row is wider than the card's inside), the buttons' row at the card's
   foot as it shows scrolled to its end, the lowest it can be. The frame test's new test: a level's end (to the map), Game over (again, and to
   the map) and the opening card (on to the line), both languages, at 360 x 640, 390 x 844, 667 x 375 and 844 x 390, with a notch, one
   side's and none, the bar over a card the map's at its tallest: the card under the bar, its foot off the home bar's strip, its buttons whole
   in what the card shows, on the screen and out of the safe strips, 44 px or more each way, 8 apart, none wider than the card. All hold.
   Shown to fail: `PLANT=card` puts a card at 22 % of the screen whatever the bar (before order 31): 18 faults, "360x640, en a level's end:
   the card's top at 141 under the bar (183)" and on. What the model cannot see: a card's words, so how tall it is (the census holds that its
   button is never under its fold).
3. **Ekeberg's fjord, drawn only upright** (order 46: "held by no test"; the warning test walks at 320 x 200). Order 43's far rule (every far,
   mid and near colour over a few pixels of a view, washed by its haze and tinted by every sky, 10 or more off the warning red, the paint and
   every role's colours, but by name) is a module now (`render/farrule.ts`), the warning test's as before, and the upright test holds it on
   the frames its workers already draw (the far layers as the page draws them upright, each colour's most pixels in one frame tallied by the
   frame's canvas). All hold, by the warning test's own names. Shown to fail: Ekeberg's far houses' roofs planted in the warning red (a
   scratch edit, put back): "ekeberg #e8262e the warning red (day): 4.6, 49 pixels at the most in a view" and its evening's; the warning
   test passes the same plant (its walk never draws the fjord below the viewpoint).
4. **Signs' boards, checkpoints' flags and the cannons in the resting rule** (order 56 looked at them by eye). In `alive/answers.test.ts`
   ("where it rests"): a tile from every checkpoint's flag (its pole and its cloth flying, as `drawCheckpoint` draws it) and every cannon (its
   box), as from a coin; and no pixel of a resting bird or a lifted flag behind a sign's board (drawn after what rests by it, so a bird
   behind it is hidden, where one beside or under it reads as a bird by a sign). A board is as wide as its words, measured now without a
   page in the widest font (`render/widest.ts`) at the phone's sizes and a desktop's, the widest: on a phone a board is about twice as wide in
   art pixels as on a desktop (11 CSS pixels at 1.33 to an art pixel, where a desktop draws 17 at 4), which no one had measured.
   **They did not all pass** (`work/rest-planted.txt`, the test on origin/main's placements: fifteen): Akershus's third jackdaw on the outer
   wall 9 pixels from the cannon at the wall's end; Ekeberg's blackbird inside the steel ring 28 pixels behind the "Skulpturparken" board
   (on a phone wholly hidden: `shots/rest/boards-390-x4.png`); Bjørvika's gull 2 pixels behind the "Building site" board's corner; twelve of
   Slottet's crowd's lifted flags 0 to 11 pixels from the five checkpoints' flags. **Mended, by drawing**: the jackdaw a merlon further from
   the cannon (19 pixels), the blackbird on the ring's plinth at its top right beside the ring's foot (on a desktop it read in the ring; on a
   phone it could not be seen at all), the gull a pixel along the fence, and Slottet's crowd lifts no flag within a tile of a checkpoint's
   flag (`clearOf` reads the flag's letter). Passing as they are: Langkaia's gull on its bollard 9 pixels under "The quay" (order 63: "reads
   as meant"), Hjula's pigeon beside the "Hjula" board (touching, not behind), Slottet's lifted flags 8 to 12 pixels under its signs' boards.
   ADR 0051 amended. Pictures: `shots/rest/` (each finding at four times on a desktop, `main/`, and in place as a phone shows it,
   `main-390x844/`), and the same after (`wip/`, `wip-390x844/`); `shots/handback/2d-rest-x4.png` (Akershus's jackdaw, Ekeberg's
   blackbird, Bjørvika's gull, a flag of Slottet's crowd by a checkpoint, before beside after at four times), `2d-rest-inplace-390x844.png`,
   `2d-rest-ekeberg-phone-x4.png` (on a phone the blackbird hidden before, beside the board's corner after).

## 3. The map's pieces on the page of every figure

`tools/figures.ts` writes six sheets more (`figures.json` names each in both languages, its states too: `alive/figures.ts`, held by
`alive/figures.test.ts`): **new** `map-barrow.png` (the mound on the line map by day and under snow, over a door of the kit's size),
`map-longship.png` (at anchor), `map-hoarding.png` (the gate across line 2, shut), `map-embankment.png` (under the branch, by day and under
snow), `maze-hill.png` (the mound's earth round its corridors at four places, through the night's tint as the mound shows its still layer)
and `maze-slab.png` (a slab of the rotten floor whole, in its three stages of cracks and fallen, still). The map's from its look's own pixels
(`KART_PIECES` in `levels/kartArt.ts`, exported for the tool: the map draws them as before), the mound's from the maze's (`hillBlock`, and
`drawCrumble` in `packages/maze/src/render.ts`, exported). "The mound's map cards" of the order were read as the mound's own pieces of order
57; the cards themselves are the stylesheets' panels, not drawn pieces, and have no sheet. The torch's flame is a light drawn each frame
and has none either. Run into `figures/` and origin/main's into `figures-main/`: 189 files against 183, **none changed**, six new;
`figures.json` differs only by the six. `shots/handback/3-new-sheets.png` (four of them).

## 4. The mound's things left at 2

Each looked at in place at 390 x 844 and 844 x 390, in both pages, as a phone opens them (`docs/mound.md`, `shots/mound/`;
`shots/handback/4-mound-things-inplace-390x844.png`, `-844x390.png`). None redrawn: none would read better than it does.
- **The mound-dweller's seat**: behind him, a rim of its pale stone one to three pixels round his figure; a seat drawn better would still
  be behind him; it reads as him seated on stone.
- **The entrance's daylight** on the first level: a pale doorway at the screen's left edge by his start, at both sizes in both pages; it
  reads at once as the way in, lit from outside; more light there would stand where the raven's first line and the help line are.
- **The pit**: a black square with a lighter rim, him falling into it in the curse's red; at a phone's size it reads as a hole at once,
  and the raven's line says so.
- **The lanterns** along the map's viaducts (both lines done): a post and a brass box, lit after dusk; at night a row of small lamps along
  the deck, by day two pixels of brass, as lanterns are.
The sliding wall's groove was left, as the order said. The maze's runs, ghosts and fingerprints identical (below).

## 5. The reduced-motion test's second, the frame test's seven

Measured from JUnit reports, a file's time alone and after other files (`bin/pairs.sh`, `bin/which.sh`; `timing/`):

- **The frame test** (`game/frame.test.ts`): 11.0 s alone (origin/main's 10.3: the encore's walk is new), 18.7 s in the suite. After each
  heavy file before it alone: after the reduced-motion test 19.4 s, after the palette test 10.6, the warning test 10.2, the props test 10.1,
  the upright test 11.5, the night test 11.7; after all six, 21.3. So the reduced-motion test. After each of that test's twelve parts alone
  (`-t`), the frame test took 9.8 to 11.3 s: no one part does it. A probe that kept a heap as large as the reduced-motion test leaves (27.5 MB
  after a full collection, 84,519 objects) changed nothing (10.9 s). The walk is the play, the bot and the camera's rule; the reduced-motion
  test runs the same play and bot along every route among its drawing through stand-in canvases: what the two share had been through all of
  it, as order 45 found for the upright test. **Mended at its root, in the tests only**: the walk is a module of its own
  (`game/framewalk.ts`), a level to a worker (`game/frame.worker.ts`), four side by side, the costliest first; the test asks each level's
  result and holds the same things, each planted fault failing as before (`PLANT=stay`, `pop`, `edge`, `unfit`, `wrap`, `push`, `over`,
  `card`). Now: 9.0 s alone, 8.8 s after the reduced-motion test (it was 19.4), 10.0 s in the suite (it was 18.7, 7.7 more than alone).
- **The reduced-motion test** (`render/reduced.test.ts`): 46.3 s alone on a quiet Pi, 45.2 and 47.3 s in two suite runs on the branch,
  46.8 in origin/main's (no slower than alone beyond its run-to-run spread of a second or two). Paired: after the palette test 49.7 s (3.4 more), after the warning test 47.4 (1.0 more), after both 51.4.
  Both draw every level through stand-in canvases on the suite's thread, order 56's cause. Not mended: in the suite as it runs now the
  second is not there to take back, and moving those two walks into workers is no small change.

## Measures

| Measure | Result |
|---|---|
| Tests | `packages/pixelkit` 157 pass, `packages/maze` 269 pass, `apps/landing` 18 pass, `apps/viking` 587 pass (origin/main 581: the encore on the frame test's walk, the cards' test, three of the talk panel's, the far rule upright); 0 fail anywhere |
| The new tests shown to fail | `PLANT=stay` (the talk panel by the rule before: "844x390@3 en, step 1075 ... over him" and seven more); `PLANT=over` (order 61's wrap: 48 faults, links 35 px tall); `PLANT=card` (a card at 22 %: 18 faults); warning-red roofs planted in Ekeberg's fjord (the upright far rule fails, the wide one passes); the resting rule on origin/main's placements (15 findings, `work/rest-planted.txt`); every planted fault the frame test had still fails after its walk moved into workers, each run again: `pop` ("360x640@3, step 1273: tree 30 goes at x 75"), `edge`, `unfit` ("360x640@3, sign 1, -27 from it: ... off the side (6 to 375)"), `wrap`, `push` |
| tsc | Exit 0 inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root with the workspace's own TypeScript (`apps/viking/node_modules/.bin/tsc -p <each>`) |
| `bun run build` | Exit 0 at the root |
| First script | 56,047 bytes by GNU gzip (`gzip -c <file>`; origin/main 56,054: 7 fewer, the chunks' hashed names; raw 138,580 as before). Under 60 kB and under 56,054 + 200. Nothing of order 65 is in it |
| Files that grew (gzipped, GNU gzip from a pipe; raw in brackets) | the encore's file 21,187 to 21,706 (+519; +1,022: `panelPlaces`, `placePanel`, where he is); the map's look 9,475 to 9,591 (+116; +219: `KART_PIECES`, read only by the figures tool, kept because the page imports the module whole); feel's file 62,692 to 62,703 (+11; +53: `clearOf` reads a flag); the viking page's stylesheet 4,977 to 4,998 (+21; +70) and the maze's own page's 2,243 to 2,265 (+22; +57): the help line under a card. Every other file within 5 bytes (its imports' hashed names), raw the same |
| The viking suite's time | Alone, in turn, the same hour (01:47 to 02:03): the branch 247.29 and 246.00 s, origin/main 255.88 and 254.82 s; 587 tests and 581, 0 fail; on the means 8.7 s less (the order allows 5 more). A third run of each with per-file times (JUnit): the branch 245.27 s, origin/main 251.81 s. By file (`timing/suite-*-2.xml`): the frame test 18.44 to 9.98 s (its walk in workers, the encore's walk and the cards' test with it), the upright test 9.82 to 10.21 (the far rule upright, +0.4), the answers test 4.53 to 4.37 (the resting rule's three kinds more cost nothing seen), the talk test 0.41 (its three new cases a few milliseconds), the warning test the same within run to run (its far rule moved, not changed); every other file within its run-to-run spread (the reach searches 104.5 and 107.4, the reduced-motion test 46.8 and 47.3) |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh` against the references on disk, from this branch's root build served on 5180; nothing in `packages/pixelkit` or `apps/landing` touched) |
| Sloppy run files | Seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main's archive and the branch: the 17 files' md5 sums the same (`sloppy/{main,wip}/md5.txt`; the first twelve of each the same as order 57 listed: Langkaia `dd2406a1c3c0`, Akershus `49f3e97eed34`, Rådhuset `cff8003d1f27`, Slottet `0a1e506dd82b`, Holmenkollen `18922a6cdd8b`, Akerselva `40b9c2ab91b0`, Nordmarka `58bfcf501657`, Stortinget `d327a7905945`, Ekeberg `0de3bcfdf03a`, Gamle Oslo `ec4e38c6dea5`, Bygdøy `452e8abd9652`, Vigelandsparken `ac65016a97f9`, Korketrekkeren `90ecd44e4ead`, Østensjøvannet `7bb99e49f57b`, Bjørvika `1fdbdf511c68`, Gamlebyen `54db73ff6304`, the encore `112b3fb514ab`) |
| The maze's runs | `packages/maze/tools/runs.ts` on both checkouts: every level, both speeds, both ways, 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's ghosts replayed on the branch, each ends in its finish (`runs/`) |
| Words (order 60's census, the encore) | Origin/main 6 frames with the panel over him, the branch 1 (no place clear of him: he is drawn over it, item 1); no other fault in either |
| Lars's addresses | `tools/links.ts` against this branch's build: 87 of 87 came up as named (86 and the encore's new one); `--form`: 87 addresses, no fault |
| Cost a frame | `tools/glance/perf.ts` at nine places (the encore at steps 1076, 1081 and 1110, Akershus's cannon, Ekeberg's ring, Bjørvika's fence, Slottet by two checkpoints, the map), 390 x 844 and 844 x 390, both builds: the same rectangles, colours and copies at every place (`work/perf-compare.txt`); the panel is drawn on the words' canvas, which no rectangle count includes, and it is the same few shapes wherever it stands |
| Pictures of every level against origin/main | LEVELS.html's 23 from both builds (`levels-main/`, `levels-wip/`): 22 byte-identical, `15-bjorvika` differs where the gull stands (1174 to 1206, 484 to 500 at 1280 x 800) and is retaken (`tools/pictures.ts`), its words true. The other changes drawn are where each moved thing stands: Akershus's outer wall by the cannon, Ekeberg's ring, Slottet's crowd by a checkpoint while he passes (`shots/rest/`), the encore's panel on its side while a line is up (`shots/encore/`), the mound's help line while a card is up (`shots/help/`) |
| LEVELS.html | One picture retaken (`15-bjorvika`, the gull a pixel along); its words name nothing else this order changed |
| The page of every figure | 189 files from the branch, 183 from origin/main: none changed, six new (item 3) |
| Reduced motion | Nothing new moves: the help line is hidden or shown, the panel's one move is a jump of its place (with reduced motion it appears where it stands, as before: `slid` is all in), the birds rest where they rest; `render/reduced.test.ts` passes |

## What only a person can judge, as a list for Lars

- The encore on a phone on its side: when you jump up into Loki's words, the faces and the words step aside once (to the left or right
  end of the room under the bar, sometimes with Loki's face alone); better than being drawn over the words, or a distraction? Seen only
  in stills and in the test's walk, never at speed.
- In the mound with the level list open before your first move: the help line gone while the list is up, back when it closes; is anything
  missed?
- Ekeberg's blackbird now sits on the steel ring's plinth by the ring's foot (on a phone the sign's board hid it inside the ring): still
  the park's blackbird by its sculpture?
- Slottet's crowd no longer lifts its flags right by the checkpoints' flags: is the cheering still felt there, and does a checkpoint's own
  flag read better for it?
- None of it has been seen at speed or on a real phone; the census and the tests are headless Firefox's and the Pi's widest font.

## Departures, doubts, found and not fixed

- **Departures**: the panel's places at a room's left and right ends are new (order 47 tried only the room's middle): "the other clear place"
  of the order, read with order 60's rule for bubbles (beside him on the side with room, else the other); without them, on its side there
  is no other room and nothing would have changed. Where a place is chosen for him its portraits may be 48 pixels or Loki's alone. The
  resting rule for a sign's board is "nothing behind it", not a tile: a bird beside or under a board reads as a bird by a sign (order 63
  said so of Langkaia's gull), where a bird behind it is hidden; a flag and a cannon are held at a tile as a coin is. The frame test's walk
  moved into workers, and the encore joined it (the order asked for the panel's test on a walk already made; the encore had none, and now
  passes every check the walk holds). "The mound's map cards" of item 3 read as the mound's own pieces of order 57 (cards are the
  stylesheets' panels, not drawn); the torch's flame has no sheet. Order 43's far rule moved into `render/farrule.ts`, word for word, so two
  tests share it; `lengthOf` in the bar's model reads `*` and `/` (the opening card's width on a short screen).
- **Doubts**: the card's model cannot see a card's words, so it places the buttons' row where a card scrolled to its end shows it; the census
  holds the rest. A board's width is measured in DejaVu Sans Bold at a phone's scale, the widest: on a phone with its own font a board is a
  little narrower, so the rule is a little stricter than a phone needs. Ekeberg's blackbird on a phone now stands a few pixels right of the
  board's corner: seen, but near it. The planted fault for Ekeberg's fjord was warning-red roofs (an ochre cabin, order 46's first try,
  stayed 10 or more off every role after the haze in both tests). The reduced-motion test's own second in company was not there in the
  suite runs measured (45.2 and 47.3 s in the suite, 46.3 alone); paired with the palette test it is 3.4 s slower, with the warning test 1.0.
- **Found and not fixed**: on a phone on its side at 667 x 375 with a notch, in English, where he stands on the stage's roof in the room's
  middle, no place is clear of him and he is drawn over the panel's words (the census's one frame left; the rule says so). The palette and
  warning tests still draw every level through stand-in canvases on the suite's thread (order 56's cause of the reduced-motion test's second):
  moving them into workers is no small change. The map's look file is 116 bytes larger gzipped for `KART_PIECES`, which only the figures
  tool reads (a dynamically imported module keeps every export).
- **Not done**: nothing a person must see was seen at speed or on a real phone; sound not heard; no real notch.
