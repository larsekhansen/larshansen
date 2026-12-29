# 0125. A level's own pictures go when he is two levels on

Decided 2026-12-29 by the order 145 implementer, on the lead's order (`docs/games/orders/145-as-light-as-before.md`), from the aspect map's T1 and T4.
Within [0002](0002-code-drawn-pixels-no-asset-files.md), [0101](0101-lighter-frames.md), [0102](0102-light-that-falls.md) and [0103](0103-made-as-it-comes-into-view.md), which stand.
Amends [0036](0036-drawn-once-and-copied.md): what is drawn once is kept for as long as it may be wanted, and no longer. Before and after: `apps/viking/tools/review/o145/`.

## Context

What never changes is drawn once and copied (0036), and nothing said for how long it is kept. It was kept for good. Every level painted its own ground, houses, clouds, poses and signs, and since order 129 everything Loki has hung on them, and all of it stood in memory until the page was closed. Played through in one evening on a phone held upright, the page held 8,895 canvases at the end, 50.3 megapixels, four bytes to each.

Safari on iOS 15 and 16 gives a page 384 MB for its canvases together and draws nothing on those over it, without a word. Safari 17 took that limit away (WebKit, June 2023) and counts them as the page's own memory instead: a page that takes too much is closed. An evening here stood at about half the old limit. It was not a fault yet. It only grew with every level, and with every order.

## Decision

**Everything painted stands on a shelf under its name, and one place lets it go** (`apps/viking/src/alive/shelf.ts`).

1. **A shelf knows where he was when each thing was last asked for.** When he comes into another level, what was last asked for neither there nor in the level he comes from is let go. So a level's own things go two levels on, and what every level draws (him, the enemies, a flag, a coin) stays without anybody having to say that it is shared.
2. **What the line's map draws stays for good.** He is there between every two levels.
3. **Nothing goes on the map, at a lost life, at a restart, by the browser's Back, nor one level back.** Within a level nothing is different from before. The way into a level he left long ago costs what the first way in did.
4. **A canvas let go is made one pixel large,** 32 of them a frame. WebKit frees a canvas's pixels when its size changes, and otherwise only when the page next clears up, which may be long after. One pixel and not none: a copy from a canvas of no size is an error.
5. **The kit's sheets of small pieces go by the set.** One sheet holds many pieces, so each place has its own set (`SHEETS`), and the set goes as one thing.

Two levels and not one, because he goes back: to a level he has just left, for a coin. And because what all levels share is not seen in every first second (his pose as he is hurt, the plate of a boss), so a rule by what is in view would throw it away and make it again in every level.

The kit has two new hooks, unset unless a page sets them: `STAMPS.kept` (`frames.ts`) and `SHEETS.now` (`kept.ts`). Only the viking page does; the front page and the maze run the code they ran.

## What whoever paints something must do

- **Keep it on a `new Shelf(...)`, never in a `Map` of canvases of your own.** `alive/shelf.test.ts` reads the source and names the file that does. The few that have a rule of their own stand in a list there with the reason.
- **Ask for it by its name each time it is drawn** (`custom`, `known`, `prop`, `farPiece`, `stamp`), and do not hold a large piece in a constant: it would be empty when he comes back. The same test finds one.
- Nothing else. A piece made by `prop`, `custom`, `farPiece`, `stamp`, `kept` or `sheet` is on a shelf already.

## Tried or thought of, and not chosen

- **Letting go as he leaves a level.** Then the map, which he sees for two seconds, would cost him the level he may be going back into.
- **A limit in megapixels, the oldest first.** The oldest is often what every level draws, and a tall window reaches the limit in one level.
- **Each level saying what is its own.** Sixteen files to remember it in, and the first one forgotten is a leak that nobody sees.

## Consequences

- After the same evening the page holds 2,445 canvases and 20.4 megapixels, not 8,895 and 50.3 (on its side 2,353 and 15.8, not 8,372 and 46.1). Before the dressing it
  was 5,756 and 36.5. It no longer grows: after Langkaia played once more at the end it holds 12.4 megapixels, where it held 8.6 the first time.
- The most it holds is about 22 megapixels, where two large levels lie beside each other (Bygdøy after Gamle Oslo; on its side Slottet after Rådhuset).
- Within a level no frame costs more or less than before. The way back into a level he left two levels ago is a first way in again.
- Main and this were played through the whole line twice on one page, and every picture was the same, also in each level the second time, long after its own had gone
  (`tools/review/o145/after.md`).

To undo: `into` in `feel.ts`'s `reset` made to do nothing; everything is then kept for good, as before.
