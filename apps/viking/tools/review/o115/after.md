# Order 115: no rough edges, after

Branch `edges`, from origin/main 89e8ee9 (order 114 merged), the order its first commit (d794faf); not pushed. What was built, measured
and looked at, in the order's hand-back shape. Scratch: `~/.cache/claude-scratch-larshansen/o115/` (`bin/`, `work/`, `shots/`, `look/`).
Item 0's table is `before.md`. No rule changed, so **no ADR**: every change is drawing, the camera while the game is held, or the bar's
stylesheet; ADRs 0065, 0067 and 0077 stand as written (their numbers are named below where they move).

## 1. Each item

1. **Item 0: done** (`before.md`): ten of the eleven issue items still held, #164 partly (its outline's rim only); none mended.
2. **Item 1, the moments (#266): done.**
   - *A beat cut short*: the press still ends the hold at once (as before: `moments.test.ts`' "a press is never lost" unchanged); the
     camera cuts to the flag under all the dark, and the dark lifts over the beat's own last steps (8, 6 with reduced motion) as he
     plays; cut short after the cut, its lift goes on from where it was. Not under Game over's card. `lift` and `shade()` in
     `alive/moments.ts`. Chosen over holding a few steps more to darken first: the order says the press still cuts the wait.
   - *The "!" over a boss*: it goes by the entrance's own clock while held (`heldAlertAge` in `render/feel.ts`, `entering()` in
     moments): it springs up and swells twice in the first 24 held steps, while the camera shows the boss (36), stands full through the
     rest of the hold under the plate, and after it stands its last 16 steps in play, never swelling again. Chosen over a slow pulse:
     the plate and the camera move by the held clock too, and its swell is what says "it has seen you"; a pulse through a whole second
     would be a second moving thing over a held world. Still with reduced motion (full, as every "!" then).
   - *The troll's boulder on its side*: held at its entrance and in view, a boss whose drawing is near the edge is given `DRAWN` (10: its
     drawing's 2 and a boss's own room, `ROOM.boss`) art px past its body, as far as keeps his middle 6 px in (`drawnX` in
     `alive/arena.ts`). Measured on the iPhone on its side (`shots/after2-iphone-side/`, `look/a2-trollside.png`, `look/a3-trollside.png`):
     the boulder's rim 2 CSS px clear of the edge at frame 30 and 8 at 59 (before: cut by the edge at 30, touching it at 59); the troll's
     eyes 10 CSS px further in than before at both. While the camera pans in (frame 12) the boulder still comes in from the edge, as
     before. In play the fight's framing as before.
   - *The plough upright*: after the boss is shown, the camera's middle goes back on a path eased in and out over the held steps left
     but 4, the focus put where the kit's ease brings the camera onto that path each frame (`settleX` in `alive/arena.ts`, from feel's
     `framing`): it is on his framing, still, for the hold's last 4 steps. The hold is 60 steps as before; no frame moves the view more
     than the showing's own fastest frame (the test).
3. **Item 3, the track rat's tell (#168): done.** Its snout comes up over the cover with its whiskers (six rows of its rising frame, five
   as it sniffs, where it was four and three), outlined as the rat is (its role's colours, ADR 0039); its stones stay kicked up the whole
   tell, jumping a pixel with motion, where they blinked off every other fifth of a second. The tell starts and lasts as before (its
   `RIPPLE`, 60 steps), the rat's box is as it was. `tells.test.ts`: its least change 11 to 32 pixels with motion, 18 to 33 with reduced
   motion (the salmon's water 16, the Angry Boy 18, a lily pad 24, the heron 20); held there to 24.
4. **Item 2, the bar (#286): done.**
   - *A count's tick* swells the skilling and the gold from their left edge (`transform-origin: left center`): their left edge never
     moves, so never over the lives' digit; the right edge reaches 19 px further, and the pause or the sound is 58 px or more away.
   - *The site's links over a card upright*: the runes take no press (`.runes { pointer-events: none }`: they are a picture,
     `role="img"`, as their ticks have been since order 62), so the bottom of each 56 px target over their slots answers the link.
   - *The empty rune's glyph*: `#636a8c`, 3.37 to 1 on its well (2.06); the taken rune is still a gold tile with the ink rune
     (6.3 to 1 off the well), the empty one a dark well with a grey-blue rune.
   - *The phone's map*: the site's links are no longer `display: none` there but folded out of sight as `.sr-only` words are (clipped
     to nothing, absolutely placed, so the bar's height and rows are as they were): a screen reader finds them under their name
     "Destinations". A keyboard's focus in them shows them in a strip under the bar. In a level they are folded as since order 21.
5. **Item 4, the salmon and the row break (#164, #145): partly.**
   - *The diving salmon: done.* A stomped jumper going under (its natural self after the hit's two steps) is drawn with the view clipped
     at the water's top round its outlined drawing (`drawBreak` in `alive/death.ts`), so its rim, two pixels, no longer shows under the
     water. `motion.test.ts` stands in the page's outline (a rim two pixels round) and a context that honours a clip: its lowest row 96
     at a water top of 96 (98 without the clip, shown on the old drawing).
   - *The run's row break upright: not done, kept, and why.* The break is an empty flex line between the runes' row and the counts' row
     (`.run::before`, under 480 px), a row gap each side. Closing it to one gap makes the bar 6 px shorter in every level upright: order
     62 measured what that moves (`o62/after.md`: all 34 pictures differ, the hearts, clock and pause 6 px up, the tall sky drawn from the
     bar's foot, the camera's top, the words under the bar and the place's plate), and the bar's model holds its heights (85 in a level,
     79 with line 2's runes; `render/barmodel.ts`, `levels/kart.test.ts`' `HELD_FOLDED`) and the frame walk reads it. The 12 px also keep
     the ring round the rune he is at (2 px out, 2 px thick) 8 px clear of the hearts. A layout change across every upright picture is a
     round of its own, not a rough edge; it was last in this order's list and not reached with a measure of it.

## 2. Item 0's table

In `before.md`: #266 items 1 to 4 **still held**; #286 items 1 to 4 **still held**; #168 **still held**; #164 **partly** (its outline's rim
only); #145 **still held**. None already mended.

## 3. What each got, and the pictures

Before beside after (before above, after below, each at the size where it showed, 4x to 6x where small), under
`~/.cache/claude-scratch-larshansen/o115/look/` (`bin/pairs115.sh` from `shots/before-*` and `shots/after-*`; every one looked at):

| Item | Pair | What it shows |
|---|---|---|
| #266.1 | `pair-lost.png` (iPhone, frames 7, 8, 9, 10, 12 of a beat cut short at 8) | Before: the quay, then the flag in full light. After: the quay, then the flag all dark, lifting over 8 steps |
| #266.2 | `pair-bang.png` (upright, 4x), `pair-bang-side.png` (on its side) | Before: a 2 px red stub over the troll through the hold. After: springing at 3, swelling at 12, standing full at 30 and 59 |
| #266.3 | `pair-bang-side.png`; `look/a-trollside.png` Before: the boulder cut by the edge at frame 30, touching it at 59. After (6ecc14f, `shots/after2-iphone-side/`, `look/a2-trollside.png`): its rim 2 and 8 CSS px clear; the eyes 62 and 68 CSS px from the edge (52 and 58 before) |
| #266.4 | `pair-plough.png` (frames 50, 59, 60, 62) | Before: him about 5 CSS px from the left edge at 59 and 60, the camera still easing. After: him about 23 px in, the view the same at 59 and 60 |
| #286.1 | `pair-coin.png` (5x) | Before: the coin over the "3". After: the "3" clear, the coin swelling to its right |
| #286.3 | `pair-runes.png` (upright, 4x), `pair-runes-desk.png` | The empty runes a step brighter on their wells; the ringed one and the tiles as before |
| #164 | `pair-salmon.png` (6x, steps 10 and 14 of its dive) | Before: the outline's pale and dark rows under the water's top. After: cut at the water |
| #168 | `pair-tells-three.png` (desktop, 4x: the track rat, the salmon's water and the Angry Boy, each hidden or at rest and then at its tell); `pair-tells-desk.png` (5x), `pair-tells-phone.png` (steps 130, 150, 156) | Before: a snout of four rows (three on the second beat), the stones lit on one beat. After: its head and whiskers over the cover, the stones lit on both beats; the salmon's splash and the boy's wind-up as before |

Both languages: the only words these items show are the bosses' plates (as before; `shots/after-desk-nb/` in Norsk) and the bar's link
names (unchanged). The bar's numbers after (`work/probe-after-{360x640,390x844,844x390}.jsonl`, `bin/probe.ts`):

| Measure | Before (390 x 844) | After |
|---|---|---|
| The skilling's tick at 1.35: over the lives' box | 1.6 px over | 8 px clear (10 on its side); its right edge 48.9 px short of the pause (18.9 at 360 x 640, 264.7 on its side); the gold on the map 8 px clear |
| The site's links over a level's card and the opening card, share of each target answering | 81.7, 82.3, 81.8, 89.9 % (the rest the rune slots) | 97.3 to 98.2 % (98.2 at 360 x 640); the rest is only the target's last row and column of CSS pixels, whose middles lie past its box's fractional edge (69.3, 307.3): the probe's sampling, nothing else answers |
| The site's links on the phone's map in the accessibility tree | none (nav out) | all four, the nav "Destinations" in, at 360 x 640, 390 x 844 and 844 x 390 |
| The empty rune's glyph on its well | 2.06 to 1 | 3.37 to 1 (`contrast.test.ts`) |
| The track rat's tell (`tells.test.ts`, least change) | 11 px (18 reduced) | 32 px (33 reduced); held to 24 |

## 4. The measures

The chain `~/.cache/claude-scratch-larshansen/o115/bin/measures115.sh` (order 114's, its perf and glance steps out, the tells' pictures and
the bar's probe in; each step checks its input and tools first), its log `work/measures.log`; then `bin/after115.sh` (order 51's walk,
whose step in the chain found no `walk/` folder and drew nothing, and the last commit's build). On the code at e82251e (items 1 to 4),
and where said on 6ecc14f (`DRAWN` 10; a constant, read only while an entrance holds the game): the steps that read the checkout
(suites, proofs, mirrored walk, hear, run files) ran with it.

| Measure | Result |
|---|---|
| tsc | 0 lines in each app and package; the root's own check 144 lines, as at origin/main (order 114's chain measured the same) |
| Root build | exit 0; the first script **58,462 bytes** gzipped (origin/main 58,458: +4, the chunks' hashed names; at most 58,500) |
| The mirrored walk (`MIRROR=1 ... -t "pad does not hide"`) | 33 pass, 1 fail (Korketrekkeren), as order 114's |
| The viking suite after items 1 to 3 (d678636) | 1,108 pass, 0 fail |
| The viking suite, origin/main and branch (6ecc14f), one after the other (`timing/times.txt`) | origin/main 1,101 pass in 334.4 s; the branch 1,109 pass, 0 fail in 333.3 s (-1.1 s; at most +15); `REACH=classic` 1,109 pass, 0 fail in 342.4 s |
| Classic proofs (`classic-proofs.test.ts`) | 32 pass, 0 fail |
| The other packages and apps | landing 18, qr 23, maze 269, pixelkit 226 (and 226 with `REACH=classic`): 0 fail |
| `tools/hear.ts --check` | exit 0 |
| The front page's 28 pictures (`front/`) | 28 of 28 byte-identical to origin/main |
| Order 51's walk (380 frames: every level every 22 columns, by day and under its own sky, iPhone; builds of origin/main and e82251e) | 380 of 380 differ, every change inside the bar's rune and count rows (boxes (22, 10, 327, 32) and (22, 10, 327, 75)): in 326 only the empty runes' glyph colour (#454a66 to #636a8c, checked pixel by pixel); in 54 that and the skilling's tick caught mid-swell, the coin now clear of the lives' "3" (`look/walk-most.png`, Bjørvika at column 44, the most changed: 1,627 px). Nothing below the bar changed in any frame |
| The frame walk (`frame.test.ts`, every route upright and on its side) | passes, in the suite above |
| The 51 run files (17 levels by classic, snappy and snappy on its own routes; `fresh.ts`, 60 seeds, run from the checkout at 317fff3) | 51 of 51 byte-identical to order 114's (`work/runfiles.txt`) |
| The maze's runs and ghosts | the runs' text the same but the ghosts' path in its last line; the ghosts byte-identical (`07b7a1800948`) |
| Image, font or audio files in the change | none |
| `links.ts`, the whole list, one run (on the build at e82251e, the maze's and the front page's) | 285 of 285 addresses came up as named, exit 0, in 2,511 s; for-lars's five new ones among them |

## 5. Files

Under `~/.cache/claude-scratch-larshansen/o115/`: `bin/` (the chain `measures115.sh`, `after115.sh`, `item0.sh`, `probe.ts` and
`measure.js`, `pairs115.sh`, `row.py`, and order 114's tools copied with their paths), `work/` (the lists `item0.tsv`, `tells.tsv`,
`probe.tsv`; the logs; the probe's `probe-{before,after}-*.jsonl`), `shots/` (`before-*`, `after-*`, `after2-*`, `*-tells-*`), `look/`
(the pairs and crops), `walk/` (order 51's walk), `sloppy/` and `runs/` (the run files and the maze), `links/`, `front/`, `timing/`. The three to look at first:
`look/pair-lost.png`, `look/pair-plough.png`, `look/pair-tells-three.png`.

## 6. For Lars (only a person can judge)

- Whether the dark after a press reads as a quick blink to the flag or as a stall: 6 to 8 steps (100 to 133 ms) of it lifting while he can already
  move (for-lars #1 under "No rough edges").
- Whether the camera's way back at the plough's entrance reads smooth or hurried: eased in and out over 20 steps, then still 4.
- Whether the troll's boulder on its side now reads as inside the screen, with him 7 px nearer his edge while it is held.
- Whether the track rat's head and whiskers are seen in time on a phone (they are larger; the timing is the same).
- Whether the brighter empty runes still read as empty at a glance.
- With a screen reader on a phone's map: the site's links under "Destinations" (measured in the page's tree, not heard).

## 7. Undo

- The dark after a beat cut short: take out the `lift = ...` lines in `wait` (`alive/moments.ts`).
- The "!" at an entrance: `alert(1, 0, t)` and `alert(2, 0, t)` without `staged` (`render/feel.ts`).
- The boss's drawing in view at its entrance: `held` false in feel's `frameArena` call (or `DRAWN` 0) (`alive/arena.ts`).
- The camera back on him before the hold ends: take out the `settleX` block in feel's `framing`.
- The tick's origin: take out the `.coins, .goldcount { transform-origin }` rule (`styles.css`).
- The runes taking presses: take out `.runes { pointer-events: none }`.
- The empty rune's glyph: `fill: #454a66` in `.runes svg`.
- The map's links for a screen reader: `display: none` back for `body.touch.on-map:not(:has(.story)) .apps`, the clip and focus rules out.
- The track rat's tell: `RISING_BODY.slice(0, 4)` and `slice(1, 4)`, heights 4 and 3, and the stones' blink (`Math.floor(t / 5) % 2 &&`)
  back (`levels/stortinget.ts`); its `least` 10 in `tells.test.ts`.
- The salmon's outline: `clip` false in `drawBreak` (`alive/death.ts`).

## 8. Departures, doubts, found and not fixed

- Departure: #145 not done (kept, with why: item 4 above).
- Departure: no ADR (no rule changed); after.md says so at the top.
- Departure: the camera during an entrance reads the camera's own place (`view.camXf`) to land it on its path (`settleX`). No rule reads
  the camera (ADR 0077's check), and the game is held while it does.
- Departure: `DRAWN` was 6 in the build the chain measured (e82251e) and is 10 since 6ecc14f, after its pictures showed the boulder only a
  pixel further in (`look/a-trollside.png`). 6ecc14f's build (first script 58,461 bytes) and its troll pictures are `after115.sh`'s; the
  pictures, probe, walk and links used e82251e's build; tsc and the root build ran on e82251e; the suites, proofs, mirrored walk, hear and
  run files read the checkout, which had 6ecc14f from 14:40. `DRAWN` is read only while an entrance holds the game.
- Doubt: a press now shows the flag under a dark that lifts while he can move: 100 to 133 ms of a darker view at the flag.
- Doubt: `tools/words.ts --what=targets` (the census #286 names) was not run; the bar's targets were measured by order 115's own probe.
- Found, not fixed: on a phone on its side, over a level's card, the site's links are folded too (`card-level` at 844 x 390 in the
  probe, before and after): a screen reader does not find them there either (in a level they are folded by design since order 21).

## 9. The branch

`edges`, from origin/main 89e8ee9 with the order (d794faf) as its first commit; not pushed. The code: 27c4544 (#266), be0c04c (#168),
d678636 (#286), e82251e (#164), 6ecc14f (`DRAWN` 10); the rest is docs and this file.
