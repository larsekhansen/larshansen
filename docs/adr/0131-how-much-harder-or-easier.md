# 0131. How much harder or easier a level may get

Decided 2026-12-30 by the order 148 implementer, on the lead's order (`docs/games/orders/148-keeps-its-speed.md`), from Lars's yes to [#448](https://github.com/larsekhansen/larshansen/issues/448) on 29 December.
Takes the place of the bound that every round had until then ([0039](0039-colour-says-what-a-thing-is.md): 0.3 hearts a run; [0082](0082-the-way-through.md) and [0083](0083-a-phase-of-its-own.md): 15 % of the hearts, 5 clears of 120). Beside [0055](0055-what-lars-said.md)
(how hard a level is follows its place), which stands.

## Context

Until 29 December 2026 every round had to leave every level as hard as it was. It kept the levels from drifting while everything else about them was rebuilt. It also stopped each try at cutting a wait: a shorter ride brings him to all that is timed after it in another phase, and
the careless player loses a little more or a little less.

## Decision

> A level may get a little harder or easier when the waiting is cut or an enemy answers him: at most about half a heart a run for the careless player, at two and at four steps' slip, and never so that somebody who gets through today does not.

**How it is counted.** The careless player (`tools/review/fresh.ts`, the snappy body on its own routes), at ±2 and ±4 steps, on two sets of 60 seeds (201 to 260 and 301 to 360), main's build and the round's with the same tools. For each level, each slip and each set: the hearts a run
before and after, and how many get through. One seed that does not get through is looked at, not averaged away: is he shut out, or has the tool lost its way?

**What it is not.**

- Not a goal. A round that has no reason to change how hard a level is leaves it, and says so with run files that are the same to the byte.
- Not to be used up a little each round. It is counted against what the level was on 30 December 2026 (`tools/review/o148/after.md` has the table), until Lars says otherwise.
- Not a leave to change the place's own hardness: a calm place stays calm (0055).

## Consequences

- An order says which levels may move, and holds the rest to the byte, as before.
- The older records keep their numbers, for they say what was decided then; each has a line that points here.

## Considered and not chosen

- **A share (15 %) instead of a number.** On a level that costs half a heart it forbids everything, and on one that costs four it allows more than anybody would notice.
- **Only the average over all levels.** Then one level could become a wall.
