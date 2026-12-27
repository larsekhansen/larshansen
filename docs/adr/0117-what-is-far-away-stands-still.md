# 0117. What is far away stands still when he jumps, and motion is measured

Decided 2026-12-27 by the order 138 implementer, on the lead's order (`docs/games/orders/138-only-when-it-moves.md`), from the aspect map's V5 and P6, and T1 and V6 for its second part.
Amends [0063](0063-depth-in-layers.md) (each layer its share of the vertical). Within [0036](0036-drawn-once-and-copied.md), [0061](0061-heard-and-felt.md) (the camera holds its height while he is in the air), [0101](0101-lighter-frames.md) and [0103](0103-made-as-it-comes-into-view.md).

## Context

On a phone held upright the view is so tall that the far layers are placed round him, not by the canvas. They were placed round him as he was in that very frame. The camera has held its height while he jumps since order 78, and so the
hills, the sun and whole towns jumped with him, in eleven levels of sixteen, for sixty orders. Nobody saw it. Every picture anybody looked at was taken with his feet on the ground, and a page that is asked for with `&steps=N` puts its
camera on him at once, also in mid jump: the tool that made the pictures hid the fault.

## Decision

**1. What is far away is placed by where he stands,** not by where he is. It is one height, reckoned once a frame (`stand` in `alive/rise.ts`), and it goes with the frame's `View` (`stands`). Whoever draws or lights something far away asks
`standsAt` or `farDown` in `render/farpass.ts`, never `him.y`.

**2. What is kept is his row on the screen, not his height.** A height that is held in the air and let go as he lands hops once, there. The row he stands at is nearly the same everywhere, so the camera may be on its way to a ledge and the
row does not change, and each layer goes with the camera by its own share. Where the row does change (at a level's top and foot, where the camera can go no further) it moves no faster than the camera does. With the camera at rest it stands
still while he is in the air, and once he is down it drifts, at 0.4 px a frame at the most.

**3. Each canvas lies where its own share puts it, between two whole pixels too** (`render/glide.ts`). A layer is drawn on whole pixels and its canvas moved by what is left. What was left was the *street's*, for all of them, so a layer that
goes a tenth as far as the street shivered a pixel up and down for as long as the camera was on its way. While the view moves, each is moved by what is left of its own. A level that lets a layer rise by a sum of its own says what it hangs on (`Art.hangs`).

**4. At rest nothing of this is seen.** A still picture is what it was, to the pixel.

**5. What the view's height decides comes and goes** (`alive/comes.ts`). The moon that is lifted over a ridge, one cloud more for a taller sky and a lamp in the wood that stands on the street's steps were in one place in one frame and in
another in the next.

**6. The camera follows as it did, but what it is given does not jump.** Its ease is Lars's to judge and is not touched. A level's floor, what can reach him, his own pace on what carries him, the sledge's lead and the way to a boss at its entrance are
each eased before the camera follows them (`floorAt`, `threats`, `movedBy`, `seated`, `setOut`). What can reach him must be seen as early as before: the frame walk holds it.

**7. Motion is measured, not looked for in stills.** `render/still.test.ts` holds the first three for every level. `tools/motion.ts` plays every level by its proved route with the page's own camera and gives four lists: what moved otherwise
than its share, what shivers, what pops, where the camera jerks. Every round that touches a layer or the camera runs it before and after.

## Consequences

- Whoever draws something far away must not ask where he is (`him.y`). The test says which level and which layer, if somebody does.
- Where the camera stands against a level's foot or top (Bjørvika's quays, Akershus's walls) it cannot go with him on to a ledge, and what is far away then glides the last of the way after he has landed, under three seconds at the longest. It must end where a still picture has it.
- The tool also lists what is meant: sails that are set, coins that turn, a train. A list is where to look, not what to mend.
- With reduced motion the far layers go as the street does, as before, and nothing comes by degrees.

## Considered and not chosen

- **Hold the height he took off from, and let it go as he lands.** The least code. It hops once at every landing on to something higher, by the height of it.
- **Place the far layers by the canvas,** as on a phone on its side. Nothing would hop, and half of an upright picture would be empty sky or bare hill: orders 45, 58 and 81 put them round him for that.
- **Ease the hop,** so that the hills follow him softly. They would still go up when he jumps.
- **A camera with an ease of its own that cannot jerk** (a spring). It would change how the whole game feels in the hand, and that is for Lars.

To undo it: `git revert` of order 138's commits.
