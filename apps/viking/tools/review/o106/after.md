# Order 106: after

Branch `hand` (from origin/main `e0a1471`), 19 December 2026. ADR 0088. Scratch: `~/.cache/claude-scratch-larshansen/o106/`.

## The items

| Item | State | Where |
|---|---|---|
| 1. The switch on the line map | Done | `#assist` (`index.html`), `feelControl` (`levels/kartArt.ts`), `flipHelp`, `helped` (`main.ts`), `.assist` (`styles.css`), the game's letters (`render/lettering.ts`); `?debug&help`; the pause card's line |
| 2. Five hearts | Done, smaller where five would wrap | `HELP_HEARTS`, `fullHearts` (`game/play.ts`); `.more` and the five hearts' CSS (`styles.css`); `BarState.help` (`render/barmodel.ts`); `game/frame.test.ts` |
| 3. A Game over goes on from the flag | Done | `goesOnFrom`, `againAtBoss` (`game/play.ts`); `restartLevel` (`main.ts`); `game/rules.test.ts` |
| 4. The card's offer | Done; room at every width, so the one-line fallback was not needed | `#finish-help`, `showOver` (`main.ts`); `OVER_WORDS`, `overSaid` (`render/finish.ts`); `cardActions` (`game/card.ts`); `cardPad` (`render/feel.ts`); `game/card.test.ts`, `game/frame.test.ts` |
| 5. Times apart | Done | `timeKey` (`game/progress.ts`); `layoutBoards` (`main.ts`); `KART_WORDS.helped`; `game/progress.test.ts` |
| 6. The sloppy players, help off and on | See item 6 below | `HELP=1` (`tools/review/common.ts`, `sloppy.ts`) |

## The words

| Where | Norsk | English | Weighed and not chosen |
|---|---|---|---|
| The map's control | Hjelp: av / Hjelp: på | Help: off / Help: on | "Assist" (a game word few non-players know); "Lettere" / "Easier" (says the game is hard, and what it does is not easier play but a hand); "Hjelp" alone with no state (the body's control says its state, so this does too) |
| The card's offer | Fortsett med hjelp | Go on with help | "Fortsett fra flagget, med hjelp" / "Go on from the flag, with help" (longer, and where he goes on is the card's line once help is on); "Slå på hjelp" / "Turn help on" (says the switch, not what he gets: to go on) |
| A Game over with help | Du fortsetter fra det siste flagget eller benken, med tre liv. Det du har funnet, beholder du. | You go on from the last flag or bench, with three lives. What you have found, you keep. | "fra der du var" / "from where you were" (not true: from the flag, not the spot) |
| The pause card, help on | Hjelp er på: fem hjerter, og Game over fortsetter fra flagget. | Help is on: five hearts, and a Game over goes on from the flag. | Nothing said (a player who forgot he turned it on would not know why he has five) |
| A helped time on the map | 1:23.4 (hjelp) | 1:23.4 (help) | "+" (reads as a penalty), "m/hjelp" / "w/help" (an abbreviation; the game spells words out) |
| The boss's Game over line | moved unchanged from `game/i18n.ts` to `render/finish.ts` | | |

All seen at 360 wide, both languages (the pictures below).

## The bar and the card

What `render/barmodel.ts` lays out in a level, the run's row (the clock, the hearts and lives, the skilling, the pause), its widest
(the widest clock, 99 lives, the widest skilling count), CSS px against its room; on its side the one row. Before (three hearts) in
`before.md`. With help (five):

| Size | Ten runes | Sixteen runes | The hearts |
|---|---|---|---|
| 360 x 640 | 339 of 340 | 339 of 340 | 14 px, no gap, the lives 6 px off |
| 390 x 844 | 349 of 370 | 349 of 370 | 14 px |
| 412 x 915 | 384 of 392 | 384 of 392 | 21 px (as three) |
| 844 x 390 | 647 of 824 (647 of 750 notched) | 716 of 824 (716 of 750 notched) | 21 px |
| 800 x 360 | 612 of 780 (612 of 706 notched) | 681 of 780 (681 of 706 notched) | 14 px |
| 1280 x 800 | 647 of 1260 | 716 of 1260 | 21 px |

At their own size (21 px) five hearts wrap the row upright at 360, 375 and 390 wide (384 px in 340, 355, 370: the pause falls to a row of
its own), and on its side at 667 x 375 with a notch on both sides. I chose smaller hearts there, not a heart with a count: smaller, each
heart still breaks and fills on its own (the lost life's beat, the bench), and the hearts at 14 px are whole device pixels at 2x and 3x
as on a small phone on its side since order 85; a count would need a digit the game's letters draw beside a heart, and would lose the
breaking and filling. `game/frame.test.ts` ("with help's five hearts") holds every size of the frame walk, with a notch and without,
ten and sixteen runes, with and without skilling: no row wraps, and the bar is as tall as without help; one printed exception, 667 x
375 with a notch on both sides and sixteen runes (590 px in 573), a phone that does not exist (no 667 x 375 phone has a notch).

The Game over card with help offered has three buttons ("Try again", the offer, "To the map"). `game/frame.test.ts` ("every card's
buttons") holds it at 360 x 640, 390 x 844, 667 x 375 and 844 x 390, with a notch and without, both languages: under the bar, its foot
off the home bar, every button whole, 44 px or more, 8 px apart.

## Pictures

Under `~/.cache/claude-scratch-larshansen/o106/shots/`, from the branch's build (`796d5df`'s code) as a phone shows them, each at
`360x640`, `iphone` (390 x 844), `pixel` (412 x 915), `iphone-side` (844 x 390), `800x360` and `desk` (1280 x 800), in `-en` and `-nb`:
`final/<phone>-<lang>/` holds `map.png` (help off), `map-help.png`, `map-times-help.png` (every level cleared, the times of help marked),
`level.png` (three hearts), `level-help.png` (five), `over.png` (a Game over with help off: the offer) and `over-help.png` (with help on:
it goes on). The same from origin/main: `before/` and `before-level/`. Sheets: `sheets/over-up-<lang>.png` and `over-side-<lang>.png`
(the card at three sizes, each with help off and on), `sheets/map-help-up-<lang>.png` and `map-help-side-<lang>.png`,
`sheets/map-times-help-up-<lang>.png`, `sheets/bar-<phone>-<lang>.png` (the bar's top, three hearts beside five).

The first five to look at: `sheets/over-up-nb.png`, `sheets/over-side-en.png`, `sheets/map-help-side-en.png`,
`sheets/bar-360x640-nb.png`, `sheets/map-times-help-up-nb.png`.

What they show: the control in the game's letters under Walk upright and at the left of the row on its side, clear of Hjem's board; five
hearts in one row at every size (14 px at 360, 390 and 800 x 360); the card's three buttons in a column at 360, two over one at 390 and
412, in a row on its side; " (hjelp)" after Langkaia's time.

## Sizes

GNU gzip, the root build of `796d5df` against origin/main's (`o106/main-dist`):

| File | origin/main | `hand` | |
|---|---|---|---|
| The first script (`index-*.js`) | 58,446 | 58,491 | +45; the order's limit 58,500 |
| Feel's file (`feel-*.js`) | 109,489 | 110,457 | +968: what moved in, help's words, `cardPad` |
| The map's look (`kart-*.js`) | 9,784 | 9,861 | +77: the control and the boards' mark |
| The stylesheets | 6,426 | 6,541 | +115: `.assist`, `.more`, the five hearts |

The first build with all of help in place and nothing moved was 58,810 (+364). What moved out of the first script, in the order it was
done (vite's minified size of the first script after each build: 145.02 kB, 144.44, 144.16, 144.05, then 144.04 to the end):

1. The world's sounds of a step (a door, a cannon, a flag, a bell and its note, a sheep, a drum, a coin, a life, a bench, the shield
   given) into feel's `heard(p, ev)`, called where they were played and in their order. The synth comes with feel's file; without it
   `sfx.play` did nothing, so nothing a player hears changed (`tools/hear.test.ts` now reads `heard` too).
2. The line on a Game over in a boss's fight (`overLineBoss`, both languages) into `render/finish.ts`'s `OVER_WORDS`, with help's words
   (`overSaid`). Only levels that bring feel's file have a boss.
3. `?debug`'s handle on the page: six getters made one function `now()`, the names made from it in `debug.ts`'s `expose`; and
   `?debug&fetch=hang|fail` into `debug.ts`'s `heldBack` (any other value now hangs).
4. The encore's end (its best time and its card) into feel's `gone`: the encore brings feel's file.
5. `flipHelp` no longer redraws the hearts (a level takes help as it opens).

The room left: 9 bytes. The next order that adds to the first script must find its own.

## Measures

The chain `~/.cache/claude-scratch-larshansen/o106/bin/measures106.sh` (order 105's, the materials steps dropped, the help-on runs
added), 20:39 to 23:19 on `796d5df` (the code since is the docs, the address checker's list and the card test's offer); its log
`o106/work/measures.log`. Every step finished.

- **tsc**: 0 lines in apps/viking, apps/landing, apps/iron-maze, apps/qr, apps/portfolio, packages/pixelkit, packages/maze; the root's
  144 lines, as origin/main's 144.
- **The suite** on the final code before the chain: 1006 pass, 0 fail, 58 files, 338 s (origin/main's in the chain below).
- **Order 51's walk** (every level every 22 columns, by day and under its own sky, 390 x 844, the snappy body), origin/main's build
  against the branch's: 380 of 380 pictures byte-identical. The walk shows levels only (help off), so the map's new control is not in it.
- **The mirrored walk** (`MIRROR=1`, "the pad does not hide the game"): 33 pass, 1 fail, Korketrekkeren, as on origin/main (order 105's
  known gap).
- **The suites**, one after another in the same hour: origin/main 993 pass, 0 fail, 340.3 s; `hand` 1006 pass, 0 fail, 335.7 s (4.6 s
  less; the order's bound: no more than 15 s over); `hand` with `REACH=classic` 1006 pass, 0 fail, 342.7 s.
- **The classic body's proofs** (`REACH=classic`, levels.test "classic:"): 32 pass, 0 fail.
- **The other packages**: apps/landing 18 pass, apps/qr 23, packages/maze 269, packages/pixelkit 226 (and 226 with `REACH=classic`),
  none failing.
- **The front page**: 28 of 28 pictures byte-identical with the reference.
- **The sound check** (`tools/hear.ts --check`): exit 0.
- **The addresses** (`tools/links.ts`, every address in for-lars.md on the branch's build): 246 of 247 came up as named, 2,191 s. The one
  that did not was order 106's own (line 899, the offer): it asked for `hearts=1`, and the checker found 0 because he had drowned into
  the Game over the address is for. `hearts=1` is taken out of it and of the handover's (the water takes the life whatever the hearts); checked again alone
  (`--only=154`): it comes up as named.
- **Help off changes nothing**: the 51 run files (17 levels, classic, snappy, and snappy on its own routes; seeds 201 to 260 at ±2 and
  ±4) byte-identical with order 105's (origin/main's code); the maze's ghosts byte-identical (`07b7a1800948`), its runs' report the
  same but for the line that names where the ghosts were written.

## Item 6: the sloppy players, help off and on

The snappy body on its own routes (`FEEL=snappy ROUTES=snappy`, as order 72 measured), seeds 201 to 260 at ±2 and ±4, 120 runs a level,
the same seeds help off (`o106/sloppy/f-snappyr`, byte-identical with order 105's) and on (`HELP=1`, `o106/sloppy/help-snappyr`).
Off, a Game over ends the run; on, the player answers the card at once and goes on from the flag (counted). "Other ends on": gave up,
off route, out of time. A clean clear: a clear without a heart lost.

| Level | Clears off | Clears on | Game overs off (runs ended) | Game overs on (gone on from) | Hearts lost / run off | on | Lives lost / run off | on | Clean clears off | on | Other ends on (gave up, off route, time) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| langkaia | 119/120 | 119/120 | 0 | 0 | 0.82 | 0.83 | 0.09 | 0.00 | 66 | 66 | 1 |
| akershus | 103/120 | 103/120 | 0 | 0 | 1.18 | 1.12 | 0.10 | 0.00 | 39 | 39 | 17 |
| radhuset | 120/120 | 120/120 | 0 | 0 | 0.87 | 0.86 | 0.02 | 0.00 | 52 | 52 | 0 |
| slottet | 120/120 | 120/120 | 0 | 0 | 0.78 | 0.78 | 0.03 | 0.00 | 50 | 50 | 0 |
| holmenkollen | 102/120 | 102/120 | 0 | 0 | 0.16 | 0.16 | 0.00 | 0.00 | 89 | 89 | 18 |
| akerselva | 120/120 | 120/120 | 0 | 0 | 1.22 | 1.24 | 0.17 | 0.02 | 42 | 42 | 0 |
| nordmarka | 109/120 | 119/120 | 11 | 5 | 2.00 | 2.05 | 0.29 | 0.14 | 10 | 10 | 1 |
| stortinget | 111/120 | 112/120 | 0 | 0 | 0.42 | 0.41 | 0.02 | 0.00 | 81 | 81 | 8 |
| ekeberg | 113/120 | 113/120 | 0 | 0 | 2.02 | 2.02 | 0.31 | 0.07 | 10 | 10 | 7 |
| nabolaget | 71/120 | 75/120 | 0 | 0 | 1.12 | 1.17 | 0.12 | 0.02 | 25 | 25 | 45 |
| bygdoy | 120/120 | 120/120 | 0 | 0 | 0.60 | 0.60 | 0.01 | 0.00 | 67 | 67 | 0 |
| vigelandsparken | 120/120 | 120/120 | 0 | 0 | 1.54 | 1.52 | 0.14 | 0.00 | 20 | 20 | 0 |
| korketrekkeren | 120/120 | 120/120 | 0 | 0 | 0.07 | 0.07 | 0.00 | 0.00 | 112 | 112 | 0 |
| ostensjovannet | 120/120 | 120/120 | 0 | 0 | 0.38 | 0.38 | 0.01 | 0.00 | 90 | 90 | 0 |
| bjorvika | 120/120 | 120/120 | 0 | 0 | 0.90 | 0.88 | 0.07 | 0.00 | 60 | 60 | 0 |
| gamlebyen | 120/120 | 120/120 | 0 | 0 | 0.69 | 0.71 | 0.03 | 0.00 | 62 | 62 | 0 |
| encore | 120/120 | 120/120 | 0 | 0 | 0.38 | 0.38 | 0.00 | 0.00 | 80 | 80 | 0 |
| all | 1928 | 1943 | 11 | 5 | 0.89 | 0.89 | 0.08 | 0.01 | 955 | 955 | 97 |

What help changes most: **Nordmarka** (109 to 119 clears; the bog's pools take a life whatever the hearts, 11 runs ended in a Game
over without help, 5 went on with it and cleared), then **Nabolaget** (71 to 75) and **Stortinget** (111 to 112). Across the line the
lives lost per run fall from 0.08 to 0.01: the two hearts more take most of the blows that cost a life. The hearts lost per run (0.89)
and the clean clears (955) do not move: help does not make a level easier to play well, only cheaper to fail. **No level becomes
trivial**: the 97 runs that end without a clear end so with help as without (lost, off route, out of time: Akershus 17, Holmenkollen 18,
Nabolaget 45), which help does not touch. The sloppy players resynchronise after a fall, so they reach a Game over far less than a
person would; what a person gains from help is for a person to say (`for-lars.md`).
