# Order 145: as light as before

Written 28 December 2026 by the lead session, after order 143, and put after order 144, which left every picture but the line map's as it was. All sixteen levels are dressed (orders 129, 131, 133, 136, 137, 139 to 143). Each of those rounds was allowed up to a millisecond a frame, and most of them used it; none has given any back, and nobody has measured the whole since. This round does.
It serves the third promise ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)): it answers at once. The aspect is **T1**, performance, frame pacing and loading (3.5 of 5, confidence low). The only thing Lars has ever reported from his phone is lag ([ADR 0036](../../adr/0036-drawn-once-and-copied.md)).

**What a player will notice:** nothing in any picture. It runs evenly, also just after a flag and the first time something comes into view, and it does so in the sixteenth level as in the first.

## What I know, and what I do not

- **Order 125 counted the frames that stall because something is made:** 58 of them over 12 ms along seventeen routes both ways up (`apps/viking/tools/review/o125/after.md`, section 2). Ten rounds have drawn large things since. Each measured its own level, and the known ones are listed in #443, #480, #492, #495 and #498; the whole has not been run again.
- **The slowest frames, not the mean, are what one feels.** Order 143's fair costs 0.95 ms on the mean upright, and 3.4 on the slowest twentieth.
- **The ring a flag sends out** costs 0.5 to 1 ms a frame for 60 to 100 steps in every level (`drawRing`, `alive/dressed.ts`): wide strokes over the whole view. It comes at the very moment a ride goes dark, sparks fly and something new is seen.
- **The kit's `pass` hazes and tints the whole view for each layer** (#433 item 5, #495 item 2), about 5 ms of a night frame. `render/light.ts` has a `pass` of its own, and `farWorn` can already hold one to a box (`marked`).
- **Two layers are drawn twice or more than they need:** Østensjøvannet's near layer, once in the water (#492 item 3); Bjørvika's, with a pass of its own (#495 item 2). Order 143 has two ways out of that, `shines` and `atRest`.
- **Nobody knows what a whole evening's play keeps.** This is the part I am most unsure of, and it may matter most. Pictures are kept by name so as to be painted once (ADR 0036, 0103), and most of those lists are never emptied: `stamps` in `packages/pixelkit/src/frames.ts`, `propCanvas` in `alive/ground.ts`, `painted` and `rests` in `levels/gamlebyenHis.ts`, and more. Order 125's table adds up to 77 megapixels upright and 91 on its side over seventeen visits, each from a cold page, before anything was dressed; a megapixel is 4 MB. Somebody who plays the line through does it on one page.
  An iPhone's browser gives a page a fixed amount of canvas memory. A post from January 2022 says 384 MB on iOS 15, lower before that, and that a canvas over it is not drawn and `getContext` gives null: **blank pieces, and no error** (pqina.nl, "Total canvas memory use exceeds the maximum limit"). It says too that a canvas let go still counts for a while unless it is made one pixel large first. I have not been able to confirm the figure in WebKit's own source, nor that it still holds. Count first; look the limit up yourself; then decide.

## What I want

### 0. The whole, measured

Three builds side by side: **before the dressing** (`432151b`, order 128 merged), **main** (order 144 merged; its trial of Rådhuset, `try=moving`, is not part of this round), and yours at the end. All sixteen levels and the encore, along the proved routes, both ways up, at full quality:

- the mean frame, the slowest twentieth, and the frames over 12 ms where something was made (`tools/first.ts`);
- the first 100 steps after each flag, by themselves;
- by drawer, for the ten dearest stretches (`tools/laps.ts`);
- **the canvases a page holds:** how many and how many megapixels, after each level, played one after another on one page from Langkaia to the encore, and by whom they are held. Count every canvas made, also those not in the document. Make it a tool or a switch of `first.ts`: the next rounds need it.

Write it into `before.md`, with your plan: which cuts, in order of what they save where it is dearest, for the least risk. **The plan is the important page of this round.** If the numbers say something else than I do, believe them.

### 1. A page that lasts

Whatever a level painted for itself is let go when he leaves it, and what all levels share stays. Within a level nothing changes. The way back in may cost what the first way in did, and no more. If part 0 shows that a whole playthrough stays far under any limit, say so with the number, make the counting a test's or a tool's, and spend the time on part 2.

- One place does it, and a level's file does not have to remember to. A new `Map` of canvases that nobody empties should be hard to write or be found by a test.
- A canvas let go is made one pixel large first, if you find that that is what frees it.
- The map between two levels, a lost life, a restart and the way back by the browser's button all count as they are: nothing painted is thrown away while it is still going to be wanted.

### 2. The dearest first

Take the list from part 0 from the top. What I would expect there, and it is only a guess: the flag's ring; the passes; the two lakes drawn twice; the stalls at a first sight; Nordmarka's night (#433 item 1).

- **The aim:** every level's mean and slowest twentieth at most what they were before the dressing plus a half millisecond, and no frame over 12 ms because something was made. I do not expect the second to be reached everywhere (order 125 did not); I expect every one that is left to be named, with why.
- **Take from one level what helps all.** A cut in `alive/dressed.ts`, `render/light.ts` or `alive/falling.ts` is worth more than one in a level's own file.

### 3. If there is room

- Nobody asks whether every number in the play is a number (#443 item 5). A check in the routes' tests.

## The rules that cannot bend

- **Every picture stays the same, to the pixel.** This round changes how a frame is drawn and never what is drawn:
  - the 86 places of order 143 (`work/all85.tsv`), both ways up, dressed and `&undressed`: byte-identical;
  - **and what moves:** along the whole route of every level, both ways up, a picture every sixtieth step, main's against yours, byte-identical, and every tenth for a hundred steps after each flag. Take them on one page a level, as he plays. Then the first level once more after all the others, on the same page: identical to the first time.
  - with reduced motion, and at the quality ladder's lowest rung, the 86 places once;
  - the front page 28 of 28.
  A cut that changes one pixel anywhere is not kept, however much it saves. Say which you tried and dropped. If one is worth a pixel, show it to me and leave it out.
- **Nothing the game does changes:** the 51 run files and the ghosts byte-identical. No rule, no word, no sound.
- **No large new canvas** that a phone pays more for than the Pi does. Name every one you add with its size, and what is held in all is lower at the end than on main.
- **The first script** at most 300 bytes gzipped more than main's (53,501; the limit is 58,500).
- **Timing is a clock.** Alone on the machine, the two builds turn about, twice, in the same hour; main against itself first, so that the noise is known. A saving smaller than the noise is not a saving.
- `packages/pixelkit`: only as an opt-in that the viking page alone asks for. The front page and the maze run the code they ran.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first: the ones about timing, first sights and copies); ADRs 0035, 0036, 0063, 0072, 0101, 0102, 0103 and 0107; orders 122 and 125 with their before.md and after.md; issues #433, #436, #443, #492, #495 and #498 (`gh issue view N`; GitHub is read only for you).
- **Then the code:** `main.ts` (the frame, `farPass`), `render/light.ts`, `alive/dressed.ts`, `alive/falling.ts` (`soon`, `sheet`, `lay`, `mirror`), `alive/ground.ts`, `alive/props.ts`, `packages/pixelkit/src/frames.ts` and `kept.ts`, `levels/index.ts` (when a level comes and goes), `tools/first.ts`, `tools/laps.ts`.
- **Branch.** The lead has made `light-again` from origin/main with this order as its first commit. Commit as you go, one cut a commit, so that each can be taken back alone. Do not push.
- **How to work, hands off, and context:** as in orders 122, 125 and 143. Yours goes under `~/.cache/claude-scratch-larshansen/o145/`; `main-dist` and `runs-main` there are the live build and its run files, `bin/` the tools (look at each before you trust it, and give each batch its own port and its own `TMPDIR` under `o145/`). Leave alone what stands in `/tmp`.
  - **Compare pictures after each cut,** a short list where it is drawn, before the next one. Run the whole comparison once at the end.
  - The independent checks side by side, the timings alone.
  - **Three cuts proved are worth more than eight half-checked.** When about half your context is used, begin nothing new.

## Docs, in the same change

- An ADR if you decide something the next round must hold to, and part 1 surely is that: who lets go of what, and when. Its row in `docs/adr/README.md`; amend 0036 or 0103 if it changes them.
- DESIGN.md or `HANDOVER.md`: what a level's author does so that a large thing costs little, in one place, gathered from orders 125 and 143 and this one. Short.
- start-here (its table too), roadmap, lessons; `for-lars.md` with at most one question.
- `apps/viking/tools/review/o145/`: `before.md`, `after.md`, `aspects.md` (T1, T4).

## Measures

- Part 0's tables again, three builds side by side, the worst first.
- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build; the mirrored walk 34 of 34. Suite time at most as main's.
- The pictures as above, each list with its count.

## Hand back

As in order 143: each part, done, partly or not; the numbers, with what is not met first; what you tried and dropped; for Lars; undo in one line for each cut; departures and found; the branch and commits. In place of four pictures: the one table that shows the round best.
