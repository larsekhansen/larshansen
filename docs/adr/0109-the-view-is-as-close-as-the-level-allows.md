# 0109. On an upright phone the view is as close as the level allows

Decided 2026-12-25 by the order 130 implementer, on the lead's order (`docs/games/orders/130-one-step-closer.md`), from the aspect map's V4, P6 and V1. Amends
[0066](0066-him-larger-on-an-upright-phone.md): its 216 art pixels were every level's least width, and are now the least of the levels that need them. Within
[0008](0008-hearts-lives-enemies-pits.md) (an enemy is seen for a second before it can reach him), [0021](0021-the-upright-view-stands-him-two-thirds-down.md),
[0098](0098-fair-warning.md) and [0108](0108-what-it-should-feel-like.md). Before and after: `apps/viking/tools/review/o130/`.

## Context

0066 set 216 because the furthest-reaching thrower (12 tiles) must fit in the view with him. Those throwers stand at Bygdøy and Bjørvika, and every other level paid for them: he was
23 CSS px tall in a picture 844 tall.

## Decision

**1. The least width is the level's.** A level that has earned it (`LevelDef.closer`) asks for 180 (`CLOSER` in `alive/closer.ts`): one whole step of the kit's `k`, never two. He is 28 CSS px
tall on the iPhone and the 360-wide Android (23 before), 32 on the Pixel (27). The line map, the maze, a phone on its side, a tablet and a desktop are as they were.

**2. What the view loses is behind him.** The camera leads him by half of what the view lost, in the way he goes, so the edge ahead stands where today's stands, at a level's start too, where today's is held at the world's edge. After a turn it waits as long as the
turn takes (18 steps) and is round by step 50, so the view does not turn faster for it. Carried along while he stands (Rådhuset's gondola), the way he is carried is ahead.

**3. An enemy behind him gets less room than one in front.** In the closer view the camera no longer goes back for what is behind him before it can reach him, or for what he outruns.

**4. A deep drop is looked down.** Where the closer view hides a landing that today's shows, the level names the edge (`Closer.down`), with an amount of its own for a short screen (a
browser's bars up).

**5. A level earns it by measure, or stays at 216.** No fault in ADR 0008's promise, as far ahead at a full run, every landing seen as today or just seen. `game/closer.test.ts` holds it
on fourteen screens. No enemy is moved and no level changed to pass.

| Closer | At 216, and why |
|---|---|
| Langkaia, Rådhuset, Slottet, Akerselva, Stortinget, Ekeberg, Vigelandsparken, Østensjøvannet | Akershus: after the cannon the brazier at column 58 comes into view 45 to 48 steps before him, and no view this narrow can do better at that speed. Holmenkollen: 31 to 39 px less ahead on the inrun. Korketrekkeren: the sledge leads the camera itself, and a kid throws after 43 to 47 steps. Bygdøy, Bjørvika: throwers that reach 12 tiles. Nordmarka, Nabolaget, Gamlebyen, the encore: a boss needs more room (#275) |

## Consequences

- He runs nearer the edge behind him: 32 px from it on the iPhone, 26 on the Android. That is the price, and it is where the picture says least.
- A ledge he has passed and turns round to can be out of view for up to half a second.
- The kit has one opt-in more: `Stage.minWidth`, read at each `resize`.
- `?debug&wide` gives any level the page's own width and camera.
- **Undo:** `CLOSER = 216` in `alive/closer.ts`, or take `closer` out of a level.
