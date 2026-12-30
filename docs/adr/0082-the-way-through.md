# 0082. The way through: a ride or a beat at most three seconds, as a target; each level's shape measured and written down

Decided 2026-12-16 by the order 100 implementer, on the lead's order (`docs/games/orders/100-the-way-through.md`), from the aspect
map's G27 (S2.6, #354) and G26 (S2.2 and S2.7, #355), and #347 (the mirrored pad lifts the view). Within
[0008](0008-hearts-lives-enemies-pits.md) (a threat seen a second first), [0009](0009-mario-length-levels.md) and
[0020](0020-waiting-is-not-length.md) (a level's length is distance, not waits), [0055](0055-what-lars-said.md) (difficulty follows the
place, and Lars said leave it where it is) and [0079](0079-under-the-thumbs.md) (the pad mirrored), which stand. Before and after:
`apps/viking/tools/review/o100/`.

## Context

Silksong keeps the player moving: a ride is short, or a fight while it lasts. On the perfect routes a third or more of eight levels'
clears is spent standing still, most of it on carriers (`o100/before.md`): Stortinget's tunnel 8.2 s on the local's roof, Ekeberg's
trestle 7.9 s, Bygdøy's ferry and boat over 5 s, Slottet's banners over 4 s. Nobody had written down where a level's challenges come
and where it rests.

## Decision

1. **The rule, as a target:** outside a boss's fight, a ride (a carrier he cannot leave without loss) or a beat (a timed rule he must
   wait out) lasts at most 3 s on the perfect route. A carrier that is the level's rule stays the rule: a ride is made quicker, given
   something to do, or made a choice. Boss fights keep their waits (they are the tells). Written in `DESIGN.md`, "The levels".
2. **No ride or beat was changed in this order.** Each cut that was built met the 3 s rule on both bodies' routes and was put back
   because the sloppy player's difficulty moved past the order's bound (hearts a run 15 %, clears 5 of 120, against order 99's files):

   | Level | What was built | Waits after (classic / snappy) | Sloppy player, hearts a run (classic / snappy on its routes) | Clears |
   |---|---|---|---|---|
   | Stortinget | the local through the tunnel at 6 px a step (a leg of its own), six locals, the express at 4.5, boarding late | none over 3 s / none | -26 % / +41 % | 90 to 96 / 113 to 113 |
   | Ekeberg | the tram from its street stop up the trestle at 4 px a step, boarding late, the hollow timed to the squirrel | none over 3 s / one of 3.4 s | -15 % / -24 % | 77 to 69 / 113 to 119 |
   | Slottet | the pond's and the school's banners marching on at 1.2 and 1.6 px a step once he is on | none / none | +160 % / +72 % | 120 / 120 |

   The cause is the same everywhere, and it is the finding: **a ride made shorter moves every timed thing after it.** He comes to the
   next walker, gull or squirrel sooner, so in another phase of its beat; the perfect route then needs a new wait or meets a hurt, and the
   sloppy player's hurts follow the new phases (Slottet's gull and pigeon after the pond, Stortinget's umbrella and bicycle after the
   tunnel: the classic body's umbrella hurts fell from 60 to 31 and the snappy body's bicycle hurts rose from 12 to 22). A later order
   that cuts a ride must re-phase what follows it (a walker's patrol cannot be given a phase today: it is stepped from the level's start)
   or accept a difficulty change Lars agrees to. The built changes are kept as a patch in the order's scratch folder
   (`~/.cache/claude-scratch-larshansen/o100/work/item1-tried.patch`), with the kit's per-leg speed for a path carrier (`legs`) they used.
3. **The mirrored pad (#347) is not mended.** The lift is at each level's first step, with the camera at the map's left edge: mirrored,
   the jump (88 px, 16 px taller than the move pad it stands in place of) and the raised slot over it are behind him, and the room made
   for the ground either way lifts the view by more than half of a 667 x 375 phone (190.5 px against 187.5). Making room for the raised
   slot ahead of him only gave jolts of 54 to 73 px on a turn; behind him over the ground only (not his height) still lifted 190.5. It
   is left for an order that can change the pad's layout on its side or the start's framing.
4. **Each level's shape is measured** by `tools/review/rhythm.ts`: along the perfect route, with either body, the stretches where
   something can reach him (a group: an enemy within five tiles across and four up or down, a thrower within its throw, a thrown thing,
   the level's hazards within two tiles, water or a pit within two tiles) and those where nothing can for two seconds or more (a rest);
   the checkpoints (the start, each flag or bench that moves his save on, the rune) and the longest time between two, on the perfect
   route and on the sloppy player's median clear (seeds 201 to 215, k = 2). The table is in `DESIGN.md`, "The shape of each level".

## Consequences

- The rule is written, the waits are measured per level and body, and the cost of cutting one is known and named.
- No run file, picture or number a player meets changed in this order.
- The rhythm tool's definitions are coarse (five tiles is far on an upright phone); it says where a group and a rest fall, not whether
  a stretch is a pleasure. A person judges that.

## Not chosen

- **Keeping a cut and calling the difficulty change small**: the order's bound is Lars's (28 November, `o34/thematic.md`).
- **Waiting in the route for the old phase** after a cut (Stortinget's umbrella): it put the perfect route right but synchronised every
  sloppy run there, which is a difficulty change of its own (the classic body's umbrella hurts went from 60 to none).
- **A route that splits a wait by a jump**, so no stretch is over 3 s while the standing is the same: it games the measure.

## The bound since (30 December 2026, order 148)

The bound of 15 % is no more. [0131](0131-how-much-harder-or-easier.md): about half a heart a run, and nobody shut out. The cuts in point 2 were judged by the old one; who takes them up again judges them by the new.
