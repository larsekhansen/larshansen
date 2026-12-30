# 0130. Rides wait for him, and the next step is there

Decided 2026-12-30 by the order 148 implementer, on the lead's order (`docs/games/orders/148-keeps-its-speed.md`), after Lars's yes to [#448](https://github.com/larsekhansen/larshansen/issues/448) on 29 December ("the waiting may be cut", Rådhuset first).
Goes with [0020](0020-waiting-is-not-length.md) (waiting is not length). Within [0098](0098-fair-warning.md). Ends the other half of the trial in [0123](0123-a-trial-behind-an-address.md). How much harder or easier it may get: [0131](0131-how-much-harder-or-easier.md).

## Context

0020 said that a level is not longer because he has to wait in it. Since then the waits were shortened, and the pure shifts of [0083](0083-a-phase-of-its-own.md) took what could be taken without changing how hard a level is. Rådhuset still stood still for
almost half the way. A quicker timetable does not help: who comes a little too late waits a whole round, whatever the round. It is the timetable that makes him stand.

## Decision

**1. In a level that has it, what moves waits for him, not he for it.** Rådhuset has it: the ferry, the lift and the bell on its rod stand on his side when he comes. The next bell in a row is there as he lands on the one before. A
tip of the clock's hand comes to where he can step on it, and stands.

**2. There is one trick, and no second set of rules.** Everything that moves goes by the step and its own `offset`. A ride whose clock stands still waits, and a bell whose beat begins now has come. So what is drawn, heard, warned of and stood on asks what
it always asked, and gets a true answer.

**3. Only where he is and what he last stood on decides, never the hour.** The same presses give the same run. It lies in the play's own state, so a run can be copied, begun again and played beside another; the level's rides are put where that run has them as each step
begins.

**4. It says that it goes before it goes.** Half a second from his foot aboard to its setting off, all of it said. A bell's two seconds and its second of warning begin as he lands on it (0098). Where a ride has brought him it stands until he is off.

**5. What waits looks as if it waits:** the ferry is made fast and her funnel smokes, the bell on its rod is held by a rope, the clock's hand ticks. It keeps the yellow edge, for he can step on it. Nothing drawn for the waiting looks like something to stand on.

**6. A tower may be a dance if there is a rest in it.** The carillon is four bells up, the ride across on the big bell's rod, and six bells up. The ride is the breath: he has nothing to press, the last note rings out, and the town goes by. No other stop was put in. Each bell
gives him three seconds, so who wants to stand and look can.

**7. The shared part is small** (`levels/waits.ts`): a ride that waits at its stops, a row of ledges that come one after the other, and a place for what only one level has. A level says what waits and where, in a file of its own (`levels/radhusetRides.ts`).

## How a level gets it

1. Take its carriers and its ledges on a beat out in `<level>Rides.ts`, and give `waits({ carriers, timed, rides, rows })` as the level's `grounds`.
2. For each ride: its round and its stops (`stopsOf` for a path and a lift), and `at`: at which stop he is, from where he stands.
3. Draw what makes it look as if it waits. `held[i]` is how many steps it has stood.
4. Time the proved way anew, and count: how much of it he stands still, the careless player's hearts at two and four steps, and the time.
5. The second level that has it needs a chunk of its own for `waits.ts` in `vite.config.ts` (as `sink` has).

## Consequences

- A carrier's `offset` is no constant in such a level. What wants to know where a ride was some time ago asks with `stepThen` (the rings from the ferry's funnel did not, and stopped early).
- A test that reads the level's own rides reads them where the last run left them: `RIDES.create()` puts them where the level has them.
- Rådhuset has one proved way for both bodies. The snappy one's own went, for it was there to meet the clock's hand on time.
- The sign that says "Wait for the next one." is hardly true there any more. Its words are Lars's; `tools/review/o148/after.md` has a suggestion.

## Considered and not chosen

- **Two seconds of standing still in the middle of the tower.** It would have to be taken from him, and it would bring the standing over a fifth of the way.
- **Every ride in the game at once.** Each level's rides mean something of their own (a train that waits is no train). One level at a time, looked at.
- **A general machine for things that react to him.** Two levels will follow. What they share is this much.

To undo it: `git revert` of order 148's commit "Rådhuset's rides wait for him".
