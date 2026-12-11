# Order 78: heard and felt, after

On `heard-and-felt`, cut from origin/main `31af6c6` (which has not moved since). What it was like before: `before.md`. The sound in
numbers: `sounds.md` (and `sounds-table.md`, order 70's table written again on the branch). The run files: `levels.md`. Against
the aspect map: `aspects.md`. The decision: ADR 0061. Nothing here was heard on a phone or held in a hand: what a person must
check is the last section.

## Per item

| Item | Done? | Before | After |
|---|---|---|---|
| 1. The first tap and the silent switch | done | The synth started on `keydown` and `pointerdown` only; on an iPhone a tap's `pointerdown` does not count, so the first tap was silent; nothing told the iPhone the page is playback, so the ring switch muted it | It starts and resumes on `keydown`, `pointerdown`, `pointerup`, `touchend` and `click`, each with a sample of silence (older iPhones), from suspended or an iPhone's "interrupted" (after a call or another app); `navigator.audioSession.type = "playback"` where sound is on; the sound button as it was; the front page silent until the visitor turns sound on, as before (its session not touched until then). Held by `packages/pixelkit/src/sfx.test.ts` with a stand-in context |
| 2. Loud enough, and never too loud | done, short of -16 LUFS | One master gain of 0.14, no limiter; a minute of play -52.5 (Langkaia), -52.0 (Nordmarka), -48.0 LUFS (the encore); loudest moment -19.6 dBFS | A limiter on every page (heard from -2.6 dBFS); the viking page 24 dB louder: -28.5, -28.1, -24.0 LUFS on one channel (3.0 more on two); the loudest moment of all -1.6 dBFS, none at -1 or over (`--check`, `hear.test.ts`); the front page and the maze as loud as before; a click at 3.2 to 1.4 kHz on the low sounds. Why not -16: `sounds.md` |
| 3. Variation | done | Every sound the same each time; a footstep the same burst of noise within a visit | The repeated sounds within ±3 % in pitch, ±5 % in their noise's filter, their noise from a random place; not the tune, the stings or the notes that mean something; off in every measure (`--vary` turns it on) |
| 4a. The hold | done | 4 steps of the picture only on a hurt, a troll's or a boss's hit, the game stepping under it; none on a stomp; none with reduced motion | A stop of the game in the page's loop: a stomp 3 steps, a hit 4 (the longer wins); presses wait; kept with reduced motion (it is stillness, not motion); not while the encore's band plays (the band's clock is the level's) |
| 4b. The camera over a jump | done | A plain jump moved the view 39 px up and 39 down (390 x 844) | 0 and 0 upright, 5.4 on its side (the pad's room looking ahead of a falling man); Langkaia's first minute 1,134 / 1,102 px of travel to 469 / 437. Viking page only (`steady` and `WINDOW` in the kit, opt-in) |
| 4c. Presses kept | done | A dash pressed during its rest, or a jump in a dash, was gone | A dash kept as long as a jump (6 steps classic, 8 snappy); a jump in a dash made as it ends, or in its last 3 steps it ends the dash. Both bodies held by `rules.test.ts`; the run files unchanged (`levels.md`) |
| 4d. G83, an error stops the game silently | done | One error in a step or a draw stopped the loop: a frozen picture, no word | The kit's loop catches it, writes it once, goes on; the viking page stops the game and shows a card to restart the level, in both languages. Held by `packages/pixelkit/src/loop.test.ts` (a step and a draw that throw once) |
| 5. Pause | partly: no touch button | No pause; nothing paused when the page was covered | Escape or P, and by itself when the page is hidden or loses focus; a card (Paused / Resume / To the map, both languages), the sound held, the music stopped, exactly where it was on resume; never over a card, an arrival or a flight. **No button in the touch bar**: there is no room (below) |
| 6. The frame time under ?debug | done | Nothing a person could read on a phone | `?debug` on a running page shows the 95th percentile and the worst frame time over ten seconds and the steps a frame gave the game, top right |

**Why no pause button on touch.** The bar's model (`render/barmodel.ts`) has, in a level, 30.8 px left in the row at 360 x 640
upright, 60.8 at 390 x 844, 16.8 at 667 x 375 with a notch (-0.2 with the second row), where a tool takes 56 and a gap. A button
would push the bar to a second row on the smallest phones or overlap the pads. On a phone the game pauses by itself when the page is
left (the home bar, another app, the lock button), and the card resumes with a tap. A place for it is a decision about the bar (a
menu, or the sound button made a menu), not a squeeze: listed below.

## The measures

- **Tests.** `bun test`: the kit 177 pass (21 files; was 172 before the camera, loop and synth tests), the maze 269, the front page
  18, the viking app 723 (40 files; origin/main 705: 18 new), and 723 with `REACH=classic`. 0 fail anywhere.
- **tsc.** Clean inside and from the root for `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`.
- **Build.** `bun run build` at the root: every app exit 0.
- **Size.** The first script 56,699 to 57,835 bytes (GNU gzip), +1,136: the pause and its card, the broken card, the camera's window,
  the presses kept, the loop's guard and the hold in the loop, and their words in both languages. Under 58,000. Every file that
  grew (raw; gzip -9): the viking page's first script 139,953 to 143,115 (+3,162; 56,728 to 57,831); `feel` 172,209 to 173,964
  (+1,755; 69,441 to 70,232: the clicks, the variation's marks, the holds); `debug` 18,451 to 19,220 (+769; 7,371 to 7,752: the
  frame time); the maze's `sfx` 3,666 to 5,016 (+1,350; 1,542 to 2,180: the unlock, the limiter, and the variation and clicks it
  does not ask for); the front page's script 59,534 to 61,061 (+1,527; 24,732 to 25,448: the same synth code, inline, and the
  loop's guard). Every other file the same bytes but the hashes of the files it names.
- **The front page.** 28 of 28 pictures byte-identical (`frontgate.sh`); `apps/landing` untouched; its tests 18 pass.
- **The maze.** The scripted runs' 18 fingerprints identical on origin/main and the branch; the ghosts byte-identical; origin/main's
  ghosts replayed on the branch end in every finish.
- **The run files.** All 51 byte-identical (`levels.md`): classic, snappy on the classic routes, snappy on its own.
- **Reach.** Green for both bodies (in the suite, default and `REACH=classic`).
- **Sound.** `hear.ts --check`: nothing at -1 dBFS or over (the worst -1.6 dBFS); `hear.test.ts` 13 pass, `tune.test.ts` 10 pass.
- **Order 51's walk.** 380 of 380 pictures byte-identical with origin/main's (order 77's walk on `31af6c6`): every level every 22
  columns at 390 x 844, by day and under its own sky. A stepped page snaps the camera and has no loop to hold, so no hold or camera
  frame was expected to change, and none did.
- **Suite time.** The viking suite alone, in the same half hour: origin/main 242.5 s, the branch 246.4 s (+3.9 s, 18 more tests),
  the branch with `REACH=classic` 253.3 s. Under the 15 s allowed.

## Pictures

In `~/.cache/claude-scratch-larshansen/o78/shots/`, at 390 x 844 and 844 x 390, in English and Norwegian (`390x844-en/`,
`390x844-nb-NO/`, `844x390-en/`, `844x390-nb-NO/`): the pause's card on a phone (`paused-langkaia.png`), with keys
(`paused-keys-akershus.png`) and the broken card (`broken-langkaia.png`), from `?debug&steps=90&…&paused` / `&broken`. Looked at:
each card whole and readable at both sizes in both languages, its buttons apart, the place's name not behind it (it was, in the
first pictures: mended, `plated` in `main.ts`). As every card does, it hides the pad and gives the bar the site's links. No picture
shows the hold or the camera: both are motion, which a stepped page does not have (headless Firefox fires no animation frames).

## For Lars, on a phone with sound on

1. **The first tap.** On an iPhone with the ring switch on silent, open the viking page and tap once on the map: the tap's own
   sound should come, the first time. The same on Android. If the iPhone is silent with the switch on silent, Safari is older than
   16.4 (no audio session): say which iOS.
2. **Loud enough.** At a normal volume, in Langkaia: the steps, the coins and a stomp are heard without the phone at the ear. In
   the encore, at the cannon in Holmenkollen and at the boss in Nordmarka nothing crackles or pumps. If your own music was playing, it
   stops when the game sounds (that is "playback"); say whether that is wanted.
3. **A stomp.** Stomp a troll or a gull: the game stops for 3/60 of a second, and a hit for 4/60. It should feel heavy, not like a
   stutter.
4. **The camera.** A plain jump on flat ground: the view stays where it is. Jump up onto a ledge: the view comes up after the
   landing. Fall off a ledge: the view follows down at once.
5. **Pause.** In a level, swipe home or switch app and come back: a Paused card; tap it and it goes on exactly where it was. On a
   keyboard, Escape or P, both ways.
6. **The frame time.** Open `/viking/?debug#gamlebyen` (Gamle Oslo, the heaviest place: the plough fight) and play to the fight: the
   line at the top right says the 95th percentile and the worst frame time and the steps a frame. Under 17 ms at 60 Hz is a frame
   in time; tell me the numbers.

## Every undo, in one line each

- The unlock's new events: `UNLOCK_EVENTS = ["keydown", "pointerdown"]` (`packages/pixelkit/src/sfx.ts`).
- The audio session: `return;` as `playback()`'s first line (`sfx.ts`).
- The sample of silence: `wake` down to `void c.resume();` (`sfx.ts`).
- The limiter: `LIMIT = null` (`sfx.ts`).
- The viking page's level: `level` out of `SFX_OPTS` (`apps/viking/src/render/feel.ts`).
- The kit's clicks: `bright: false` in `SFX_OPTS`; the page's: `CLICK`'s volume 0 (`feel.ts`; the glug's and the rise's partials are
  each a line out).
- The variation: `vary: false` in `SFX_OPTS`.
- The hold: `HOLDS = { hit: 0, stomp: 0 }` (`feel.ts`; there is then no hold at all, the picture's hold having been replaced).
- The camera's window: `WINDOW = 0` (`packages/pixelkit/src/camera.ts`: he is followed up as before).
- The presses kept: `KEEP = false` (`apps/viking/src/game/play.ts`).
- The loop's guard: `GUARD = false` (`packages/pixelkit/src/scene.ts`); the card alone: `showBroken` out of `createLoop(...)` (`apps/viking/src/main.ts`).
- The pause: `return;` as `pause()`'s first line (`main.ts`).
- The frame time: the line `if (debugging && !params.has("steps")) void debugging.then(...)` out (`main.ts`).
