# Order 130: one step closer

Written 25 December 2026 by the lead session. It is the fourth of the five changes the independent look of 24 December asked for
(`docs/games/aspects/reassessed-2026-12-24.md`): a larger hero when the phone is held upright. It serves the first and the third promise
([ADR 0108](../../adr/0108-what-it-should-feel-like.md)): on a phone, in one hand, a newcomer sees who he is and what comes. **What a player will notice:** he, the enemies and the houses are a fifth
larger, and nothing comes at him sooner than before. The aspects are **V4** (what is seen first), **P6** (the camera) and **V1** (the pictures). It comes before more of the city is dressed up
(#457), because where a piece must stand depends on how wide the view is.

## What I saw

Upright on an iPhone he is 23 CSS px tall in a picture 844 tall. Order 84 (ADR 0066) set the view at 216 art px at the least, because the furthest-reaching thrower (12 tiles) must fit in the
view with him. Those throwers stand at Bygdøy and Bjørvika only (Gamlebyen's reach 10). Every other level pays for them.

I built the live game with the least width at 180, which is one whole step closer (`k` 5 to 6) on all three phones, and looked:

| Phone | Today | One step closer | Him, CSS px tall |
|---|---|---|---|
| 390 x 844 at 3 | 235 across | 196 | 23 to 28 |
| 360 x 800 at 3 | 217 | 181 | 23 to 28 |
| 412 x 915 at 2.625 | 218 | 182 | 27 to 32 |

`~/.cache/claude-scratch-larshansen/o130/look/sheet.png` has six places, today over closer. He reads better at once, and so do the houses, the flags and the birds. Nothing falls apart. Then I ran
order 84's own test of ADR 0008's promise (what comes at him is seen for a second first), `promiseWalk`, at 180 along every level's route:

- **No fault at all:** Langkaia, Slottet, Holmenkollen, Stortinget, Ekeberg, Nabolaget, Bygdøy, Østensjøvannet, Bjørvika, Gamlebyen, the encore.
- **A step or three short, on the two narrower phones:** Akerselva (a rat, 58 steps of 60), Nordmarka (a bat, 57), Vigelandsparken (a crow, 59).
- **Plainly short:** Rådhuset (a gull at column 85, 47 to 41), Korketrekkeren (a kid at column 23 throws after 47), Akershus (the brazier at column 58, a known one: 52 to 50 today, 47 to 44 closer).
- His middle comes within 16 px of the view's side more often: at Langkaia on the iPhone at 105 steps of 3,424, against 6 today.

The run of all this took 14 seconds for four levels: `o130/bin/promise.ts <least width> <level>…`.

## What I want

**On an upright phone the view is one step closer, in every level where he loses nothing by it.** Not a setting, and not a zoom he can see happen: a level is drawn at its own distance from its first
frame.

1. **The least width belongs to the level.** 180 where the level has earned it, 216 where not. The line map, the maze, a phone on its side and a desktop are as they are today.
2. **He sees as far ahead as today.** This is the round's heart. The view gets 39 px narrower on the iPhone, and those pixels must come from behind him, not from in front: at a full run, from where
   he is to the view's edge ahead is no fewer art px than today, on each of the three phones. The camera's lead (`alive/lead.ts`) is where that is done. The more he leads, the more a turn swings the
   view, so a turn must stay as gentle as ADR 0066 has it (no step faster than today's worst), and standing still he must not stand at the view's very side.
3. **Up and down too.** He sees 85 rows fewer on the iPhone. Before every drop, on every lift and in every shaft he must see what he lands on no later than today. Find the places where he does not,
   along all the routes, and say which they are.
4. **Each level earns it by the same tests.** Closer is on only in a level where, on all three phones: `promiseWalk` has no fault that is not there today and no named one gets worse; the lead's own tests
   hold with that level's longest reach; and nothing under 2 and 3 is worse. A camera that keeps the bat, the rat and the crow in view two steps sooner is welcome. **Do not move an enemy or
   change a level to make it pass:** a level that does not pass stays at 216.
5. **Boss levels.** Nordmarka, Nabolaget, Gamlebyen and the encore stay at 216, fights and all, whatever the walk says: a boss needs more room, not less (#275).

**Start with Langkaia and Akershus**, whole, and look at them as a player would, every flag and every sign. Then the other levels of line 1, then line 2.

## What must be looked at again, closer

- **Words.** A sign's plates are as wide as 190 of today's 217 px in places ("The cannon does not take that into account."). In a view 181 wide they must fit with their margins, in Norwegian and
  English, in the game's letters and in the system font (`TYPE=system`), and still leave him to be seen.
- **Order 128's show at Langkaia**: Loki, the board and the MUNCH tower all in view from where he starts, as today. `src/show/quay.test.ts` and pictures.
- **Order 129's pieces**: each flag's piece in view as he touches the flag and for a second before. `alive/dressed.test.ts` knows two screens; give it the closer one. A piece may be moved
  along its layer, or its `LEAD` made the camera's own, but it must be right at both widths if its level can have both.
- **The pad.** He and the ground ahead are never under a button (`promiseWalk`'s last lines, the frame walk).
- **The edge arrows** (`arrowFor`): a thrower out of view still has its arrow for the wind-up's second.
- **The sky and the band underneath**: the same share of flat rows or fewer (`render/upright.test.ts`).

## The rules that cannot bend

- **The rules of the game are not touched.** No box, speed, timing or position. The 51 run files and the maze's ghosts byte-identical.
- **It must not be harder.** Difficulty is Lars's (#448). Whatever cannot be shown to be as fair as today stays at 216. If in doubt, leave the level out and say why.
- **Everything not upright is byte-identical to today**, and so is every level that stays at 216. `?debug&wide` gives any level today's width and today's camera, and is then byte-identical
  to origin/main.
- **No jump in the picture** as a level opens: the distance is known before its first frame (a level's file may come late: see order 128's camera mend, `render/stands.test.ts`, and extend it).
- `packages/pixelkit` changes only by an opt-in the viking page alone asks for (a least width that can be set after the page is open), first in after.md with why. The front page 28 of 28.
- The first script at most 150 bytes gzipped more. A frame no slower: there are fewer pixels, so say how much faster.
- Reduced motion: the same view; whatever the lead does there today it does here.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0008, 0019, 0021, 0043, 0066, 0077, 0098, 0106, 0107, 0108; HANDOVER's sections for orders
  84, 95, 128 and 129.
- **Then the code:** `src/view.ts`, `alive/lead.ts` and its test, `alive/arena.ts`, `camera()` and `layout()` in `src/main.ts`, `game/framewalk.ts` (`shotOf`, `look`, `watchStep`, `promiseWalk`), the kit's
  `viewFor`, `createStage` and `openPage`. `MIN_WIDTH` is used in eight test files: they should ask the level.
- **Branch.** The lead has made `closer` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do not delete any branch. End each commit message with the
  `Co-Authored-By:` line Claude Code gives you, with your own model's name.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching. Split a slow check into the part you need now, and leave the whole of it for the end.
    A measuring script should be done in about a minute.
  - Preview ports 5184 to 5189 (keep 5186 for the front page's gate). Kill your own headless Firefox and preview servers by PID, never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell. Remove `/tmp/tmp-*.xpi`. Scratch scripts run with `bun --no-install`, and **every path absolute**.
  - Everything of yours goes under `~/.cache/claude-scratch-larshansen/o130/`. `o130/bin/` has serve, stop, shoot and promise; order 129's tools are in `o129/bin/`. `o130/main-dist` is
    origin/main's build (the one that is live), `o130/runs-main/` its 51 run files, `o130/close-dist` my rough trial.
  - A headless picture needs `&steps=<n>` or `auto` in its address, or it is blank. `x=` is in pixels: column 62 is `x=992`.
  - **Never request a file of the live site that does not exist yet** (Cloudflare keeps the wrong answer for hours).
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`; the story's words and every sign's; every issue labelled `waits-for-lars`. GitHub is read only for you.
- **Your context is limited.** Keep tool output short.

## Pictures for the hand-back

- Each level that is closer: its start, a flag and its fullest place, today over closer, on the iPhone and the 360-wide Android.
- One full run and one turn as a strip of eight frames, today over closer: this is where a camera that leads too much is seen.
- The signs with the longest words. Name the four I should open first.

## Docs, in the same change

- ADR 0109: the upright view's least width is the level's (amends 0066, whose reason for 216 stands where it applies). **Add its row to `docs/adr/README.md`.**
- `apps/viking/docs/DESIGN.md`: how a level earns the closer view, and what its author must check. The handbook: start-here, roadmap ("In flight"), lessons; `HANDOVER.md`: a short section;
  `for-lars.md`: a section with addresses, today and closer, and at most three questions.
- `apps/viking/tools/review/o130/`: `before.md` (short), `after.md`, `aspects.md` (V4, P6, V1 with evidence; the lead moves the scores).

## Measures that must hold

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build.
- For each closer level on each of the three phones, today and closer, in one table: the least warning of what came near and of a throw; the px ahead at a full run, standing and just after a turn; the
  steps his middle is within 16 and 40 px of the side; the rows seen below him at each drop, the least.
- The 51 run files and the maze's ghosts byte-identical. The front page 28 of 28. The frame walk passes; the mirrored walk no worse (33 pass, 1 fail, Korketrekkeren).
- `?debug&wide`: the 85 places upright byte-identical to origin/main's. On its side and on a desktop byte-identical without it.
- Of `links.ts` run only your own new addresses; the lead runs them all. Suite time at most 15 s over origin/main's.

## If you cannot do all of it

**Langkaia and Akershus, closer and as fair as today,** are the round. If Akershus cannot pass because of its brazier, say so and take Slottet. Then the rest, one at a time. If the lead ahead cannot be
kept without a camera that swings, stop, hand back the numbers and the strips, and leave every level at 216: that is a good result too. Start nothing new when about half your context is used. Write
after.md as you go and commit each step.

## Hand back

1. **Each level:** closer or not, and why.
2. **The four pictures to open first**, then where the rest are.
3. **What you are proudest of and what still looks weakest.**
4. **The measures**, with what did not finish.
5. **For Lars:** what only a person can judge.
6. **Undo** in one line.
7. **Departures, doubts, and found and not fixed**, one line each, with where.
8. **The branch and commits**, and what of yours is still running, if anything.
