# 0120. The place's own creatures may take what a level is dressed up in

Decided 2026-12-27 by the order 141 implementer, on the lead's order (`docs/games/orders/141-swan-lake.md`), from the aspect map's Q1, W2, S4 and P5, and S5 for its second part.
Amends [0112](0112-each-level-dressed-by-one-idea.md) (each level dressed by one idea of its own) and [0111](0111-what-an-enemy-shows-and-what-it-does.md) (what an enemy shows and what it does). Within [0014](0014-personal-details-discreetly.md), [0039](0039-colour-says-what-a-thing-is.md), [0098](0098-fair-warning.md),
[0107](0107-he-has-dressed-the-city-up.md), [0110](0110-he-may-be-nearly-caught.md), [0114](0114-where-words-stand-while-he-plays.md) and [0117](0117-what-is-far-away-stands-still.md).

## Context

In thirteen levels the flag's ring has taken Loki's things off by itself: they fall, let go, roll up, go out. At Østensjøvannet somebody lives. It is a nature reserve, it is spring, and everybody there is building.

But it is also the level where birds hurt. Three swans strike when he stays in their water, three gulls dive from their nests, ducks and coots walk at him, and a heron he may stand on flies off under him. A flock that comes for Loki's things is thirty more birds in the picture, and he who has learnt that birds are to be watched will watch them.

## Decision

**1. The ring wakes them, and they do it.** He has put on Swan Lake round the whole lake, with nobody in it but himself. At each flag some of those who live there take what they can use and go off with it: the wigs from his audience, his tutus one by one, the curtain, the end of his skirt, and at last the painted sunrise, which had the real one behind it. One or two at the first flag,
a whole flock at the last. They are not angry with him. They have not noticed that it was a ballet.

**2. They are told from what can hurt him by four things, all of them held:**

- **Where they are.** On the near layer (0.4) or farther, in its haze, over the far bank. None of them ever crosses the lane.
- **Which way they go.** They were there already (on the water, in the reeds, in a birch), or come from behind him over the edge of the picture, never out of thin air, and go up and off with it. Nobody comes toward him. (One half of the curtain goes back over the lake, high above and far behind him.)
- **What they look like.** No outline, no neon, no red, their own quiet colours (`alive/dressed.test.ts` holds the colours).
- **What they are.** Mallards, geese with goslings, thrushes, coots, and gulls small and far off. **Nothing of it is white with a long neck.** His own swans are pink. The only white swans on the lake are the three that mean it.

**3. What a level warns with, its dressing leaves alone.** On this lake that is a glint and a ring on the water, a leaf that trembles, something that stands still in the water, a white neck. None of it is in the ballet, neither in the lane's plane nor near it. Another level has other words for danger, and whoever dresses it up writes them down first.

**4. He is there himself, and a stage is kept free.** For the nine seconds of the long crossing he dances on a raft. Where he is follows from the viking's `x`, what he does from the step, and nothing is remembered. What the level has nearer than the ballet (birches, a house, a fence) stood in front of it in five places, his last bow and the grebes among them; `Stage`
(`alive/midground.ts`) leaves it out there. Undressed it all stands.

**5. An animal may have an opinion before it has a warning.** A swan gives him three seconds in its water, and that was told by nothing. Now its neck says how long he has: longer for each second, its head after him, away, and after him again. **The hiss stays the hiss**: neck low, wings half up, and nothing before it looks like it. The clock was always the rules'; the drawing reads it.

**6. The last thing is not a joke.** At the rune two great crested grebes rise breast to breast on the gold water. They have danced here every spring, long before him.

## Consequences

- With reduced motion nobody flies, turns or claps: each piece fades from his to theirs, he stands on his raft in two places, and the grebes are breast to breast, still.
- The near layer is drawn twice here, once in the water. What stands on it has its picture upside down for nothing, and costs twice.
- Birds in a flock flash like stripes do. They fly seven and not twenty, in two beats and not one, and the cloth they carry has tones that are near each other (`render/flash.test.ts`).
- The swan is a small part finer also without the dressing: its neck is joined to its body. That row was a line of water in it.
- Another level may let its own creatures take his things, if they would have use for them. In a level where the same creatures can hurt him, point 2 is asked first.

## Considered and not chosen

- **Birds that attack his things.** It is funnier for a second, and it teaches him that a flock is angry.
- **The swans themselves in it.** They are the only thing on the lake he must watch for three seconds at a time.
- **Himself on the island,** where he would be nearer. There the gulls dive.
- **His own music.** He dances to what plays at the lake, in its beats. There is no bar of the ballet's.

To undo it: `git revert` of order 141's commits.
