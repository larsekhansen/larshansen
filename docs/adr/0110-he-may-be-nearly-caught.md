# 0110. Loki may be nearly caught

Decided 2026-12-25 by the order 131 implementer, on the lead's order (`docs/games/orders/131-he-waves-from-the-balcony.md`), from #454 and the aspect map's Q1, W2, S4 and
P5. Amends [0106](0106-loki-is-seen-early.md) ("seen early, from afar, and met once"): he is still met once, in the encore, and he may now also be caught at it on the way.
Follows [0107](0107-he-has-dressed-the-city-up.md). The likeness rules of [0050](0050-the-glamour.md) and [0052](0052-the-encore.md) (nobody real) stand word for word. Within
[0014](0014-personal-details-discreetly.md), [0040](0040-felt-at-a-glance.md), [0098](0098-fair-warning.md) and [0108](0108-what-it-should-feel-like.md).

## Context

After Langkaia Loki is only seen in what he has left behind him, until the encore. Slottet is 17 May, with the whole town in the street, and the one place in Oslo where somebody
stands on a balcony and is waved to. The balcony was empty until the rune was taken.

## Decision

**1. He is on the balcony, once a visit.** Behind the balustrade, a curtain of his own at his back and a white glove on, he waves to the crowd as if it had come for him. He sees who is
coming; he stands quite still; he backs in behind the curtain, still waving; the wig sticks between the halves, and is pulled in. His shades are left hanging on the rail.

**2. It is a near miss and not a meeting.** He is gone before anyone is within two tiles of him, at a run, in the classic body and at a dash: the show's own clock hurries, up to five times
its pace, for whoever hurries (`paceOf` in `show/balcony.ts`). He is not there for someone who comes back, and not for someone who is already up there.

**3. He is a picture.** Nothing waits for him or asks him anything. He touches no ledge, not the lane, not the rune, not the coin before it. He has no red outline, he is behind a
balustrade, and he never moves toward the viking: nobody should take him for something to stomp.

**4. What he does not do: speak.** There is no word, no sign and no title. The moment is his face when he sees who it is.

**5. The rune takes what he left.** Its ring lets the curtain's rail go, and curtain and shades fall behind the balcony. Then the one the crowd did come for walks out, as before.

**6. With reduced motion** he stands and waves before a curtain already drawn, and fades with it as it is. Nothing slides.

**7. Not a habit.** One near miss on line 1. Another needs a place that is as much a joke by itself as this one is, and a round's reason. If he is behind every curtain, he is a
mascot.

## Consequences

- He is seen from the terrace and from the cornices, upright and on a phone on its side. On its side he is in view for some time before the viking is near, and waves for up to three seconds
  to someone who only stands and looks.
- His drawing is a file of its own (in the `show` chunk), asked for as Slottet begins. Until it is there, or if it never comes, the balcony is empty.
- A piece that must stand before a sunlit wall says `late` (`alive/dressed.ts`): it is drawn after the wall has its light. Only he does.

To undo it: take the `balcony` entry out of `levels/slottetHis.ts`.
