# 0141. By the fire

Decided 2026-12-31 by the order 152 implementer, on the lead's order (`docs/games/orders/152-the-fire.md`). It adds to [0136](0136-the-raven-comes-along.md) and [0137](0137-how-a-talk-is-turned-and-left.md) and changes nothing in them for the levels that had him.

## Context

The scene by the fire is the heaviest in line 1 until the last one, and it is over in seven lines. What it says is not in the words. A talk as it was made for Langkaia ends by going away in a quarter of a second, and wherever it was not said it is said at the rune.

## Decision

- **After the last line it is quiet.** A scene can have `rests`: the first press on the last line takes the words away and leaves the two faces by the fire for two seconds, and then they go slowly (0.7 s). A second press, or a step to either side, ends it at once, like any other line. Nobody is held.
- **The fire's light is in the faces.** One drawing, lit twice: the painter paints each look once, and what the fire touches is laid over it in two strengths, taken turn about as the fire burns. It costs two small copies a frame.
- **It is told by the fire or not at all** (`here`). Not at the rune: there is no fire there, and a card and its jokes would be next. Whoever runs past has it to come another time, and nothing says that something was missed.
- **What is quiet round it:** the music is down while they talk and a good while longer; the fire is heard, and nothing else, while the last line stands. No sign speaks for seven seconds after, or for two when he has walked on: the next one warns of the troll.
- **A reply takes its question along.** At the station what he says answers a word heard some seconds before, or a whole level before for one who has run on. So the loudspeaker is in the talk itself: it says the word once more as the first line (`speaker` in `words.ts`), in a balloon of its own that comes out of a drawn horn, over the two faces, and then he answers. (At first it was only heard again in the level before the talk; the eye is on the faces by then.) A newcomer had been given the reply alone. No newcomer has played it as it is now; an untold reader of two stills connected the no to the word, and gave the word to the raven, which is why the horn is drawn; the next one, with the horn, had both right.
- **He does not look at the viking.** In the level the raven looks into the fire all through the last line, and flies on only when the viking has gone (`stays`).

## Consequences

- `rests`, `here` and `stays` are three words a scene or a level can have. None but Nordmarka has the first two.
- The fire is drawn again over the forest's dark and over the headlamp's mist (`hearthBurns`), or it is a fire seen through fog.

## Considered and not chosen

- **Told at the rune like every other scene.** More would hear it. It is the wrong place, and it is the one scene where the place is half of what is said.
- **A longer silence.** Two seconds (110 steps) was chosen on the desk and seen on film; no other length was tried. If it feels short or long in the hand, the number is `quiet` in `raven/scenes.ts`.
- **A tear, a lowered head.** STORY.md has it: it is told lightly, or it is not told.
