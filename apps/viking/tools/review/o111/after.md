# Order 111: after

Branch `where-you-were` (from origin/main 19e21c7). ADR 0093 (amending 0012). Pictures and tools under
`~/.cache/claude-scratch-larshansen/o111/` (`pics/after/`, `pics/real/`, `tools/real.ts`, `bin/after.sh`, `bin/measures111.sh`).

## What was built

- **Item 0** (`before.md`): every reload, of every kind of level, opened the level's start with three hearts, three lives, nothing
  found and the clock at nought; the game's own address (an app on the home screen) opened the line map.
- **Item 1, a run kept** (`game/back.ts`, `alive/back.ts`): `localStorage["viking.run"]`, written at each change and as the page goes,
  brought back on the next load within the hour at the last flag or bench under the pause card. Every level, the four bosses, the encore,
  the sledge and the inrun as a fall's put-back; the maze as today.
- **Item 2, the way back to the start**: the pause card's Start again, which the run comes back under: one tap, or R.
- **Item 3, seen by Lars**: `?debug&back=<n>` / `&back=bench` (`&time=`, `&hits=`, `&go`), the addresses in `for-lars.md`
  ("Where you were (111)") and `tools/links.ts`'s options.

## A reload, before and after

The same cases as `before.md`. Before: the level's start, every time. After (pretended with `?debug&back=…`, which goes through the same
`readRun` and `resumeRun` as a stored run; and for real in `real.ts` below):

| Case | What opens now | What is kept |
|---|---|---|
| Langkaia past the second flag, a heart lost | Langkaia at its second flag, standing, blinking, under the pause card: "You are back at the second flag, where you were." | 2 of 3 hearts, the lives, 0:45.0 (the clock, waiting for his first move), the skilling taken, the flags raised |
| Akerselva past the second flag | Akerselva at its second flag, the card | the same |
| Nordmarka in the troll's arena | at the bench before the fight (its last bench), the card: "You are back at the bench, where you were." | the troll asleep at its rock with its one hit; hearts, lives, clock |
| Holmenkollen past the second flag | at its second flag, the card | the same |
| Østensjøvannet (line 2) | at its second flag, the card | the same |
| The encore, at the bench before the stage | at the bench, the card | Loki asleep at his mark with his hit |
| Gamle Oslo (the plough), Gamlebyen (the serpent) in the arena | at the bench before the fight, the card | the boss parked or asleep with its hits |
| Korketrekkeren on the sledge (its third flag) | at the flag on the run; the level's rules seat him | as any flag |
| Right after a lost heart, anywhere | at the last flag or bench, the heart still lost | |
| Mid-fall into water or a pit | at the last flag or bench, the fall's heart taken (`fallsOut`) | the last heart: a life; the last life: nothing kept (a Game over's) |
| Before the first flag | the level's start, as Start again: the clock at nought, full hearts | the lives, the purse, what paid, the cheese |
| A closed page, a killed tab | the same: both are a new load of the address the page had | |
| The game's own address (the home screen's app) | goes on to the kept level through its address (Back is the map) | as above |
| Over an hour, another body, a level changed, a broken run, another level's address | today's: the level's start (or the map) | nothing; the run dropped |

**The end card of a run that came back** says after the time: "The time away is not counted." / "Tiden borte er ikke talt med." Its
time is the run's own, kept to the step: it counts for a best time.

## The pictures

`~/.cache/claude-scratch-larshansen/o111/pics/after/` (`bin/after.sh` on the final build; every one looked at):

- `up-en/`, `up-nb/` (390 x 844): nine runs brought back under the pause card (Langkaia, Akerselva, Holmenkollen and Østensjøvannet at
  their second flag; Korketrekkeren at its third, on the sledge; Nordmarka, Gamle Oslo, Gamlebyen and the encore at the bench before
  the boss, with one hit on it), in English and Norwegian: the card's line says where he is ("You are back at the second flag, where you
  were. Esc or P to resume, R to start again." / "Du er tilbake ved det andre flagget, der du var. Esc eller P fortsetter, R starter på
  nytt."; at a bench "You are back at the bench, where you were."), the bar behind it with the kept hearts and clock. Sheets:
  `sheet-card-en.png`, `sheet-nb.png`.
- `up-en/*_go_*` (as after Resume, `&go`): seven levels, him standing at the flag or bench, the clock where it stopped, the flags raised;
  at Korketrekkeren the help line is the sledge's ("On the sledge: …"): the level's rules seat him. Sheet: `sheet-go.png`.
- `desk-en/`, `desk-nb/` (1280 x 800): Langkaia's card, its end card, the encore and Nordmarka at their bench. Sheet: `sheet-desk.png`.
- `end-en/`, `end-nb/`: the end card of a run that came back: "0:41.3 · A new best time. The time away is not counted." / "0:41.3 · Ny
  bestetid. Tiden borte er ikke talt med." (`sheet-end2.png`, cropped). A first take joined it with " · " after the best's own full
  stop; it is a sentence of its own now.
- A boss's arena brought back: Nordmarka at the troll's bench (`sheet-desk.png`, right; `sheet-card-en.png`, right), Gamle Oslo and
  Gamlebyen and the encore likewise.
- `pics/before/` (item 0), `pics/real/` (the real loads: `1-level-address.png`, `2-own-address-later.png`, `3-over-an-hour.png`).

## A real load (`tools/real.ts`)

Headless Firefox over Marionette (an iPhone's prefs: ratio 3, a coarse pointer), no `?debug`, so the page reads and writes storage as a
visitor's: a run seeded (made by `keepRun` on Akerselva at a flag, `at` now), the page loaded, what it opened read from the page.
Headless Firefox runs no frames on a live page, so nothing is played; the loads and the storage are real.

| Case | Opened | Card | Hearts, lives, clock | Kept after |
|---|---|---|---|---|
| 1 `/viking/#akerselva`, a run at its second flag (2 hearts, 2 lives, 2,700 steps) | `#akerselva` | "Paused, You are back at the second flag, where you were." | 2 of 3, 2, 0:45.0 | removed on open; a `pagehide` wrote it again (420 bytes: the second flag, 2 hearts, 2 lives, 2,700 steps) |
| 2 `/viking/` (the home screen's), a run at the third flag | `#akerselva` (gone on to it) | "… at the third flag …" | 1 of 3, 3, 1:06.6 | |
| 2b `/viking/`, the way in's story not yet told | `#kart`, the story | none | 3 of 3, 3, 0:00.0 | dropped |
| 3 a run kept 61 minutes ago | `#akerselva`, its start | none | 3 of 3, 3, 0:00.0 | dropped |
| 4 a run from a changed level (its shape) | the start | none | 3 of 3 | dropped |
| 5 `#slottet` with Akerselva's run | Slottet's start | none | 3 of 3 | dropped |
| 6 a broken run (`{not json`) | the start | none | 3 of 3 | dropped |
| 7 no run | the start | none | 3 of 3 | none |

## Access

- **Keys**: the card's Resume has the focus (Enter or Space resumes; Esc or P too); Tab to Start again and Enter, or R anywhere: the
  level's start. The card's line names Esc or P and R, as any pause card with a keyboard.
- **Touch**: Resume, Start again and To the map are the card's own buttons; a tap anywhere else on the card resumes.
- **Game pad**: the card's buttons by the cross and A (`cardPad`, ADR 0088); Start again is the cross down once and A.
- **Screen reader**: the card's title and the line where he is, in the page's live region ("Paused. You are back at the second flag,
  where you were."), the focus on Resume.

## The measures

`o111/bin/measures111.sh` on 605cb24 (the code final; the commits after it are docs), log `o111/work/measures.log`, one heavy job at a
time. origin/main is 19e21c7, its archive `o111/main`, its build `o111/main-dist`.

| Measure | Result |
|---|---|
| tsc inside each app and package | 0 lines each (viking, landing, iron-maze, qr, portfolio, pixelkit, maze) |
| tsc from the root (review.sh's own check) | 144 lines, and 144 at origin/main: none new |
| `bun run build` (root, then the app) | exit 0, exit 0 |
| The first script, GNU gzip | **58,451** by the root build and by the app's (origin/main 58,462; the limit 58,500); 143,922 to 143,890 bytes raw. Moved out: `?debug&hearts=` (to feel's file). In: one call |
| Feel's file, gzipped | 119,954 to 122,725 (+2,771: `game/back.ts` and `alive/back.ts`, with their words) |
| The viking suite | 1071 pass, 0 fail, 336.1 s; origin/main 1053 pass, 0 fail, 335.5 s in the same hour (+0.6 s; the order allows 15); `REACH=classic` 1071 pass, 0 fail, 341.0 s |
| The classic body's proofs (`REACH=classic`, "classic:") | 32 pass, 0 fail |
| The other packages | landing 18, qr 23, maze 269, pixelkit 226 (and 226 with `REACH=classic`): 0 fail each |
| Order 51's walk (380 pictures, origin/main's build against the branch's) | **380 of 380 byte-identical** |
| The mirrored pad's walk | 33 pass, 1 fail: Korketrekkeren, the known gap (order 102); as order 110 |
| The front page (28 pictures against the references) | **28 of 28 byte-identical**; `apps/landing` untouched |
| `tools/links.ts`, the whole list in one run | **265 of 265 addresses came up as named** (order 110: 262; the three of "Where you were" added), exit 0, 2,376 s |
| The run files (17 levels and the encore, three bodies' sets) and the maze's runs and ghosts, against order 110's | **51 of 51 the same**, 0 differ; the maze's runs the same but for the line naming the folder they were written to; the ghosts `07b7a1800948` both |
| A real load on the final build (`real.ts`, `work/real-final.log`) | as on the first build, table above: the level's address and the game's own brought the run back under the card; over an hour, a changed level, another level, a broken run and none opened today's start |
| Binary files in the change | none; the build's seven home-screen files in `dist` as order 110 (`work/binary.txt`) |

## Files

Under `~/.cache/claude-scratch-larshansen/o111/`:

- `pics/after/sheet-card-en.png`, `pics/real/2-own-address-later.png` (the home screen's address, gone on to the level and brought
  back under the card) and `pics/after/sheet-end2.png`: **the three to look at first**.
- `pics/before/` (item 0's pairs, `sheet-a.png` to `sheet-c.png`), `pics/after/` (above), `pics/real/` and `pics/real-final/` (the
  real loads, `report.txt`).
- `tools/real.ts` (a real tab over Marionette), `tools/places.ts` (every level's flags, benches, skilling and enemies), `tools/grid.py`.
- `bin/before.sh`, `bin/after.sh`, `bin/measures111.sh` (from order 110's, its inputs checked; o110's run files and ghosts as the
  reference), `bin/prep.sh` (origin/main as `main/`, its build `main-dist/`), `work/` (logs: `measures.log`, the suites, the builds).

## Undo, one line a change

- The call: `feel?.back(play, pause, session)` out of `openScene` (`main.ts`), `?debug&hearts=` back in its place.
- Feel's file: `back`, `backs` and the calls in `reset`, `react` and `card` out of `render/feel.ts`; `alive/back.ts` and `game/back.ts`
  (with its test) deleted; `game\/back` out of `vite.config.ts`'s feel rule.
- The debug words: `back`, `time`, `hits`, `go` out of `VIKING_OPTIONS` in `tools/links.ts`.
- The docs: ADR 0093, its row and 0012's amendment and row note; HANDOVER's section; the handbook's lines.
- A stored `viking.run` left on a phone after an undo is never read again, and harms nothing.

## Departures, doubts, found and not fixed

**Departures**

- **The note is the pause card's line, and a run comes back paused** (`alive/back.ts`, `open`). The order offered the help line or a
  note; the card is in the game's hand, reached by every device, and is the way on and the way to the start in one, so item 2 needed
  no new control ("the card that offers the way on"). After a call the game waits for him instead of running before he looks.
- **Start again keeps the lives he has**, as it does in play (`restartLevel`). A player who used to reload to start a level again got
  three lives; now a reload brings his run back, and Start again from it keeps his lives. The order's rule for him is the level's start
  one press away, which holds; the lives are a doubt for Lars (`for-lars.md`, question 3).
- **Before the first flag or bench a run keeps only what Start again keeps** (lives, purse, what paid, the cheese), and he is at the
  start with the clock at nought: a run with no save point has nowhere to come back to but the start.
- **The world starts again** (`resumeRun`): the level's clock at nought, every enemy, carrier, cannon and sheep where a level's start
  has them; only what he took and beat is kept. A reload is a lost life's put-back, not a save state.
- **`?debug&hearts=` moved into feel's file** (`alive/back.ts`, `open`) for the first script's room: on a page whose feel's file did not
  come it no longer applies (a debug knob only).
- **Three of `play.ts`'s numbers written out** in `game/back.ts` (`OWN`: lives at a start, help's five hearts, the blink's 90 steps), held
  alike by a test, as `keptAs` in `render/finish.ts` is; and `game/back.ts` named to feel's chunk in `vite.config.ts`.
- **The pretended run's clock is `&time=`**, not `&clock=`: `&clock=0` already switches the snappy body's `clock` rule off (`debug.ts`).

**Doubts**

- **`fallsOut` is an estimate** (`game/back.ts`): his body alone, stepped with nothing pressed from where the page stopped, the level's
  ground at that time; enemies and shots are not stepped. A jump over a gap that holding right would have cleared can cost the heart
  (worse than playing on, never better); a hit about to land from an enemy or a shot is not charged.
- **The game's own address shows the map for a moment** before it goes on to the level (the hash set in a timeout after `start()`,
  then the level's file fetched under the loading board). Headless Firefox runs no frames, so this was read from the page (`real.ts`),
  not seen moving.
- **Two tabs of the game share one kept run**: the last to write wins; a level that differs drops it, a same level's run could come
  back in the other tab's state.
- **A deploy that changes a level's rules but not its map or enemies** (a boss's number of hits, a carrier's timing) keeps the run: the
  shape is the map's and the enemies'. A boss's kept hits are then read by the new rules.
- **The hour** is a choice (an interrupted visit, not the next one); Lars may want longer.
- **Nothing on a real phone**: a home-screen app killed by the phone fires `visibilitychange` as it goes to the background, which is
  when the run is written; an app killed while in front (rare) keeps the last change's run (a flag, a heart, a skilling).

**Found and not fixed**

- **A reload outside a level still gives three lives** (on the map, in the maze, or after "To the map"): ADR 0012's visit, unchanged.
  A player with one life can go to the map and reload. Not this order's (`aspects.md`, S3).
- **The order's "Holmenkollen on the sledge"**: the sledge is Korketrekkeren's (`levels/korketrekkeren.ts`); Holmenkollen has the inrun.
  Both are pictured, and both come back as a fall puts him back.
- **The way in's story stays over a level** opened from under it (`render/wayin.ts`): found when the game's own address went on to a
  kept level on a profile that had not seen the story. Avoided here (no going on while it is untold); the story itself is unchanged.
