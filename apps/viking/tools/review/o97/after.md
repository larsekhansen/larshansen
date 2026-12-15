# Order 97: after

The branch `thumbs` from origin/main f5b6f84, the order in bc1daa7. Before: `before.md`. Pictures and working files under
`~/.cache/claude-scratch-larshansen/o97/` (`shots/before/`, `shots/after/`, `shots/path/`; `bin/` the scripts). Nobody has played any
of it with a thumb: the pad's numbers are a synthetic thumb stepped in Bun (`render/pad.test.ts`, `bin/turn.ts`, `bin/path.ts`), the
rules' a stepped run (`game/rules.test.ts`, `bin/presses.ts`), the pictures headless Firefox stills.

## 1. The items

| Item | Done? | What |
|---|---|---|
| 1. The pad follows the thumb (#297) | done | The middle trails the thumb by 24 px (`TRAIL`); the kit's `.pad` rules scoped off the viking page |
| 2. Go in on one line (#318, 2) | done | One line at 2 px a cell, both languages, the same 70 x 66 slot |
| 3. Shield tapped in the air (#208) | done | Kept for the jump's keep; raised on landing for its least time (12 steps) if only tapped; held, as before |
| 4. Jump through a dash on moving ground (#202) | done | `standing` counts the carrier (the kit's `assist.deck`, snappy only) |
| 5. Gamepad pulled (#294, G17) | done | The release was order 87's; the help line's words follow the last device, switched live, a gamepad's own words |
| 7. Bar on its side under a card (#212) | done | The play bar kept over a level's card on its side, the sound in the pause's place |
| 6. Mirrored layout (#295, G15) | done, partly | On the map (remembered, upright and on its side, the rules the same); not on the pause card (no room in the first script) |
| `links.ts`'s limit | done | The tool has no limit: it was the session script's `timeout 1200`. The tool's header now says a whole run takes 20 to 30 minutes; run here in one go |

## 2. The pad (item 1)

**The rule chosen**: the middle follows the thumb, never more than `TRAIL` (24 px) behind it. Where a finger lands the way is read
against the pad's drawn middle, as before; from then on each finger has its own middle, clamped to within 24 px of the thumb at every
move; the way is the side of it, standing within `DEAD` (10). Order 87's slack (128), catch (24) and hold (32) are unchanged. In
DESIGN.md rule 15 and ADR 0079. Weighed: a floating origin (a press would wait for the slide: ADR 0069 point 2 stands); a middle that
follows only past the pad's ends (a drift inside the pad would still need a long slide); trails of 16 and 40 (`&trail=`).

Slide back to stand and to turn, from a thumb that went down on the pad's right half and slid out past its right end by the drift
(`bin/turn.ts`; `pad.test.ts` holds the after and the before formula on six phones, both sides):

| Drift past the pad's end | Upright before: stand / turn | after | On its side before | after |
|---|---|---|---|---|
| 0 px | 68 / 88 | **14 / 35** | 58 / 78 | **14 / 35** |
| 30 px | 98 / 118 | **14 / 35** | 88 / 108 | **14 / 35** |
| 60 px | 128 / **148** | **14 / 35** | 118 / 138 | **14 / 35** |
| 127 px (128: let go) | 195 / 215 | **14 / 35** | 185 / 205 | **14 / 35** |

The same on every phone (the rule is in CSS px; the pad is 156 wide upright and 136 on its side on all three). A resting thumb: 40
thumbs on each of six phones, each landed anywhere, slid somewhere and shaken by up to 20 px for 400 moves, never walk him both ways;
200 random paths never turn him from left to right or back within 20 px of the last turn (`pad.test.ts`). A thumb's path drawn over
the pad (`shots/path/iphone-before.png`, `-after.png`, and `-side-`): out 60 px past the end, a tremble, back 50 px, a tremble, on 40
px. Before: right all the way (it never turns). After: stands 14 px back, left at 35, stands as it comes forward, right again.

**The kit's `.pad` rules** (#297, 2): `chrome.css`'s eight `.pad` rules are `.pad:not(.own)`; the viking page's pad is `class="pad
own"`, and its own `.pad` rule says `position`, `inset`, `z-index`, `display`, `pointer-events`, `touch-action` and `user-select`
itself. The front page's pad has no `own`: its rules are as they were (the front page's 28 pictures, §6).

## 3. Go in (item 2)

`wordFit` tries one line at 3 px, one line at 2, two lines at 3, two lines at 2, in that order (it was: one line at 3, two at 3, one
at 2, two at 2). "Go in" and "Gå inn" now stand on one line at 2 px in the slot (42 and 52 px wide of its 66 inside), upright and on its
side, on all three phones in both languages (`pad.test.ts`: every phone and pixel ratio; pictures `shots/after/<phone>/door.png`,
`<phone>-nb/nb-door.png`, and `shots/path/goinn-before-after.png`). The slot is 70 x 66 as before. "Sett deg" stays two lines at 3
(it does not fit one line at 2); Sit, Shield, Duck, Skjold, Dukk, Jump, Hopp, Dash and Rykk as they were. At 2 px the words are two
thirds the height of Jump's: readable in the pictures, smaller than the other buttons' (a doubt for Lars).

## 4. The shield tapped in the air, and the jump through a dash (items 3 and 4)

Stepped (`bin/presses.ts`; `rules.test.ts`, "order 97"). Item 3: down held two steps, let go, `k` steps before landing:

| `k` | 2 | 4 | 6 | 8 | 10 | 14 |
|---|---|---|---|---|---|---|
| Snappy before | nothing | nothing | nothing | nothing | nothing | nothing |
| Snappy after | up 12 steps (up from the 6th) | 12 | 12 | 12 | nothing | nothing |
| Classic, before and after | nothing | nothing | nothing | nothing | nothing | nothing |

**Raised for its least time, not held**: a tap is a press, so it comes up as if down were held for 12 steps (`SNAPPY.tap`) and goes
down; held as he lands, it is the held stance, as before. Anything else he asks drops it in that step and is his: a walk (he walks in
that step), a jump (jumps in that step), the dash pressed (dashes in that step), a dash kept from the air (goes as he lands, the shield
down), or the body's own jump buffer. Its row in the cancel table: "The shield tapped in the air (snappy, order 97)".

Item 4: a jump pressed in the dash's second step; steps from the dash's end to the jump:

| | Still ground | A raft going across | A raft bobbing |
|---|---|---|---|
| Classic, before and after | 1 | 2 | never (falls through) |
| Snappy before | 1 | 2 | never (falls through) |
| Snappy after | 1 | **1** | **1** |

With the snappy body a jump pressed in the dash's last 3 steps is taken at once on all three (the cancel, as before). The dash's row in the cancel table says
so; `locks.test.ts` reads `DECK` (2 px) and `SNAPPY.tap` (12).

## 5. The help line and a gamepad (item 5)

- **Release**: since order 87 `pollPad` lets go of what a pad held when no pad is found (`pixelkit/src/input.test.ts`, three tests).
  Nothing to add; the kit's input is unchanged by this order.
- **Prompts**: `stepped` in `render/light.ts` (which already told the kind of a press for How it ran) returns the kind of the press a
  step took: a key, a touch on the pad, a gamepad's. The page's `device` follows it (`useDevice`, `main.ts`): the help line says the
  keys' words, or only the pad's notes, or a gamepad's own (`game/gamepad.ts`, 621 bytes, fetched the first time a pad is used: "Stick
  or cross to walk, A to jump, up at a door to go in. B or RB to dash. Hold down for the shield." and in Norwegian), back for five
  seconds when the device changes. The pause card's keys line only for keys. `game/gamepad.test.ts`.
- Not switched: the words that follow the screen (the shield's given card, a door's hint, a sign's touch lines); see §9.

## 6. The mirrored pad (item 6)

`padLayout(w, h, safe, mirrored)` turns every control over the middle of the safe width: each keeps its size and its own edge's
distance, a notch's side included (`pad.test.ts`, "the pad mirrored": every screen, upright with no notch and a notch, on its side a
notch either side; 8 px between any two; the thumb's trail, slack and catch the same). The map's control "Walk: left thumb / Walk:
right thumb" ("Gå: venstre tommel / høyre tommel") stands 52 px under the body's, on a touch screen only; a press lays the pad out
again at once and it is remembered (`viking.walk`); `?walk=right` sets it. Pictures: `shots/after/<phone>-mirror/` (the map with the
control, and Langkaia with the pad mirrored, upright and on its side, three phones). The camera's room, the boss's columns and the talk
panel read the pad's rects, so they follow; the frame walk with the pad mirrored (`MIRROR=1`): §8.

**Not on the pause card**: the card's buttons and their words are the first script's, which has 11 bytes of room (§8); the card has
five buttons already. The map's control is one press from every level's end.

## 7. The bar on its side under a card (item 7)

`pad.frame` keeps `playing` on a phone on its side (wider than tall, under 600 tall) while a level's card is up (`#finish` shown, not
on the map), so the bar is the play's one thin row: the runes, the clock, the hearts, the lives, the skilling; two rules in the side's
media hide the pause and show the sound at the row's end. Pictures, before and after, three phones on their side:
`shots/<before|after>/<phone>-side-card/card.png`; the pause's card (`pause.png`, its How it ran) and play (`play.png`) unchanged.
`frame.test.ts` checks the card's bar on its side (rows, height as in play, targets). Under `&card` the clock and the skilling show the
stepped page's (0:00.0, 0 of 79), not the card's pretended run; at a real level's end they are the run's.

## 8. Measures

**Partly run.** The round was ended (handed back) while the order's final measures chain (`bin/chain97.sh`, `bin/measures97.sh`) was
in its root build; it was stopped by its PIDs. What was measured, and what was not:

| Measure | Result |
|---|---|
| Viking suite (branch, at the last code commit's code) | 969 pass, 0 fail, 317 s (`tests/suite-2.log`). Earlier run with two half-written `main.ts` lines: 958 / 2, both mended |
| Kit's tests (`packages/pixelkit`) | 223 pass, 0 fail (at item 6's code; `assist.ts` changed after: its tests in the viking suite above) |
| tsc inside `apps/viking` | clean (0 lines) at every commit |
| Build (`apps/viking`, `bun run build`) | clean; first script **59,689** bytes (GNU gzip; 59,437 before; the order's limit 59,700). Chunks: `gamepad` 621 B, `pad` 13,753 B, `light` 10,810 B, `shield` 4,889 B, `feel` 255,446 B (raw) |
| Order 51's walk (380 pictures, by day and under each sky, `--phone=iphone`) against order 96's (origin/main's drawing) | 134 identical; 246 differ, every one only in the box (26, 692)-(68, 743): the pad's slot, its dimmed "Go in" now on one line (1,377 px each). Nothing else moved (`work/walkdiff.txt`) |
| Frame time, the 15 heaviest places, origin/main's build and the branch's in turn, twice | upright 38.77 → 39.30 ms (+1.4 %), ten heaviest +1.6 %; on its side 37.84 → 38.36 (+1.4 %), ten heaviest +1.4 %. The same rectangles, colours and copies at 15 of 15; one run to the next differs by up to 3.1 % (`work/perf-summary.txt`) |
| Pad turn distances (Bun) | §2 |
| Items 3 and 4 (Bun) | §4 |
| Pictures | §2 to §7; `shots/` |
| `links.ts --form` | 211 addresses, 0 faults |
| **Not run**: the root build (`bun run build` from the root), tsc from the root and in the other apps, the other packages' tests, the suite with `REACH=classic`, the suite time against origin/main's in the same hour | — |
| **Not run**: the run files (classic, maze runs and ghosts, snappy, snappy's own routes) against order 96's; so the snappy files that `tap` and `deck` change are not named here | — |
| **Not run**: the front page's 28 pictures; `hear.ts --check`; `links.ts` over every address in one run; the frame walk with the pad mirrored (`MIRROR=1`) | — |

The scripts are ready: `bash ~/.cache/claude-scratch-larshansen/o97/bin/measures97.sh` runs the rest in one go (about two hours on
the Pi), one heavy job at a time, and stops its own previews.

## 9. Departures, doubts, found and not fixed

- Departure: the mirror's switch is on the map only, not the pause card: the first script has 11 bytes of room (`main.ts` builds the card).
- Departure: `links.ts` got more than its limit: order 97's names (`tap`, `deck`, `thumb`, `trail`, `walk`) in `VIKING_OPTIONS`, without
  which for-lars's new addresses fail its form check; and the limit was not the tool's (`bin/measures96.sh`'s `timeout 1200`): its header
  now says how long a run takes. Run here in one go under an hour's timeout.
- Departure: the side's bar over a level's card folds the site's links away (order 85 brought them back over every card in a level);
  they are doors on the map, which folds them too. Upright, as before.
- Departure: item 4's code is in the kit (`assist.ts`, `deck`, carried by the snappy body only), so the first script does not carry it.
- Departure: `game/framewalk.ts` takes `MIRROR=1` (a test helper's switch), to walk every level with the pad mirrored.
- Doubt: 24 px of trail (35 to turn, 14 to stand) is chosen on paper; a thumb that rolls more than 35 px while resting would turn him.
  `&trail=` tries others (`for-lars.md`, 97, 2).
- Doubt: "Go in" at 2 px a cell is a third smaller than Jump's words; one line, as asked, but small (`shots/path/goinn-before-after.png`).
- Doubt: a tapped shield's 12 steps (it is up from the 6th) is chosen on paper: long enough to see, short enough not to hold him.
- Doubt: on its side the map's two controls (Feel, Walk) stand over the sky by the ski jump's tower; no test holds them clear of the
  map's boards as they scroll (the body's control was not held either).
- Found, not fixed: a plain dash (no jump kept) that ends with a bobbing raft risen a pixel under him leaves him a pixel inside it, and
  he falls through into the water, both bodies (`play.ts`, the dash's end: only a kept jump is put on the carrier). Order 97's `deck`
  could be widened to every dash's end; it would change run files beyond the order's two items.
- Found, not fixed: a window's blur clears what is held but not the kit's record of what a gamepad held (`pixelkit/src/input.ts`,
  `clear`), so a pad button held through a blur is not held again until it is let go and pressed. The kit's input may change only opt-in.
- Found, not fixed: the words a touch screen gets besides the help line (the shield's given card, a door's hint, a sign's `touch`
  lines; `main.ts`: `shieldWords`, `hint`, a sign's `def.touch`) follow the screen, not the last device used.
- Found, not fixed: under `?debug&card` on its side the bar shows the stepped page's clock and skilling (0:00.0, 0 of 79) beside the
  card's pretended run; at a real end they agree.
- Found: the first script is 11 bytes under the order's 59,700. The next change to `main.ts` or `play.ts` must move something out first.

## 10. Undo, a line each

- The trail: `TRAIL` to `Infinity` in `render/pad.ts` (or `?debug&thumb=0` to compare).
- Go in on one line: `wordFit`'s two loops back the other way round (`for css of [3, 2]` outside, `lines` inside).
- The kit's pad rules: `:not(.own)` out of the eight `.pad` rules in `chrome.css`, `own` out of `index.html`, the page's `.pad` rule back.
- The tapped shield: `tap` out of `SNAPPY` (`?debug&tap=0`).
- The deck: `deck` out of `SNAPPY` (`?debug&deck=0`).
- The help line's device: the two lines after `lit?.stepped` in `main.ts` back to the call alone (the words then stay the keys' or the pad's).
- The gamepad's words: `game/gamepad.ts` and its rule in `vite.config.ts` go with the line above.
- The mirror: the `#walk` button out of `index.html` (the pad then never mirrors; its block in `createPad` finds nothing).
- The side's bar under a card: `pad.frame`'s `level` back to `h.level`, and the two `:has(#finish...)` rules out of `styles.css`.
- `links.ts`: the five names out of `VIKING_OPTIONS` (and the questions in `for-lars.md` that use them).
