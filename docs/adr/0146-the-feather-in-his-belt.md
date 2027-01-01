# 0146. The feather in his belt

Decided 2027-01-01 by the order 154 implementer, on the lead's order (`docs/games/orders/154-again.md`). What it means is Lars's (`docs/games/STORY.md`).

## Context

After Ekeberg one feather is left. The viking has it with him until the wind comes back, at the very end of the story. He is ten pixels wide.

## Decision

- **From Ekeberg on he wears it in every level,** whoever has been told of Ekeberg and nobody else (`feathered()` in `raven/story.ts`). It is asked as a level begins, so it never comes or goes while he plays.
- **It does not stir.** The same five pixels at the same place by his buckle in every pose, whatever he does and whatever blows. Two poses are without it: flat on his back he lies on it, and his helmet flying off has no belt.
- **A pale quill and a black vane, up and out behind him, past the cape.** That is how it lies on the deck, and how it stands in the lane's large picture since this order.
- It is laid on the frames he has (`quilled` in `alive/him.ts`). The kit's frames, the maze's man and the front page's do not know of it.
- **Under `?debug` he has none,** unless the address says so (`&quill`, or `&talk` and `&new` where the story has come that far). So the tools' pictures tell nothing and are what they were.

## Consequences

- At this size nobody can name it: of six who were shown the small viking alone none said feather, they said an axe, a handle or a tail. All six who had seen the deck first said it was the thing from the boards, and all six who had seen the lane's large picture said it was the same feather, or probably.
- The order asked for three or four pixels. With four it was a hook.
- The day the wind comes back it must stir. That is one frame more, and the only one it will ever have.

## Considered and not chosen

- **In front, or on his hip.** In front it was something in his hand. On the hip it was a stain on his trousers.
- **Flat along his back, as it was in the large picture.** Three of six took it for a wing under the cape.
- **Straight, in the large picture.** Readers who were asked said feather, or a blade; a newcomer who was not asked said sword. It is bent, broad and blunt now.
- **A longer one.** The page keeps three pixels round him.
