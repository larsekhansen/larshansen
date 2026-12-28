# 0122. What he puts up may light the night, and what each flag gives back is the dark

Decided 2026-12-28 by the order 143 implementer, on the lead's order (`docs/games/orders/143-the-fair-in-the-ruins.md`), from the aspect map's Q1, W2, S4, P4 and P5.
Amends [0112](0112-each-level-dressed-by-one-idea.md) (each level dressed by one idea of its own) and [0115](0115-the-sky-may-be-dressed-too.md) (what he hangs in the sky). Within [0039](0039-colour-says-what-a-thing-is.md), [0098](0098-fair-warning.md),
[0103](0103-made-as-it-comes-into-view.md), [0107](0107-he-has-dressed-the-city-up.md), [0110](0110-he-may-be-nearly-caught.md), [0111](0111-what-an-enemy-shows-and-what-it-does.md) and [0116](0116-the-darks-own-light.md).

## Context

Gamlebyen is the last of the sixteen levels to be dressed, and the last before the end of line 2. It is played by night, among ruins, with torches. The place's idea is that something stood here: the town burned, and moved, and the stones lie where they fell. A joke that only hangs something on the ruins says nothing of that.

The night is also where the enemies are easiest to lose. A pink rat, an orange archer and an arrow stand out because everything behind them is dark, and a fair is the opposite of dark.

## Decision

**1. He may light the night.** In Gamlebyen Loki has put up a fair on the ruins, and it is large, lit and high in the sky. Its light is in the sky too: a glow over the town that is a seventh weaker for each flag, until at the seventh there is none.

**2. What a flag gives back is the dark, and what was there.** Each ride goes dark once, one way, a part at a time, and never comes on again. When its lamps are out it turns out to be a thing the old town had, *with the same shape*: a gate is a stave church's portal, a bouncy castle a church, a carousel a horse mill, a big wheel a crane somebody walks in, targets are shields, a laughing face is a hall's gable. And the stars come where the glow was. By the harbour he is alone with the torches and the Milky Way.

**3. His lamps are told from everything that means something by four things, all of them held:**

- **The colour.** Warm white, his pink, his lime. Never the enemies' red and orange, never violet or cyan, never the ledges' yellow.
- **The shape.** A lamp is a square of two pixels in a row of them. Nothing of his is a round copper thing the size of a coin.
- **They burn.** They do not blink and they do not run. What changes in this level by itself is a warning.
- **The foot is dark.** The lower part of every ride is in its own shade, and so is the lower part of what it becomes. The street's things are read against the lower part.

**4. Where a ride goes by behind an edge the edge gets a seam.** Beside each stone that ends in open air with a ride behind it there is a narrow dark line, on the street's own canvas. Whatever is lit behind it, he sees where the stone stops. A wall that rises gets its seam when it has risen, not before.

**5. The last thing may turn out to be somebody else's.** At the seventh flag the roller coaster goes dark and its humps go down, one after the other. Two do not. They were the sea serpent's all the time, to the pixel, and now they move. Everything of his is gone before the serpent's first move.

**6. The place itself, whole, may be the end.** After the rune the old town stands there in the morning, as it was: turf roofs, smoke straight up, church, hall, ships, a horse, somebody opening a shutter. There is no joke in it. One thing of the fair is left, a balloon, because a child has got hold of it.

**7. Whose turn it is, and when there is nothing they can do.** Of two who shoot by turns, he who has shot says with an open hand that it is the other's. One who cannot shoot at him, because he is too near or past, shows that: his palms come up, or he waves. What an enemy shows may tell the truth about a rule. The bent bow stays the wind-up's alone.

## Consequences

- All sixteen levels are dressed (#457).
- `Worn` has `shines`: a piece that is drawn over its layer's haze and night, or a lamp in the night is a grey dot. It gives its unlit parts the hour's colour itself (`hourOf`).
- `Overhead` has `low`, for the one hung sky that wants the far ridge moved (Nabolaget). Gamlebyen's leaves the ridge and the moon as they were.
- He follows from the step and the flags in the wheel, and nothing is remembered, so a page opened in the middle of the crossing shows him where he would have been.
- With reduced motion nothing turns, breathes or rides. The lights are on, then off, and he sits still in his gondola.
- The modern blocks behind the old part of the town are low timber houses while the level is dressed. Undressed they are as they were.

## Considered and not chosen

- **Lamps that run round the wheel,** as at a real fair. It is the first thing one thinks of, and it is a beat where beats mean danger.
- **A fair on the ground,** with stalls he runs between. Then every stall is a wall or a ledge.
- **The rides torn down at the flags.** Then the old town has been hidden and not found.
- **A barrel organ.** The level has its music, and the dark is quieter without it.
- **Lighter stone instead of the seams.** The stone's light is the moon's, from the left, and it says what is up and what is down.

To undo it: `git revert` of order 143's commits.
