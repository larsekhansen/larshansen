# Order 59, item 1: the kids who never throw

Order 58 found that along the scripted routes of Holmenkollen and Gamle Oslo the snowball kids never throw (`p.shots` stays
empty). Looked into on branch `ready-for-lars` from `origin/main` at `b47b2cd` (order 58 merged). Nothing was changed: no
behaviour, range, timing or placement. The scratch scripts are in `~/.cache/claude-scratch-larshansen/o59/bin/` (`kids2.ts`,
`kidsstand.ts`, `vanish.ts`, `archive.sh`), their output in `o59/work/` (`kids-route2.txt`, `kids-stand.txt`, `vanish-now.txt`,
`kids-bisect.txt`, `vanish-bisect.txt`).

## The answer, short

- **Along the routes it is only the routes.** A thrower throws when its beat comes round (`untilThrow` 0) while he is within its
  reach (seven tiles across, six up or down, on the side it faces). Each route reaches the kid between two of its beats and stomps
  it (Holmenkollen's first kid, Gamle Oslo's kid) or passes high over it (Holmenkollen's second), so no beat ever finds him in
  reach. The same is true of Rådhuset's two gulls, Nordmarka's and Ekeberg's squirrels: none of them throws along its route either.
  For Gamle Oslo it is written down as meant: DESIGN's "Where they stand" names "the snowball kid at the edge of the block's roof
  ... stomped by the route first", and `levels/levels.test.ts` lists it among the named exceptions.
- **For a player, every kid throws**, standing in reach on its ground, a few tiles below it, facing it or facing away, as DESIGN
  says a thrower does ("throwers lob on a beat after a one-second wind-up, and only while he is within seven tiles"), and what it
  throws hurts him.
- **But one kid is a fault: Holmenkollen's second kid** (the one in the hollow under the jump, `ENEMIES[5]`, column J + 22 = 214,
  row 24). It winds up for its full second, plays the throw's sound and lowers its arm, and its snowball is gone in the step it is
  thrown: nothing ever leaves its hand. A shot stops where it meets a slope, and the shots' hit test (`game/enemies.ts`) asks only
  whether the shot is lower than the slope at its x (`s.y + SHOT.h / 2 >= ramp`), not whether it came down onto it. The kid stands
  under the inrun, so every snowball is "under the slope" at once. No other thrower in the game stands under a slope (every
  thrower checked, below).
- **Since when**: the routes have reached the kids between their beats since order 12 (PR #57), when the kids got their present
  places, through every merge since; the second kid's snowballs have vanished since Holmenkollen was built (order 10, PR #50).
  Nothing in orders 13 to 58 changed either.
- **Kept until Lars says**: `apps/viking/src/game/faults.test.ts` states today's behaviour, marked "A FAULT KEPT UNTIL LARS SAYS",
  with the one-line mend beside it; it fails with the mend applied (shown on a scratch copy). The question is in
  `docs/games/handbook/for-lars.md` (question 9) and `conversations.md` ("Questions waiting for Lars", 14).

## 1. Along the routes (`kids2.ts`)

Each level's route played by `game/bot.ts`'s autopilot through `stepPlay`, as the tests and `places58.ts` play it; at every step a
thrower's beat comes round while it lives, why it did or did not throw, and the steps he spent in its reach.

| Thrower | In its reach (steps) | Its beats round then | Threw | Why not |
|---|---|---|---|---|
| Holmenkollen kid 0 (column 33, every 180 steps) | 214 to 308, then stomped | 180 (he was 165 px off: out of reach), next 360 | 0 | Its beat falls before he is near and after he has stomped it |
| Holmenkollen kid 5 (column 214, row 24, every 190, offset 120) | never | | 0 | The route goes over the jump: 125 px above it at the nearest, out of its six tiles up |
| Gamle Oslo kid (column 52, every 210) | 1078 to 1150, then stomped | 1050 (156 px off), next 1260 | 0 | As at Holmenkollen; named in DESIGN and the level test as stomped by the route first |
| Rådhuset gulls (columns 40, 146) | 744 to 791; 2462 to 2632 | 720 (out of reach up), 2540 (134 px off) | 0 | Stomped between beats |
| Nordmarka squirrels (columns 111, 176) | 1219 to 1358; 1856 to 1932 | 1200, 1400 (135 and 179 px off); 1820 (169 px off) | 0 | He passes between beats; the second is stomped |
| Ekeberg squirrels (columns 97, 107) | 1622 to 1690; 1872 to 2003 | 1600 (out of reach up); 1810 (173 px off) | 0 | Stomped between beats |
| Every other thrower (Bygdøy's slingers, the ring-throwers, Korketrekkeren's kids, the nesting gulls, the riveters, the archers) | | | 0 to 3 each | 14 of these 17 throw once or more; Korketrekkeren's first two kids and Gamlebyen's first archer face one way and their beats come round with him behind them |

## 2. Stepped by hand, him standing in reach (`kidsstand.ts`, `vanish.ts`)

Him placed on the floor at a spot by the kid (2, 4, 6 tiles to either side on its ground; three tiles below it; eight tiles off,
out of reach), facing it and facing away, every other enemy out of the way, and held still for two of its beats.

- **Holmenkollen kid 0, Gamle Oslo's kid, Korketrekkeren's kids**: two throws in two beats wherever he stands in reach, on its
  ground or below it, either way he faces; on its ground the snowball hurts him (the first at its first throw); from three or
  four tiles below it the lob comes down on its own ledge; eight tiles off, none.
- **Holmenkollen kid 5**: two throws in two beats at every spot, and **every one gone in the step it was thrown** (12 of 12 across
  six spots; never hurt). Traced: the inrun's slope over its column stands at y 258, the kid's hand at y 385, so the snowball is
  under the slope from its first step. With the mend tried on a scratch copy (below) it throws, the snowball flies and hurts him,
  as the other kids'.
- **Every thrower in the game** (`vanish.ts`, him at 2, 4 and 6 tiles on the side it faces): all throws in the air but kid 5's.
  Bygdøy's two slingers on the storehouses' ridges could not be stood beside on their own roof by the script; along the route they
  throw (above).

## 3. Since when (`archive.sh`: the repository at each merge, unpacked with its own packages)

| Merge | Route: kid 0, kid 5, Gamle Oslo's kid | Kid 5's snowballs |
|---|---|---|
| PR #50 (order 10, Holmenkollen built) | 0, 0 (kid 5 never in reach; a third kid at column 98, since removed, 0) | all gone in the hand |
| PR #57 (order 12, make it fair: the kids moved to where they stand) | 0, 0, 0 | all gone |
| PR #58 (order 13), #63 (the speed fix), #69 (order 23, the edge 6 to 10 steps), #74 (order 27), #106 (order 58, origin/main) | 0, 0, 0 at each | all gone at each |

The kids' lines in the levels have not changed since order 12 (`git log -L`); the slope test has been in the shots' hit test since
Holmenkollen's first commit (`1c87f37`).

## 4. What the design says

- DESIGN.md, "Enemies": throwers "lob on a beat after a one-second wind-up, and only while he is within seven tiles"; a tell is
  seen first (ADR 0040). Kid 5 keeps the first half and breaks the second: a wind-up with nothing after it is a tell that lies.
- The order that built Holmenkollen (order 10) lists the thrower as "stands still and lobs something on a beat with a visible
  wind-up (a snowball kid, a seagull dropping chips)". The level's own comment: "Snowball kids throw".
- DESIGN's "Where they stand": no thrower within reach of a flag, a bench or a sign (tested), and Gamle Oslo's kid named as stomped
  by the route first. Along the routes the kids not throwing is how they were placed, not a fault.

## 5. The mend, not applied

`game/enemies.ts`, the shots' `hit`, where it reads `(ramp !== null && s.y + SHOT.h / 2 >= ramp)`:

    (ramp !== null && s.y + SHOT.h / 2 >= ramp && s.y + SHOT.h / 2 - s.vy <= ramp)

A slope stops a shot only when the shot came down onto it this step. Tried on a scratch copy (`o59/mend/`): kid 5's snowballs fly
and hurt; every other thrower as before (`vanish.ts`); `faults.test.ts` fails there, as it should. The run files it would change:
**none**. The sloppy player on seeds 201 to 260 at ±2 and ±4, every level and the encore, on the scratch copy against origin/main's
archive: 17 of 17 byte-identical (`o59/sloppy/mend/md5.txt`, `o59/sloppy/main/md5.txt`), and the maze's 18 runs the same; the sloppy
player follows the route over the jump and is never in kid 5's reach. A person who misses the jump and walks the hollow to the lift
would meet it.

## For lessons

A thrower that never throws along its route is no proof that it throws for anyone. The route census answers "does the route meet
it between beats"; standing him in its reach by hand answers "does it throw"; and only following the snowball for a step answers
"does anything leave its hand".
