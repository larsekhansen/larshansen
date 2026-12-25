# 0111. What an enemy shows and what it does are two things

Decided 2026-12-25 by the order 132 implementer, on the lead's order (`docs/games/orders/132-they-have-seen-him.md`), from the independent look's third change ("enemies that notice him") and the aspect
map's P4, V6 and P5. It decides the half that does not touch difficulty. Enemies that *do* something new when they see him waits for Lars (#448).
Within [0002](0002-code-drawn-pixels-no-asset-files.md), [0014](0014-personal-details-discreetly.md), [0039](0039-colour-says-what-a-thing-is.md), [0040](0040-felt-at-a-glance.md),
[0050](0050-the-glamour.md), [0098](0098-fair-warning.md), [0103](0103-made-as-it-comes-into-view.md) and [0108](0108-what-it-should-feel-like.md).

## Context

Walkers, flyers, jumpers and what stands and burns never read where he is; only throwers do. That is a rule, and it makes them learnable. But they did not show him either: a rat walked past a viking in
full helmet as if the street were empty, while the ducks and the gulls on the masts answered him.

## Decision

**1. What it does is the rules'; what it shows is the drawing's.** `alive/notice.ts` reads the play after each step and keeps what each enemy has noticed for itself. The rules never read it, and it writes nothing
of theirs. No box, speed, clock or throw knows of it. The run files prove it.

**2. It may show four things.** Its head and its eyes on him, wherever he goes, over its own back if it must. One start of its own as it first sees him. One flinch when one beside it is stomped, and its feet hurrying
(never its speed). A second of being pleased when it was the one that hit him.

**3. It is a character, not an effect.** No mark over a head, no letters, no light, no new sound. A look with nothing worth showing at one of the four leaves it out.

**4. What he reads to live comes first.** While a thrower winds up or throws, none of it is drawn, and a moment that was cut off does not come back. A thrower starts only when there is time for it before its next wind-up;
its start goes down and in where its throw goes up and out. **Jumpers show nothing at all**: all of a jumper that is ever in view is its tell or its leap. A thing that is calm (stone, a swan at peace) shows nothing.

**5. It reaches no further than it did.** No drawing goes outside what the look's own frames covered, and its feet are where they were. After dark it glows in the same neon as before, and its eye still shines.

**6. Not a crowd act.** Two starts are never nearer than nine steps in time. Flinches go outward from the one he stomped, five steps apart. A moment is one drawing and a settling, each held ten steps or more.

**7. With reduced motion** the head turns and the eyes follow. No start, no flinch, no hurry, no being pleased.

**8. Near is a distance, not the picture's edge**: six and a half tiles across and six up or down, the same on every screen.

## Consequences

- A new look needs its `Poses` (DESIGN.md, "They have seen him"). Without them it is drawn as it was, and nothing breaks.
- `alive/notice.test.ts` holds rules 1, 4, 5, 6 and 7 for every look that has poses, along every level's route.
- If enemies are ever to *do* something when they see him, this must not be how he learns of it. A new behaviour needs a tell of its own under ADR 0098.

To undo it: take the `noteNotice` call out of `render/feel.ts`. To see the game without it: `?debug&unseen`.
