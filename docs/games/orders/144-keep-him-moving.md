# Order 144: keep him moving

Written 28 December 2026 by the lead session, after order 143. An independent look at the whole game the same evening ([`reassessed-2026-12-28.md`](../aspects/reassessed-2026-12-28.md)) says it plainly: **since order 129 the game has got prettier, and not better to play.** The dressing-up is good, and it is finished. This round is the first of those that follow from that.
It serves the third promise ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)): it answers at once, and it never makes him stand about. The aspects are **P3**, **S2** and **S4** for part 1, **S6** and **S1** for part 2.

Two questions have waited for Lars since 25 and 26 December: may the waits be cut (#448, question 1), and may a jump keep the speed of what it left (#471)? He has them as text. **Now he gets them to play:** one level, behind an address, beside the level as it is. The live game does not change by a pixel or a step until he has said yes.

**What a player will notice today:** on the line's map one sees which stations still hide their gold.
**What Lars will notice, at the address:** he runs through Rådhuset without once standing and waiting for something, and a jump on the ferry lands on the ferry.

## What I know

- **Rådhuset is the level with the most standing:** the careless test player stands still 42 % of the time, the one on the proved route has no key down for 47 %. On the proved route the long ones are the ferry (2.7 s on it), the window-cleaner's lift (2.5 s), the clock's hands (1.7 and 2.5), and before them 2.8 s at column 16 or so, 1.8 by x 547, 2.3 by the quay and 3.5 in the tower (order 134's tables).
- **A jump straight up from the ferry ends in the fjord 391 times of 599** (order 134, `apps/viking/tools/review/o134/before.md`). `ride` in `packages/pixelkit/src/physics.ts` moves him only while he stands; in the air he keeps nothing of it.
- **Everything here goes by the level's clock** (`p.t`): the ferry, the lift, the swinging bell, the hands, the bells' two seconds on and two off. Nothing knows where he is. So whether he waits is luck, and shorter rides (orders 72 and 101) only move the luck.
- **Order 101 cut rides and had to put some back,** because the difficulty moved. That is why this is a trial.
- **The map knows more than it shows:** `progress.bracteates` has whose gold is found, the header counts it, and no station says where the rest is (`stationBack`, `levels/kartArt.ts`).

## What I want

### 1. Rådhuset, as a trial: `&try=moving`

An address, `?debug&told&level=radhuset&try=moving`, with two things in it that can also be had one at a time (`&try=jump`, `&try=ride`). Without the word nothing is different: not in the rules, not in the pictures, not in the run files.

**A jump keeps the speed of what it left.** It should feel as one expects without thinking of it. He jumps straight up on the ferry and lands where he stood. He runs forward off it and flies a little farther, back and a little shorter. How it dies away (with his own steering, on landing, on a wall) is yours to find; try at least two ways and say which was better and why. Also off a lift: straight up it must not become a rocket. The bells and what does not move give nothing.

**The rides come to him.** My suggestion, and a better one is welcome: **what carries him stands at his side when he gets there, and leaves when he has stepped aboard;** what he hops on is there when he comes running, in the order he meets it. A real ferry waits for people. A lift stands at the bottom until somebody gets in.
- What he does is the same: every jump, every danger, every coin, the same way through. **Only the standing still is taken away.** If a wait has something to do or to look at in it that is worth it (the bench in the tower?), say so and leave it.
- The bells have a tune, and a beat he is to learn: on, a warning, gone. The rule stays, and so does its fair warning ([ADR 0098](../../adr/0098-fair-warning.md)). It is when it begins that may follow him.
- If he misses, the next chance comes soon, never later than today.
- What he plays on the ferry and the lift (order 134) still has to sound like a tune.
- **Everything is worked out from the step and from what he has done in this run,** as the rules are everywhere: the same presses give the same run.

**The limits:** at most half a heart more or less a run for the careless player (two and four steps off, 60 runs each), and no more tries. A run standing still at most 20 % of the time, on the proved route and for the careless one.

**What a yes would cost.** Turn the jump on, on paper, for every level with something that carries him sideways: which proved routes no longer clear, which jumps land somewhere new, how the hearts move. A table, no mending. Then I can write the next order the same day he answers.

### 2. The map shows where the gold is

Live, for everybody. By each station whose level he has cleared: the bracteate found, or the place where it is missing. No words, nothing new to press, and nothing about a level he has not cleared, for that would be to give it away.

- It must be seen at a glance on an upright phone, among rune stones, waffles, Jul, 17 May and the winter (order 127's days), and not be taken for a coin, a rune or the waffle. By shape as well as by colour.
- When all are found it is a sight of its own, a small one.
- The header's count and the card after a level stay. Does the card's gold and the map's look like the same thing? They should.
- Whoever goes back for one should feel it when he comes out again: the empty place is filled while he looks, once.

### 3. If there is room

- **#471's other half:** a coin or a bell hanging where a straight jump off a ride used to miss it. Only a list.
- `render/light.test.ts` fails about one run in a hundred when the clock is near a whole minute (#436 item 3). Hand it a clock.

## The rules that cannot bend

- **The live game's rules do not change.** Without `&try` the 51 run files, the maze's runs and the ghosts are byte-identical, and so are the 86 places both ways up, but for the map. The front page 28 of 28.
- **The kit is shared** with the front page and the maze: what the jump needs is an opt-in that only the viking asks for, and its default costs them nothing.
- No level is made harder or easier. No word is changed. No sound but, if you wish, the small one a coin already has, when the map's empty place fills.
- **What is saved is saved as today.** The trial writes nothing to his progress that a run without it would not.
- The first script at most 400 bytes gzipped more than main's 53,408 (the limit is 58,500). The trial's own code goes with the level.
- A frame costs no more.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); the independent look above; ADRs 0003, 0008, 0014, 0020, 0048, 0055, 0059, 0082, 0098, 0108 and 0109; orders 72, 101 and 134 with their before.md and after.md; issues #448 and #471 (`gh issue view N`; GitHub is read only for you).
- **Then the code:** `levels/radhuset.ts`, `packages/pixelkit/src/physics.ts` (`stepBody`, `ride`, `landOnCarrier`), `packages/pixelkit/src/carrier.ts`, `game/play.ts` (`extraGround`, `standing`), `debug.ts` (how a word in the address is read, and kept out of the first script), `game/score/places.ts` (the bells), `levels/kartArt.ts`, `levels/kart.ts`, `game/progress.ts`; the tools `tools/review/waits.ts`, `standing.ts`, `sloppy.ts`, `hop.ts` (order 134's, in `~/.cache/claude-scratch-larshansen/o134/bin/`).
- **Play it on paper first.** Write the proved route's run through Rådhuset as a line of time: where he runs, where he stands and for what. Then the same with the trial. Is it better, or only faster? A level needs a breath now and then; let there be one, and let it be where there is something to see.
- **Branch.** The lead has made `keep-moving` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in orders 129, 134 and 143. Yours goes under `~/.cache/claude-scratch-larshansen/o144/`; leave alone what stands in `/tmp`. The independent checks side by side, the timings alone. When about half your context is used, begin nothing new.

## Docs, in the same change

- **ADR 0123:** what a trial is (a change that is Lars's to decide, built behind an address so that he can answer by playing; what it may not touch; what happens to it after a no). ADR 0124 if the map's gold needs one. Their rows in `docs/adr/README.md`.
- **`for-lars.md`: at the very top, before everything else,** the one thing asked: play these two, then say yes, no or half. At most sixty words and two addresses you have opened.
- DESIGN.md, `HANDOVER.md` (after order 143's section), start-here (its table too), roadmap, lessons. `apps/viking/tools/review/o144/`: `before.md`, `after.md`, `aspects.md` (P3, S2, S4, S6, S1).

## Measures

- The two runs as a line of time, before and with the trial: seconds running, in the air, riding, standing.
- The 599 jumps from the ferry, and from every other ride in the game with the jump turned on.
- The careless player: clears, hearts, tries and time, main against the trial, two and four steps off; also with `jump` alone and `ride` alone.
- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build; the mirrored walk 34 of 34. Suite time at most 15 s over main's. A new test of a drawing's name or of anything kept between files is run once more after the files it shares things with (lessons, the first one).
- The map: every station, both ways up, by day, at night, at Jul and on 17 May; none found, some, all.

## Hand back

As in order 143: each part, done, partly or not; the measures with what is not met first; four pictures to open first; the two addresses; what you tried and dropped; departures and found; undo in one line; the branch and commits.
