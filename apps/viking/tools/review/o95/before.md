# Order 95: every fight in view (before)

Looked at on origin/main (5f35aa6, order 94 merged), before anything of order 95 was changed: an archive of it at
`~/.cache/claude-scratch-larshansen/o95/main`, the tools in `~/.cache/claude-scratch-larshansen/o95/bin/`, their outputs in `work/`.

## How it was looked at

- **The fights** (`bin/fight95.ts`, from order 84's `fight.ts`): each boss's fight played by the bot along its route with each body, the
  page's camera stepped in bun as `camera()` in `main.ts` has it (his lead, the arena framed, else what can reach him; the kit's follow,
  the pad's room), at the three phones upright (390 x 844 at 3, 360 x 800 at 3, 412 x 915 at 2.625), a view at 240 (360 x 800 at 2: 241
  across) and the three on their side. Counted from the rules' own state, of the steps the boss is awake: its body wholly in view under
  the bar (`whole`); with its tells, the troll's club held out or raised and the plough's blade (`told`); and, on its side, none of that
  under a control of the pad (`clear`); his middle under 16 art px from the view's side; the least of it; the largest change of the
  camera's speed across in a step (`swing`); and each throw (the troll's and Loki's slam, the serpent's spit): the boss wholly in view as
  it throws and its middle in view for a second before. `work/fight-before.tsv`.
- **Why out of view** (`bin/diag95.ts`): at each step out of view, whether him and the boss could fit one view with him in his room
  (geometry), or the camera did not get there (lag), or the boss was out up or down.
- **The promise and him at the side** (`bin/promise95.ts`, framewalk's `promiseWalk`: ADR 0008 along every level's snappy route, on the
  same seven views): faults, and his middle under 16 art px from the side over all steps. `work/promise-before.tsv` and `.err`.
- **The dragon heads** (`bin/heads95.ts`): along Korketrekkeren's start and standing at x 72 and 312 (order 50's places), the share of
  each head (18 x 20) clear of the bar.
- **Does any rule read the camera?** No: `play.ts`, `enemies.ts`, `troll.ts`, `plough.ts`, `serpent.ts`, `loki.ts`, `sheep.ts`, `bot.ts`
  and every level's `RULES` take keys and the play only; the levels import `view` for drawing alone. A camera change cannot change a run.

## What there was

The share of each fight's steps (snappy body; the classic body's are within a point or two, `fight-before.tsv`):

| Boss | Wholly in view upright (iPhone, 360x800, 412x915, at 240) | With its tells | Clear of the pad on its side (iPhone, 800x360, 915x412) | Swing upright / on its side |
|---|---|---|---|---|
| The troll | 74.4, 70.8, 71.1, 73.3 | 72.0, 68.6, 68.8, 71.0 | 93.6, 93.2, 98.9 | 0.57 to 0.71 / 1.72 to 2.09 |
| The plough | 51.3, 48.8, 48.9, 50.4 | 48.9, 46.4, 46.6, 48.2 | 59.1, 82.4, 85.1 | 0.57 to 0.71 / 1.73 to 2.10 |
| The serpent | 99.0, 98.0, 98.1, 99.0 | the same | 100, 100, 100 | 6.74 / 6.74 |
| Loki | 97.5, 96.6, 96.7, 97.5 | the same | 100, 99.8, 100 | 0.76 / 1.55 |

- **Out of view upright is geometry.** On the iPhone the troll and him fit one view with him in his room in 1,090 of its 1,444 steps
  (75.5 %); 19 of the out-of-view steps were the camera's lag. The plough fits in 897 of 1,725 (52 %). No fight had its boss out of view
  up or down at any step: pulling the view down cannot help.
- **On its side** the plough is wholly in view at best in 90.1, 92.8, 92.9 % of its steps (its street is wider than the view); order
  84's framing put the pair's middle in the view's middle, the plough under the Jump and Dash buttons. The order's 59 to 62 % for the
  plough upright were before order 89 changed the snappy route.
- **Him out of view**: in the plough's fight upright his middle went 6.9 px past the view's side (the framing held him at his room's
  edge; the camera's ease trailed him past it as he ran).
- **The swing of 6.74**: in the serpent's fight it comes up at another place and the framed x jumped 56 px in a step (gamlebyen step
  3,260, the ring).
- **Thrown at him**: every throw with the boss wholly in view and in view a second before, on every view (0 faults).
- **The promise**: 1 fault on each phone upright and at 240 (Akershus's brazier after the cannon, order 84's `SHORT`, 50 to 53 steps); on
  its side 3, 2, 2 (also Akerselva's rat at column 98, 26 to 28 steps, and Bygdøy's slinger, which threw from off screen).
- **Him at the side** (his middle under 16 art px from the view's side), of all 57,839 steps: the iPhone 5.7 %, 360 x 800 9.8 %, 412 x
  915 9.6 %, at 240 1.4 %; on its side 0, 0.3, 0.3 %. The fights hold 1,827 to 2,041 of those steps upright; outside the fights 2.8,
  7.1, 6.9, 1.5 %. Standing facing a walker far off, the lean counted his full run toward it and held him 8 px from the side
  (Stortinget's middle place).
- **Frognerseteren's heads on its side**, the share of a head clear of the bar at x 72 and x 312: the iPhone 3 and 2 %, 800 x 360 36 %,
  915 x 412 53 %; 667 x 375 100 %; upright 100 %.
- **The loose ends**: the troll's club is not drawn once it is stone (it was there the step before, `levels/nordmarka.ts`); the beaten
  serpent's gold bursts at its `top` (its neck's top, 66 px over the quay) where its head lies on the quay; its spit ball is drawn the
  step it strikes and gone the next, where order 76 draws anything else thrown for three steps; standing still on a belt never counts
  as standing (`his.stood` asked his speed with the belt's), so he never breathes there.
