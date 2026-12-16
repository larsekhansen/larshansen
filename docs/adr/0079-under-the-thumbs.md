# 0079. Under the thumbs: the pad's middle follows the thumb; Go in on one line; a shield tapped in the air kept; a jump through a dash on moving ground; the help line follows the last thing played with; the pad mirrored; the bar on its side under a card

Decided 2026-12-15 by the order 97 implementer, on the lead's order (`docs/games/orders/97-under-the-thumbs.md`), from the aspect map's
P1 (controls and input: P1.1, P1.4, P1.5, P1.8) and issues #297, #318 (item 2), #208, #202, #294, #295 and #212. Amends
[0069](0069-the-pad-under-the-thumb.md) (point 2: the middle that follows a thumb, there "the first thing to try"; the kit's pad rules;
G15 and G17) and [0074](0074-nothing-in-the-way.md) (the cancel table's rows, a body's rule a `Feel` field off by its name). Within
[0001](0001-front-page-is-the-cloth.md) and [0005](0005-checking-without-a-player.md) (the front page untouched, its 28 pictures
byte-identical), [0002](0002-code-drawn-pixels-no-asset-files.md), [0059](0059-two-bodies-snappy-by-default.md) and
[0071](0071-the-arc-in-the-hand.md) (the classic body as it was; a snappy rule is a field of `SNAPPY` that `CLASSIC` leaves off),
[0011](0011-levels-on-demand-60kb.md) and [0035](0035-the-budget-enforced.md) (the first script's budget), which stand. Before and after:
`apps/viking/tools/review/o97/`.

## Context

Lars plays on an iPhone, and the bar is Silksong's controls. Order 87 made the pad keep a drifting thumb (the slack), but the way was
still read against the pad's drawn middle: a thumb that had drifted 60 px past the pad's right end had to slide 148 px back to turn him
left (#297; `o97/before.md`), most of the pad. "Go in" stood as two lines in its button, a tall stack (#318). A shield pressed in the air
was lost on landing, where a dash pressed early is kept (#208). A jump pressed in a dash came a step late on a raft or a lift, and on a
bobbing raft not at all (#202). The help line's words were chosen once, at load, by the screen (#294). Nothing could be mirrored (#295).
On a phone on its side the bar dropped the clock, the hearts and the skilling under a level's card (#212).

## Decision

**1. The move pad's middle follows the thumb** (`render/pad.ts`, `createThumbs`; `TRAIL`, 24 px). Where a finger lands the way is the
side of the pad's drawn middle, as before (a press reaches the rules in the step it did). From there the middle is the finger's own: it
is pulled along behind the thumb, never more than `TRAIL` from it. So wherever the thumb has drifted, a slide back of 14 px (`TRAIL -
DEAD`) stands him and one of 35 px (more than `TRAIL + DEAD`) turns him, upright and on its side, on every phone (before: 88 px from the
pad's end, 148 from 60 px past it, 215 from 127). Between a press of left and one of right the thumb has always moved more than `2 *
DEAD` (20 px): a resting, trembling thumb never turns him both ways (`pad.test.ts` shakes 40 thumbs on six phones by up to the band for
400 moves each, and walks 200 random paths). The slack (128 px), the catch (24) and a button's hold (32) are as they were; a finger that
lets go and lands again starts from the drawn middle. `?debug&thumb=0` gives order 87's rule back; `&trail=<px>` tries another trail.

Why 24: the slide that turns him (35 px, about 6 mm on an iPhone) is under half the pad's half, a short flick, and still more than
three times the band either side of the middle (a thumb rolling on its pad moves a few px; how far it rolls on a real phone only a thumb
can say, `for-lars.md`); with 40 (51 to turn) the turn after a drift is two thirds of the pad's half. `&trail=` tries others.

**2. "Go in" and "Gå inn" on one line** (`wordFit`): a word is set on one line at 3 CSS px a cell where it fits, else on one line at 2,
and on two lines only where one line will not fit at 2 ("Sett deg" stays two lines at 3). Go in and Gå inn stand on one line at 2 in
their slot, which is as large as before (70 x 66). The kit's `.pad` rules are `.pad:not(.own)` and the viking page's pad is `own`:
none of the front page's pad rules reach it, and the front page's pad is drawn as before.

**3. A shield tapped in the air is kept** (the snappy body's `tap`, 12; `game/shield.ts`, `tapped`). Down held at any step in the air is
kept for the same window a dash pressed early is (the jump's keep, `jump.bufferSteps`, 8 steps). If he lands within it with down let
go, the shield comes up as if down were held, for its least time: 12 steps (it comes up over 6, and is up from the 6th to the 12th), then down.
Anything else he asks drops it in that step and is his: left or right, a jump (pressed, or kept by the body), the dash (pressed, or kept
and able to go). Still held as he lands, it is the held stance, as before. The classic body drops a tap as before. `?debug&tap=0`.

**4. A jump through a dash on moving ground** (the snappy body's `deck`; the kit's `assist.deck`, called by `standing` in
`game/play.ts`). At a dash's end, a carrier whose top is within 2 px of his feet (`DECK`) counts as ground, and he is put on it: a
jump kept through the dash is made the step after it ends, on a raft going across and on a bobbing one as on still ground (before: a
step later on the first, never on the second, where he fell through it). The classic body as before. `?debug&deck=0`.

**5. The help line follows the last thing he played with** (#294). The light file already told a press's kind for How it ran (a key,
a touch on the pad, a game pad's); `stepped` now returns the kind of the press a step took, and the page's help line follows it
(`useDevice` in `main.ts`): the keys' words, the pad's notes, or a gamepad's own (`game/gamepad.ts`, a file of 621 bytes fetched the
first time a pad is used: the stick or the cross, A, B or RB, down for the shield), back on the line for five seconds when it changes.
The pause card's keys follow it too. A pad pulled out has let go of what it held since order 87 (`pollPad`). The pad on the screen and
the bar stay the screen's.

**6. The pad mirrored** (#295): `padLayout(w, h, safe, mirrored)` turns each control over the middle of the screen's safe width, so it
keeps its size and its own edge's distance (a notch's side included): the move pad under the right thumb, Jump and Dash under the left,
the slot over the move pad upright and over the jump on its side as before. The map's control under the body's (`#walk`, "Walk: left
thumb" / "Walk: right thumb", on a touch screen alone) turns it at once, and it is remembered (`viking.walk`); `?walk=right` sets it.
The pad's rules read only the rects, so the trail, the slack, the catch and the slide between Dash and Jump are the same mirrored; the
camera's room, a boss's columns and the talk panel read the rects as they are drawn. Not on the pause card (see "Not chosen").

**7. The bar on its side under a level's card** (#212): on a phone on its side, over a level's every card (its end, Game over, a
broken step), the bar stays as in play: the runes, the clock, the hearts, the lives and the skilling in its one thin row, the sound at
its end in the pause's place (`render/pad.ts` keeps `playing`; two rules in `styles.css`; the bar's model knows it). The links fold
away there as they do on the map, where they are doors. Upright the card's bar is as it was.

## Consequences

- The classic body and the front page's code are untouched by the rules (`tap` and `deck` are snappy fields; the kit's pad rules are
  scoped off the viking page), and every scripted route still clears with both bodies (the suite). The run files, the maze's runs and
  ghosts and the front page's 28 pictures were not compared before this record was written (`o97/after.md`, §8: not run).
- The first script stays under the order's 59,700 bytes: 59,689 (59,437 before). What the rules need went into the kit's `assist`
  (feel's file), the shield's file, the pad's file and the light's; the gamepad's words are a file of their own.
- The cancel table (`DESIGN.md`, "Nothing in the way") has the shield tapped in the air's row, and the dash's moving ground.
- A drifted thumb turns him with a short slide; a player who has learnt to slide back across the drawn middle still turns him (a slide
  of 148 is more than 35).

## Not chosen

- **A floating origin** (0069, point 2): the first touch still reads the drawn middle, so a press is taken in its step and the pad is
  where it is drawn. Only after the landing does the middle follow.
- **The middle following only past the pad's ends**: a thumb that drifted inside the pad (a landing near its middle, then a long walk
  right) would still need a long slide.
- **A tapped shield up for the whole raise and more** (a held stance's 6 steps up, then held as long as the tap was): a tap is a press,
  and he asked for nothing after it.
- **The mirror's switch on the pause card**: the card holds five buttons already (a column upright), and its words and button are the
  first script's, which has 11 bytes of room. The map's control is a press away from every level's end.
- **The bar under a card upright**: it has two rows there, with room for the links; the issue is the side's.

## Undo

- The trail: `TRAIL` to `Infinity` in `render/pad.ts` (or `?debug&thumb=0`). Go in's line: `wordFit`'s loops back (lines outside, cells
  inside). The kit's scoping: `:not(.own)` out of `chrome.css` and `own` out of `index.html`, the page's `.pad` rule as it was.
- The tap and the deck: `tap`, `deck` out of `SNAPPY` (or `?debug&tap=0`, `&deck=0`).
- The help line: `useDevice`'s call in `stepOnce` out; `device` back to `touch` in `keysLine` and the pause.
- The mirror: `#walk` out of `index.html` (and its block in `createPad`).
- The side's bar: the `level` line in `pad.frame` back to `h.level`, and the two rules in `styles.css` out.

## Amended by order 98 (15 December 2026, ADR 0080)

- Point 4: a dash that ends up to 2 px inside moving ground now ends on its top with both bodies (`SETTLE` in `game/play.ts`), so the
  classic body's jump kept through it comes the step after it as well; `deck` stands for the snappy body's kept jump.
- Point 5: the other words that name a control (the shield's as it is given, the hints at a door, a bench and the shield's lesson, a
  sign's touch lines, the card's line for the ski pole) follow the last thing played with too (`fingers()` in `main.ts`). A gamepad held
  through a blur is held again when the window comes back (the kit's opt-in `forgetPad`, the viking page's).
- Point 6 and "Not chosen": the mirror's switch is on the pause card too (`#finish-walk`, after the sound), now that the first script
  has room; on a phone on its side the map's switch stands beside the body's control, not under it (the stations' boards came up to it).

## Amended by order 100 ([0082](0082-the-way-through.md))

- **The mirrored pad's lift at a level's start (#347) is known and not mended.** On a phone on its side, mirrored, the jump and the
  raised slot over it stand at the left, behind him at every level's first step, where the camera is at the map's edge; the room made
  for the ground either way lifts the view by 190.5 px on a 667 x 375 phone (half is 187.5), at Slottet, Stortinget and Gamlebyen
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`: the same six fail as on origin/main). Two ways were tried and put
  back (0082, point 3). Point 6's "the camera's room ... read the rects as they are drawn" stands.

## Amended by order 102 ([0084](0084-one-hand.md))

- **Point 6 and #347:** mirrored, on a phone on its side, the slot (Go in, the shield) stands over the move pad at its outer edge, as
  upright, not over the jump: there it was where every level starts, and the view was lifted over half the screen for it. The mirrored
  walk's lifts and jolts at Slottet, Stortinget and Gamlebyen are gone (`o102/after.md`); the amendment by order 100 is answered.
