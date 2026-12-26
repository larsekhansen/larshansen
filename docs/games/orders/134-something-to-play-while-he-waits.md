# Order 134: something to play while he waits

Written 26 December 2026 by the lead session, after order 133. The independent look of 24 December said it plainest: the looks have been polished while the play stood still, and **the player stands still too**.
Along the routes the levels are proved with he has no key down for 47 % of Rådhuset, 45 of Nordmarka, 43 of Bjørvika, 42 of Akerselva, 39 of Stortinget, 37 of Slottet and 35 of Holmenkollen. Cutting the waits
changes how hard a level is, and that is Lars's to say (#448). **Giving him something to do in them is not.** This round serves the third promise ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)), which
refuses "standing still with nothing to do". The aspects are **S4** (something new to do), **P5**, **A1** and **S2**.

**What a player will notice:** on the chairlift there are cowbells on the wire. He jumps, one rings; the next rings a note higher; and if he takes them all as the chair goes by, he has played the game's own tune.

## What I saw

Where he waits a second and a half or more on the snappy routes, outside the boss fights (`~/.cache/claude-scratch-larshansen/o134/bin/waits.ts`; pictures in `o134/look/waits-near.png`, Rådhuset not among them):

| Level | Rides, at a steady speed | Waits on his feet |
|---|---|---|
| Holmenkollen | **the chairlift 7.5 s** (x 2253 to 2382), the tower's lift 2.8 (3290) | for the chair 2.5 (2194) |
| Rådhuset | the ferry 2.7 (1221 to 1473), the lift 2.5 (2546), the clock's hands 1.7 and 2.5 (3111, 3204) | 2.8 (257), 1.8 (547), 2.3 (1201), 3.5 in the tower (2914) |
| Akerselva | the wheel 4.0 (1805), the last pool's logs 2.7, 3.6 and 1.6 (3178 to 3803), a log 1.7 (1116) | 2.1 (3091) |
| Stortinget | the train roofs 5.5 (1437 to 2054), 5.6 (2729 to 3121) and 3.6 (3180 to 3737) | 2.1 (1437), 4.5 under the board (2673) |

Beside him in those places there is a wire, a rail, a tunnel wall going by, a pool: room for something, and nothing that answers him. What answers him today (DESIGN.md, "What answers him") is birds, petals and grass: he passes,
and it happens. Nothing in the game is there to be *played with*.

## What I want to see

### 1. A thing that sounds when he touches it

- **He touches it, and it answers at once:** it swings, tips, lights or shakes as that thing does, and it sounds one note. Touching is his body against it: running by, jumping into it, landing. No button and no words.
- **The next one he touches sounds the next note of a tune.** The game's own theme (`game/score/theme.ts`) first of all: whoever has played ten levels knows it, and here he plays it himself. Another line of the same score
  where a place asks for it.
- **On a ride the things hang along the way, and the ride is the measure.** The carrier's speed is constant, so where they hang is when they sound. Whoever jumps at each as it comes has played the phrase in time.
  Whoever does not has a quiet ride, as today.
- **Where he waits on his feet** there are a few within a hop, to fool about with. No right order: every order is a tune.
- **When a phrase has been played whole, the place answers it, once a visit and small:** the bells ring it back from far away, the crowd on the roof claps, the train hoots the last note. Yours to find. Nothing is won: no coin, no
  heart, no mark on the map, no words. It is only nice.
- **The first in each level is where he passes anyway,** so that nobody has to be told.

### 2. The place gives the instrument (ADR 0112's lesson)

One sentence a level before a drawing. Mine, to be bettered:

- **Holmenkollen: cowbells.** Everybody who has stood by a ski track here knows them. They hang on the chairlift's wire and masts. **Start here: 7.5 seconds is the longest ride in the game.**
- **Rådhuset: the carillon.** The real tower has forty-nine bells and plays every hour. But bells already mean something there: the ledges that move on a beat ring (`score/places.ts` says why no bed may hold one). So what he plays may
  not look or sound like those, or it is another thing than a bell: the ferry's rail, its lifebuoys, the harbour's masts.
- **Akerselva: the mills.** Bobbins, a loom's reeds, the bottles in a pool, the sawblade's teeth. Order 133 has filled this river; keep clear of its cloth and at most one large thing in view.
- **Stortinget: the tunnel.** Lamps, signals and pipes along the wall as the train goes by; the straps in a carriage; tiles that chime.

**If it is too much:** the kit, Holmenkollen and one more, both very good. If all four are very good and there is room, Bjørvika's crane hook (three rides of 2.0 s) or 17 May's band at Slottet. Not Nordmarka: its waits are the troll's.

### 3. How it must feel

- **At once.** The note starts in the step that he touches it, never held for the beat. What keeps it in tune is which note it is: all of the score is in D Dorian, D Aeolian or on their common notes (D, E, F, G, A, C).
- **Every touch is a little different** (loudness, brightness, how far it swings, by how fast he came), and touching it again soon is quieter, never a rattle. Standing in one is one touch, not sixty.
- **The music makes room.** It already thins when he has stood still for four seconds (`STILL` in `score/heard.ts`). Look at whether it should also lean back while he plays; and never two things from this round and a sting at once.
- **With the sound off it is still a toy:** what moves says everything, and the notes can be *seen* to go up and down.

## The rules that cannot bend

Amended 26 December 2026 by the lead: "a thing to take" below is the rune, a bracteate, a cheese, a gift or the shield; an ordinary coin on a ride may be nearer (six pixels clear, as easy to see as before, not in the same step), and
no jump is asked for on anything that moves sideways, for it does not bring him back (ADR 0113, `apps/viking/tools/review/o134/before.md`).

- **No rule changes, and no level is harder or easier.** The things read the play after each step and never write to it, as `alive/answers.ts` and `alive/notice.ts` do. The 51 run files and the maze's ghosts byte-identical.
- **It never lures him into harm.** From where he waits or rides, a jump straight up reaches it and lands him where he stood, on a carrier too. No enemy, hazard, gust or edge is within reach of that jump at any time he can be there. A test
  proves it for every single one, in both bodies, and fails when one is moved over the water.
- **Nothing in a boss's arena.** None within two tiles of a flag, a bench, a sign, a cannon or a thing to take.
- **It says what it is** (ADRs 0039, 0040, 0044, 0098): no colour of a coin, of the paint, of a warning or of the use mark; no neon (this is Oslo's side, not Loki's); nothing that looks like a ledge. Every sound has its sign. The
  contrast of what he reads is not lower for it: use `o134/bin/contrast2.ts`, which has the camera where the player's is (order 133's lesson).
- **Within the mix** (ADRs 0075, 0097): under the effects that tell him something, over the bed; it obeys "effects only" and "off"; it has its place in the voice cap and is the first to give way. Loudness and peaks with `tools/hear.ts --check`.
- **Reduced motion:** a single change of state, no swinging. **Flashing:** within ADR 0098's limit (1,376 art px).
- **A frame** at most 0.3 ms more on average along each route. No first sight over 12 ms. The first script at most 100 bytes gzipped more (58,500 is the wall): it all belongs in the levels' own files and the late ones.
- **Nothing borrowed:** no tune but this game's own. No personal place and no street address (ADR 0014).

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0008, 0039, 0040, 0044, 0059, 0061, 0062, 0075, 0097 to 0100, 0103, 0108, 0111, 0112; DESIGN.md's "What answers
  him", "What just happened" and "He has dressed the city up"; the after.md of orders 54, 99, 120, 131, 132 and 133.
- **Then the code:** `alive/answers.ts`, `alive/notice.ts` (how to read the play and never write it), `render/feel.ts`'s `step`, `game/score/` (`theme.ts`, `stings.ts`, `voices.ts`, `heard.ts`, `places.ts`, `pan.ts`),
  `packages/pixelkit/src/sfx.ts` (read only), and the four levels' own files with their carriers.
- **Look and count before you draw.** Run `waits.ts`; take each place as he sees it, both ways up (`o134/bin/strip.sh`, `live.js`). Write in `before.md` where each thing will hang, how high he jumps from there in both bodies, what else is within
  reach, and what the phrase will be. **Work the rides out on paper first:** pixels a second and beats a minute give the distance between two notes, and he must be able to land and jump again between them. If a phrase cannot be played by a thumb, take
  fewer notes.
- **Play it by script, both ways:** one player who takes every one, one who only stands. Strips of eight frames from a camera that has followed him, and the sound of each phrase as a wav beside the level's own music, so that Lars can listen.
  Put the phrases on the `?listen` page too.
- **Branch.** The lead has made `played` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in orders 129, 131, 132 and 133. Yours goes under `~/.cache/claude-scratch-larshansen/o134/`; `main-dist` and `runs-main` there are the live build and its run files, `bin/` the tools (look at each before
  you trust it). Every browser batch with `TMPDIR=~/.cache/claude-scratch-larshansen/o134/tmp`. Leave alone what stands in `/tmp`: Lars has been asked about it. `packages/` is hands off.
  - **Slow work in parts, side by side:** split a long batch into independent parts and start them together, at most three browsers; a script that measures should be done in about a minute. Timings alone, with nothing beside them. Every check is still run, once, at the end,
    on the last commit with code in it.

## Pictures and sound for the hand-back

- Each level: the ride with every note taken, as a strip, upright; one on its side; one with reduced motion. The place's answer to a whole phrase. Name the four I should open first.
- A wav of each phrase alone, and with the level's music under it.

## Docs, in the same change

- ADR 0113: what he may play with, and why it wins nothing. Its row in `docs/adr/README.md`.
- DESIGN.md (a short section of its own: how to add one, how to space a ride), `HANDOVER.md`, start-here, roadmap, lessons, and `for-lars.md` with addresses and at most three questions.
- `apps/viking/tools/review/o134/`: `before.md` (short), `after.md`, `aspects.md` (S4, P5, A1, S2). In `after.md`, the table above again: how much of each wait now has something within reach.

## Measures

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build. The frame walk; the mirrored walk no worse (33 pass, 1 fail).
- The 51 run files and the ghosts byte-identical. The front page 28 of 28, its sounds the same. An address under `?debug` that leaves it all out, with which the 85 places are byte-identical to origin/main's, both ways up.
- Suite time at most 15 s over origin/main's.

## Hand back

As in order 129: each level, done, partly or not; the four pictures and the sounds; proudest and weakest; the measures with what is not met; for Lars; undo in one line; departures and found; the branch and commits.
