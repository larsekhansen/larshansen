# 0083. A phase of its own: a ride made shorter keeps the phase of all that follows it

Decided 2026-12-16 by the order 101 implementer, on the lead's order (`docs/games/orders/101-a-phase-of-its-own.md`), from the aspect
map's G27 (S2.6, #354). Amends [0082](0082-the-way-through.md) (point 2: no ride was cut). Within [0008](0008-hearts-lives-enemies-pits.md),
[0020](0020-waiting-is-not-length.md) and [0055](0055-what-lars-said.md) (difficulty follows the place; Lars said leave it where it is),
which stand. Before and after, with every number: `apps/viking/tools/review/o101/`.

## Context

Order 100 built shorter rides at Stortinget, Ekeberg and Slottet and put each back: a shorter ride brings him to every timed thing after
it in another phase of its beat, and the sloppy player's difficulty moved far past the bound (ADR 0082). A walker's patrol could not be
given a phase: it was stepped from the level's start.

## Decision

1. **Every enemy has a phase** (`EnemyDef.phase`): steps it is ahead of the level's clock in everything, its beat and its patrol. A
   walker, a spiky thing and a flyer start where their patrol would be after that many steps, going the way it would then go. Carriers,
   timed ledges, gusts, decks and oars had an `offset` already; nothing else a cut needed lacked one. With every phase at 0 the 51 run
   files, the suites and order 51's walk are origin/main's (`o101/after.md`, "The proof").
2. **A cut is a pure shift.** A ride is made shorter only so that everything after it is where it was, the same steps sooner, for every
   run, not only the perfect one:
   - the carrier keeps its round (it waits the saved steps away from him: at the depot, in the hill, where the bearers turn off), so it
     comes to where he gets on when it did;
   - the quick stretch begins where no one can get on or off any more, whatever he does, and ends before anyone can step off: inside
     the tunnel, not along the platform (a sloppy run that jumps onto a leaving local, or lands on it, meets it where it was); a tile
     before the water ends, not at its edge (a rider standing at a banner's front steps off where the route does, at the parade's walk).
     Its length and speed save a whole number of steps, so he gets off as he did, at the old speed, to the bit;
   - nothing else about the carrier changes where he can meet it: its stands and its other legs are as they were (a stand made shorter
     sent a late sloppy run onto the next local, and an express made quicker changed the jump onto it); where the route now gets on
     late, to stand on it less, it waits for the one the old wait chose (`boardLate` in `levels/routes/common.ts`, Ekeberg's tram);
   - everything he meets after the ride is given the saved steps as its phase (or offset); a thing met during the ride, at another
     speed, is given the phase that meets it as before on the perfect route.
3. **The quick legs are the kit's, outside its core**: `Path.own` lets a path carrier go its own way along; `packages/pixelkit/src/legs.ts`
   (`byLegs`, in feel's file) gives a leg a speed of its own. The first script stays under 58,500 bytes; the front page does not use it.
4. **What was cut** (ADR 0082's list): Stortinget's tunnel (the local at 6 px a step inside the tunnel, from where its back is 10 px in
   to 6 px before the beam sweeps him off: 168 steps); Ekeberg's trestle (the tram at 4 px a step from its street stop to the top: 215);
   Slottet's pond and second dig (the banner marching at 1.5 px a step from column 52 to 58 over the water, 96; and at 1.6 from 111 to
   120 over the dig, 90 more); Bygdøy's quay (the ferry set 200 steps on in its round, so it comes while he waits). Each is within Lars's
   bound (hearts a run within 15 %, clears within 5 of 120, per level and body); `o101/after.md` has the tries that were not.

## Consequences

- The waits over 3 s on the perfect routes fall at each level cut; the standing share falls with them (`o101/after.md`). Ekeberg's
  trestle (7.9 s), Slottet's pond and dig (4.5, 4.1) and Bygdøy's quay (5.3) are under 3 s; Stortinget's tunnel is 5.4 s (8.2), as the
  local still stands at platform 1 and leaves it at its old speed.
- He meets everything after each ride in the same phase on the perfect route of both bodies (a table per level in `o101/after.md`);
  the gull over Slottet's second dig, met on the march, is given the phase between the two bodies' (129: 139 and 119 would be exact),
  and is met 3.5 and 4 px off.
- On the sloppy player the cuts are pure shifts for nearly every run: 115 to 120 of the 120 runs per level and body are the same run,
  the saved steps sooner. The rest are runs that do something on the ride the route does not (ride a local they were not waiting for).
- Stortinget's express (5.3 s coming, 3.5 s on it) and its platform 2 (3.2) are not cut: the express is the jump he makes onto it, and
  quicker it is another jump.
- Bygdøy's boat (5.8 s on the classic route, 1.5 s on the snappy) is not cut: it is the slingers' fight on a rocking deck, and the two
  bodies meet it in different phases, so a deck set sooner for one makes the other wait a whole rock more.
- A later cut has a tool: give what follows the steps saved, and check it with the perfect route's meetings
  (`apps/viking/tools/review/meet.ts`, before and after) and with the sloppy player's runs (how many are the same run, sooner).

## Not chosen

- **One phase for everything after a ride when the carriers' round or count changes** (order 100's six locals): different runs then
  take carriers whose times after the ride are not one shift of the old ones, and no single phase puts back what each met.
- **Waiting in the route for the old phase** (ADR 0082): it synchronises every sloppy run, which is a difficulty change of its own.

## The bound since (30 December 2026, order 148)

The bound in point 4 is no more ([0131](0131-how-much-harder-or-easier.md)). A pure shift is still the way to cut a ride without moving anything else, but it is no longer the only one: a ride may wait for him ([0130](0130-rides-that-wait-for-him.md)).
