# Order 87: after

Branch `pad`, from `origin/main` 286e770. Before: `before.md`. The decisions: ADR 0069 (amending 0043 and 0067). The aspects:
`aspects.md`. The pictures and working files: `~/.cache/claude-scratch-larshansen/o87/` (not in the repository). Every picture was
taken as the phone takes it (`tools/shots.ts --phone=`), the before ones from origin/main's build with one debug aid added
(`?debug&touch&press=`, which shows controls pressed; nothing else differs), the after ones from this branch's.

## 1. The items

1. **The move pad holds the thumb (G14, #292): done.** A finger that went down on the move pad steers wherever it drifts, by the side
   of the pad's drawn middle it is on, until it lifts or is more than 128 px outside the pad (`SLACK`); back within the catch it walks
   again. A landing within 24 px of the pad on no other control takes the pad (`CATCH`; before, it went to the stage and walked him to
   where it landed). The middle 20 px stands (`DEAD` 10 either side; drawn as a groove). A floating origin was weighed and not made
   (ADR 0069, point 2: its first touch walks nowhere until the thumb slides, a press later than now; the pad would not be where it is
   drawn). Tests with synthetic pointers: drift 40, 80 and 120 px up, out, down and diagonally on six phone sizes holds; `SLACK + 1`
   lets go; a lift lets go; the middle holds nothing; two thumbs each their own; every release path (`pad.test.ts`, "the move pad
   holds the thumb").
2. **Dash, then jump, on one thumb (G16, #293): done.** A thumb on Dash slid 16 px inside Jump (`DEEP`) presses Jump and lets go of Dash;
   the same the other way. The first does not stay held (the dash is a press; one finger, one button). A graze presses nothing: a slide
   from the dash's middle past the jump's corner, walked every 1 %, and a slide along the jump's top edge, 15 px inside, press no jump.
   A button keeps its thumb within 32 px (`HOLD`), so a thumb rolling off Jump while he rises cuts the jump only past 32 px or lifted.
   Nothing else slides: the slot (Go in, Sit, Shield, Duck) is pressed only by a finger that lands on it. Tested both ways at four sizes
   (`pad.test.ts`, "dash, then jump, on one thumb").
3. **The pad in the game's own hand (#284): done.** Square plates of the bar's night-blue board at 34 %, an ink edge, lit top and left
   in the cream; pixel arrows; the pad's words in pixel capitals (3 x 5) in the cream with an ink line round them, both languages; the
   pad pixel two CSS px made whole device pixels and every box on whole device pixels; pressed in the same event, darker with a cream
   ring; the context slot's four words in each language drawn and redrawn as the page changes them; targets unchanged.
4. **Smaller, as time allowed.**
   - **G17, a gamepad pulled out lets go: done** (the kit's `input.ts`, seven lines; harmless where no pad was ever connected;
     `pixelkit/src/input.test.ts`, which fails on the old code). **Help's words following the last device used: not done** (ADR 0069
     says what it needs: a device the kit tracks, gamepad words in both languages, and the `touch` choice made live; it also decides
     whether the pad's chunk is fetched).
   - **G15, a mirrored pad: not done** (time; ADR 0069 says what it needs).

## 2. The pad before and after, in numbers

**The targets** (CSS px; the box a finger lands in) are as before on every phone, upright and on its side, with and without a notch
(`before.md`, table): iPhone 390 x 844 move 156 x 72, jump 88 x 88, dash 66 x 66, slot 70 x 66; on its side the move pad 136 x 72;
Android and Pixel the same sizes at their own places. The smallest is still the dash, 66 x 66. What changed is round them:

| | Before | After |
|---|---|---|
| Landing on the move pad | inside its box | inside its box, or within 24 px of it on no other control (upright the slot keeps the 10 px over the pad's left half up to its own edge) |
| The move pad's middle | none: the left half walked left, the right half right | 20 px that walk nowhere |
| Held while the move pad's thumb drifts | 0 px outside | 128 px outside (about 21 mm on an iPhone) |
| Held while a button's thumb drifts | 0 px outside | 32 px outside |
| Slide from Dash to Jump, Jump to Dash | presses nothing | presses the other 16 px inside it; the first let go |
| Slide onto the slot, slot onto anything | presses nothing | presses nothing |
| A slide off Jump while he rises | cuts the jump | cuts it only past 32 px |
| A lift heard | on the pad (and through the capture) | on the pad and on the window |

**Drawn** at a Pixel's 2.625, where a CSS px is not a whole device pixel, the plates are put on whole device pixels: the move pad
156.19 x 72 at 12.19, 830.86 upright; the dash 65.90 x 65.90. The finger's target is `padLayout`'s, unchanged (the drawing is less than
a fifth of a CSS px off it). At ratios 2 and 3 every box is as before to the pixel.

## 3. Measures

One heavy job at a time on the Pi; logs in `~/.cache/claude-scratch-larshansen/o87/` (`tests/`, `timing/`, `work/`, `runs/`, `sloppy/`).

- **Tests**: the viking suite 859 pass, 0 fail (origin/main's 839; 20 new or rewritten in `pad.test.ts`, 44 there in all, and order 41's
  pad test in `palette.test.ts` rewritten); with `REACH=classic` 859 pass, 0 fail. The kit 189 pass (4 new: `input.test.ts`), the maze
  269, the front page 18, the QR page 23, 0 fail in each.
- **Typechecks**: `tsc --noEmit` inside each of viking, landing, iron-maze, portfolio, qr, pixelkit and maze, and each from the root:
  14 of 14 clean.
- **The suite's time**, the same hour, in turn: origin/main 286.4 s and 281.9 s, the branch 280.0 s and 282.6 s (283.6 s with
  the last change): no slower (the budget was 15 s more).
- **`bun run build`** from the root: clean (exit 0).
- **The first script**: 58,544 bytes gzipped (GNU gzip, default level), origin/main's 58,513 measured the same way (the order's 58,524
  was another tool's count): +31, all the kit's `input.ts`. Under 58,900. Each chunk (`chunks.py`, before against after): the pad's
  3,384 to 5,259 (+1,875: the font, the drawing, the thumb's rules); feel's 89,740 to 89,706 (-34); every other within 5 either way
  (the chunk names' hashes). The stylesheet 5,936 to 5,896 gzipped (-40: the round rings and the gradients gone).
- **The front page**: 28 of 28 pictures byte-identical; `apps/landing` untouched.
- **The rules**: every run file byte-identical: the sloppy player on seeds 201 to 260 at 2 and 4, every level of both lines and the
  encore, classic (17 of 17), snappy (17 of 17) and snappy on its own routes (17 of 17), against order 86's (whose rules are
  origin/main's). The maze: its runs the same, its ghosts byte-identical, and order 86's ghosts replayed the same (all seven end in the
  finish).
- **`hear.ts --check`**: nothing at -1 dBFS or over (exit 0).
- **The frame tests** (`game/frame.test.ts`, the three phones upright and on their side, with and without a notch): pass; the pad's
  rects are as before, so the camera's room for it is.
- **The pad's tests**: slack (40, 80, 120 px in every direction on six phone sizes; `SLACK + 1`), dead zone, catch, the slide both
  ways at four sizes and the graze, a button's hold, two thumbs, and every release path (`pointerup` on the pad and on the window,
  `pointercancel` on both, `lostpointercapture`, blur, `pagehide`, a hidden page, a turn of the screen).
- **Order 51's walk** (every level every 22 columns, by day and under its own sky, on the iPhone as it takes them): 380 of 380
  pictures changed, every one only inside the pad's boxes (4 px round each; `walkwhy87.py`): the pad's new look; nothing else in any
  frame.
- **`links.ts`**: the page's form, 127 addresses, 0 faults; for-lars's new addresses 31 to 34 came up as named, 4 of 4.

## 4. Pictures

In `~/.cache/claude-scratch-larshansen/o87/shots/`: `before/` and `after/`, each with `iphone`, `android`, `pixel` and each `-side`,
17 places a phone way (102 each, none blank): a level's start; pressed left and jump, right and dash, the slot, the middle (`rest`);
the map at a door (Go in); a bench (Sit); Bygdøy with the shield (Shield); the sledge (Duck); Holmenkollen's snow and Nordmarka by
night, pressed; and in Norwegian the start, the slot pressed, the door (Gå inn), the bench (Sett deg), the shield (Skjold), the sledge
(Dukk). Every pair was looked at. `contact-pad.png`: the pad's corner of each, before over after, a column a place and two rows a
phone way. The first to look at are in `shots/show/`:

0. `0-contact-pad-before-over-after.png`: the whole pad, before over after, on six phone ways.
1. `1-iphone-pressed-left-and-jump.png`: the new pad by day, the left half and the jump pressed.
2. `2-iphone-nordmarka-night-right-and-jump.png`: by night, where the cream lit line draws the plates.
3. `3-iphone-norwegian-sett-deg.png`: a two-line word in Norwegian at the bench.
4. `4-pixel-side-right-and-dash.png`: on its side at a Pixel's 2.625, the right half and the dash pressed.
5. `5-android-sledge-duck.png`: the slot's Duck on the sledge, with the help line's note.

Seen in them: the words read at three CSS px a cell (Jump, Dash, Hopp, Rykk, Go in, Sit, Duck, Dukk) and at two (Shield, Skjold; Sett
deg and Gå inn in two lines at three); dimmed Go in reads; over snow the ink line keeps each word; by night the cream lit line draws
each plate where the ink edge is lost; pressed reads at once by its ring. The plates are a little darker than the old grey over the
picture (the board's blue at 34 % over the grey at 36 %); whether that hides too much is Lars's to say.

## 5. What only a person can judge (for Lars)

- **Does the thumb stay on the move pad at speed?** 128 px of slack is a number from the pad's size and a thumb's reach, not from a
  thumb. Too much and a thumb put down to rest far off still steers; too little and he stops. `SLACK` is one number.
- **Dash, then jump: does it flow?** 16 px inside Jump is a fifth of it: the slide must be meant. Is it too deep (the jump comes late),
  or would a held dash be wanted?
- **Does the pad look like the game's own** beside the bar, by day and by night, over snow? Are the words readable at a glance at three
  CSS px a cell (two for Shield, Skjold, Sett deg, Gå inn)?
- **Did anything press that he did not mean?** The catch takes a near miss for walking; a drift over the slot never presses it; a graze
  of Jump presses nothing. Only thumbs can say whether one of these is wrong.
- **Resting in the middle**: does a thumb resting on the pad's middle groove feel like standing, or like a dead spot?

## 6. Undo, each in one line

- The move pad's slack: `SLACK = 0` in `render/pad.ts`.
- The catch: `CATCH = 0` (the `.catch` element is then the pad's own size).
- The standing middle: `DEAD = 0`.
- A button's hold: `HOLD = 0`.
- Dash and Jump sliding: `PAIR = {}` in `render/pad.ts`.
- The look: the pad's section of `styles.css` and the two arrows in `index.html` back to 286e770's; `dressMove` and `drawWord` not
  called.
- The palette test: `palette.test.ts`'s pad test back to 286e770's with the look.
- The gamepad's release: `if (!pad) return;` in the kit's `pollPad`, and `input.test.ts` out.
- The debug aid: `press` out of `debug.ts`.

## 7. Departures, doubts, found and not fixed

- **No floating origin** (departure, weighed as asked): ADR 0069, point 2.
- **Help's words following the device and the mirror** not done (items 4.1's second half and 4.2).
- **The move pad's middle now stands** (departure from the pad as it was): a thumb landing exactly on the middle walked one way before;
  now it walks nowhere until it moves 10 px. The order asked for a dead zone; this is it.
- **The catch upright on the pad's left half is mostly the slot's**: the slot stands 10 px over the pad, so a near miss above the left
  half is the slot's (Go in at a door). That is as before for that strip, and the slot's landing must stay the slot's.
- **A thumb drifted far past the pad's end turns him only back across the pad's middle** (doubt): with no floating origin, 60 px past
  the right end of an upright pad (156 px) the thumb must slide 148 px (60, half the pad, and the 10 of the middle) to turn him left. Not tried: a middle that follows a thumb past the end (ADR 0069).
- **The plate's edge is the cream, not the bar's lit blue** (departure from order 85's board, for the pad only): the blue was lost over
  Nordmarka by night.
- **The kit's `chrome.css` `.pad` rules reach the viking page** (found, worked round): `.pad svg` (stroked, 26 x 26) and `.pad .enter`
  (hidden) are the front page's; the viking page overrides each. A rename of the viking pad's class would end it; not done (the front
  page must stay as it is).
- **Order 41's colour test held the old look by its exact rule** (found, fixed): rewritten to read the new rule and the words' ink line.

## 8. The branch

`pad`, from origin/main 286e770, not pushed, no pull request, nothing merged. Its commits, oldest first: 57fee04 (the order);
f520eb7 (the move pad keeps a drifting thumb, Dash and Jump slide into each other, the `&press=` aid, ADR 0069's first half,
`before.md`); e7e55cb (the pad in the game's own hand); 582b36c (a gamepad pulled out lets go); 09ae9b4 (ADR 0069 whole, 0043 and
0067's notes, the handover, DESIGN's rule 15, the handbook, for-lars, `aspects.md`); and this one (a comment in `pad.ts`, `after.md`
whole). Lars's `post/` untouched and uncommitted; `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/` untouched. Nothing
of the order's is left running: the preview servers on 5184, 5185 and 5186 stopped by their PIDs, no headless Firefox, no
`/tmp/tmp-*.xpi`.
