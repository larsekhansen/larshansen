# Order 109: after

The branch `gifts` (from origin/main f418743, order 108 merged), its own build, served and pictured by the film as in `before.md`
(`tools/shots.ts`, a fresh Firefox profile a picture; the order's scripts `~/.cache/claude-scratch-larshansen/o109/bin/moments.sh` and
`sheets109.sh`). The pictures: `~/.cache/claude-scratch-larshansen/o109/shots/after/`.

## Item 1: each gift a moment

What a player sees and hears, the same for each gift (`alive/gifts.ts`, a moment in `alive/moments.ts`; ADR 0091):

| step | what |
|---|---|
| 0 | the gift taken: the game holds (the rules get no step); the music and the bed start to fall away (`hushed`); on touch the pad's button it names is lit, a cream rim and glow (the Dash button shown though it was not there); the map's buttons and the help line hidden; a screen reader told its name and how to use it |
| 0 to 8 | the veil (0.6 of the night's ink) and the thing in its light, its plate sliding up 6 px, come in |
| 12 | the sting: D5, A5, B5 rising, a high D6 held over D5 and A5 (triangles and sines, soft) |
| 30 | from here any press ends it (a press before waits for this step); the press does nothing else |
| 150 | it ends by itself (2.5 s): the game runs again, the button unlit, the controls back; the veil and the plate go over 16 steps (at once for the ski pole: the finish card comes up in its place) |

The thing: the game's own figure scaled by whole art pixels (the ski pole `skiPole`, 3 x 22; the shield `drawShieldFace`, 12 x 12; the
feather the kit's `FEATHERS`, 5 x 9, black or gold), outlined in ink, about a quarter of the room's height, floating a figure pixel up
and down, a white glint off its corner blinking. Its plate: the name in the cream, a rule, how to use it in cyan, in the game's
letters, on as many rows as it needs (the rows evened).

The words (both languages are in `GIFT_WORDS`; the pad's from the game's help for a game pad):

| gift | keys | touch | game pad |
|---|---|---|---|
| The ski pole / Skistaven | Shift or X for a short dash, in the air too. | The Dash button for a short dash, in the air too. | B or RB for a short dash, in the air too. |
| The shield / Skjoldet | Hold down to raise it. | Hold the Shield button to raise it. | Hold down to raise it. |
| The raven's feather / Ravnefjæra | Jump once more in mid-air: Space or up again. | Jump once more in mid-air: Jump again. | Jump once more in mid-air: A again. |
| The golden feather / Gullfjæra | the same | the same | the same |

Where each comes, and what it replaces:
- **The ski pole**: 120 steps after Holmenkollen's rune (the flourish's end, where the card came), before the card; the card waits for
  it, and its sentence "You have the ski pole: ..." is dropped where the moment said it ("Without losing a heart." ends the card).
- **The shield**: the step he takes it at the prow; his bubble "The shield is yours. / Hold ..." is not shown after it (the plate said
  it); the slinger in the yard does not move while it shows (the game is held).
- **The feather**: as it reaches him (step 100 of its fall); his bubble waits while it falls and comes after the moment (4 s of it).

Pictures (each looked at):
- each moment, all in (film 40): `<size>-<lang>/<gift>.png` for 390x844, 844x390 and 360x640 (touch, dpr 3) and 1280x800 (keys), en
  and nb; side by side, `sheet-moments-<size>-<lang>.png` (8 sheets, 32 pictures);
- a picture every half second from the take to play again, upright, dpr 2: `sheet-shield.png` (steps 0 to 210), `sheet-pole.png`
  (from the rune: 90 to 330, the moment 120 to 270, then the card), `sheet-feather.png` (60 to 300: falling, the moment 100 to 250,
  his bubble after); the frames in `sheets/`;
- reduced motion (the shield, steps 0, 4, 20, 40: all in at once, nothing moving, the glint still): `sheet-reduced.png`;
- the listening page with its new item, "A gift: the ski pole, the shield or the feather (the same sting for all three)":
  `listen-long/listen.png` (last on the page). The sting itself is rendered by `hear.ts`'s tour ("page gift", after "page pole") and its check.

Tests: `src/alive/gifts.test.ts`, 9 tests (the shield held exactly 150 steps and the rules step for step as without it; a press cuts it
at 30 and does not jump or dash; once per browser, none on a stepped page; the sting once at step 12, the same for every gift; the card
waits on a looped page and not on a stepped one, and nothing fades under it; the shield's bubble not repeated; the words held to the
game's own lines; every name and line in the game's letters; the layout at 7 sizes x 3 dprs x notches x 2 languages x 4 gifts x 3
devices on the screen, under the bar, between the notches, off the pad, the thing off its plate, the line no smaller than the bar's).

## Item 2: the first use

From `before.md`, with the moment in place:
- **The ski pole**: Akerselva's second sign, "The ski pole" (tile 32, about 2 s from its start, flat dry ground), says how; the route's
  first dash is 5.4 s in; the first need, the curtain, is at tile 141 (32.4 s along the route), and without the dash he lands in the
  cave or the pool, no heart lost. On keys the help line adds "Shift or X to dash." **Enough; nothing added.**
- **The shield**: the lesson's passage 4.6 tiles past the prow (1.2 s on along the route) with its "↓ Shield" key hint and, on touch,
  the help note; its first stone stopped 3.0 s after the gift along the route, no heart lost. Before, a player standing at the prow to
  read his bubble took the slinger's first stone about 3 s after the take; the moment now holds the game while he reads, so that is no
  longer the cost of reading. **Enough; nothing added.**
- **The feather**: given on the line map, where a jump costs nothing; needed only for the levels' gold bracteates (optional). **Enough;
  nothing added.**
- **For the lead:** no level needs a new safe place. No layout, enemy or hazard changed.

## Item 3: seen by Lars

`?debug&gift=pole|shield|feather|gold` on a running page shows that gift's moment at once, whatever was given before, not remembered;
`?debug&steps=0&film=N&gift=<gift>` a picture N steps in. `tools/links.ts` knows `gift` and holds that the gift named is staged. In
`for-lars.md`, "The gifts (109)": an address for each, the real shield at the prow, the sting on `?listen` ("A gift"), and five
questions (an event or a pause; 2.5 s; the sting; the ski pole read large; once per browser or per game).

## The measures

On the branch's final code (5fc6cf4; the commits after it are documents), by `~/.cache/claude-scratch-larshansen/o109/bin/measures109.sh`
(order 108's chain, the inputs order 108's, with order 107's minute of play put back), one heavy job at a time, its log
`o109/work/measures.log`. Every measure finished.

| measure | asked | found |
|---|---|---|
| `bun test`, viking | green | 1034 pass, 0 fail (60 files); origin/main 1025 |
| `bun test`, viking, `REACH=classic` | green | 1034 pass, 0 fail; the classic proofs alone 32 pass |
| `bun test`, landing, qr, maze, pixelkit (and pixelkit `REACH=classic`) | green | 18, 23, 269, 226 (226) pass, 0 fail |
| tsc | clean | 0 lines in viking, landing, iron-maze, qr, portfolio, pixelkit, maze; the root's 144 lines are origin/main's 144 |
| `bun run build` (root, and the app's) | clean | exit 0, both |
| the first script, gzipped | at most 58,500 | **58,455** (origin/main 58,492: 37 bytes smaller); the limit unchanged |
| the 51 run files | byte-identical | 51 same, 0 differ (classic, snappy, snappy on its own routes, against order 108's) |
| the maze's runs and ghosts | byte-identical | ghosts 07b7a1800948 both; the runs' table differs only in the line naming its own folder |
| order 51's walk (380 frames, by day and its own sky) | unchanged but where a moment shows | 380 of 380 byte-identical: no frame shows a moment (a stepped page stages none) |
| the front page | 28 of 28 identical | 28 of 28 byte-identical |
| the mirrored walk | no worse than 33 pass, 1 fail | 33 pass, 1 fail (the same as before) |
| `hear.ts --check` | passes | none at -1 dBFS or over (worst -1.1 dB, the encore's tune with its effects, as before) |
| every level's minute of play | within 0.5 LU of before | all 18 (the 16 levels, the encore, the map) and the three fights the same to 0.1 LU, true peak and the limiter's share too (`o109/work/minute.md`; before: order 107's, the sound unchanged since) |
| `tools/links.ts` | passes in one run | 261 of 261 addresses came up as named, exit 0, one run (2,262 s); the four gifts' and the listening page's among them |
| the suite's time | no more than 15 s over origin/main's in the same hour | origin/main 338.2 s, the branch 339.7 s (+1.5 s), `REACH=classic` 347.1 s |

Also: feel's file 115,925 to 119,954 bytes gzipped (+4.0 kB); debug's 8,621 to 8,759.

The viking suite after the items' commits (03cf5a3, 351f162) first ran 1022 pass, 12 fail: a stand-in document with no body
(`reduced.walk.ts`) met the moment's class; a stand-in storage with no `removeItem` left by another file kept the gifts' tests from
forgetting; the lit button's cyan broke the pad's colours (`pad.test.ts`, ADR 0039); the listening page's address in `for-lars.md` had
no `?debug`. All four mended in 5fc6cf4; then 1034 pass, 0 fail, before the chain above ran it again.

## Undo

One line a change; all of it: `git revert` of the branch's commits after 054fa6d.
- The moments: in `render/feel.ts`, `moments.gift("shield")` in `react`, `moments.gift(golden ? "gold" : "feather")` in `feather` and
  `moments.gift("pole")` in `toCard` out (the card then comes at once, with its line).
- The card's line for the pole: in feel's `card`, the `moments.told === "pole"` branch out.
- His bubbles after a gift: `|| moments.said(b.lines)` out of feel's `settle`.
- The press that does nothing else: `input.endStep?.()` out of `moments.wait` (it is then kept for his first step, as an entrance's).
- Once per browser: `given(k)` in `moments.gift` to `false` (every gift every time).
- The controls hidden: the `body.gifting` rule out of `styles.css`.
- The lit button: `light(GIFT_BUTTON[k])` out of `begin` in `moments.ts` (or the `.pad .named` rule out).
- The sting: `chime()` out of `moments.wait` and `end`; the `gift` voice in feel's `VOICES`, its item in `listen.ts`, its row and tour
  entry in `tools/hear.ts`.
- The first script's move: `drawFlight` in `main.ts` back to its own places (`git show f418743:apps/viking/src/main.ts`), `flightTo` out
  of feel's file.
- The debug address: the `gift` lines in `debug.ts`'s `begin` and `film`, `askGift`; `gift` out of `tools/links.ts`.
- The words' wrap: `rowsOf` in `render/lettering.ts` is new and used only by the gifts' plate.

## Departures, doubts, found and not fixed

- **The lit button is the board's cream, not the plate's cyan** (the order: "the button lit on the pad as it is named"). The cyan broke
  ADR 0039 (the pad is furniture), which `render/pad.test.ts` holds; the cream rim and glow read as lit. All of `shots/after/` is the
  final build's (`o109/final-dist`, the measures' own); `shots/after-cyan/` is the set before, with the cyan rim.
- **The map's buttons and the help line are hidden while a gift shows** (not asked): at 360 x 640 in Norwegian the map's "Gå: venstre
  tommel" ran over the feather, and the touch help note repeated the plate's words over it. `styles.css`, `body.gifting`.
- **The pole's moment comes where the card came** (120 steps after the rune, the flourish's end), not right after the 50-step flight:
  the card always waited for the flourish, and the moment takes its place.
- **Once per browser, not once a visit** (the bosses' rule): ADR 0091, 5.
- **Doubt: the sting is unheard.** It is rendered and checked (`hear.ts --check` passes) but nobody has listened to it; `for-lars.md` asks.
- **Doubt: the ski pole is small on its side** (844 x 390: the room is short, so the figure is drawn at the least scale the layout
  allows, a thin dark stroke about 60 CSS px tall); it reads as a pole in the pictures, but thinly (`shots/after/844x390-en/pole.png`).
- **Doubt: the game pad's words** ("B or RB", "A again", "Hold down") are the game's help for a pad and are tested as strings, but no
  pad was pictured (none here).
- **Found, not fixed: the boss entrance (order 83) is not cut short by a game pad's button**: `moments.wait` reads the pad only for a
  gift (`alive/moments.ts`, `pollPad`). One line would give the entrance the same.
- **Found, not fixed: the touch help note as the shield is given** ("The shield: hold Shield to raise it.") comes back after the moment
  and says the plate's words a third time (`main.ts`, `keysLine`); it is the page's own note of what changed, so it was left.
- **Found, not fixed: his bubble at the mound wraps to three lines at 390 x 844 on a dpr 2 screen and two at dpr 3**
  (`shots/after/sheets/feather-270.png`): the page's wrap, as before.
- **Found (before.md): standing at the prow to read, the slinger's first stone hurt him about 3 s after the take.** The moment now
  holds the game while the plate is up; the rules, the slinger and the stone are unchanged.
- **A tool note:** the first feather pictures used `level=kart#kart`, which is the maze's front page, not the map (lessons.md).
