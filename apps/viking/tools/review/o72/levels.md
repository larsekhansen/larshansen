# Order 72, item 1: the game's own players learn the snappy body

Order 71 played the classic body's scripted routes with the snappy body; four went another way (`SNAPPY_ROUTES`: Rådhuset did not clear,
Holmenkollen passed its third flag, Akerselva and Gamlebyen lost two hearts each), and its sloppy table said how well old plans fit the
snappy body, not how hard the levels are. Here the snappy body has routes of its own where it needs them, and the sloppy players play
those. No level, box, timing, heart, coin, door or enemy changed, nor either body's numbers: only the tests' and the tools' plans.

## 1. The scripted routes

`SNAPPY_OWN` in `apps/viking/src/levels/routes.ts`: each a copy of the classic route with the moves its timing needs changed, beside the
classic route in the level's own route file (`levels/routes/<id>.ts`, `<ID>_SNAPPY_ROUTE`); the classic routes are untouched. The other
ten levels and the encore play one route with both bodies. `?debug&auto` plays the route of the body he plays (`debug.ts`).

| Level | Classic route's clear | Snappy route's clear | What the snappy route does differently, and why |
|---|---|---|---|
| Langkaia | 61.5 s | 50.9 s | shared |
| Akershus festning | 57.4 s | 55.6 s | shared |
| Rådhuset | 77.0 s | 72.7 s | **its own**: the leap onto the clock's hand goes half a second after a tip has come to the bottom, not as it does: the snappy jump is the same arc in four fifths of the time and came down beside the tip before the tip came round (any leap 4 to 119 steps after the tip's first step at the bottom clears; 30 is well inside) |
| Slottet | 61.3 s | 57.3 s | shared |
| Holmenkollen | 44.1 s | 43.6 s | **its own**: over the snow block before the snow cannon by a jump aimed at the third flag behind it (the classic route's hop came down through the flag's pole; the snappy body, steering four times as hard, carried it 40 px over), and onto the inrun by walking on past the hut's deck before letting go (the classic body slides off the deck onto the inrun; the snappy body stops at once on the deck's last two pixels, where the inrun does not draw him: the sloppy player stood there until its time ran out in 25 of 120 runs) |
| Akerselva | 65.5 s | 57.9 s | **its own**: over the first rat and over the hedgehog by a jump of their own, taken 14 px off them (the classic route's walks hop each as it comes close: with the snappy body a quarter sooner, the rat walking away and the hedgehog toward him, the hop came down on them, the rat's bounce up into the first wasp: two hearts; 8 to 20 px clear the rat, 4 to 24 the hedgehog); and the ski pole's three dashes a fifth sooner into their jumps (10, 6 and 10 steps where the classic route's are 12, 8 and 12): the first came down on the far edge of the dry mill race, a step higher than the sloppy player's timing often puts him, which went off route there in 71 of 120 runs |
| Nordmarka | 60.6 s | 57.0 s | shared |
| Stortinget | 63.0 s | 53.4 s | **its own**: its last three hops up the steps at the end of the siding. The first two let go of the direction sooner (after 9 and 6 steps, where the classic route's let go after 12 and 12), so each comes down where the classic one does (the snappy body stops in the air at once; the classic body carries on); the third, up off the crate, is a jump straight up steered right from its sixth step (the snappy body, at a full run in two steps, walked off the crate whenever the sloppy player's keys came a few steps before the jump). With the classic hops the sloppy player went off route in 56 of its 120 runs, the scripted player cleared all the same |
| Ekeberg | 63.4 s | 59.5 s | **its own**: across the quarry on the sheep he steers for where his speed carries him in 5 steps, not 7. A sheep's bounce is the world's flight (ADR 0059) but his keys answer in it at the snappy body's rate, so with the classic aim he braked short; the sloppy player came down on the rock beside a sheep and went off route in 78 of 120 runs. An aim of 4 to 6 steps clears with no heart; 3 or less falls short of the first sheep |
| Gamle Oslo | 83.1 s | 60.4 s | shared |
| Bygdøy | 76.3 s | 64.3 s | shared |
| Vigelandsparken | 56.2 s | 44.8 s | shared |
| Korketrekkeren | 48.4 s | 49.6 s | shared |
| Østensjøvannet | 49.9 s | 38.4 s | shared |
| Bjørvika | 67.0 s | 66.3 s | shared |
| Gamlebyen | 103.5 s | 93.6 s | **its own**: every stomp aimed for where his speed carries him in 3 steps, not 7 (`stomp`'s `lead` in `game/bot.ts`, 7 by default as before): the classic aim braked short with the snappy body, which stops in the air in about 3 steps, and came down at the side of the first and third guards on the bishop's wall (two hearts). An aim of 0 to 6 steps clears with no heart; 3 is the middle |
| The encore | 22.9 s | 21.9 s | shared (the fight waits for Loki's poses) |

Every level's snappy route is held by `levels/levels.test.ts` to every ask the classic route is held to: it clears, the rune taken, no
fall, every flag raised in turn, no heart lost, under 150 s; and the feather's way to the bracteate along it (`goldWays`, built from either
body's routes) reaches it. `SNAPPY_ROUTES` and `SNAPPY_GOLD`, where a level that could not be held would be named, are empty. The encore's
test holds the snappy body's win as the classic one's (three stomps as he poses, no heart, he leaves). `bun sloppy.ts ks=0` with
`FEEL=snappy ROUTES=snappy` clears every level, as the review's README asks of any route.

**One ask is not held, and it is the level's, not the route's: the time floor.** The classic test holds a scripted clear to forty seconds or
more (Gamle Oslo eighty), the order's measure of a level as it was built. With the snappy body Østensjøvannet clears in 38.4 s and Gamle
Oslo in 60.4 s, under it (and under it in the snappy body's own time too: 80 s run a quarter faster is 64). No route is slowed to meet it
and no level was touched: the snappy test holds those two at 37 and 58 s (`SNAPPY_FLOOR`), so a change shows. It is item 4's matter.
