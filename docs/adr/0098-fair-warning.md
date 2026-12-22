# 0098. Fair warning: every timed rule warns half a second before it bites, a boss's opening shows it closing, a flash limit, and the idle loop measured

Decided 2026-12-22 by the order 118 implementer, on the lead's order (`docs/games/orders/118-fair-warning.md`), from the aspect map's
G61 (S1.3-3), G96 (X1.5-1) and G100 (P1.9). Within [0039](0039-colour-says-what-a-thing-is.md) (the role code),
[0040](0040-felt-at-a-glance.md) (every sound a sign, every tell in its outline), [0044](0044-paint-says-where-to-go.md) (colour never
alone), [0072](0072-light-on-the-phone.md) (the rest, the quality ladder) and [0081](0081-the-blow-that-lands.md) (the blow, his hurt
area). Before and after: `apps/viking/tools/review/o118/`.

Amended by [0099](0099-where-it-happens.md) (order 119): the idle loop's pause at rest now waits for a change or the next whole minute,
not each second.

## Context

Silksong is hard and fair: every attack and every trap shows itself before it bites. The aspect map asked whether the game's timed rules
all do, whether anything flashes past WCAG 2.3.1, and whether a still screen still draws at the display's rate. Nobody had checked any of
the three against a number.

Measured first (`o118/before.md`): every rule on a clock (ledges on a beat, gusts, hazards, lifts, trains and logs that stand, what
sinks under him, every thrower, jumper and boss tell) warns half a second or more before it bites, but two: the plough driving again
after it stood stuck in the bank or rested, and Loki strutting again after his pose or his reel. In both an opening closes by the boss's
own clock and the next step its touch hurts, with nothing drawn or heard before it. Nothing flashes past the WCAG limits at any of the
three sizes. No idle screen draws at the display's rate (order 90's rest). Four rules set text at 11 CSS px.

## Decision

1. **The rule.** Every timed or moving rule shows its state at least **half a second (30 steps)** before it bites, read from the rules'
   own clocks, and the rule bites at the step it always did: a warning is drawing (and sound), never timing. Held by
   `src/render/fair.test.ts`: every level's ledges on a beat (shaking from their warning's first step), hazards and gusts (lit, where they
   blink), every lift, train, tram, ferry and log that stands and sets off (704 settings off in 4,000 steps, 32 to 40 steps each), every
   thrower's wind-up and jumper's ripple, every boss tell, and what gives way under him (a bundle, a lily pad, the heron, the stone that
   sinks: from its first tremble to the heart lost, 35 to 42 steps), each staged as the harness stages it. **Not held, by their nature:**
   what he sets off himself in the step he touches it (a cannon he walks into, 20 steps in its barrel with its arc shown; a drum, a
   sheep; a statue he turns his back on). Their warning cannot come before his own act without changing when they bite.
2. **A boss's opening shows it closing** (`CLOSING` and `closing` in `game/loki.ts`, `CATCHING` and `catching` in `game/plough.ts`;
   drawing only, in `render/loki.ts` and `levels/nabolaget.ts`). For the last **36 steps (0.6 s)** of Loki's pose and of his reel after
   a hit, and of the plough stuck in the bank or resting at the far end (resting, it waits past its time while he leans on it, and goes
   on showing it): **the outline blinks the warning red**, as a hazard's edge does through its warning (ADR 0039: red hurts; ADR 0044:
   with a sign that is not colour alone), ten steps red from the first, ten calm, so never more than three times a second; **Loki's
   violet stars go out one by one** (two from the warning's first step, one for its last half: the opening closing, in the "now" role's
   colour); **the plough's engine catches**, three puffs of white exhaust coughed up from its stack, a new cough every third of a second (dark smoke
   did not show on the night sky). With reduced motion the red is steady
   from the first step and the smoke held; the stars still go out (a change once, never back). Held by `render/reduced.test.ts` ("a
   boss's opening closing has a still warning") and `fair.test.ts` (36 steps before the strut and the drive, at every round).
   **No sound**: the strut and the drive make none of their own, and the bosses' tell sounds (the growl, the rev, the rear) each mean an
   attack coming; a new voice for "the opening is closing" is a mix question for Lars's ear (ADR 0097), not taken here.
3. **The flash limit** (`src/render/flash.test.ts`). WCAG 2.3.1: a flash is a pair of opposing changes in relative luminance of 0.1 or
   more where the darker is under 0.8 (red: to or from a saturated red, a change of over 20 in (R - G - B) x 320); nothing flashes more
   than three times in any second over more than a quarter of a ten-degree field. The field is WCAG's 341 x 256 CSS px at desktop size,
   and on a phone at 30 cm about 320 x 240 CSS px; in art pixels a quarter of it is 6,996 upright on an iPhone, 4,800 on its side and
   1,376 at 1280 x 800. The test draws each thing that blinks as the page does, art pixel by art pixel for two seconds (a level's ledges
   and hazards together where they stand, the plough and Loki at night with their lights) and holds each at the three sizes, and holds
   that with reduced motion no pixel changes and back more than once a second (a ledge going and coming back is its own beat). The worst
   is the plough's windup at desktop size: 753 art pixels of 1,376, its one-pixel shake's edges, not its beacons. New blinks keep to
   three a second.
4. **The idle loop is order 90's** (ADR 0072's rest), measured and kept: a level's end card and the Game over card 15 draws a second
   after 30 frames (the world behind them steps on, its time kept), the line map at rest 15 (its fjord, its boats, its lanterns), the
   pause card and its settings card 1. Nothing draws at the display's rate where nothing moves. Measured by order 118's `bin/idle.ts`
   (the kit's loop and the page's rest, its timers faked: headless Firefox on the Pi fires no animation frames).
5. **No page text under 12 CSS px**: the site's links in the system font on a phone (`.apps` under 480 px, `body.touch .apps a`,
   `.apps.plain`) and `?perf`'s corner, 11 to 12. The lettered links read as 16 px bold (`PAGE_CAPS`) and are not changed. At 12 px
   the four plain links no longer kept one row at 390 wide (GitHub took a row of its own; `TYPE=system` `frame.test.ts` found it), so their
   padding is 5 px a side, not 8: 363 of the 370 px in the widest font, as 362 were before, each target still 56 px and 8 apart.

## Not done, with why

- A warning before a cannon, a drum, a sheep or a statue: set off by his own touch (above).
- A sound for an opening closing: see 2.
- Fewer than 15 draws a second on the cards and the map: the world behind a card steps on and must keep its time (a wait over a
  twelfth of a second loses steps), and the map's own motion would stutter; the change would be in the first script, which has 42 bytes.

## Undo

- The warnings: `closing` (`game/loki.ts`) and `catching` (`game/plough.ts`) returning 0, or a revert of order 118's item 1 commits.
- The text: 12 px back to 11 in the four rules of `styles.css`, and the site links' padding (`body.touch .apps a`, `.apps.plain`) 5 px back to 8.
- The tests only hold; removing them changes nothing the player sees.
