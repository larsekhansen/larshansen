# 0133. How a page of the story is told, and who the two ravens are to look at

Decided 2026-12-30 by the order 147 implementer, on the lead's order (`docs/games/orders/147-the-page-on-ekeberg.md`), from Lars's story ([0132](0132-the-raven-looks-for-his-brother.md)).
The drawings are to be judged by Lars; until he has, everything here can be changed. Extends [0057](0057-faces-when-they-talk.md) (who has a face, and how large it may be). Within
[0002](0002-code-drawn-pixels-no-asset-files.md), [0036](0036-drawn-once-and-copied.md), [0050](0050-the-glamour.md) and [0052](0052-the-encore.md) (nobody real), [0073](0073-the-games-own-letters.md) and
[0016](0016-two-languages-dry-voice.md).

## Context

The story has one scene that cannot be played: a bird finds his brother, and loses him. It has to be read, on a phone, with one thumb, and it is a serious scene. The game had no way to show a picture
that is not a place he stands in, its raven was 56 pixels high, and he had no brother. Nobody knew whether it would hit, so it was drawn as still pictures first, behind an address, with nothing of the game changed.

## Decision

**1. A page is a row of still pictures over the game, and he turns it himself.** One press, one picture: a tap anywhere, or a key that jumps. Back turns it back. Nothing goes on by itself, nothing slides and
nothing flashes. The game stands still behind it, hears no key and wakes no sound. (One thing may have a clock: the silence before "Again", below.)

**2. Size is time.** What should stop him fills the screen: the call, the two beaks, NEI, «Bróðir minn.» What should make him go on shares one: Loki's smile, and the same smile gone. The dark round the frames
belongs to the page, and there is more and more of it until the scream. **One frame breaks its border, once:** the hand.

**3. One picture is seen twice.** Beak to beak, the same two in the same place on the screen, and the second time only one of them does it. Both are placed by the same few lines (`meet` in `page.ts`), so they cannot drift apart.

**4. What may never be shown.** No blood, no wound, no blow, no falling feather. Not whom the hand is for, whether it strikes or grabs, or whether he sees it. No line from NEI to anybody. The raven who is dead lies on
the boards as no live bird lies, and that is all. **Nothing after the hand may be funny before «Igjen.»**, by a drawing's accident either: his feet in the air were tried, one reader in three smiled a little, and they lie on the boards now. The bow stands in the evening's dark and not on a lit stage, one arm folded on his back and not flung out, and he is pleased (the corner of a smile under the wig): what is cruel there must not be taken for a number, or for kindness.
What the picture keeps to itself the screen reader's text keeps too (`heard.ts`, held by a test).

**5. Who they are, as shapes alone.** Ours is broad and low: a flat heavy head sunk in the shoulders, a deep bill, a beard of throat feathers, a pale eye. His brother is lean and up on his toes: a narrow head on a long neck,
a longer and thinner bill, three feathers at the back that will not lie down, a warm eye. Neither is the handsome one. Laid eye on eye, at least three tenths of what they cover is only one's, and a test says so.

**6. A raven's face is an eye, a brow of feathers, a bill and a throat** (`Face` in `ravens.ts`): how open the eye is and how large its black, the feathers over it pressed down or lifted, the white lid, how far the
bill hangs open, whether the throat's feathers lie or stand. No eyebrows, teeth, tears or human mouth. A new feeling is a new row of numbers there and not a new drawing.

**7. The words are Lars's and stand in one file** (`said.ts`), and a test reads them against `docs/games/story/script.json`. If a line does not fit, the frame is wrong. NEI and the line with the wig in it are drawn, not set.

**8. A page is painted by the app's own small painter** (`ink.ts`: hard pixels in memory, no canvas), so a test, a sheet from `tools/page.ts` and a phone have the same picture to the pixel. A pixel of it is about a CSS pixel,
finer than the level's, in the level's own colours. It is painted once for a screen and copied; the next ones are painted while he looks at this one. All of it is in files of its own that only the address fetches.

**9. On its side it is laid out anew:** the same drawings, looked at again from nearer, and the talk beside the lane instead of under it.

**10. The silence before "Again" is one number** (`QUIET`, two seconds), and three to choose between until Lars has chosen. A press in it is remembered. The first line then stands for at least a second (STORY.md, "Again").

## Not chosen

- **One long page to scroll:** the scream would be seen before it is reached.
- **Frames that come by themselves:** ten seconds for one is a minute for another, and he reads with his thumb.
- **All eight frames on one or two screens:** at a phone's size no face carries anything.
- **The level's own drawings, larger:** a raven of 16 pixels has no face to lose.
- **The hand with a shadow, a target or a speed line:** each of them answers what must stay open.
- **NEI in rings, as the first drawing had it:** it was the finer picture, and three readers in three read "VEI".

## Consequences

- Ekeberg and Gamle Oslo can take these files as they are; what the round that does it must know is in `apps/viking/tools/review/o147/after.md`.
- The death can be read without a word only as far as `after.md` says. The readers there are machines: they show what is misunderstood, not whether it hits.
- Two seconds, one or four: Lars has not been told which is which, and nothing he reads says so.
- The painter is a second way to draw in this app. It is for pages and nothing else: a level is still drawn as the levels are.
