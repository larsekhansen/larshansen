# Order 66: the quiet places: what was done

Built on branch `quiet-places` from `origin/main` at `2031e06` (order 65 merged) on 6 December 2026. Lars has not played; nothing was
retuned: no route, box, speed, timing, heart, coin, door, enemy placement or behaviour, no word (`game/story.ts` and every words file
untouched; the fault kept in `game/faults.test.ts` kept). What changed: four answers drawn in four levels (five birds new to the props
kit), the kit's birds placed by their own size, a module that counts each level's quietest stretch and a test that holds it, the docs.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o66/`: `shots/handback/` (each thing before
and after, at four times and in place), `shots/look/` (item 1's pictures), `shots/inplace/` and `shots/grefsen/` (pages of addresses as
a phone opens them, both builds), `strips/` (`main/`, `wip/`: every new answer's strip by day, with reduced motion and under its own
sky), `walk/`, `figures/` and `figures-main/`, `drafts/` (the letter maps drafted large), `sloppy/`, `runs/`, `work/` (the counts, logs,
the planted faults' output), `docs/` (the pages of addresses), `bin/` (the scratch scripts, listed in `before.md` and
`handbook/resources.md`), `main/` (origin/main unpacked, built and served on 5186; this branch's build on 5184).

## Item by item

| Item | Done? |
|---|---|
| 1. Count first | Done: `before.md`, every level and the encore, each answer and where the route first meets it, the quietest stretch in columns and seconds (at a walking pace and on the route), three ways (at the street, with play, with weather) and on the screen; ranked |
| 2. Fill the quietest | Done for the four of the top eight where an answer of the place fits and reads: Korketrekkeren, Akershus, Langkaia, Bygdøy. Kept, with why: Vigelandsparken, Rådhuset, Nordmarka, Bjørvika (the top eight's other four), Stortinget (asked by name). Østensjøvannet and Gamlebyen not in the top eight by the count (below) |
| 3. Akerselva's Grefsenkollen | Looked at in place at both sizes; it reads as a wooded hill where it shows and is kept, with why (below) |
| 4. Held by the suite | Done: every new answer is held by the answers test as every answer is (it fires on its cause and stops, a run with it is a run without it, its colours, where it rests) and by the reduced-motion test's part 8; the quietest stretch of every level is a number in the answers test that may not grow, shown to fail when an answer is taken out |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, for-lars: three lines), DESIGN, ADR 0051 amended (and its line in the index), `before.md`, this file. LEVELS.html's pictures: none changed (all 23 retaken from this branch's build, byte-identical) |

## 1. Count first

`before.md` has the table and how it was counted: `apps/viking/src/alive/quiet.ts` (order 54's census made into a module the suite can
run, with every enemy, sheep, troll, boss and thing thrown along the route and the level's own snow counted as alive). Each level's
quietest stretch, ranked: Korketrekkeren 40 columns (the steep bit, the gap and the landing), Akershus 25 (the harbour between the
battery's piers), Langkaia 23 (the quay under the Opera), Vigelandsparken 18 (the plateau's steps), Rådhuset 14 (the passage through the
tower), Nordmarka, Bygdøy and Bjørvika 12 (the forest floor before the clearing, the museum's yard, a floor of the site); then Ekeberg and
Østensjøvannet 11, Slottet and Gamlebyen 10, Stortinget 8, Akerselva 6, the encore 4; Holmenkollen and Gamle Oslo 0 (their skies snow).
On the screen nothing is quiet for long anywhere (22 columns at Korketrekkeren's gap, 7 or fewer elsewhere).

What the roadmap knew, against it: **Østensjøvannet's island** (37 columns) is still 37 at the street, but with what moves of play
counted it is not quiet: three nesting gulls dive from their rocks and a coot walks there; its quiet part is 11 columns at its east end,
where the bench and its flag stand (ninth). **Bygdøy** (seventh) is in. **Gamlebyen**'s quietest is 10 columns at its start, between two
lamps before the stones rise (twelfth). **Stortinget**'s is 8, its ticket hall (thirteenth).

## 2. Fill the quietest

The order's top six to eight were taken as the table's rows, a level each (the order's table is a row a level): the top eight. Four take
an answer; four are kept. Every answer is from the props kit's kinds (`alive/answers.ts`: a flock of birds, water birds that paddle), in
the level's own file (Langkaia's in feel's file, `alive/langkaiaanswers.ts`); every bird is new and of no kind the invaders glam anywhere
(no likeness of a pigeon, gull, crow, owl, magpie, duck, goose, swan or coot, which are enemies' looks somewhere).

| Level, stretch | What answers him now | How it reads; why it is of the place | Quietest stretch after |
|---|---|---|---|
| Korketrekkeren, 157 to 196 (40) | **A dipper on the old bridge's far stump** at the gap (`DIPPER`, 7 x 5: near-black, a dark brown head, a white bib, its tail cocked; it bobs where it sits), facing the gap; set off 112 pixels before he reaches it, while the sledge is on the steep bit, it flies up and ahead, and he jumps the gap under it; back once he has long gone. First met 32.8 s in, at column 175 | the country's own bird (fossekall), of fast streams, kept through the winter: the stream is under the gap where the old bridge is gone, and dippers sit on a bridge's stones. A flock's usual 48 pixels would have let the sledge (two pixels a step) catch it, flying into him | 33 (106 to 138: the low branches, where no answer may stand two tiles from a branch that hurts); the gap's stretch is 24 (157 to 180) and 14 (183 to 196) |
| Akershus, 165 to 189 (25) | **An eider drake and duck between the battery's two piers** (`EIDER_DRAKE`, `EIDER_DUCK`, swimmers 11 x 6: the drake white over a black belly, a black cap, a dull green nape, the long sloping bill; the duck brown, barred), on the harbour a little under the piers' caps; as he comes over them in the cannon's shot they paddle off away from him with a wake of the water's light, never as far as a pier, and back once he has long gone. First met 32.4 s in, at column 172 | the fjord's own duck round the fortress and the islands (ærfugl). The water seen there is the far fjord's plane, whose line rises with the camera: at the caps' level the far shore came within six pixels of them at the shot's highest (`strips/`), twelve pixels lower it stays well above them | 24 (235 to 258: the keep's top) |
| Langkaia, 14 to 36 (23) | **Two white wagtails on the quay** (`WAGTAIL`, 9 x 4: slim and grey, a black crown and bib round a white face, its long black tail wagged): one short of the post of the sign "The Opera", one in front of Runesmia's right-hand corner by the crates; each flies off along the quay ahead of him as he comes to it, and is back once he has long gone. First met 2.0 and 3.7 s in | the bird that runs ahead along a quay's edge (linerle), between the gulls on the bollards at 13 and 40. Wholly in feel's file, as Langkaia's gulls are: the first script's level's own file untouched | 13 (168 to 180: the quay by the bench past the pontoons) |
| Bygdøy, 232 to 243 (12) | **Two fieldfares on the yard's grass** past the last storehouse, short of the museum's stepped gable and its flag (`FIELDFARE`, 8 x 5: a grey head and rump, a brown back, a black tail, a buff breast speckled dark over a pale belly, upright as a thrush stands); they lift off as he comes out from under the storehouse. First met 72.9 s in, at column 233 | the farmyard's and the lawn's thrush (gråtrost), by a storehouse on stilts. The order's idea for Bygdøy was a wagtail on the boathouse slip: the count put Bygdøy's quiet in the yard, not at the slip, and the wagtail went to the quay it fits best (two of one bird in two places would not be "nowhere else") | 11 (66 to 76: the beach's end into Fram's hall) |

Each answer's strips (thirteen frames, every sixth step, from 18 steps before the route sets it off, at four times; by day, with reduced
motion and under the level's own sky where it is not the day's: Korketrekkeren's evening, Langkaia's evening) are in `strips/wip/` with
origin/main's of the same places in `strips/main/`, before over after in `shots/handback/*-strip-*-x4.png`; each in place as a phone
opens it (`tools/links.ts`, a pixel ratio of 3, the pad up) at 390 x 844 and 844 x 390, by day and under its own sky, as it sits and as it
goes, before beside after in `shots/handback/*-inplace-*.png` (`shots/inplace/{main,wip}-{390x844,844x390}/`; `shots/handback/ip-390-day.png`
crops what differs at three times). In every pair the pictures differ only where the new birds are. The four new figure sheets at four
times: `shots/handback/new-sheets.png`.

**The rules, and how each is held** (`alive/answers.test.ts`, which walks every answer of every level, and `render/reduced.test.ts` part 8):
- **Harmless, never a warning's or a coin's colour, never to stomp, take, stand on or go through**: every new colour is 10 or more off
  every role by day and off the warning red, the paint and what he takes under the level's own sky (Langkaia, which follows the clock,
  under every sky), 8 or more off every neon. Mended by that test on the way: the dipper's lit head was 9.9 from a skilling's copper at
  evening (darkened), the wagtail's whites 9.3 and 9.5 from a coin's glint at night and its grey 7.0 from his helmet by day (cooled and
  lightened), the fieldfare's greys 6.9 and 7.8 from his helmet and its buff 9.9 from his skin (passing only because Bygdøy paints those
  colours itself; moved off them anyway). The birds are unoutlined and fly or paddle away from him.
- **Resting by the resting rule**: each bird a tile or more from every coin, thing to take, door's and bench's mark, enemy where it
  starts, checkpoint's flag and cannon, and nothing of it behind a sign's board ("where it rests", passing for all of them; the nearest,
  perched: the dipper 22.1 pixels from the coin over the gap, the eiders 34.5 and 45.4 from the cannons, the wagtails 35.0 from a coin and
  23.0 from Runesmia's door, the fieldfares 40.4 and 55.1 from the gable's flag).
- **By drawing only**: no box, no sound, nothing in the run files; each reads the play (`stepAnswers`) and never writes it ("a run of
  each level's route with every answer stepped and drawn plays as a run without them"; no random number drawn); the sloppy player's run
  files byte-identical (below).
- **Still with reduced motion**: a flock drawn once in the air and then gone, water birds off at once and back at once (the kit's kinds,
  held by part 8 of the reduced-motion test, which stages every answer of every level).
- **Drawn to the grain**: per-pixel letter maps in their own ramps, lit from the top left; copies of pieces painted once (a perched bird,
  a swimmer) and a wake of two rectangles a moving swimmer. Cost a frame below.

**Kept, with why** (the top eight's other four, and Stortinget, asked by name):
- **Vigelandsparken's plateau steps** (206 to 223): a skilling on every step and the ring-throwers over them; a bird there would stand by
  a coin or under a throw, and the statues' park has its petals and sparrows.
- **Rådhuset's passage through the tower** (161 to 174): a passage two tiles tall inside the tower, where nothing could fly off; the roof
  past it holds the checkpoint's flag, a sign and the bench, and the bells ring under him just beyond.
- **Nordmarka's forest floor before the clearing** (154 to 165): in the dark only his lamp shows what is there (the bog's rings, too small
  there, were taken out in order 55); its owls are the invaders' (two along its route), so no owl; the ferns at the trees' feet either side
  answer him under the lamp. Bilberry sprigs were thought of: two or three pixels tall in the dark, they would not be seen.
- **Bjørvika's floor** (87 to 98): nothing of the place fits that the site's own life (the hooks, the sheets, the welder, the gusts) and
  its gull on the fence do not already give; a tarpaulin or a chain barrier would be read as the site's moving ledges or a warning.
- **Stortinget's ticket hall** (4 to 11), again: its pigeons are glammed (a plain one would be their likeness), the station is under
  the ground, and a small thing on its pale tiles does not read (order 56's newspaper page did not).
- Not in the top eight by the count: Ekeberg (11, the viewpoint's deck), Østensjøvannet (11, the island's east end by the bench and its
  flag: a great crested grebe was its idea, but the water it would sit on lies past the island, alive already, and would not shorten the
  stretch), Slottet (10, the palace's front), Gamlebyen (10, its start between two lamps, where the stones rise next; a cat would share
  a kind with Gamle Oslo's glammed cats, and ivy on its dark stone at night would not be seen).

## 3. Akerselva's Grefsenkollen at the start

Looked at as a phone opens the start and the first 420 steps, at 390 x 844 and 844 x 390 (`docs/grefsen.md`, `shots/grefsen/main-*/`,
`shots/handback/grefsen-*.png`, `g-zoom*.png` at twice). At the very start, at both sizes, the T-bane's glass hall and the bank's trees
stand in front of it (order 58's note). From the footbridge on, on its side, it shows to the right behind the dam house as a hazed hill
wooded to its top: its clumps of trees in darker strokes down its face, its lit left flank, its crown of trees against the sky, in the far
layer's tones under the haze (order 44's method, `farPiece`). Upright the far view is a strip at the horizon and the dam house and the trees
hide most of it. It does not read as a flat shape beside order 44's far pieces, and nothing in it competes with the route: **kept**, as
order 58 left it. Moving it to where the hall does not hide it would be a change to where order 44 put it (up the river from Nydalen,
where the walk starts), not asked; order 43's far rule holds (the warning test's walk and, upright, `render/farrule.ts` on the upright frames).

## 4. Held by the suite

- **Every new answer** is walked by `alive/answers.test.ts` as every answer is (it fires on its cause and not before, stops once he has
  gone, draws as at rest after; a run with it is a run without it, step for step; its colours; where it rests) and by
  `render/reduced.test.ts` part 8 (still, or a single change).
- **The quietest-stretch count** joins the answers test: "no level's quietest stretch is longer than it is held" (`QUIET`, a number a
  level and the encore, each with why it is what it is). It counts in two workers (`alive/quiet.worker.ts`; drawn on the suite's thread a
  whole-level walk leaves the files after it slower, orders 56 and 65); a level whose own sky snows is alive all along and not drawn.
  **Shown to fail** (`work/planted-dipper.txt`), each put back: the dipper taken out, "korketrekkeren: its quietest stretch is 40 columns
  (157 to 196), held at 33"; Langkaia's wagtails taken out, "langkaia: its quietest stretch is 23 columns (14 to 36), held at 13".
- **The kit's birds placed by their own size**: the resting test reads each bird's own box (`ox`, `oy`), so a bird of another shape is
  held where it is drawn.

## Measures

| Measure | Result |
|---|---|
| Tests | `packages/pixelkit` 157 pass, `packages/maze` 269 pass, `apps/landing` 18 pass, `apps/viking` 588 pass (origin/main 587: the quietest-stretch test is new); 0 fail anywhere |
| The new test shown to fail | the dipper taken out: "korketrekkeren: its quietest stretch is 40 columns (157 to 196), held at 33"; Langkaia's wagtails taken out: "langkaia: its quietest stretch is 23 columns (14 to 36), held at 13" (`work/planted-dipper.txt`); each put back. The colour test, the resting test and the reduced-motion test's part 8 walk the new answers as every answer, and the colour test failed first on four new colours (above), mended by drawing |
| tsc | Exit 0 inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root with the workspace's own TypeScript (`apps/viking/node_modules/.bin/tsc -p <each>`) |
| `bun run build` | Exit 0 at the root |
| First script | 56,050 bytes by GNU gzip (`gzip -c <file>`; origin/main 56,047: 3 more, the chunks' hashed names; raw 138,580 as before). Under 60 kB and under 56,047 + 200. Nothing of order 66 is in it (the count is for tests only; the birds are in feel's file and the levels' own) |
| Files that grew (gzipped by GNU gzip; raw in brackets) | feel's file 62,720 to 63,607 (+887; +1,955: the five birds, the birds placed by their own size, Langkaia's wagtails); Akershus's 8,473 to 8,565 (+92; +173: its eiders); Bygdøy's 12,934 to 12,996 (+62; +102: its fieldfares); Korketrekkeren's 9,004 to 9,061 (+57; +115: its dipper). Every other file within 5 bytes (its imports' hashed names) |
| The viking suite's time | Alone, in turn, the same hour (07:37 to 07:53): the branch 244.55 and 249.95 s, origin/main 246.87 and 246.42 s; 588 tests and 587, 0 fail; on the means 0.6 s more (the order allows 5). The new test alone (its file filtered to it) 4.6 s, its count in two workers |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh` against the references on disk, from this branch's root build served on 5180; nothing in `packages/pixelkit` or `apps/landing` touched) |
| Sloppy run files | Seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main's archive and the branch: the 17 files' md5 sums the same (`sloppy/{main,wip}/md5.txt`; the same as order 65 listed: Langkaia `dd2406a1c3c0`, Akershus `49f3e97eed34`, Rådhuset `cff8003d1f27`, Slottet `0a1e506dd82b`, Holmenkollen `18922a6cdd8b`, Akerselva `40b9c2ab91b0`, Nordmarka `58bfcf501657`, Stortinget `d327a7905945`, Ekeberg `0de3bcfdf03a`, Gamle Oslo `ec4e38c6dea5`, Bygdøy `452e8abd9652`, Vigelandsparken `ac65016a97f9`, Korketrekkeren `90ecd44e4ead`, Østensjøvannet `7bb99e49f57b`, Bjørvika `1fdbdf511c68`, Gamlebyen `54db73ff6304`, the encore `112b3fb514ab`) |
| The maze's runs | `packages/maze/tools/runs.ts` on both checkouts: every level, both speeds, both ways, 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish (`runs/`) |
| Lars's addresses | `tools/links.ts` against this branch's build: 87 of 87 came up as named; `--form`: 87 addresses, no fault (no address added or changed: three lines added to the "Look at" lines of Langkaia, Akershus, Bygdøy and Korketrekkeren; its ten things ten) |
| Cost a frame | `tools/glance/perf.ts` at each new answer's place as it sits and as it goes (sixteen places: by day, and under the evening at Korketrekkeren and Langkaia), 390 x 844 and 844 x 390, both builds (`work/perf-compare.txt`): rectangles the same at every place but Akershus as the eiders paddle off (+4: their two wakes); copies +1 or +2 (the birds, each a copy of a piece). The order allows +20 |
| Pictures of every level against origin/main | The walk (every level every 22 columns at 390 x 844 by day, order 55's list, and Korketrekkeren's and Langkaia's under their evening), both builds (`walk/`, `work/walkdiff.txt`): 212 pictures, 204 byte-identical, the 8 that differ each where a new bird stands: Akershus column 176 (the eiders), Bygdøy 242 (the fieldfares), Korketrekkeren 176 by day and at evening (the dipper), Langkaia 0 and 22 by day and at evening (the wagtails). Every level whose birds the kit's change to their placing touches (Akershus, Rådhuset, Slottet, Akerselva, Ekeberg, Vigelandsparken, Korketrekkeren, Bjørvika, Langkaia, Bygdøy) byte-identical but for the new birds |
| LEVELS.html | All 23 pictures retaken from this branch's build (`tools/pictures.ts`): byte-identical to those committed; none changed. The FACTS block unchanged (no level's geometry changed) |
| The page of every figure | 193 files from the branch, 189 from origin/main: four new (`answer-dipper`, `answer-white wagtail`, `answer-fieldfare`, `answer-eider drake`, each in `figures.json` with its names in both languages, its level and its states), none changed (`figures/`, `figures-main/`) |
| Reduced motion | Nothing new moves: the new birds are a flock (drawn once in the air, then gone, back long after) and water birds (off at once, back at once); `render/reduced.test.ts` part 8 passes with them (`strips/*/reduced/`) |

## What only a person can judge, as a list for Lars

- Korketrekkeren: the dipper on the old bridge's stump at the gap, a little dark bird with a white bib: seen at the sledge's speed? Does
  it read as flying up ahead of the sledge, or as something he should have hit?
- Akershus: the eiders on the harbour between the cannon piers: ducks on the water below him as he is shot over, or ducks floating in the
  air? (The water there is the far fjord's, which rises with the camera.)
- Langkaia: two wagtails on the quay under the Opera: wagtails (a slim bird with a long tail), or specks? The first level now has four
  birds of its own on the quay (two gulls, two wagtails): too many?
- Bygdøy: two fieldfares on the grass of the yard: thrushes, or two of the sparrows met elsewhere?
- None of it makes a sound; none of it has been seen at speed or on a real phone; the motion only in stepped strips.

## Departures, doubts, found and not fixed

- **Four answers, not six to eight.** The top eight were taken as the order says; four take an answer that fits and reads, and four are
  kept with why, as the order allows ("if a change does not read better ... keep the old and say so"). Østensjøvannet, Gamlebyen and
  Stortinget, named in the order, are ninth, twelfth and thirteenth by the count (Stortinget looked at again and left with none).
- **The count adds what the order lists and order 54's census did not** (enemies along the route, sheep, the troll and bosses, what is
  thrown, snow): so its numbers are not order 54 to 56's. `before.md` gives both side by side and says where they differ.
- **Langkaia has two wagtails, Bygdøy fieldfares**, where the order's ideas put a wagtail at Bygdøy's boathouse slip: Bygdøy's quiet is its
  yard, not its slip, by the count.
- **The kit's birds now have `ox` and `oy`** (where a frame's top left is from the feet); the old birds' are 3 and 4 as the drawing had
  them, and every picture of them is byte-identical (the walk, LEVELS.html's 23, the figures' sheets).
- **Akershus's eiders sit on the far fjord's plane**, which rises with the camera, not on the street's water (fifteen tiles below the
  cannons, off the screen there). Placed twelve pixels under the piers' caps, the far shore's line stays above them through the cannon
  shots the route takes; a player who leans on a shot moves its height only a little. Said as a doubt.
- **The quietest stretch the test holds is each level's longest**: an answer in the longest stretch lowers the number to the next one, so
  Akershus went from 25 only to 24 (its keep's top) and Korketrekkeren from 40 to 33 (the low branches, where nothing may answer).
- **Found and not fixed**: the reduced-motion test and the palette and warning tests still draw on the suite's thread (orders 56 and 65);
  the new count is in workers. Nothing else found.
- **Not done**: nothing seen at speed or on a real phone; no sound; LEVELS.html and the page of every figure not republished (their
  pictures: none of LEVELS.html's changed; four figure sheets are new).
