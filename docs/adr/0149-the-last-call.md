# 0149. He calls for the last time

Decided 2027-01-01 by the order 155 implementer, on the lead's order (`docs/games/orders/155-it-usually-works.md`). It amends [0136](0136-the-raven-comes-along.md): that he calls at a level's first flag is true of line 1, and only till this has been told.

## Context

At the first flag of eight levels the raven has called «Vindr.» and nobody has answered, or the wrong one has. On Ekeberg somebody did. Then his brother died again. On line 2 the two of them are on their way to fetch him, and a bird who still calls at every first flag has not understood it. The story has one call left in it, and it is said to a feather.

## Decision

> By the ship that was dug out of a grave, on Bygdøy, he calls into the feather in the viking's belt. Nobody answers. After that he does not call at any first flag again, in any level, and nobody says so.

- **He is on line 2 for whoever has been told of Gamle Oslo** (`AFTER` in `raven/story.ts`), and for nobody else. In those levels (`quiet` in a level's `ravens`) he calls from no first flag, does not look when a crow is stomped, and is not put out when he is run past. He sits there, sees who comes, and flies on.
- **Line 1 too, once Bygdøy's has been told** (`calledOut`): whoever goes back to play Langkaia again finds him there, and he does not call. One level is excepted: where what he has to say begins with the call (Slottet) and it has not been said, he calls.
- **He hops down to the belt** for it, lower than he has ever sat. One picture stands in place of the two faces, in the talk's own frame: the belt, the feather, his bill (`raven/near.ts`). It has two looks, he calls and he listens; he blinks once while he listens, and there is one look more for whoever presses (below).
- **Then there is nothing for two and a half seconds** (`LISTENS`, 150 steps), and not two, which was the least that was asked for. The music and the place's sounds are away. No press makes it shorter, and nothing shows that one is waited for. Left or right leaves it, as in any talk.
- **But a press is seen** (at the review). Whoever presses in the silence is looked at: his bill stays by the feather, and his eye goes to them for two thirds of a second, and back (`hushes` in `raven/near.ts`, `HUSH` in `raven/acts.ts`). It lasts no longer and no shorter for it. Two of three newcomers had pressed there, got nothing, and written that the game had stuck.
- **The joke is after it and never in it.** The balloon is gone before the silence begins, and the next line has the two faces back.
- **Whoever stops there at all has it.** After a tenth of a second he begins to hop, the music goes, and the picture is there after about a third ([0152](0152-two-talks-in-one-level.md)).
- **A press from before anybody can have seen the picture does not shut it** (`UNSEEN` in `raven/talk.ts`): one that began in its first 24 steps is not heard till it is let go, or has been held for three quarters of a second. In every other talk a step to the side goes at once and a jump in the first quarter of a second is still a jump; there what is lost can be had again at the next place, and looks the same.
- **Whoever runs on past him has heard nothing and is told nothing.** It comes at the rune, with its silence, or the next time.

## Consequences

- To take the whole of it out: `bygdoy: "stands"` out of `TALKS`. He then calls on line 1 as before.
- To let him call on line 1 again and keep the rest: `calledOut` to `() => false` in `raven/story.ts`.
- A level of line 2 gets `quiet: true` in its `ravens`, and no `call`. `raven.test.ts` lists them (`LINE2`).
- Whoever ran past him at every flag of line 1 has heard the call once, on Ekeberg, where it was answered.

## Considered and not chosen

- **That he opens his bill at the flags and nothing comes.** It was in the order as something not to do. It asks to be noticed.
- **The call in the level, as at the first flags.** The feather is five pixels there, and nobody would see whom he calls.
- **A silence where nothing stirs.** It was built so, and the first newcomer took it for a picture that had stuck. One blink, as in every other talk, and he is somebody who waits.
- **The bill open toward the viking and the feather beside it.** It was built. Three of three said that he speaks to the viking. In the second build he bends to the feather, his eye is on it and the balloon is clear of it, and three of three said that he leans to what is in the belt.
- **That he waits for somebody to stand still, as elsewhere.** It was built, two thirds of a second and his hops on top. Three newcomers of three came up on that deck, said hello to him and went on, in five visits. What it took is in `apps/viking/tools/review/o155/after.md`, section 4.
- **Another length of silence.** Two and a half seconds is the only one that was built. Lars is to go by the feel of it; the number is `LISTENS` in `raven/acts.ts`.
