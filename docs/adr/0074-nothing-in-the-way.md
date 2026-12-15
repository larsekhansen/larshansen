# 0074. Nothing in the way: a cancel table for every lock; the snappy shield a stance he can leave; a press ends the arrival and the rune's flight; the viking page's door walk 24 steps; the step that took a press drawn whole at once; press to draw on How it ran

Decided 2026-12-14 by the order 92 implementer, on the lead's order (`docs/games/orders/92-nothing-in-the-way.md`), from the aspect
map's P2 (responsiveness: P2.1, input to action; P2.3, priority and cancels; gaps G02 and G04, and G03 in part). Amends
[0024](0024-the-shield-is-a-held-stance.md) (the shield, for the snappy body). Within [0059](0059-two-bodies-snappy-by-default.md) and
[0071](0071-the-arc-in-the-hand.md) (a body's rule is a `Feel` field of the snappy body, off by its name; the classic body and the front
page as they were), [0072](0072-light-on-the-phone.md) (nothing measured is sent or stored) and [0011](0011-levels-on-demand-60kb.md) (the
first script's budget), which stand. Before and after: `apps/viking/tools/review/o92/`.

## Context

Order 72 listed the page's holds (`tools/review/o72/hand.md`); nothing said, for every state that holds him or a press, what he can do in
it, what cuts it short and what a press does. The longest were the page's own: the arrival from the front page (70 steps, every press
lost but a jump in its last 7), the rune's flight (50 steps, or the level's flourish, 120 to 150; every press lost), a door (44 steps of
walk, then the next place's opening: 932 to 945 ms from the press of up to his first step in a level or on the map, headless on the Pi).
The shield, held, swallowed a jump or a dash while down was held. And the hero was drawn between his last two steps, so a step that took
a press showed in the frame after it only by the fraction of a step the clock had run (at 120 Hz the snappy body's walk start showed in
29 % of first frames).

## Decision

1. **The cancel table** (`apps/viking/docs/DESIGN.md`, "Nothing in the way"): every state that holds him or a press (the dash, the rest
   between dashes, the shield coming up and up, a bench, a hit, a stomp, a cannon, a door, the arrival, the rune's flight, the card, a
   fall, a life lost, a boss met, the talk panel, the pause's resume, the blink after a hit), what he can do, what cuts it short and from
   which step, what a press does (taken, kept or swallowed and why), and its length before and now. `apps/viking/src/game/locks.test.ts`
   reads every backticked name and number in the table and holds it to the code (a constant, or a run stepped in the test).
   *Amended by [0079](0079-under-the-thumbs.md) (order 97):* a row for the shield tapped in the air (the snappy body's `tap`), and the
   dash's row says a jump kept through it is made on moving ground as on still ground (`deck`, `DECK`). Press to draw's kinds (point 7)
   now also choose the help line's words.
2. **The snappy shield is a stance he can leave** (the kit's `Feel.leave` and `Feel.swing`, set in `SNAPPY`, read by
   `apps/viking/src/game/shield.ts`): a jump pressed while it comes up or is up drops it and he jumps in that step; a dash pressed drops it
   and he dashes in that step if the pole is his and the dash can go (else the shield holds); a turn while it is up brings it round in 3
   steps, not 6. It stops what it stops from the step it is up, as before; holding down alone does what it did. The classic body's stance
   is as it was (ADR 0024 with 0032's kept jump). `?debug&leave=0`, `&swing=0`.
3. **A press ends the arrival** (`stepArrival` in `main.ts`): a press of left, right, jump, up or the dash, from its first step, by a
   key, the pad or a game pad, puts the helmet and the cape on in that step, with the helmet's landing (its sound and dust) as the
   flourish, and is taken as his first in the same step. Up at the door he came out of is what it is there a step later: in, back to the
   front page. Left alone it plays its 70 steps as before. `?debug&arrive=0`.
4. **A key or a tap ends the rune's flight** once its first 12 steps are over (`FLIGHT_BEAT`, `game/locks.ts`: the rune is seen to leave):
   the card at once. A press in those 12 steps is swallowed (it is the run's own jump). A tap on the game now waits on the card as a key
   always did (`CARD_GRACE`, 24 steps: `cardTap` in `game/card.ts`), so the tap after the one that cut the flight does not go on through
   the card unread; its button answers at once, as before. Left alone the flight and the flourish play as before. `?debug&flight=0`.
5. **The viking page's door walk is 24 steps** (`DOOR_WALK`: drawn to the middle in 6, into the door over 10, the dark over 8; the kit's
   `walkIn` takes a page's own pace, `DoorPace`, and its own, the front page's and the maze's, is unchanged at 44); the next place's files
   are asked for as he starts to walk (a station's level, the map's look, the mound's three files), and the place comes up out of the dark
   over 16 steps with his keys his own from the first (as after the mound). Press to control: 606 ms at a station and 621 ms at the
   T-bane, from 932 and 945 (a third and more); into the mound with every script 300 ms late, see `after.md`. `?debug&door=0`.
6. **The newest state drawn** (`apps/viking/src/game/newest.ts`, with feel's file): in the step that took a press of his (a move, the
   jump, up, the dash) he is drawn at that step whole, and a lead past it along its own move eases back to the blend over 6 steps (the
   drawn clock a sixth slow for 0.1 s). Past the newest step only on the line of its own move, never into a solid tile (found by
   halving), never off the ground he stands on; not on a carrier, not while the loop holds him. Where nothing was pressed the picture is
   the blend, as before; a still picture (`?debug&steps=N`) is the newest step, as before; the camera keeps the blend. `?debug&lead=0`.
7. **Press to draw** on How it ran (`render/light.ts`): from a press's event (a key; a touch on the pad; a game pad's last change) to
   the animation frame's time of the first frame that draws the step that took it, half under and 95 % under, a line for each kind of
   input pressed, and a line saying what it does not count (the screen's scan-out after the frame, a touch screen's delay before the
   event). In the record's buckets; nothing stored or sent.

The switches (`&arrive=0`, `&flight=0`, `&door=0`, `&lead=0`) are read by `debug.ts`, fetched only under `?debug`, into `ON` in
`game/locks.ts`, so the first script carries none of their reading.

## Why this drawing rule

Measured in a simulation of the kit's own stepper and bodies (`apps/viking/tools/review/o92/after.md`; `newest.test.ts` holds it): at 60,
90 and 120 Hz, 24 to 200 press moments each, the step that took a press drawn whole in the first frame after it every time for a walk's
start, a jump and a dash (the blend: 29 to 92 %), and no step back, no stall, nothing drawn in a wall. The others tried:
- **The newest step always** (no blend): every press at once, but at 90 and 120 Hz the hero moves in 60 Hz steps (a frame in two or three
  holds still): judder in every run.
- **Extrapolation always** (the newest step plus its move times the clock's fraction, clamped): smooth, but each stop or slowing draws
  him past where he stops and then back (16 to 79 steps back in 100 trials).
- **The lead capped at the newest step**: no step back, but at 120 Hz frames hold still for most of the 6 steps after a press.
The lead extrapolates only while it eases (6 steps after a press), where the move is starting and its steps grow or hold.

## Consequences

- The classic body's run files, the maze's runs and ghosts and the front page's 28 pictures are as they were. Two of the snappy body's
  run files changed, Bygdøy's and Gamlebyen's (with order 72's routes too): the sloppy player lets the shield's key up late, so a jump it
  presses as it comes out of a raised shield is now made at once instead of held off; every run still clears, the lives lost are the
  same, and the times move by a tenth of a second or less at the median (`after.md`).
- The first script stays under its order's 59,400 bytes (59,376, from 59,015): the lead went into feel's file, the press clock into
  light's, the switches' reading into debug's.
- A turn's first frame shows the new facing at once in every rule (the pose is the newest step's); its move back is the body's, a few
  steps on.
- The pause's How it ran gives press-to-draw lines only for kinds of input pressed this visit.

## Not chosen

- **A press during the rune's first 12 steps kept for the card**: it is the run's own jump, landing on the rune.
- **Cutting the card's 24 steps**: they wait for nothing, but against a stray key, as the order asks; only the tap now waits too.
- **Shortening the respawn and the card's button**: the respawn holds nothing (he stands at the flag in the step he fell); the button
  answers at once. Measured, put in the table, left.
- **A press of down or the shield cutting the arrival**: down is the shield, and he has none to raise as he arrives.
- **Prefetching a door to another page** (the front page, the QR page): the browser goes there; nothing of this page's to ask for.

## Undo

Each rule off by its switch, as above; in code: `leave`, `swing` out of `SNAPPY`; `ON.arrive`, `ON.flight`, `ON.door`, `ON.lead` false
in `game/locks.ts`; `cardTap`'s age test; the press clock's `lit?.drew` line in `main.ts`.
