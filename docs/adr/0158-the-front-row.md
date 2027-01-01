# 0158. The front row

Decided 2027-01-01 by the order 157 implementer, on the lead's order (`docs/games/orders/157-was-that-important.md`). It builds on [0143](0143-the-right-word-once.md) and [0139](0139-the-trail-is-found-not-shown.md).

## Context

Loki saved somebody a seat. At the last show he has kept his word, and plays to it.

## Decision

> Two chairs stand in a gap in the crowd before the stage. In one of them the dead brother is propped up. Ours sits in the other. Nothing of it is in the rules.

- **They are where the fight is.** The two lie in the picture 94 % of the scripted fight upright, and all of it on its side.
- **He is somebody who has been put there:** against the back of the chair, his head hanging, one wing down over the edge. There is no blood, and nothing about it is funny. He has no light round him, as everything that lives has.
- **One of the stage's lamps stands on them.** What is black in front of something dark is nothing.
- **Ours was there before the viking.** He looks at him for a while, and hops up as the viking comes near. He stops nobody. Afterwards he looks at his brother, the planks and the water, and never at Loki.
- **It is the front row Loki plays to.** As he bids them good evening, whenever he stands in his pose, and as a piece of him comes off, he looks down there first and then at the viking. He does it in time he stood still in anyway.
- **Only for whoever has been told of Gamle Oslo, and only till it is over.** For everybody else the crowd has no gap.

## Why

Six were shown it. Six of six: one of them is limp and was put there. They said dead first, or dead or badly hurt; most would not swear that he was not asleep. Three of three who had seen Ekeberg's page: it is his brother, and Loki has put him there. One of them: «"I saved you a seat" sounds friendly at first and nasty afterwards.»

## Consequences

- The fight's run file is the same to the byte. The stage's own drawing asks `Last.house` who is there, and the rules have never heard of it.
- To undo the chairs: `front.visit(p)` in `raven/home.ts` to `front.leave()`. To undo only that he plays to them: `looksDown` in `render/loki.ts` to `false`.
- It is small, and runs by in a second for whoever runs. Two readers said so.

## Considered and not chosen

- **The chairs on the stage.** Then they are in the way, and he is a prop.
- **The brother as he sits at Ekeberg, with a closed eye.** Then he is asleep.
