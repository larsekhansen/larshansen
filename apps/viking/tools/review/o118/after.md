# Order 118: fair warning, easy on the eyes, after

Measured first in `before.md`; the scores in `aspects.md`; the decision in ADR 0098. Pictures and logs under
`~/.cache/claude-scratch-larshansen/o118/` (`strips/` the strips and crops, `shots/` the frames, `work/` the logs).

## The items

| Item | Done | What |
|---|---|---|
| 0 Measure first | done | `before.md`: every timed or moving rule with its lead (all half a second or more but two), everything that flashes against WCAG 2.3.1 at three sizes (nothing fails), the idle loop (already resting since order 90), the text under 12 px (four rules and the debug strip). |
| 1 Fair warning (G61) | done | Loki's pose and reel, and the plough stuck or resting, now warn 36 steps (0.6 s) before the strut and the drive; drawing only, at the same step as before. `render/fair.test.ts` holds every lead in the table. |
| 2 Flashes (G96) | done (measured, nothing to change) | `render/flash.test.ts` holds the limit on what the game draws, per ten-degree field, at three sizes; with reduced motion nothing changes more than once a second. |
| 3 Idle, then small text (G100) | done | Idle: measured and kept (15 draws a second on cards and the map, 1 in the pause). Text: 11 px to 12 in four rules, and the plain links' padding 8 px to 5 a side so they keep one row at 390 wide. |

## What each got

**Loki's opening closing** (`game/loki.ts` `closing`, `render/loki.ts`). For the last 36 steps of his pose and of his reel after a
hit his outline blinks the warning red, ten steps red, ten calm, and his three violet stars go out: two from the warning's first step,
one for its last half. With reduced motion the red is steady from the first step. Strips, from `?debug&steps=N&level=encore&x=280`
(the pose from step 317, the warning from 431, the strut at 467):

- upright on an iPhone: `strips/loki-iphone.png` (425 before the warning, 431 and 440 red with two stars, 450 calm, 460 red with one,
  466 calm, 467 the strut, and the reduced 450 steadily red);
- on its side: `strips/loki-side.png`; at 1280 x 800: `strips/loki-desk.png`; a crop at five times: `strips/loki-zoom.png`.

**The plough pulling free** (`game/plough.ts` `catching`, `levels/nabolaget.ts`). For the last 36 steps stuck in the bank or resting,
the outline blinks the warning red as Loki's, and its engine catches: three puffs of white exhaust rise from the stack, a new cough every
third of a second. A first try coughed dark smoke; on the night sky it did not show (`strips/plough-stack.png` holds the white). With
reduced motion the red is steady and the puffs held. From `?debug&steps=N&level=nabolaget&x=2880` (stuck from 405, the warning from
539, the drive at 575): `strips/plough-iphone.png`, `strips/plough-side.png`, `strips/plough-desk.png`.

**Flashes.** Nothing changed. The nearest to the limit is the plough's windup shake at desktop size, 753 of the 1,376 art pixels a
quarter of the field allows; the two new blinks are three a second at the most, and an outline is far under any quarter.

**Idle.** Nothing changed: order 90's rest already draws the cards and the map at 15 a second once still, and the pause and its
settings at 1 (`before.md`, 3).

**Text.** `.apps` under 480 px, `body.touch .apps a`, `body .apps.plain a[data-lt]` and `?perf`'s corner: 11 px to 12. At 12 px the
four plain links needed 387 of the 370 px the bar leaves at 390 wide, and GitHub took a row of its own (`?type=system` on an iPhone);
the suite did not see it, as it measures the bar in the game's letters, and `TYPE=system bun test src/game/frame.test.ts` did. Their
padding is 5 px a side now, not 8: 363 of 370, as 362 were at 11 px, each target still at least 56 px wide and 8 apart. Before and
after, upright on an iPhone (the letters and the system font), an Android (two by two, as meant under 390) and a Pixel (the plain
links): `strips/text-links.png`. The lettered links (16 px bold to the eye) are not changed and their pictures are byte-identical.

## The measures

From `~/.cache/claude-scratch-larshansen/o118/bin/measures118.sh` on eb44794 (later commits: docs only), its log `work/measures.log`.

- **tsc**: 0 lines in each app and package; the root's own check 144 lines, as at origin/main.
- **The first script**: 58,457 bytes gzipped by the root build (origin/main 58,458; at most 58,500). The root build exits 0.
- **The suites, in the same hour**: origin/main 1,121 pass 0 fail in 340.0 s; the branch 1,136 pass 1 fail in 346.0 s (+6.0 s), and with
  `REACH=classic` the same in 348.3 s. The one failure was `tools/links.test.ts`: for-lars.md's new small-text address lacked `?debug`,
  `told` and `#kart`; mended in ddc642d, `links.test.ts` then 3 pass 0 fail. After item 1's commits and after item 3's: 1,137 pass 0 fail.
- **The classic body's proofs**: 32 pass, 0 fail. **The packages**: the front page 18, the QR app 23, the maze 269, the kit 230 (and
  230 with `REACH=classic`), 0 fail each. `hear.ts --check` exits 0.
- **The front page**: 28 of 28 byte-identical.
- **The run files and the maze**: 51 of 51 run files byte-identical to order 117's; the maze's runs the same (the diff is only the
  folder written to); its ghosts 07b7a1800948 on both.
- **The bar in the system font** (`TYPE=system bun test src/game/frame.test.ts src/levels/kart.test.ts`): 72 pass 0 fail on the branch
  after the padding; at 12 px with 8 px padding it failed at 390 x 844 (GitHub off the screen).
- Still running when this was written, in the same chain: the glance (`behind.ts --plain`, repeat), the mirrored walk, the draws and
  frame time (ADR 0063), order 51's walk, `links.ts`, the binary check. Their lines land in `work/measures.log`.

## Found and not fixed

- A cannon's 20-step warning, a drum, the sheep and a statue: set off by his own touch, so a warning before it would change when they
  bite (ADR 0098).
- No sound for an opening closing: a new voice is a mix question for Lars's ear (ADR 0097).
- `?debug`'s strip labels stay 11 px: the debug view only, not the page's.

## Undo

- The warnings: `closing` (`game/loki.ts`) and `catching` (`game/plough.ts`) returning 0.
- The text: 12 px back to 11 in the four rules of `styles.css`, and the site links' padding 5 px back to 8 (`body.touch .apps a`,
  `body.touch .apps.plain a[data-lt]`).
- The tests (`render/fair.test.ts`, `render/flash.test.ts`, the order 118 block of `render/reduced.test.ts`): only hold.
