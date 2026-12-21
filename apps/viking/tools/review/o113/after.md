# Order 113: after

Branch `pause` (from origin/main 5e90cc0), its final build (`~/.cache/claude-scratch-larshansen/o113/final-dist`). Everything new is in
feel's file (`alive/padpause.ts`, which `vite.config.ts`'s `/src/alive/` rule already puts there), the settings card's chunk, the debug
chunk and the stylesheet; nothing new is in the first script, and `packages/pixelkit` is untouched (no opt-in was needed: the pad is read
with `navigator.getGamepads()` beside the kit's `pollPad`, and the kit's input is only called, `pollPad` and `clear`, as the page does).

## Each item

| Item | Done? | Where |
|---|---|---|
| 0. Measure what pauses now | done | `before.md`: the table, scene by scene and hand by hand, and the pictures |
| 1. Start pauses in a level (#403, item 1) | done | `alive/padpause.ts` (`step`, `came`, `went`, `poll`, `read`, `drive`), `render/feel.ts` (`padHand`, `letGo`), `render/settings.ts` (`onSettings`, `goOn`); `alive/padpause.test.ts` |
| 2. The line map (#200) | done: the settings card is the map's pause | `mapPauseKey` and its listener in `alive/setup.ts`; P in the card (`render/settings.ts`); ADR 0095 point 5 |
| 2. The mound (#200) | **not done, by the order's own rule**: kept as it was; what the maze would need is in ADR 0095 point 6 | |
| 3. Small things from #403 | done | the `max-height: 420px` block in `styles.css`; `walks` in `render/pad.ts` |
| 4. Seen by Lars | done | `?debug&steps=40&paused&padfocus=N`, `&settings&padfocus=N` (`alive/padpause.ts`, `debug.ts`); `padfocus` in `tools/links.ts`, which checks the line and the focus; `for-lars.md`, "The pause, by a pad (113)" |

## What pauses, after

As `before.md`'s table; what changed is in bold.

| Scene | Keys | Touch | A pad | The page hidden | The window blurred |
|---|---|---|---|---|---|
| A level | Esc or P (unchanged) | the bar's pause button (unchanged) | **Start pauses; Start or B resume; the cross or the stick and A on the card's buttons** | pauses (unchanged) | pauses (unchanged) |
| A boss's arena | as a level | as a level | **as a level** | pauses | pauses |
| The encore | as a level; the sound held with the clock, no beat while the band plays | as a level | **as a level, the same pause: the music held as for Esc** | pauses | pauses |
| The line map | **Esc or P open the settings card (the map's pause); Esc, P or Back close it** | the map's Settings control (unchanged) | Start opens the settings card (order 112); **Start, B or Back close it** | nothing held (nothing at stake) | nothing held |
| The mound | Esc leaves (unchanged) | no pause (unchanged) | nothing (unchanged) | the steps stop, go on at once on return (unchanged) | nothing (unchanged) |
| The way in's story | unchanged | unchanged | A or Start go on, B or Select pass it; **Start no longer also opens the settings card under the story** | unchanged | unchanged |
| A gift (held) | Esc or P pause (unchanged) | the pause button (unchanged) | **Start pauses** (feel's `wait` reads it) | pauses | pauses |
| A level's end | no pause; a key, a tap or six seconds | the same | **A goes on to the map** (before, nothing reached its one button; under reduced motion a pad could not leave it) | not held | not held |
| Game over | no pause; Tab, Enter, Space | its buttons | the cross or the stick, **up and down too**, and A; **only buttons shown** (before, also the hidden Settings, How it ran, Copy, Back) | not held | not held |

The pause card by each hand: keys, touch and the screen reader as before; **a pad: the cross or the stick moves the focus (up or left
back, down or right on, stopping at the ends), A presses, B or Start resume, in "How it ran" B is its Back**. The settings card over it:
keys, touch, the screen reader as before; a pad: the cross or the stick (**left and right too**), A, B a step back, **Start goes on (the
game resumes)**. The card's line names the pad's buttons where the pad paused or was the last device used: "Start or B to resume, the
cross and A to choose." / "Start eller B fortsetter, korset og A velger."

## The choices

- **The map's pause** is the settings card, by Escape, P, Start and the map's Settings: nothing on the map is at stake, and a second card
  would stand before the one that has the sound and a Back (ADR 0095, point 5).
- **The mound** as it was: the page could hold its steps, but Escape there is the maze's (it closes its list or leaves), the card's way
  out is the maze's `leave()`, and the page's pause in `main.ts` takes levels only (60 to 100 bytes of the first script against 39).
  What the maze would need: Escape asked of the host first (`host.escape?(): boolean`) or `maze.busy()` for its list and card, and
  `leave()` on `Maze`; the page's side then: `may` and `cardUp` for the mound (room moved out of the first script first), the pause
  button in `#mazehud`, Start read in a wrapped `step` in `src/mound.ts` (ADR 0095, point 6).
- **The encore's music**: a pad's pause is Escape's: the bus comes down and the context is held (`sfx.hold`), the band's notes scheduled
  ahead wait with the level's clock and go on in step; no beat while it plays.
- **B**: on the pause card it resumes (its way back is the game), in "How it ran" it is its Back, on the settings card it is Back a step
  (unchanged), on a Game over or a level's end it does nothing (they have no way back).
- **Start on the settings card goes on** (order 112's went back a step): one press paused, one goes on, wherever in the pause he stands.

## Access

- Keys: unchanged in a level, on every card, and in the mound; on the map Escape and P now open the settings card (and P closes it there).
- Touch: unchanged.
- A pad: gained the pause in a level, the pause card, Start going on from the settings card, left and right on it, a level's end card,
  up and down on a Game over; its focus is drawn (`body.gamepad-hand`), and the line names its buttons.
- A screen reader: unchanged (the card's line is in its `status` region as before; "Paused" said as before).

## Measures

From the chain `~/.cache/claude-scratch-larshansen/o113/bin/measures113.sh` on f77c2e9 (the final code; the commits after it are docs),
its log `o113/work/measures.log`, one heavy job at a time. Every measure finished (the chain ended at 08:46, exit 0).

| Measure | Result |
|---|---|
| tsc inside each app and package (viking, landing, iron-maze, qr, portfolio, pixelkit, maze) | 0 lines each |
| tsc from the root (review.sh's own check) | 144 lines, as origin/main's 144 (the root's own, not this order's) |
| `bun run build` from the root | exit 0 |
| The first script, gzipped | **58,460 by the root build** (origin/main 58,455), 58,460 by the app's; limit 58,500 |
| The viking suite, origin/main | 1,089 pass, 0 fail, 334.5 s |
| The viking suite, the branch | **1,101 pass, 0 fail, 333.9 s** (12 new: `alive/padpause.test.ts`); in the same hour as origin/main's, 0.6 s less |
| The viking suite, the branch, `REACH=classic` | 1,101 pass, 0 fail, 342.8 s |
| The classic body's proofs (`REACH=classic`, "classic:") | 32 pass, 0 fail |
| landing, qr, maze, pixelkit (and pixelkit `REACH=classic`) | 18, 23, 269, 226 (226) pass, 0 fail each |
| Order 51's walk, origin/main's build against the branch's | **380 of 380 byte-identical** |
| The mirrored walk (`MIRROR=1`) | 33 pass, 1 fail: Korketrekkeren, the known gap since order 102, as order 112 |
| The front page | **28 of 28 byte-identical**; `apps/landing` and `packages/pixelkit` untouched, so its sounds are the same |
| The links (`tools/links.ts`, the whole of `for-lars.md`) | **272 of 272 came up as named** (269 before, and the three new: 178 to 180, `padfocus`, each judged by its line and its focus), 2,416 s |
| The 51 run files (17 levels each, classic, snappy, snappy's own routes) and the maze's ghosts | **51 of 51 byte-identical** with order 112's; the maze's runs the same but for the two lines naming where the ghosts were written; ghosts 07b7a1800948 / 07b7a1800948 |
| Binary files in the change | 0 (7 home-screen files in the build, as before) |
| The after pictures, English and Norsk | 40 of 40 and 40 of 40 (`pics/final`, `pics/final-nb`) |

The first script's 5 bytes: its code is the same; its raw length is the same (143,879 bytes at both, the hashed names masked); the names
it exports to the lazy files were dealt out again by rollup (`mu as b$` became `Up as b$` and so on, 116 such lines), as feel's file now
imports a different set from it, and the same bytes compress 5 bytes worse. Nothing was moved in or out.

## The first script

58,455 bytes gzipped at origin/main (its app build). The branch's app builds while building: 58,461, 58,457, 58,462, 58,456; the final
code's root build and app build 58,460: the names the first script exports to the lazy files (above), not its code. Nothing moved.

## Pictures

`~/.cache/claude-scratch-larshansen/o113/pics/final/` and `final-nb/` (the final build): `iphone/`, `iphone-side/`, `desk/` each
`pad0-resume` to `pad5-ran` (the pause card by a pad, the focus on each button in turn), `pad-settings` (the settings card over it with
a pad, Vibration's row shown, the focus on Motion), `map-pause` (the map's pause: the settings card); `667x375/` and `640x360/` each
`pause-settings`, `pause-settings-pad`, `map-settings`, `map-settings-pad`; a sheet of each (`sheet-*.png`). Looked at: every sheet of
the English set before the chain (`pics/d`, the same code), and the small sides in both languages (`pics/b`, `pics/b-nb`).
