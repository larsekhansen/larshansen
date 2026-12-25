# 0107. The glamour lies on the city too, and a flag lifts it

Decided 2026-12-25 by the order 129 implementer, on the lead's order (`docs/games/orders/129-he-has-dressed-the-city-up.md`), from the independent look of
24 December (`docs/games/aspects/reassessed-2026-12-24.md`) and the aspect map's Q1, W2, S4 and P5. Amends [0050](0050-the-glamour.md) (the glamour was the invaders'
and a few things they had left; now it is on the landmarks as well) and [0051](0051-props-are-of-their-place.md) ("should the glamour touch it: no", of the
places' own scenery: now yes, on what a flag can give back). Follows [0106](0106-loki-is-seen-early.md). Within [0002](0002-code-drawn-pixels-no-asset-files.md),
[0014](0014-personal-details-discreetly.md), [0039](0039-colour-says-what-a-thing-is.md), [0044](0044-paint-says-where-to-go.md), [0054](0054-lights-after-dark.md) and
[0098](0098-fair-warning.md).

## Context

The game's idea is calm Oslo against the loud glamour. Half of it was on the screen: neon enemies in front of a town on a nice day. So there was nothing to win back,
and a raised flag said "saved" and nothing more.

## Decision

**1. Loki has dressed the landmarks up as himself:** his wig, his shades, his boa, his boots, his leopard. His own things on Oslo's things, drawn from the same hand as he is
(`alive/wig.ts` is his own hair). Not neon round everything, and never so much that the landmark is not known under it.

**2. A flag takes it off.** A ring of daylight runs out from it, and every thing on the stretch behind it comes off in its own way in a second or two, each with one
small joke. Something calm takes its place: gulls, a warm lamp, a ship's own sails. What stands past the last flag is the rune's.

**3. It stays off,** and nothing remembers it: a piece is worked out from the step its flag was raised (`Play.raisedAt`). So after a lost life, and when a kept run is taken
up again, the stretches behind raised flags are plain at once and without a ring; a new visit begins dressed up.

**4. Only scenery changes back.** What can hurt him keeps its neon and its red outline until it is stomped or the rune's ring reaches it, also behind a raised flag. Nothing
that draws an enemy, a hazard or a ledge may ask a flag anything (`alive/dressed.test.ts` holds the list of who does).

**5. The same rule for what stood there already** in all sixteen levels (order 27). Each has its ordinary self: a poster of the place, the town's clock or a path's sign, a
heron, an urn, a kick-sled, a chopping block, a crane's hook. The saunas' tubes and the billboard's letters go out.

**6. Each piece is in view as he touches its flag,** on an upright phone and on its side, and for three quarters of a second or more before, at a walk. A joke outside the picture is told to nobody.

**7. It is drawing and sound only.** One quiet voice a flag, the one his pieces already come off with in the encore.

**8. With reduced motion** there is no ring and nothing falls: a piece fades to its plain self in half a second.

## Consequences

- To dress up a landmark in another level: DESIGN.md, "He has dressed the city up".
- A large piece belongs on the near layer (0.4) nearly always. It lags the view, so it is seen for longer; it is out of the lane; and no enemy walks in front of it.
- `?debug&undressed` switches all of it off, and the scenery is then what it was before this, to the pixel.
- The three first levels have a piece at every flag. The other thirteen have the rule and the pieces they had. Which of them to dress next is open (Slottet's balcony first, #454).

To undo it: `DRESSED.on = false` in `alive/dressed.ts`.
