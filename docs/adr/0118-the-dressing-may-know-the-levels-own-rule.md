# 0118. What a level is dressed up in may follow the level's own rule

Decided 2026-12-27 by the order 139 implementer, on the lead's order (`docs/games/orders/139-the-band-behind-his-back.md`), from the aspect map's Q1, W2, S4 and P5.
Amends [0107](0107-he-has-dressed-the-city-up.md) and [0112](0112-each-level-dressed-by-one-idea.md) (a level is dressed up by one idea of its own). Within [0014](0014-personal-details-discreetly.md), [0039](0039-colour-says-what-a-thing-is.md), [0044](0044-paint-says-where-to-go.md),
[0098](0098-fair-warning.md), [0103](0103-made-as-it-comes-into-view.md) and [0109](0109-the-view-is-as-close-as-the-level-allows.md).

## Context

What Loki has put on a level has stood where it stood until a flag took it off, and none of it has ever known that he was there. That was on purpose: what looks at him is what can hurt him (ADR 0111). But Vigelandsparken's own rule is
about being looked at. Its statues walk while nobody looks and are stone when he does. A park full of figures who take no notice of the park's one rule would be scenery hung in front of a level, not a part of it.

There is a danger in it. A band of statues that stops when he looks stands beside statues that stop when he looks and hurt him when he does not.

## Decision

**1. The dressing may follow the level's own rule.** In Vigelandsparken every figure of the park's own scenery is in Loki's band. They play while nobody looks, and when the viking looks they are stone, with the thing in their hands. They ask where
he is and which way he faces (`heLooks`, from the level's `Art.back`), and nothing else in the game does so for a thing that is only drawn. It goes one way: the rules never read the band.

**2. A joke that is behind him has to be seen in front of him.** An upright phone shows 32 art pixels behind his back and 160 ahead. So they are caught at 84 px and not at the edge of the view: far off they play, near him they are stone, and one in four sees him nearly half a
second late. He who only runs sees it all, and he who turns round catches the rest.

**3. The band is kept apart from what can hurt him by four things, and each is held by a test** (`levels/vigelandsparkenHis.test.ts`):

- it stands on the park's own stone (a rail, a plinth, a tree, a beam) behind the way, and never on the path;
- it never takes a step: arms, heads and what it holds, and its feet stay where they are;
- it has his hair and his shades on, and nothing of the red outline or its colour. A statue that walks has neither hair nor shades from him;
- it is never thick where something stands high and throws. All the plateau's twelve groups were a hedge of pink as high as the two on their pillars; five are his, and the others are as they were.

**4. What a flag gives back stands ahead of the flag**, not behind it, so that one who runs on has it before him: most of it 50 to 260 px on. The ring of daylight reaches it as he comes.

**5. What is given back is better than what was taken.** He gave them something to hold, and they were already holding one another. The instrument goes, and the same arms are round somebody. They too may move, once, very little, when he has turned his back: Loki was not the one who made them live.

**6. The figures stay as plain as the park's were**: shapes in two tones, no detail and no joke about bodies. What Loki has given them is hair, shades and instruments. A child is a child in a school band and nothing else.

## Consequences

- Another level whose own rule is worth it may do the same, with a test of its own that says how nobody is fooled by it. Without such a rule, what he has put up still knows nothing of the viking.
- `mood` in `levels/vigelandsparkenHis.ts` is the whole of the look: how near, how late, and 14 px of patience so that one who stands at the edge of it does not make them flicker.
- With reduced motion nobody starts and nobody stops: the band stands as it plays, and fades to who they were.
- The people the flags give back are new figures in the old ones' places, so a park that is cleared is not the park of `&undressed`. That one is as it was, to the pixel.
- The order's second half, a snowball that comes down the sledge run *with* him, is not built. Whether a level's dressing may come along with him is left to the round that builds it.

## Considered and not chosen

- **Caught at the edge of the view, as the walking statues are.** True to the rule, and a runner would never see one of them move.
- **All of them at once.** It read as one picture that changed. One at a time, as he comes to each, is a row of people with a bad conscience.
- **The lead's places for what the flags give back** (the fountain, the plateau's end, the wheel). They are good places, and most of them are behind him when the ring comes.
- **Let them follow him with their eyes.** What looks at him is what can hurt him.

To undo it: `git revert` of order 139's commits.
