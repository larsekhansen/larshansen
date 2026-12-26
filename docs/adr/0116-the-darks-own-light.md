# 0116. The dark has its own light, and it shows him nothing he needs

Decided 2026-12-26 by the order 137 implementer, on the lead's order (`docs/games/orders/137-he-is-afraid-of-the-dark.md`), from the aspect map's Q1, W2, V3 and S4, and V4 and S5 for its first part.
Adds to [0104](0104-the-dark-has-a-shape.md) (the wood, its dark and his lamp in it) and [0115](0115-the-sky-may-be-dressed-too.md) (what a flag gives back may be better than what was there).
Amends [0114](0114-where-words-stand-while-he-plays.md) (who has the words). Within [0039](0039-colour-says-what-a-thing-is.md), [0044](0044-paint-says-where-to-go.md), [0054](0054-lights-after-dark.md), [0098](0098-fair-warning.md),
[0107](0107-he-has-dressed-the-city-up.md), [0110](0110-he-may-be-nearly-caught.md) and [0112](0112-each-level-dressed-by-one-idea.md).

## Context

Nordmarka is the level where he sees what his headlamp shows and nothing else. That is the whole of its idea, and it is why an enemy there has a glow and a mark is blue. Then Loki hung night-lights all through it, because he is afraid
of the dark. A lamp in a dark wood lights what is round it, and thirty of them would have taken the level away.

And a sign that only tells could keep a sign that warns waiting until the danger was past (Langkaia's rafts).

## Decision

**1. What is drawn in the dark for its own sake lights nothing he needs.** It is drawn over the wood's dark and cuts no hole in it. A lamp lights itself, the bark it hangs on and a few pixels of mist, and every pixel of that mist
keeps away from enemies and their glow, coins, ledges, edges, the ground's top, the blue marks, benches, boards and the hut's own window. That goes for Loki's lamps, for their going out, and for what comes back.

**2. It is held by a test, pixel by pixel** (`levels/nordmarkaHis.test.ts`): everything drawn is laid against everything he looks for. A lamp that is moved a little too near a coin fails, and says which coin.

**3. The dark's own light is the forest's.** Glow-worms, fireflies, foxfire on a bracket fungus, stars, a clear sky, the clouds that shine by themselves on a summer night in the north, and an owl. More of it at each flag. Never a prize,
never a light that somebody has put there.

**4. Between his light and the dark's own it is quite dark for a moment.** Eight steps at the least, for one who runs too. Without it the one only fades into the other, and nobody sees that there was nothing to be afraid of.

**5. Warm white, soft violet, pale lime.** Never blue (the marks show the way), never red, orange or magenta (what hurts glows so).

**6. While the troll is awake the dark holds its breath.** No glow-worm breathes, no star twinkles, no owl blinks. For one who runs from the last flag it all comes sooner, so that it is whole when the troll wakes.

**7. A piece may hang on the way between two flags** (`way`): it goes with its flag, though he does not see it go. Each flag has one of its own besides, and that one he does see.

**8. A sign that warns goes before one that only tells** (`warns`, on the sign in its level). It may cut the other short once that one has been up a second and a half. A sign warns when it speaks of something close by that can cost him a heart
or stop him; when in doubt it only tells. It is never itself cut by one that tells.

## Consequences

- Nine signs of 58 warn. The others are as they were.
- Whoever moves a coin, an enemy or a ledge in Nordmarka will hear from the test if a lamp hangs there.
- The night's sky over the forest is painted a strip a frame from the level's first picture on, and hangs still when he jumps. The far ridge goes up with him, as before.
- With `&undressed` the forest is as it was.

## Considered and not chosen

- **Lamps that light the path a little.** It is what lamps do. It would have been easier, and another level.
- **A toadstool on a stump at the second flag,** as the order had it. The only ground there is half a step before a jump over the bog, where nothing of his may stand. It stands on a bracket fungus on the spruce instead, as on a shelf over a bed.
- **All the lamps alike.** One kind on each stretch is more of him, and no two neighbours are the same.
- **Loki himself in the hammock.** It still swings. That is enough ([0110](0110-he-may-be-nearly-caught.md)).
- **The dark's own light straight away.** The lamps had hardly gone, and it looked as if they had been changed for others.

To undo it: take `dressed` out of `art` in `levels/nordmarka.ts`, and the calls of `hisNight` and `ownSky`; the signs, take `warns` off them; all of it, `DRESSED.on = false` in `alive/dressed.ts`.
