# 0115. The sky may be dressed too, and what a flag gives back may be better than what was there

Decided 2026-12-26 by the order 136 implementer, on the lead's order (`docs/games/orders/136-he-has-dressed-the-northern-lights.md`), from the aspect map's V1, V3, Q1, W2 and S4.
Amends [0107](0107-he-has-dressed-the-city-up.md) (a piece stands on a landmark, belongs to one flag, and when it is gone the place is as it was) and [0112](0112-each-level-dressed-by-one-idea.md)
(one idea a level, a piece of it at each flag). Within [0014](0014-personal-details-discreetly.md), [0039](0039-colour-says-what-a-thing-is.md), [0098](0098-fair-warning.md), [0103](0103-made-as-it-comes-into-view.md)
and [0108](0108-what-it-should-feel-like.md).

## Context

Gamle Oslo is the last level of the first line. Half of its picture on an upright phone was an empty night sky, with a green shimmer behind the roofs that nobody saw. Every dressed level so far has six or seven things on
the ground, each seen for two seconds. Here there is one place that is in the picture all the time, and nothing he needs is in it.

And an ordinary sky given back would have been a poor reward for a whole line.

## Decision

**1. One thing may hang over a whole level** (`Art.overhead`, `Overhead` in `alive/dressed.ts`). It belongs to every flag: each lets go of one part of it, in a way of its own, and no two alike. Gamle Oslo's northern lights
are Loki's head.

**2. What is given back may be better than what the level had.** Behind the last flag stand real northern lights, larger than the level ever showed. A place is not only put back; it has got something for being fought for. It is
always the place's own (a clear winter night there has such a sky), never a prize or a trophy, and nothing on it says that it is one.

**3. It is a thing he has hung up, not he.** It looks at nobody, follows nobody and does nothing. A face as wide as the sky that turned after a player would be an enemy, and this is a joke.

**4. By each flag something small near the player has the sky in it:** the snow on a roof, a skylight, a lantern, a spire, a window, the snow in the street. A sky is far off, and he looks at his feet. It turns with the sky.

**5. The largest thing on the screen is the slowest.** A part lets go over two and a half to five seconds. No pixel goes there and back more than three times in a second, and what does so once is under what the flash rule
([0098](0098-fair-warning.md)) lets flash over and over. While a boss is awake nothing in it changes at all: the clock of the sky stops, and goes on when the boss is done.

**6. Its colours are not the invaders'.** His pink and lime up there are thinned with the night, so an enemy in front of the lights is still the loudest thing on the screen. A test holds the distance.

**7. It is made in small parts, a little a frame,** and at a level's start it comes up over the first second and a half and is not there at once. A sky that is late costs nothing; a frame that is late does.

**8. Where it is not the hour for it** (a player may ask for a day on the map) it does not hang, and nothing on the ground has its light.

**And at Ekeberg he may be seen once more** ([0110](0110-he-may-be-nearly-caught.md)): small, far off, his back to us, at the last flag. It is the hill's joke that ends with him: everybody screams for a star, and when it is quiet it is he
who screams. He is not within reach and never was.

## Consequences

- Only one level has a sky of this kind. A second needs as good a reason; two would make it a trick.
- `levels/nabolagetHis.ts` is the largest file of its sort. The strands, the face and the shades are drawn there from a few numbers each, and `apps/viking/docs/DESIGN.md` says which.
- The far ridge stands lower and lighter under what hangs, or it would cover his grin, and darken what the coins over the roofs are seen against.
- With `&undressed` the level is as it was before, the green shimmer too.

## Considered and not chosen

- **The sky as it was, given back.** True to 0107, and flat: after six flags there would be less to look at than before the first.
- **A head that looks after him, or grins wider when he is hit.** Funny once, and then an enemy that cannot be fought.
- **Full neon in the sky.** It is what he would do. But the crows in front of it were lost.
- **Loki at the deck's railing at Ekeberg,** where the sign about the view is. From the last flag that railing is out of the picture on an upright phone. He has got a railing of his own on a crag behind the restaurant.

To undo it: take `overhead` and `dressed` out of `art` in `levels/nabolaget.ts`, `dressed` out of `levels/ekeberg.ts`; all of it, `DRESSED.on = false` in `alive/dressed.ts`.
