# Order 121: loose ends, and a lost life heard, after

Built on branch `ends` (from origin/main `d8bcc68`); ADR 0100 amended (its head note). Item 0's triage: `before.md`; scores:
`aspects.md`. Nobody on the Pi can hear, hold a pad or use a screen reader: every sound number is a render of the real code
(`tools/hear.ts`, `bin/fell.ts`), every press a test's. Logs and tools: `~/.cache/claude-scratch-larshansen/o121/` (`work/`, `bin/`;
the chain `bin/measures121.sh`, its log `work/measures.log`).

## 1. Each item

| Item | Status | What |
|---|---|---|
| 0 The backlog triaged | done | `before.md`: 44 issues, 188 items, each checked in the code (18 done since, 12 obsolete, 1 this order's item 1, 157 open, about 30 fit); twelve picks in order |
| 1 A lost life heard as music | done | the dip on the piece's next beat with a fall of the motif's notes, A G F E D and the open fifth low, in both lines' keys; at once at the screen's dark if that comes first; 9 dB under the lost life's own sound; on `?listen`, in `--check` and `--minute`; ADR 0100's note |
| 2 The small backlog items | partly | nine of the twelve picks done (picks 1, 3, 4, 5, 7, 9, 10, 11, 12), each with a test; three left as proposals (2 #352.2, 6 #406.1, 8 #144.1: §2's end) when the measures had to start |

## 2. What each got, before and after

**Item 0** (`5d2140e`): the table in `before.md`, with the file and line of each item's state. Its counts are in its "In short"; the
issues to close and to comment on are in §7 here.

**Item 1, a lost life heard as music** (`7bc77a0`; ADR 0100's head note). Before: the music dipped to a quarter for 1.6 s from the frame
the life was lost, over the kit's 0.3 s fade, and came back; nothing of the music marked it. Now:

- **Its fall**: the motif's notes from its A walking down by step to home, an octave under the tune, A4 G4 F4 E4 D4 in eighths on the
  stingers' soft voice, the open fifth D3 and A3 plucked as it lands (`FELL`, `fellOf` in `game/score/stings.ts`). Every note a D, E, F,
  G, A or C: in both D Dorian (line 1) and D Aeolian (line 2), so in the key of whatever plays; at the piece's tempo (100 or 96). The lost
  life's own notes are D4 A3 D3 falling (`lifeLost`): the fall answers them in the same key.
- **When**: on the piece's next beat (`nextOf`), as a beaten boss's layer falls; the dip (`DIP`, as long and as deep as before) starts
  with it, going under over the time to the beat and a sixteenth. **Never later than the screen's own sign**: the beat's dark (16 steps
  after the life is lost, 6 with reduced motion) or a beat cut short by a press (from its 8th step) sets `lost.dark` in
  `alive/moments.ts`; a fall still waiting for its beat then falls at once. A fall is given to the audio clock no sooner than `LEAD`
  (35 ms, two frames) before its beat, so a dark in those last frames can come first by at most that.
- **How often on the beat, how often at the dark** (the order's question). The real `heard()` over a fake bus, a life lost at 400
  places across the beat (`bin/fallsweep.ts`, `work/fallsweep.txt`): the next beat is 0.05 to 0.65 s away and the dark 0.27 s (16
  steps), so with the beat's own dark **40 % fall on the beat and 60 % at the dark** at 100 a minute (43 and 57 at 96); with a press
  cutting the beat short at its first chance (the dark at 8 steps) 20 % and 80 % (18, 82); with reduced motion (6 steps) 15 % and 85 %
  (10, 90). No fall ever comes after the dark's frame. In a minute of play: order 119's and 120's 200 runs lose 0.066 lives a minute
  (18 in 271 minutes; the bots lose few), so about 0.03 falls on the beat and 0.04 at the dark a minute; the minutes' own count
  (`--minute lives=1`, the runs' first minute: order 119's two levels, 40 minutes, and six of order 120's, 58) found 5 lost lives: 4 on
  the beat and 1 at the dark with the beat's own dark (`work/minute-lives16*-branch.log`); with the dark at 8 or 6 steps the six
  levels' one still fell on its beat, which came first. With the runs' lives the minutes' loudness and true peaks are as with them held. A person loses more: the
  split holds, the rate is theirs. **So most falls come at the dark, not on the grid**: §6 names a way to put more on it.
- **How loud**: on a layer of its own at the music's level (so the music's volume, the duck under the lost life's own sound and the cap
  hold it as they hold the piece), at half the stingers' voices. Alone and unducked, by the loudest 125 ms (`bin/fell.ts`, the page's
  synth, variation off):

| Sound | LAF max | its speaker's (over 250 Hz) | peak |
|---|---|---|---|
| the lost life's own notes (`lifeLost`) | -26.7 | -28.3 | -6.4 |
| his sigh (`sigh1`) | -31.3 | -31.5 | -14.0 |
| both, as a lost life plays them | -26.2 | -28.0 | -6.3 |
| **the fall** at 100 a minute (96) | **-35.3** (-35.2) | -35.8 (-35.7) | -16.5 (-16.4) |

  The fall is 9.1 dB under the lost life's notes and sigh (7.8 on a speaker), 8.5 under the notes alone, 4.0 under the sigh alone; the
  stingers stand 6.6 to 9.7 under their events'. In play it is quieter still: the lost life's sound ducks the bus as it starts. A first
  try at the stingers' full volume was only 3.0 dB under (1.7 on a speaker), so its voices were halved.
- **Where none**: the encore (its band is its own music, `pieceOf` null), the music off or muted, the mound. Its layer follows a card down
  (Game over's silence) and the mound and a boss coming on, as the music does.
- **`?listen`**: "Et liv mistet: musikken dykker på neste slag, motivets toner faller hjem, A G F E D; over musikken, hvert 7. sekund" /
  "A life lost: the music dips on the next beat, the motif's notes falling home, A G F E D; over the music, every 7 seconds": line 1's
  harbour, the dip and the fall on its beat every seven seconds (no dark there to come first).
- **Tests** (`score.test.ts`, "a lost life heard as music"): the fall's notes in both keys, falling by step to the tonic, a bar at most,
  its words in both languages; on line 1 and line 2 it lands on a beat of the piece, after the life was lost and within a beat, the music
  under as it comes and back after the dip, at the music's level, its layer ended; with the dark before the beat it falls at the dark's
  frame; none in the encore or muted; its layer down under Game over's card. `moments.test.ts`: the beat's dark and a beat cut short set
  `lost.dark` on the step the screen shows it, and not before. `tools/hear.test.ts`: `--check` has 22 cases, one of them the fall.

**Item 2, the backlog's small items** (picked in `before.md`, in its order; one commit each, a test each; the viking suite after each
code commit, every one 0 fail once the lock test below was named):

| # | Issue item | Commit | What changed | Before, after | Its test | Issue item done? |
|---|---|---|---|---|---|---|
| 1 | #238.1 the ending once a visit where storage is refused | `e6e4c98` | `heard.ts`'s `store` keeps the line's ending heard in this visit (`endedHere`) beside the browser's storage, so a refused `setItem` (a private window, storage off) no longer plays the ending at every line's end | a private window: the ending at the end of every line's level, each time; now once a visit (twice over two visits, as storage cannot hold it) | `score.test.ts`, "where the page's storage is refused, the ending sounds once a visit" | yes |
| 3, 4 | #388.4 the pad's stick under the way in; #391.1 a pad's button cuts a boss's entrance and a lost life's beat short | `3f8b0b3`, `c5e6a74` | `moments.ts`: the held moments read the pad on every held step, not only a gift's; `main.ts`: the page reads the pad for the game only when the way in's beats are not up (they read its buttons themselves) | a pad's A did nothing to a boss's entrance (60 steps, 1 s) or a lost life's beat (30 steps) where a key cut them short after 12 and 8; now the same as a key. A pad's stick walked him behind the opening card; now he waits | `moments.test.ts`, "a game pad's button cuts a boss's entrance and a lost life's beat short" (the entrance ends at `ENTRANCE.least`, the beat at `BEAT.least`, the pad read on every held step); `locks.test.ts` holds the page's read under the way in | #391.1 yes; #388.4 yes (by its test of the code, not on a pad: #407 waits for Lars) |
| 7 | #412.1 the site's links over a level's card on its side | `7d9e03c` | `styles.css`: on a phone on its side over a level's card (not the pause) the links are folded out of sight as on the map since order 115 (clipped, in the page), not `display: none`; a keyboard's focus shows them under the bar | a screen reader found no links over a level's card on its side (upright it did); now it does, named "Destinations". Nothing seen changes | `contrast.test.ts`, "over a level's card on a phone on its side the same" | yes |
| 5 | #391.2 no third telling of the shield's words on touch | `4896d73` | `main.ts`: when the shield's moment is staged on touch, the help line's note of the same words is taken down at once | on touch the plate said how to raise the shield, and then the note said it again for 5 s; now the plate alone (where the moment is not staged, the note as before) | `locks.test.ts`, "on touch the shield's moment, once staged, takes the help line's note of it down" | yes |
| 9 | #427.4 `tools/` under tsc; #421.4 review.sh's system-font run | `2852b4c` | `tools/tsconfig.json` (the app's options, ES2023's lib) over `tools/*.ts`, `hear/`, `glance/`; nine errors fixed, none changing what a tool does (an unused import, two casts through `unknown`, two nulls, an unused parameter, `findLast`'s lib); `review.sh` runs it inside `apps/viking`, and the frame walk and the map's tests with `TYPE=system` (72 pass), and names the first script's ceiling as the orders do (58,500; the build stops at 60 kB) | `tools/` never type-checked (9 errors) to 0; `tools/review/` (38 old orders' scripts) left out | `review.sh` itself; the TYPE=system run 72 pass 0 fail | #427.4 yes for `tools/` but not `tools/review/` (say so on the issue); #421.4 yes |
| 10 | #384.5 `hear.ts --table` outside a git checkout; #327.7 (part) its words on the cap | `2852b4c` | `revOf` gives "unknown" where `git log` fails or says nothing; the table's words: the effects have no limit and nothing cuts one short, only the music's notes give way at the cap (`VOICES_CAP`, order 80) | `--table` stopped with git's error outside a checkout; now it writes the table with "unknown" | `hear.test.ts`, "the table's commit" | #384.5 yes; #327.7: the cap's words and `--table`'s git done; "score first, effects after" not (it moves the mix's own measures) |
| 11 | #421.2 `?debug`'s strip labels at 12 px | `2852b4c` | `debug.ts`: 11 px to 12 px (the label row is 16 px) | 11 px; 12 px, as the page's smallest since order 118 | `debug.test.ts`, "every canvas font debug.ts sets is 12 px or more" | yes |
| 12 | #327.6 `?debug&sound=none` leaves the stored mute alone | `95e81c5` | `heard.ts`'s `choice`: the address's sound is set for the visit, and the kit's kept switch (`larshansen.muted`, shared by every page) put back as it was (removed where it was not kept) | a `?debug&sound=none` address left every page of the site muted after; now only that visit | `score.test.ts`, "?debug&sound=none for the visit only" (with no kept choice and with one; the key the kit's) | yes |

**Picked and not done** (proposals for a later order, each with what it needs):

- **#352.2, the plough's hit cough** (pick 2): one colour in `levels/nabolaget.ts:1443`, the frost white order 118 gave the catching
  exhaust. Not done: `before.md` made it wait on a stepped picture of the plough's stagger at night showing the dark cough unseen, and
  headless Firefox here steps no frames; a picture by hand (`window.__game`-style stepping) was more than a small item. With that
  picture, it is a one-line change and a named walk frame if the walk passes the stagger.
- **#406.1, a pad on the broken-step card** (pick 6): `alive/padpause.ts`'s `up()` reads only the pause card and the broken card stops
  the steps that drive `poll`; it wants the card read from the page's own frame while the steps stop, and a test of a card nobody sees
  but on an error. Small to medium; left so the order's measures could start with room.
- **#144.1, a card's bar upright under 390 px** (pick 8): the way in's arrangement (the sound beside the name, `styles.css`'s
  `@media (max-width: 389px)`) for a level's cards too. The triage read the bar's model at 183 px there (`render/barmodel.ts:439-443`)
  where order 85 measured the page at 204.3 at 360 (`o85/after.md:102`): unchecked here, a doubt for that order. It wants the model's test and before/after pictures of a card at 360 x 780
  (`?debug&card`), and it changes what a small phone shows on every level's card: the one such item this order would have allowed.

## 3. The measures

All on the final code (`d79d6d1`, the chain `bin/measures121.sh`, one heavy job at a time). Dropped from order 120's chain, as nothing
of this order can change them: the score's pieces (`--score`: no piece's notes changed; the fall is measured on its own, `bin/fell.ts`,
and in `--check`) and order 119's bodies and beds at their hours (no effect's or bed's sound changed). Added: every chunk's size
(`bin/chunks.py`), the tools' tsc, the minutes with the runs' lives (`item0.sh`), the fall's timing swept (`bin/fallsweep.ts`), the
listening page's pictures (`bin/pics2.sh`).

**Tests, tsc and sizes.** The viking suite 1,170 pass, 0 fail (origin/main's 1,158 in the same hour), and 1,170 with `REACH=classic`;
the classic body's proofs 32 pass; the landing 18, the QR app 23, the maze 269, the kit 233 (and 233 with `REACH=classic`), every one
passing. `tsc --noEmit` clean in all seven apps and packages, and in the viking page's tools (new, `-p tools`); the root check 141 lines
(order 120 named 144). The root build clean. The first script 53,212 bytes gzipped (GNU gzip; origin/main's 53,123): **+89**, the
limit +300. Chunks (`work/chunks.txt`, Python's gzip): the score's +510 (the fall and its words), the listening page's +159, the page's
CSS +20, feel's +8; none over 1 kB. Suite time 353.1 s against origin/main's 350.8 s in the same hour (+2.3 s, the limit +15).

**The mix.** `hear.ts --check`: exit 0, none at -1 dBFS or over, 22 cases (order 120's 21 and the fall over the loudest moment, 0.8745,
-1.2 dB, under the worst); the worst unchanged, the encore's tune with its loudest effects over the lake at 0.880 (-1.1 dB). A minute
of play, the same runs as order 120 (lives held, the loud case): every level's integrated loudness, as a phone plays it, true peak and
most sources at once the same as order 120's to the hundredth (`bin/mincmp.py`: 0.00 LU on all eight levels; the highest true peak
Akerselva's -1.22 dBFS, as before). With the runs' lives (`lives=1`) the same loudness and true peaks; its falls are in §2.

**Nothing of play changed.** All 51 run files byte-identical to order 120's references (classic, snappy and snappy's own routes:
`work/runfiles.txt`); the maze's runs the same (the only line that differs is the path its ghosts were written to) and its ghosts
byte-identical (`07b7a1800948`). The front page's 28 pictures byte-identical; `apps/landing`, `packages/`, `infra/`, `.github/`,
`docs/games/aspects/` and `post/` untouched, so the front page's sounds are the kit's as before. Order 78's day walk and his own walk:
380 of 380 frames byte-identical, none named. The frame walk (`frame.test.ts`) passes on every route both ways up in the suite, and in
the system font (`TYPE=system`, 72 pass); the mirrored walk 33 pass, 1 fail (Korketrekkeren), as before.

**Draws and frame time** (ADR 0063; `work/perf-max.txt`, two passes each, the final build against origin/main's): every place's draws
the same (+0.0 % at the heaviest); the ten heaviest frames upright 49.4 ms before, 48.5 ms after (Nordmarka's middle 73.1 to 71.8,
its heavy frames 72.8 to 72.2, 57.6 to 56.8, 52.4 to 51.6, its start 43.0 to 43.1, Langkaia's start 42.8 to 40.3, Østensjøvannet's
three 38.4 to 37.5, 38.2 to 37.4, 37.9 to 37.2, Nabolaget's middle 37.6 to 37.3); on its side 18.1 to 18.1 ms. Noise, both ways.

**Links and the rest.** `links.ts`: 323 of 323 addresses came up as named in one run (order 120's 320 and this order's three in
`for-lars.md`), 2,843 s. No image, font or audio file in the change. Every measure finished.

## 4. Files and pictures

Under `~/.cache/claude-scratch-larshansen/o121/`: `work/measures.log` (the chain's steps), `work/check-branch.log` (`--check`),
`work/minute-*-branch.{log,jsonl}` (the minutes, lives held and played), `work/fallsweep.txt` (the fall's timing), `work/fell.txt` (the
fall's loudness), `work/chunks.txt`, `work/tsc.txt`, `work/runfiles.txt`, `work/perf-max.txt`, `work/walk-final.txt`, `work/links.log`,
`timing/times.txt` (the suites). Tools: `bin/` (`measures121.sh`, `item0.sh`, `fell.ts`, `fallsweep.ts`, `chunks.py`, `mincmp.py`,
`pics2.sh`). Pictures: `shots/listen-*` (the listening page with the fall's line).

**Pictures, each looked at.** Item 1: the listening page on the final build at desktop size (`shots/listen-desk/`, and the whole page
at 1280 x 4400, `shots/listen-desk-long/`: the new line "A life lost: the music dips on the next beat, the motif's notes falling home,
A G F E D; over the music, every 7 seconds" between the bracteate's stinger and Loki's glam rock), and upright on an iPhone
(`shots/listen-iphone/`, `-nb/`: the page's top at 390 x 844; the line itself near the page's end, so the whole page at 390 wide,
`shots/listen-iphone-long/`, `-long-nb/`, and the crops `shots/crop-iphone-en.png`, `crop-iphone-nb.png`): it wraps to five lines,
"Et liv mistet: musikken dykker på neste slag, motivets toner faller hjem, A G F E D; over musikken, hvert 7. sekund" in Norsk. (The
long ones came out at one device pixel to a CSS pixel; `--dpr=2` with `--size` gave 390 wide.) **No before/after pairs**: #412.1
changes nothing seen (a keyboard's focus shows the links); #391.2 shows on touch only after the shield's moment, which headless
Firefox cannot step to (no animation frames), and the pad items are felt, not seen. The day walk (380 frames, byte-identical) is the
evidence that nothing else seen changed.

## 5. Undo, in one line each

- Item 1: in `heard.ts`, `if (died) dipUntil = now + DIP` in place of the fall's block (and `lost.dark` out of `moments.ts`; `FELL`, `fellOf` and the `?listen` item can stay unused or go).
- #238.1: `store` back to the browser's storage alone (`endedHere` out).
- #391.1: `input.pollPad?.()` back inside the gift's block in `moments.ts`'s `wait`.
- #388.4: `input.pollPad()` without its guard in `main.ts`'s `stepOnce` (and the lock test's pattern back).
- #412.1: the two rules under "Order 121 (#412 item 1)" out of `styles.css`.
- #391.2: the line after `feel?.react(...)` in `main.ts`'s `stepOnce` out.
- #427.4, #421.4: `tools/tsconfig.json` and review.sh's two runs out (the nine fixes are harmless kept).
- #384.5, #327.7: `revOf` back to the bare `execSync`; the table's two lines of words back.
- #421.2: 12 px back to 11 in `debug.ts`.
- #327.6: the block under `if (asked >= 0)` in `choice` back to `to(asked, false)`.

## 6. Departures, doubts, and found and not fixed

- **"Fall at once"** when the dark comes before the beat is read as: at the dark's own frame, so the fall is never later than the
  screen's sign; a fall already given to the audio clock (its beat within `LEAD`, 35 ms) can follow the dark by at most that.
- **Most falls come at the dark, off the piece's grid** (40 % on the beat with the beat's own dark, 20 % with a press, 10 to 15 % with
  reduced motion: §2). The order's rule (never later than the dark) is kept; whether a fall off the grid sounds wrong is for Lars's ear.
  A proposal if it does: the next eighth rather than the next beat (by the same arithmetic about 84 % on it with the beat's own dark,
  40 % with a press), or the dark itself moved, which is play's timing and not this order's.
- **The fall's level** is half the stingers' voices (9 dB under the lost life's own sound), not the stingers': at their level it was only
  3 dB under, and the order asks for quieter.
- **Three picks not done** (§2's end); **#427.4** covers `tools/` but not `tools/review/` (38 old orders' scripts, never run again).
- **The suite after `3f8b0b3`** failed once: a lock test (`locks.test.ts`) held `input.pollPad()` unguarded before `stepArrival()`; its
  pattern was named for the guard in `c5e6a74` and every suite since is 0 fail.
- **An arrival under the way in** (first visit from the Opera's door to the map) is no longer cut by a pad's press: it is behind the
  opening card, whose own pad read takes the press (`locks.test.ts`'s comment).
- **Doubt, #144.1**: the triage read the bar's model at 183 px over a level's card upright at 360 where order 85 measured the page at
  204.3 (`render/barmodel.ts:439-443`, `o85/after.md:102`); not checked here.
- **The order's count** of open `backlog` issues was 37; 44 were open on the day (`before.md`).

## 7. For the lead, on GitHub

**To close** (every item done or settled): #238 (its one item, `e6e4c98`); and from the triage, before this order's work: #143, #148,
#285 (done by orders 85, 114, 97), #237 (decided by ADR 0100: the music follows the place, the beds the hour).

**To comment on** (items done here; the rest open): #427 items 1 (`7bc77a0`) and 4 (`2852b4c`; `tools/review/` left out); #391 items 1
(`3f8b0b3`) and 2 (`4896d73`); #388 item 4 (`3f8b0b3`); #412 item 1 (`7d9e03c`); #421 items 2 and 4 (`2852b4c`); #384 item 5
(`2852b4c`); #327 item 6 (`95e81c5`) and 7 in part (`2852b4c`: the `--table` git fallback and the cap's words; "score first" open).
And every row `before.md` marks done since or obsolete, with the order it names.
