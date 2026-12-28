# 0124. The map shows where the gold is, by the stations he has cleared

Decided 2026-12-28 by the order 144 implementer, on the lead's order (`docs/games/orders/144-keep-him-moving.md`), from the aspect map's S6 and S1.
Within [0039](0039-colour-says-what-a-thing-is.md) (colour says what a thing is) and the header's slots (order 18: the filled and the empty).

## Context

Each of the sixteen levels hides one gold bracteate. The header counts them, and the card says of the last level whether he found it. Nothing says *which* are missing. He who has nine of sixteen has to run every level again to find out where the seven are, and nobody does.

## Decision

**1. By each station he has cleared hangs the bracteate he found there, or the empty place where it is missing.** Left of the rune's stone, at its height; the waffle for a clean run is to the right. The gold is the game's own bracteate, dot for dot the one in the level, in the header and on the card. The empty place is the header's empty slot: a dashed ring of the same size, with its loop, and a faint shade in it.

**2. By a station he has not cleared there is nothing,** also when he took its gold and fell in the water after. The map tells what is behind him, never what is ahead.

**3. It is told by shape first.** Round among square stones, twice the size of a coin, with a loop. Filled or empty. The colour comes on top of that.

**4. No words and nothing to press.** Who does not wonder what it is loses nothing.

**5. What he brings back falls into its place while he looks, once.** The empty ring is there when he comes, and the gold comes down into it, turning, with a coin's small sound and a gleam over it. It is remembered on the page and not in what is saved: a page opened anew shows it hanging.

**6. When all sixteen are found they hang on a string,** as they were worn: a bead of gold and one of glass on each side of the loop, and a gleam that goes down the line from station to station.

**7. Where something else stands in its place, the gold moves.** It hangs over the roof behind it, up to twelve pixels higher (Langkaia, Rådhuset, Holmenkollen, Bjørvika): an empty ring is lost on brick. On 17 May it hangs over the flags.

## Consequences

- `levels/kartGold.ts` with `kartGold.test.ts`, fetched with the map's look. The level's map of the bracteate (`alive/things.ts`) is shared, so that the two cannot drift apart.
- An `Art` may say that something `landed` in this step, for its sound. Only the map does.
- After dark only the disc's rim glows, as the frame of the rune's stone does. With the whole disc lit it was a lamp.

## Considered and not chosen

- **A mark on the station's board.** The board is words, and it is full when the time is on it.
- **The level's own "found before" outline for the missing ones.** There a pale gold ring means that he *has* it.
- **A ghost of the gold,** the disc in grey. At a phone's size it is a stone.
- **A hint of where in the level it hangs.** The level is the hint.

To undo it: `git revert` of order 144's commit that names the map.
