# Order 135: read it while you run

Written 26 December 2026 by the lead session, after order 134. The signs are the best writing in the game, and on a phone they hang in the air he jumps through. This round serves the first promise
([ADR 0108](../../adr/0108-what-it-should-feel-like.md)): nothing in the way of what he does. And the third: anyone can pick it up on a phone, in one hand, without stopping to read. The aspects are **V4** (what he reads and
what he does at the same moment), **I1**, **S5** and **P6**.

**What a player will notice:** a sign speaks as he runs by, and its words stand somewhere calm, whole and long enough to be read while his thumbs go on. He is never in front of them, and nothing he needs is behind them.

## What I saw

I filmed the first three levels as an iPhone held upright shows them, a picture a second along the route each level is proved with (`~/.cache/claude-scratch-larshansen/o135/look/`, `sheet-*.png`; close-ups in `close.png`):

- **A sign's words hang 30 px over the ground, and his jump is 46.** So standing at the sign they are over his head, and from his first jump he is among them. He is drawn in front (order 75 chose that), so what he hides is the letters:
  "49 bell▮ the east tower."
- **The worst is the best line.** At Rådhuset the carillon's sign says that the bells also play when he lands on them, and its words lie behind him for all of his first three jumps from bell to bell: the first time in the game he has
  to time something.
- **At Akershus the keep's words lie among the ledges he climbs,** and coins are behind the plates.
- **Counted** (`o135/bin/over.js`, `over.sh <phone> <port> <level>...`; the tables are `o135/look/over-*.tsv`, a look every ten steps, iPhone upright): in fifteen of sixteen levels he is among the words, 1.3 to 5.5 seconds a level, 48 in all; in the twelve levels where the count is clean, 18 % of the time any words are
  up. Akershus, Slottet and Bygdøy are the worst (27 to 28 %). At Langkaia, Stortinget, Gamle Oslo and Østensjøvannet the tool takes something else white for a plate as well; only their "over him" can be used.
  On its side it is less than half of that: 21 seconds in all, Langkaia (3.7), Gamle Oslo (2.7), Bygdøy and Stortinget (2.5) the most.
- **Above all this there is a calm sky.** Upright, between the bar and his highest jump, there are a hundred art px or more with nothing in them that he uses. The place's name already stands there.

Order 75 made the words stay when he has run on (1.5 to 4 s, by their length). That was right. Where they stay was not looked at.

## What I want to see

### 1. A place to read

- **Words he may run away from stand where he does not go.** Upright that is the sky under the bar, as the place's name does. My picture: they come up over the sign as now, so that one sees who speaks, and as he goes they rise to their place and
  stay there until they are read. Yours may be better: there from the first moment, with a thin line or a tail to the sign; or one place for everything that is said. Try two or three, look at them from a camera that follows him, and choose.
- **On its side there is less over him,** and a thumb's controls at the edges. Measure what is free, level by level, before you decide. If the calm place is another one there, that is fine.
- **He keeps going.** Nothing waits for the words, and nothing slows down.

### 2. Whole, and long enough

- **How many of the signs are read to the end by somebody who runs?** Count along the routes: which words are cut short, and by what (the next sign, the bar, a pad's button, a boss, a door). Bring it down to those where a boss or a door must win.
- **Is the time right?** 60 ms a letter and at least 1.5 s was set for somebody who watches the words. He is playing. Say what you chose and why (subtitles for films allow about 15 letters a second).
- **Two signs near each other:** the first is finished before the second begins, or they share the place without jumping about.

### 3. One voice at a time, everywhere

- Go through everything that puts words over the play: the place's name, a sign, a hint, the key at a door or a bench, a boss's name and lines, a gift's plate, the talk panel, the mound. For each: where, how long, what it may lie over, and which wins.
  A table in DESIGN.md. Mend what breaks the rule below.
- A boss's words stay beside the boss: there he has to look. Say so if you find that this is wrong.

### 4. If there is room

- **The same film of the first three levels, with your eyes:** one picture a second, upright, as a newcomer. What else is in the way of what he does, or says two things at once? Mend what is small. List what is not, with the picture, the worst first.

## The rules that cannot bend

- **No word is changed, added or taken away,** in either language. They are Lars's. How a line is broken may change.
- **No rule of play, no level, no difficulty.** The 51 run files and the maze's ghosts byte-identical.
- **Never behind him, and nothing of use behind them.** Along every proved route, in both bodies, upright and on the side, in both languages: no plate of a sign's words meets his box, an enemy, something thrown, a ledge's edge that he can land on next, or a
  thing to take. A test holds it for every sign; an exception is named in the test, with its reason. A stated few coins far above him are allowed; say how many.
- **Nothing is delayed or taken from his hands.**
- **Contrast and size as today** (ADRs 0067, 0098; the letters at a whole number of device px). The words are read against sky, night, rain, snow and northern lights: look at all of them.
- **Motion:** if they move, gently, once, never over him. With reduced motion they are simply there.
- **The screen reader hears the same words at the same moment.** The signs on their posts, their cyan corners and what is on the boards are as they are.
- **The front page and the maze are untouched**, and so is `packages/` (what the kit draws, the page tells it where).
- **A frame** at most 0.2 ms more on average. No first sight over 12 ms. **The first script** at most 100 bytes gzipped more (it is 53,560; 58,500 is the wall).

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0016, 0043, 0067, 0073, 0076, 0077, 0084, 0098, 0106, 0108, 0109; DESIGN.md on speech, plates and the camera; the after.md of orders 60, 75,
  84, 91, 102 and 130.
- **Then the code:** `main.ts` where `bubble`, `linger` and `settle` meet, `render/say.ts`, `render/feel.ts` (`fit`, `settle`, `linger`), `render/lettering.ts`, `alive/moments.ts`, `game/frame.ts` (what the camera keeps in view), `tools/words.ts`,
  and `packages/pixelkit/src/text.ts` (read only).
- **Look before you draw.** Run `over.js` and the film. Write in `before.md`, for each way up, how high he can be on the screen, where the bar and the pad end, and what is left.
- **Branch.** The lead has made `calm-words` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in orders 129 and 131 to 134. Yours goes under `~/.cache/claude-scratch-larshansen/o135/`; `main-dist` and `runs-main` there are the live build and its run files, `bin/` the tools (look at each before you
  trust it). Every browser batch with `TMPDIR=~/.cache/claude-scratch-larshansen/o135/tmp`. Leave alone what stands in `/tmp`: Lars has been asked about it.
  - **Slow work in parts, side by side:** split a long batch into independent parts and start them together, at most three browsers; a script that measures should be done in about a minute. Timings alone, with nothing beside them. Every check is still run, once, at
    the end, on the last commit with code in it.

## Pictures for the hand-back

- The carillon at Rådhuset, the keep at Akershus and Langkaia's first two signs, before and after, as strips of eight frames, upright; one of them on its side; one at night or in snow; one in Norwegian; one with reduced motion. Name the four I should open first.
- The film of the first three levels again, one sheet each.

## Docs, in the same change

- ADR 0114: where words stand while he plays (amends 0043's part on bubbles). Its row in `docs/adr/README.md`.
- DESIGN.md (the table), `HANDOVER.md`, start-here, roadmap, lessons, and `for-lars.md` with addresses and at most two questions.
- `apps/viking/tools/review/o135/`: `before.md` (short), `after.md`, `aspects.md` (V4, I1, S5, P6). In `after.md` the count above again, every level, both ways up, before and after.

## Measures

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build. The frame walk; the mirrored walk no worse (33 pass, 1 fail).
- The 51 run files and the ghosts byte-identical. The front page 28 of 28. The 85 places byte-identical to origin/main's where no words are up, both ways up; name those that differ and why.
- Suite time at most 15 s over origin/main's.

## Hand back

As in order 129: each part, done, partly or not; the four pictures; proudest and weakest; the measures with what is not met; for Lars; undo in one line; departures and found; the branch and commits.
