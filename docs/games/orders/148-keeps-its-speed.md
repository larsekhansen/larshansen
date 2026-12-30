# Order 148: a jump keeps the speed of what it left, and Rådhuset waits for him

Written 29 December 2026 by the lead session, and brought up to date on 30 December when order 146 was in review. It goes before order 147, which waits for Lars's word on the story ([#503](https://github.com/larsekhansen/larshansen/issues/503)). Lars answered the two questions that order 144's trial was made for, the same day: **yes** to [#471](https://github.com/larsekhansen/larshansen/issues/471) (a jump may keep the speed of what it left) and **yes** to all three of [#448](https://github.com/larsekhansen/larshansen/issues/448), of which this order takes the first: the waiting may be cut, no more than about half a heart more or less a run for a careless player, Rådhuset first. The answers came through another session, which wrote them on the issues. He has not said whether he has played the trial, so nothing here may lean on "he has felt it and liked it".

It serves the aspects **P3** (the body's answer), **S2** (pace) and **S4** (no dead time). [ADR 0123](../../adr/0123-a-trial-behind-an-address.md), point 5, says what a yes means: the trial goes into the game in one round, and its address goes away.

**What a player will notice:** he jumps on the ferry and lands on the ferry. And Rådhuset, which stood still for almost half the way, moves.

## 0. First, read

`apps/viking/tools/review/o144/after.md` whole: section 3 is the work in part 1 and 2, counted; section 5 is the coins. Then #501, items 1 to 8. And [ADR 0128](../../adr/0128-easy-to-see.md): since the trial was made, everything he can stand on has an edge that is drawn in one place, yellow on what hangs, floats or moves. The trial's rides were drawn before that.

## 1. The jump, in every level

`Feel.keep` for both of his bodies ([0059](../../adr/0059-two-bodies-snappy-by-default.md)), in all sixteen levels and the encore, by one line where the bodies are made and not by a rule in a level. The front page and the maze do not ask for it and stay as they are, to the byte.

- **Three proved ways are timed anew, one jump in each:** Akerselva at 3448, Stortinget at 2552, Nabolaget at 2584. Mend the press, not the level. If a ledge or a coin has to move, say why in after.md.
- **Akerselva first and most carefully:** at four steps off 57 of 60 get through on paper, today 60. Find the three. Nobody may be shut out.
- **Forward off a moving ferry he now flies past what he used to land on** (135 of 189 in the water, today 75). Watch that in film, from Rådhuset's ferry and Bjørvika's, as a player would who has never seen it. If it looks like a mistake of the game and not of his, say what you would do, and do it if it is small: the fade, or how much a held key against it takes. The numbers 8 % and 0.15 were chosen against careless players and may be moved with the same proof.
- **The coin that gets harder** (Stortinget 2632,220: 45 of 190 to 15): move the coin so that it is at least as easy as today. The rest of section 5 is a gain and is left alone.
- **What he hears and sees.** When he leaves something that moves and goes along with it, is there anything that tells him so? Look first. If it reads by itself, add nothing.

## 2. Rådhuset: the rides come to him

What `try=ride` does becomes the level. Move it out of `radhusetTry.ts` into the level's own files, in the shape the next level can use: the part that says "a ride whose clock stands still waits for him" is the same everywhere, and what waits, and where, is the level's. Two levels will follow in later rounds, so make the shared part a small one that one can read, and do not build for more than that.

- **The tower:** ten bells and the one on its rod now follow each other with hardly a stop. The builder of the trial did not know whether that is a dance or a staircase. Decide by film. One breath in the middle, where he hears a bell out and sees the town, is allowed, and it may cost two seconds.
- **The funnel's smoke rings** when he stays aboard at the far quay (#501, item 8): mend.
- **The gold before the rune.** Two players that see only the screen both saw the bracteate on the hut's roof, meant to take it after the rune, and the level ended; one "felt a bit cheated". The rune hangs in the middle of the roof where he comes up, the gold further right. Move the rune past the gold, or the gold to this side of it, so that he who sees it can still choose. Then look at the other fifteen levels for the same fault, and list them.
- **The sign about the bells stands on the roof,** after the carillon over the water where it is first needed. Put it where the first bells are. Its words stay.
- **The sign that says "Wait for the next one."** is hardly true any more. Its words are Lars's. Do not change them; put the sign and one suggestion in both languages in after.md, and the lead asks him.
- Everything the trial drew so that a waiting ride looks as if it waits stays: the rope, the bollards, the smoke, the ticking hand. Look at them once more in daylight, after dark, with snow and on 17 May: they were pictured in one weather. A ride that waits is still a thing that moves and has the yellow edge; nothing you add for the waiting may look like something to stand on if it is not.

## 3. The trial goes away

`try=` leaves the address, with the lines in `debug.ts`, `main.ts`, `vite.config.ts` and `tools/links.ts`, the trial's route and its test; `radhusetTry.ts` is gone. An old address with `try=moving` opens Rådhuset as it now is and says nothing.

## 4. The rule for how hard a level may be

Until today every round had to leave every level as hard as it was. That is over, and what stands in its place is written down, for every round after this one:

> A level may get a little harder or easier when the waiting is cut or an enemy answers him: at most about half a heart a run for the careless player, at two and at four steps' slip, and never so that somebody who gets through today does not.

Find every place that says the old rule (the handbook, HANDOVER.md, the aspect map's method, tests that compare hearts) and mend it or point it to the new record.

## Limits

- **Hearts:** in every level within half a heart a run of today, at two and four steps' slip, two sets of 60 seeds. All 60 get through wherever all 60 do today.
- **Rådhuset:** the proved way under 50 seconds and standing still at most 20 %, as the trial had it.
- **The six levels with no sideways ride** (Akershus, Vigelandsparken, Korketrekkeren, Østensjøvannet, Gamlebyen, and the encore): every run file identical to the byte.
- **What is counted in time:** the ghosts, the routes' times, and whatever goal, medal or praise a level has for being quick are taken again for each level whose way has changed. **What a player has saved is never lost or made worse:** his best time stays his best time, his gold stays found. Say in after.md what somebody sees who comes back with an old best time from Rådhuset.
- **Pictures:** the places in the list identical both ways up, but for Rådhuset's and any whose way you had to change, which are looked at. The front page 28 of 28, byte for byte.
- **What he can stand on is as easy to see as order 146 left it:** `src/render/easy.test.ts` passes, with no place added to its exceptions. On a phone on its side a jump still does not move the view (`game/jump-still.test.ts`), also a jump that goes along with a ferry.
- **Weight:** no frame dearer than order 146 left it (27.2 ms upright and 27.5 on its side, on the mean, on this Pi; time both builds turn about, for the numbers wander from day to day). First script at most 600 bytes gzipped more than order 146 left it (53,674 at its hand-back), and never over 58,500.
- `packages/maze` untouched. In `packages/pixelkit` the opt-in stays an opt-in.
- No image, font or audio files; nothing personal in the repository.

## Records

An ADR that a jump keeps its speed (it amends [0003](../../adr/0003-fixed-body-constants.md): say what of 0003 still holds), one for rides that wait for him (it goes with [0020](../../adr/0020-waiting-is-not-length.md)), and one for how much harder or easier a level may get. 0123 gets a line that says what the answer was. DESIGN.md, HANDOVER.md, the handbook. `for-lars.md`: what to try, in two lines, with a link to Rådhuset and one to a level with a log or a train. Working notes in `apps/viking/tools/review/o148/`: `before.md`, `after.md`, `aspects.md` (what you believe each aspect did; the lead moves the scores).

## Hand back

What a player notices, first; what you departed from and why; what you found and did not fix; the numbers before and after, level by level; what only a thumb can judge; and which level should be next for rides that wait, with what it would take (Akerselva and Nordmarka stand still 42 % of the way, Bjørvika 41, Gamlebyen 40). Commit as you go, on the branch you were given: the jump, Rådhuset and the trial's removal as separate commits, so that each can be undone alone. Do not push.
