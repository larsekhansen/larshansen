# 0128. What he can stand on has an edge, and it is measured

Decided 2026-12-30 by the order 146 implementer, on the lead's order (`docs/games/orders/146-easy-to-see.md`), from Lars's own words (#133):
"i remember that platforms still arent easy enough to see."
Amends [0039](0039-colour-says-what-a-thing-is.md) (what he can stand on had a colour only where it hangs) and [0044](0044-paint-says-where-to-go.md) (the paint's
warning, and who has the calm outline), and in one point
[0117](0117-what-is-far-away-stands-still.md) (the camera's room on a phone on its side). Within [0036](0036-drawn-once-and-copied.md), [0064](0064-a-colour-script.md) and [0126](0126-a-canvas-knows-where-it-is-drawn-on.md).

## Context

He had asked for it once before, and got the yellow paint (0039, 0044). It does its work: of 570 ledges and moving things on the proved ways 113 were hard to see. But the paint
is on what hangs, floats or moves. What he walks on most of the time, the ground, the roofs, the walls and the quays, had no edge of its own, and since then sixteen levels had been dressed behind
it. Of 1350 pieces of ground 1200 stood out from what was behind them by less than what a glance needs.

They were hidden in four ways: pale on pale (snow against sky), dark on dark (a quay by night), a brown on the same brown, and a line among other lines. No one colour helps against all four.
Nor does size: the same places at 270, 216 and 180 pixels across are as hard to see.

## Decision

**1. One way to say "you can stand here": two light rows over two dark ones, closed at each open end.** The light is what is seen against something dark, the dark against something pale. What
hangs, floats or moves has it in the paint's yellow, as before, now with the dark under it and with its ends closed. Everything else, ground, roofs, walls, quays and slopes, has it **in the
level's own light** (`Art.edge`: a light and a dark; left out, a warm light and the game's dark). So yellow still says "up here". The first row is the row he stands on, as it was.

**2. It is drawn in one place** (`alive/ground.ts`, "The edge he can stand on"), from the map, not by the levels. It is part of the piece it lies on, painted once. A top that a level draws
its own way gets the same rows as a kept strip. **After the light has fallen the edge is laid once more,** by a share for the hour (`EDGE_AGAIN`), a run of tiles as one copy from a long edge kept for the level, because the falling light and shade ([0102](0102-light-that-falls.md))
and the night's tint lay over the ground and evened the two lines out: without it half of the gain was lost. Over a level's own dark a third of it is laid (`EDGE_IN_THE_DARK`).

**3. What he cannot stand on does not have it.** Ground under a slope he walks on, ground that always hurts (a live rail), the sea bed under the foot of the map. A dressing that looks like a floor
and is none is a worse fault than a faint floor.

**4. What is about to vanish crumbles.** One sign for all of it (`standTop`): its paint is in pieces from the start, and when it is about to go the pieces come loose and crumbs fall from
the cracks. No white frame, no blinking bar: a frame says "aim here". With reduced motion the loose pieces and the crumbs are there and stand still.

**5. Who walks in his lane at Slottet has no outline and nothing pale.** The parade's children and the King's Guard are backdrop there: flat, in the shade, their flags over his head. (0044 gave
all that moves and cannot hurt him the calm outline. It holds everywhere else.)

**6. It is measured, and a test holds it.** A place is 48 pixels of something he can stand on. Its number:

- *the step*: how far the best pair of rows within four pixels under his feet parts from the four rows over the top, or from the two rows right over the pair (CIEDE2000, over all but the
  weakest fifth of the length, so that a line with holes is not whole),
- *less half* of what the six strongest other level lines within 22 pixels part by. A line among lines is no edge.

**Under 23 a glance may miss it.** That is where the eye's "I found it" ended over 88 places drawn by lot, judged before the numbers were seen. `render/easy.test.ts` measures every level and the encore
in five seconds without a browser. Its own line is 40, as the page loses some of the step to the light and to what moves.

**7. The view stands still in a jump on a phone on its side too.** Upright it has since 0117. On its side the camera keeps room for the thumbs under him, and gave it up as he rose clear of the
buttons and took it back as he fell: the whole picture went 5 to 10 pixels with every jump, 36 at a level's end. Now the room he had where he stood is kept while he is over it (`held` in
`game/frame.ts`). 0117 left the camera's ease to Lars, and it is as it was; what is changed is what the camera is given to follow. `game/jump-still.test.ts` holds it.

## Consequences

- **For whoever draws a backdrop:** do not touch the edge if the test fails. Quieten the band behind the lane, his own height over the ground: no pale level line, no row of sills, fences or heads there. The rule
  with what to do is in the handbook (`docs/games/handbook/playbook.md`, "The rule for whoever draws a backdrop").
- **For whoever makes a level:** give it `edge`, a light from its own sky and a dark from its own shade. `render/palette.test.ts` holds both off every role's colours. Do not draw a top line of your own.
- Tufts, snow lips, platform lines and waterlines begin under the four rows.
- The edge is drawn twice a frame, as copies of kept strips, the second time a run of tiles in one copy. It costs about 0.2 ms a frame; how that was found is in `apps/viking/tools/review/o146/after.md`.
- A test that asks the drawing where the tops are is no test: with the edge planted away it looked at nothing and passed. It asks the map.

## Considered and not chosen

- **The yellow on everything.** It is easiest to see, and then it no longer says anything.
- **A light line alone.** On snow, on the sunlit gravel and against the tiles of the T-bane it is not there.
- **An outline round the whole of each block.** It is seen, and a street becomes a row of boxes.
- **A band of the level's air behind every top** (the haze of 0044, stronger). It was the first thing thought of, and it would have taken a part of every dressing away. With the two lines ten
  places of 1767 are left under the line, and there it is what stands on the edge, or the rails beside it, and not the backdrop.
- **The levels a step larger.** Mended none of the thirty worst.
- **Taking the measure as it was first written.** It compared only with what is over the top, and so held the dark line for nothing where the light one is as pale as the sky. Both ways of
  counting are in `after.md`.

To undo it: `git revert` of order 146's commits; for the ground's edge alone, let `TEXTURED.edge` in `alive/ground.ts` always set null.
