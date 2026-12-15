# 0069. The pad under the thumb

Decided 2026-12-13 by the order 87 implementer, on the lead's order (`docs/games/orders/87-the-pad-under-the-thumb.md`), from the aspect
map's P1 (P1.1, P1.3, P1.4, P1.5, P1.8, P1.9) and issues #284 and #292 to #295. Amends [0043](0043-the-game-in-the-hand.md) (rule 5, a
button answers the thumb; rule 9, the buttons are furniture) and [0067](0067-the-bar-and-the-pause-in-the-games-hand.md) (its hand, now
the pad's too). Within [0001](0001-front-page-is-the-cloth.md) and [0005](0005-checking-without-a-player.md) (the front page untouched,
its 28 pictures byte-identical), [0003](0003-fixed-body-constants.md) and [0059](0059-two-bodies-snappy-by-default.md) (the rules and both bodies as
they were: every run file byte-identical), [0011](0011-levels-on-demand-60kb.md) and [0035](0035-the-budget-enforced.md) (the first
script's budget) and [0039](0039-colour-says-what-a-thing-is.md) (none of the roles' colours on furniture), which stand. Before and
after: `apps/viking/tools/review/o87/`.

## Context

Lars, of Silksong: "its reponsiveness in controls (its really godlike here)". On a phone the controls are the touch pad, and the rules
answer a press at once (P2 3.5); what lost the press was the pad between the thumb and the rules (`o87/before.md`):

- **G14** (#292): a finger pressed only while it was inside the control it went down on. The move pad is 72 px tall; a left thumb that
  drifted 1 px off it at speed let go, and he stopped. A thumb that missed it by a little went to the stage, where a tap walks him to
  where it landed.
- **G16** (#293): Dash sits left of and over Jump on the right thumb; sliding from one to the other pressed nothing, so dash, then jump
  meant lifting the thumb; and a thumb rolling off Jump while he rose cut the jump to 0.45, as a lift does.
- **#284**: the pad was the only part of a phone's screen still in the web's smooth style (round see-through buttons, stroked arrows,
  the system's words) beside the bar and the cards in the game's own hand (order 85).
- **G17** (#294): a gamepad pulled out mid-hold left what it held held; the help's words were chosen once at load.
- **G15** (#295): nothing could be mirrored, moved or resized.

*Amended by [0079](0079-under-the-thumbs.md) (order 97):* the help's words now follow the last thing played with (G17), and the pad can
be mirrored from the map (G15; not moved or resized). The kit's `.pad` rules no longer reach the viking page (`.pad:not(.own)`).

## Decision

**1. The thumb's rules, in CSS pixels** (`render/pad.ts`, `createThumbs`; the numbers are its exported constants). Forgiving where the
thumb drifts, strict where it only passes over, and every rule the same on every phone:

- **A finger takes the control it goes down on.** On no control but within **24 px** of the move pad (`CATCH`), it takes the move pad:
  a thumb that misses the pad by a little walks, and does not send him off to where it landed. The move pad's catch is an element of
  its own under the other controls (`.move .catch`), so each of them keeps its own landings (upright the slot stands 10 px over the
  move pad, inside the catch: a landing on the slot is the slot's).
- **The move pad: the side of its middle is the way he walks, and its middle stands.** Left of the line between the arrows is left and
  right of it right, from the first touch as before (a press reaches the rules in the step it did). Within **10 px** either side of the
  line (`DEAD`: a band 20 px wide, drawn) he walks neither way: a thumb resting there does not walk him. The middle is the pad's own,
  not where the thumb landed (point 2).
- **The move pad keeps its thumb.** A finger that went down on it steers wherever it drifts, reading the side of the pad's middle it is
  on, until it lifts or goes more than **128 px** outside the pad (`SLACK`, about 21 mm on an iPhone): then he stops. Back on the pad, or
  within its catch, it walks again. 40, 80 and 120 px off the pad (up over the play, past its end, down past the screen's foot) it walks
  him the way it was, on the three phones upright and on their side (`pad.test.ts`). A thumb gone up toward the bar, or put down to
  rest far off, lets go at 128; a thumb that only drifts keeps him going.
- **A button keeps its thumb within 32 px** (`HOLD`): a finger holds the button it went down on until it lifts or goes more than 32 px
  outside it. A thumb that rolls off Jump at the top of a jump does not cut it; one that rolls off the shield does not drop it. Once let
  go, a finger presses the button again only on the button itself (not within its 32).
- **Dash and Jump are one pair** (G16): a finger on one that slides **16 px** inside the other (`DEEP`: inside every edge of it by 16)
  presses the other and lets go of the first. Dash, then jump, without lifting; and jump, then dash. A thumb that only grazes the other's
  edge on its way elsewhere presses nothing there: 16 px is a fifth of the jump and a quarter of the dash, and the jump's corner band
  that a slide from the dash up past it crosses is never 16 deep (`pad.test.ts` walks such a slide every 1 % and along the jump's top
  edge). **The first does not stay held**: one finger, one button. The dash is a press (holding it does nothing); the jump let go as the
  dash is pressed cuts nothing, since the dash's first step stops the rise (`dashStep`: `vy = 0`, `cutReady = false`).
- **Nothing else slides.** The slot (Go in, Sit, Shield, Duck) and the move pad are pressed only by a finger that goes down on them: a
  right thumb rolling up from the jump onto the slot on its side keeps the jump and never raises the shield, and a left thumb drifting
  up from the move pad over the slot upright walks on and never goes in at a door or sits him down. Those actions stop him; a drift must
  never press one.
- **A slide off Jump while he rises does not cut the jump** within 32 px of it; further off, or lifted, it does, as before.
- **Every finger its own, every release as before.** A control is held while any finger holds it. `pointerup`, `pointercancel` and
  `lostpointercapture`, blur, `pagehide`, a hidden page and a turn of the screen let go of everything they held; and since a finger now
  keeps the move pad far off it, its lifting is heard on the window too (it may land on the stage). A pointer capture the browser
  refuses no longer leaves a press unshown (the look is set before the capture is asked for).

**2. No floating origin.** Weighed and not chosen: a move pad whose middle is where the thumb lands. Its first touch walks nowhere
until the thumb slides, so a press would reach the rules later than it does now (the order's rule that cannot bend); the pad would
stand somewhere other than where it is drawn, so a player could no longer find it by its corner without looking, and its drawn halves
would lie (ADR 0043's "not chosen": a button that moves under a thumb looking for it). The catch (24 px) gives a missed landing the
same forgiveness, and the slack (128 px) the drifting thumb. Not tried either: a middle that follows a thumb past the pad's end, so a
turn after a long drift is a short slide; with the middle fixed, a thumb that has drifted 60 px past the pad's right end turns him left
only back across the pad's middle. The first thing to try if Lars finds turning after a drift slow.

*Amended by [0079](0079-under-the-thumbs.md) (order 97, #297):* tried and chosen. The first touch still reads the drawn middle (no
floating origin); from there the middle follows the thumb, never more than 24 px behind it (`TRAIL`), so from any drift a slide of 35 px
turns him (148 from 60 px past before). `?debug&thumb=0` gives this record's rule back.

**3. The pad in the game's own hand** (#284; `render/pad.ts` draws, `styles.css` "The pad in the game's own hand" styles). The bar's
and the cards' night-blue board (ADR 0067), see-through over the play:

- **Square plates of the board at 34 %** (the grey before was 36 %; the old discs drew less of their square targets), an edge of the
  ink one pad pixel wide, lit along the top and left in the cream at 30 % and shaded along the foot and right inside it. The pad's
  pixel (`--px`) is two CSS px made a whole number of device pixels (`whole`: 2 at a ratio of 1, 2 or 3; 1.905, five device px, at a
  Pixel's 2.625), and every control's box is put on whole device pixels (`onPixel`). The lit line is the cream, not the bar's lit blue:
  over a level's dark (Nordmarka at night) the ink edge is lost and the lit line is what draws the plate.
- **Pixel arrows and pixel words**: solid arrows five cells wide and nine high, and the words in capitals three cells wide and five high
  (M and W five, N four; Å's ring two rows over the line), the game's own station letters (Stortinget's, Slottet's), in the cream with
  a line of the ink one cell round them (order 41's dark halo, in pixels: over snow and white stone a word still reads). Three CSS px a
  cell where a word fits its button in one line, else in two (broken at its space: "Gå / inn", "Sett / deg"), else two px: the jump's and
  the dash's words at three everywhere, Shield and Skjold at two (`wordFit`; `pad.test.ts` fits every word in both languages on its
  button at eight phone sizes and four pixel ratios). The words stay the buttons' text, set by the page and the kit as before and read
  by a screen reader; the drawing lies over it (`font-size: 0`) and is drawn again in the frame the page changes a word (Go in or Sit,
  Shield or Duck).
- **The move pad**: one plate, its two halves either side of its middle (the 20 px band where he stands, drawn as a groove), an arrow
  centred in each half.
- **Pressed, in the event that pressed it** (order 41's rule, in pixels): the plate darker (the ink at 62 %), a ring of the cream one
  pad pixel wide inside the ink edge, the lit line moved to the foot (pressed in). On the move pad the held half, or both halves, or the
  middle when a thumb rests there (`rest`). Nothing moves or changes size; no transition.
- **Dimmed** (nothing to do now): 55 % and the edge in dashes, as before.
- **Targets as before**: every box is `padLayout`'s, unchanged (`o87/before.md`), so the camera's room for the pad and the frame walk
  see the same pad; the square plates now draw all of each target.
- **Furniture** (ADR 0043 rule 9, amended): the pad's rules use the board's blues, its ink and its cream (the bar's own), and greys and
  white; none of the roles' colours (`pad.test.ts` reads the styles).

**4. A gamepad pulled out lets go** (G17, #294; the kit's `input.ts`, `pollPad`). When no connected pad is found, every action the pad
held is let go (a pad gone to sleep, there but not connected, the same). A page that never had a pad holds nothing and lets go of nothing
(the kit keeps what the pad held apart from what the keys hold, as before); the front page and the maze get the same mend and are
otherwise as they were (`pixelkit/src/input.test.ts`, the first test of the kit's input).

**Not done** (order 87's smaller items, as time allowed):
- **Help's words following the last device used** (G17's second half). The page chooses touch or keys once at load (`touch` in
  `main.ts`), and that choice also fetches the pad's chunk and makes the help line a note; a live switch needs a device the kit tracks
  (the last of a key, a pointer, a pad's button), words for a gamepad in both languages (there are none: the help names keys), and the
  help line, the pad and the map's words each following it. Left for an order of its own; G17 stays open for it.
- **A mirrored pad** (G15, #295): not made. `padLayout` would take a side, the frame walk would walk it on three phones (the camera's
  room for the pad is the pad's own rects), and a switch on the map beside the feel switch would keep it. Open.

## Held

- `render/pad.test.ts`: the move pad's slack at 40, 80 and 120 px off it in every direction on six phones, `SLACK + 1` letting go, the
  middle band holding nothing, the catch (taken within 24, not past it, never a landing on another control), two thumbs, every release
  path (`pointerup` on the pad and on the window, `pointercancel` on both, `lostpointercapture`, blur, `pagehide`, a hidden page, a turn);
  a button's hold at 32; dash to jump and jump to dash at four sizes, a graze along a slide's path every 1 % and along the jump's top
  pressing nothing, a slide off Jump cutting only past 32, the slot never pressed by a slide; the look's colours; every word in both
  languages drawable and fitting its button at eight sizes and four pixel ratios, in whole device pixels.
- `render/palette.test.ts` (order 41's test, rewritten for the look): over 1550 grounds a word stands 83.3 off what lies next to it at
  rest, 89.3 pressed, 38.2 dimmed; a button 16.4 off the ground by its fill, its edge or its lit line (the floor 15).
- `pixelkit/src/input.test.ts`: a pad pulled out or gone to sleep lets go of what it held and of nothing else.

## Consequences

- A thumb that wanders keeps him walking: one put down far off on purpose (to rest, to reach the bar) lets go only past 128 px, so for
  that long a thumb that has left the pad still steers. The move pad's side is still read from its drawn middle.
- On the move pad the 20 px middle stands: a thumb that lands there walks nowhere until it moves (before, the middle walked one way).
- The pad's look is the bar's: anyone changing the board's colours changes the pad's (the tests read both).
- The words are drawn by the pad's chunk, three CSS px a cell; a new word on the pad needs its letters in `LETTERS` (the test says which).
- The kit's `input.ts` changed by seven lines; the front page's pictures are byte-identical (`o87/after.md`).

## Not chosen

- **A floating origin** (point 2).
- **The first of Dash and Jump staying held when the thumb slides to the other** (a dash then a held jump): the dash is a press, so
  holding it gives nothing; and a held jump would be a second button under one thumb, the rule "one finger, one button" broken.
- **Every button sliding into every other**: the slot's actions stop him (Go in, Sit), and the shield and the duck change how he moves; a
  drift must never press one.
- **Round plates in pixels**: the bar's buttons and the cards' are square plates; the round discs drew less of their square targets.

## Undo

- The slack: `SLACK = 0` in `render/pad.ts` (a drift off the pad lets go at once). The catch: `CATCH = 0`. The middle: `DEAD = 0`.
- A button's hold: `HOLD = 0`. The slide: `PAIR = {}` (or `DEEP` larger than the dash).
- The look: the pad's section of `styles.css` and the two arrows in `index.html` back to `286e770`'s, and `dressMove`/`drawWord` not
  called in `createPad`.
- The pad let go when unplugged: the six lines in `pollPad` (`if (!pad) { ... }` back to `if (!pad) return;`).
