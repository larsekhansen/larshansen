# 0135. What a boss does in its last round

Decided 2026-12-30 by the order 149 implementer, on the lead's order (`docs/games/orders/149-they-answer-him.md`), from Lars's yes to [#448](https://github.com/larsekhansen/larshansen/issues/448): the troll and the plough may each do one new thing in their last round.
Beside [0134](0134-what-an-enemy-may-do-when-it-sees-him.md).

## Context

The troll did the same thing three times, a little faster each time, and walked the whole clearing back between, with nothing happening on the way. The plough's three rounds are three ways up onto its roof, so *he* does something new each time, and the plough did not.

## Decision

> In its last round a boss may do one thing that is true to who it is. It fills time that was dead, it does not make the round longer to win, and the way that won before still wins.

**The troll pulls up a tree.** Backed off to the far end with two hits taken, it takes hold of a spruce, heaves it up by the root, holds it over its head like a parasol against the dawn, is happy for half a second, sees him, and throws it. The trunk rolls along the clearing. One tree a
round, one more if the round goes by and it backs off again. Only where he can see it. The hole stays for the rest of the visit.

- *What the shield does:* the trunk is answered as the wave in the ground is, by a jump. **The shield does not stop it**: it comes along the ground, against his legs, and one rule for all that rolls and runs along the ground is easier to learn than two.
- *Not longer:* the troll comes while the trunk still rolls, and in this round it takes the blow and the walk back a little quicker, which pays for the tree. The proved way is no slower than before.

**The plough leaves a brøytekant.** When a charge ends with him in the street before it, it backs off, lifts its blade, tips it, and throws the snow in an arc to come down in front of him: a bank a tile high, across the street.

- *Warned:* from the blade's first lift to the landing are 100 steps. Where it lands is settled as the blade tips, and the shadow lies there a full second. It hurts only as it comes down.
- *Of use:* he can stand on it, and jump from it onto the cab. That is a second way to win, open for about six tenths of a second as the plough comes. Too soon, and he is run into; too late, and the bank is driven away from under him.
- *Not in the way:* the tram's roof is the way, as before, and somebody up on the terrace or the tram never gets a bank. Nobody is shut in between the bank and the plough: he gets out over it in the second the plough revs. The next charge goes through it. One at a time, and ten seconds between.
- *Its edge* is the one for what gives way ([0128](0128-easy-to-see.md)), and its pieces come loose as the plough revs.

## Consequences

- What belongs to one fight lies in its level's own file (`levels/<level>Fight.ts`), and the first script does not carry it.
- A boss's state is copied shallowly by the test players: what is new in it is flat, or an object that is replaced and never changed.
- `?debug&unanswered` turns both off. `game/trollTree.test.ts` and `game/ploughBank.test.ts` hold the above.
- The careless player waits for the tram on the terrace and never meets the bank. Whether it is fair to somebody down in the street is held by the tests and a rig that wanders there by lot (as many hearts lost with it as without), not by the sloppy runs.

To undo one: `tools/review/o149/after.md`, section 11. The bank can go by itself; the tree only after the bank.

## Considered and not chosen

- **The troll slams to both sides; the plough scatters grit he slides on.** Cleverer, not funnier.
- **The plough throws where it stands at the end of its charge.** Then the bank lies under its own blade or outside its stretch, and never goes. It backs off first, which also shows him the blade.
- **A bank every charge.** It would be a machine for making banks. Once in ten seconds it is a joke.
