# 0112. A level is dressed up by one idea of its own

Decided 2026-12-25 by the order 133 implementer, on the lead's order (`docs/games/orders/133-the-mills-weave-for-him.md`), from the aspect map's Q1, W2, S4 and P5. Amends
[0107](0107-he-has-dressed-the-city-up.md): a level's pieces were chosen one by one, a landmark at a time, from Loki's wardrobe. Within [0014](0014-personal-details-discreetly.md),
[0039](0039-colour-says-what-a-thing-is.md), [0044](0044-paint-says-where-to-go.md), [0098](0098-fair-warning.md), [0103](0103-made-as-it-comes-into-view.md), [0108](0108-what-it-should-feel-like.md) and
[0109](0109-the-view-is-as-close-as-the-level-allows.md).

## Context

Five levels wear his hair, his shades, his boots and his boa. Each is funny once. A sixth and a seventh set of the same would say that he owns a wardrobe, not that he has been *here*. ADR 0108 refuses a level
that could be anywhere, and that goes for his jokes too.

## Decision

**1. One idea a level, and the place gives it.** Akerselva had Norway's first row of factories, and they made cloth: so he has put the mills to work on a gown. Stortinget is a station, and a station is signs: so
every sign says LOKI. The kit in `alive/wardrobe.ts` is for making things of, not for hanging up again.

**2. The idea goes somewhere, or it is seen from a new side at each flag.** At Akerselva it grows: yarn, the first cloth, a bolt, a gown on a dummy, a chimney laced up in it, a gown as large as a factory. At
Stortinget each sign turns back as only that kind of sign does: flaps, a bolt, lines, a cloth on a pole.

**3. It is funny without knowing.** Nobody has to know about the spinning at Nydalen or the weaving at Hjula. Who does has a second joke. Nothing is explained.

**4. What comes back is what the thing was for.** The dummy has a bunad on that somebody was sewing; the mill lowers a bale of sailcloth; the map is the lines; the chimney smokes.

**5. One of his things may stay, if somebody kind has taken it over.** A cat has the yarn.

**6. A large thing has two sizes or two heights,** one for an upright screen and one for a phone on its side, where there is half as much over the lane.

## Consequences

- A level's pieces live in its own file (`levels/<level>His.ts`), and share little with another's. That is the price.
- A piece may bring a sign or a building of its own to a place where there was nothing (the dummy, the station's map and mirror). It stays there, plain, when he is gone; with `&undressed` it is not there at all.
- `render/flash.test.ts` measures these two levels both ways up, for their pieces are not the same size.
- Nine levels are left. Each needs its idea before it needs a drawing.

To undo it: take `dressed` out of `levels/akerselva.ts` or `levels/stortinget.ts`; all of it, `DRESSED.on = false` in `alive/dressed.ts`.
