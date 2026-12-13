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
