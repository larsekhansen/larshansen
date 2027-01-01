# 0156. The way home: two buttons that say something else, and a long time between them

Decided 2027-01-01 by the order 157 implementer, on the lead's order (`docs/games/orders/157-was-that-important.md`), from Lars's words in [`STORY.md`](../games/STORY.md). It builds on [0144](0144-how-a-page-is-come-to-and-left.md), [0150](0150-the-answer-is-somebodys.md) and [0153](0153-the-button-says-what-it-does.md), and adds to [0154](0154-silences-on-line-2.md).

## Context

The story ends where the raven opens his bill and nothing comes. Somebody else has to call, and that is whoever plays. Everywhere else a press turns a line, and here it is to do something. And then nobody is to answer for so long that one believes it.

## Decision

> Twice on the last page the button is what it says: *Call*, when the raven cannot, and *Sit*. It waits for as long as one likes. Nothing else on the page does what the viking does.

- **The page opens by itself when Loki has gone, and before the level's card.** When it is over, or closed, the card comes as it always did. It is told when the last picture comes up, and not before: whoever closes it sooner has all of it to come.
- **The button has its word when he has tried twice.** Till then it has its three dots. A press is heard only when the word has stood for 0.4 seconds, so that nobody calls with a press that was meant for something else.
- **Then it is quiet for seven seconds,** and nine from the call. It is the longest silence in the game. No press shortens it, every press is seen, and closing the page leaves it.
- **What lives in it says nothing of an answer.** A moth about the lamp, and a leaf that falls straight down. He strains after it, listens the other way, looks at his brother, and gives up with his back to him.
- **The answer comes up through the floor.** One of the stage's boards goes with it. The balloon is the one that is thin as air, and its tail goes down in the hole.
- **After that the wind is back,** in the ear first. Then the leaves, the feather in the belt, and his brother's crown, before he opens his eye.
- **Back does not go behind what the viking has done.** From the silence on one cannot take the call back, and not the sitting down.
- **The last picture turns by nothing.** It stands till the page is closed.

## Why

**Where the answer comes from was wrong till somebody was asked.** It came up under the button to begin with, with its tail out of the picture. Six of six gave it to the viking or to themselves. With a hole in the floor, and shown the call as well, six of six: somebody under the stage whom we do not see, and in high spirits. One of them knew by themselves whose word it is.

**Four lengths were tried,** six, seven, eight and ten seconds of nothing, a picture a second, on eleven readers. All of them said «a bit too long», of each of them, and that the first half had too little in it. So it was the first half that was changed, and not only the number. They read pictures and did not wait. **How long it is in the hand only a person can say.**

## Consequences

- The length is one number, `NOTHING` in `page/homeward.ts`. Where he looks meanwhile stands below it.
- To undo the page: the word `encore` out of `TALKS` in `raven/story.ts`. Then the last show is as it always was, chairs and question too.
- The steps of it have no page in them (`page/homeward.ts`), so the tests walk all of it.
- The page's address is `&homeward`.

## Considered and not chosen

- **The call on the jump's own button, with «Hopp» on it.** It would be a jump that failed.
- **A shake of the phone, or a hold.** It has to be the easiest thing in the game.
- **The music under the silence.** Then it is a pause in something.
