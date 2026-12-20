# Order 111: where you were

Written 20 December 2026 by the lead session, after order 110 (on the home screen). This order covers the aspect map's gap G81 (T3.2:
a killed tab or a closed page mid-level loses the level so far; flags and hearts last a visit only). The gap issue is #397.

Since order 110 the game can live on a phone's home screen. An app there is killed whenever the phone wants its memory back: a call, a
photo, a minute in another app. When he comes back, Silksong puts the player at the last bench they rested on, and nothing earned is
lost. Vikingfjorden puts him at the level's start (the address names the level, `main.ts` `start()`), with every flag, the skilling he
found and the time on the clock gone. A level is one to three minutes; losing two of them to a phone call is the kind of thing that
makes a player close a game for good.

## Why

- **G81** (T3.2; impact 2): T3's one real flaw (state.md: "a phone that kills the tab mid-level, or a player who closes it, loses the
  level so far, its flags and hearts"). ADR 0012 keeps hearts, lives and carried skilling for a visit only, by the planner's decision,
  not the owner's: this order may amend it.
- It matters more after order 110: an installed app is reloaded more often than a browser tab.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - T3 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0012 (saved progress), 0088 (a hand when wanted: help, the flag after a Game over), 0061 and 0065 (the page's loop, the
    moments), 0091 (the gifts, once per browser), 0092 (on the home screen), 0080 (the first script's limit), 0014 (privacy).
- **Then the code:**
  - `game/progress.ts` and `progress.test.ts` (the save, its version mark, how old and broken saves are read);
  - `main.ts`: `start()` (which scene a load opens, the address's hash), `saveProgress`, `react` (`ev.flag`, the bench, a lost life,
    the Game over), the help (order 106) and the card;
  - `game/play.ts`: `checkpoints.reached`, `respawnAt`, `p.save`, `p.lastGround`, the hearts, lives, skilling and the clock; and the
    kit's `checkpoint.ts` (`packages/pixelkit/src/checkpoint.ts`; read, do not change);
  - the bosses' arenas (a fight's own flag, the troll, the plough, the serpent, the encore's Loki) and the levels where he rides
    something (the sledge at Holmenkollen, carriers, the T-bane);
  - `debug.ts` and `apps/viking/tools/links.ts`'s list.
- **Branch.** The lead has made `where-you-were` from origin/main with this order as its first commit. Commit as you go on it. Do not
  push, and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o111/`.
  - **Never request a file of the live site that does not exist yet** (`curl` of `https://larshansen.dev/viking/<new file>`): Cloudflare
    then keeps the site's HTML under that name for about two hours (order 110's lesson). Check the live site only for what is there.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - The page's header and the site's links above the game are the site's, not this order's.
  - ADR 0014 stands: nothing leaves the browser.
- **Your context is limited.** The last builders handed back near 130,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 110's measures chain (`~/.cache/claude-scratch-larshansen/o110/bin/measures110.sh`) and start it the moment the code is
    final. **Copy its inputs too, make each step check that its input exists, and check the paths of the tools it calls.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Nothing the game does changes while nobody reloads:** all 51 run files and the maze's ghosts byte-identical; order 51's walk 380 of
  380 identical; difficulty untouched. The bots never reload; a stepped page must play exactly as before.
- **A reload is never better than playing on.** It must not undo a lost heart, a lost life, a Game over, a boss's progress against him,
  or a missed jump in a way playing on would not. Choose what a resumed run keeps (the flag, hearts, lives, the skilling found, the
  coins, the bracteate, the clock, help) and what it costs, and say why for each in ADR 0093. A reload mid-fall is at worst what
  landing would have been.
- **A reload is never worse than today** for a player who meant to start the level again: the level's start must stay one press away
  (the pause card's own restart, or the card that offers the way on; see item 2).
- **Best times stay honest.** A resumed run either carries its clock exactly (the time away not counted, and say how that is held) or
  does not count for a best time, and the card says which. Choose one and say why.
- **The save stays forgiving** (ADR 0012): old, missing, broken or refused storage is a fresh start or today's behaviour, never an
  error; an old save is read as before; a run kept by a build whose level has changed (its flags or layout) is dropped, not misplaced.
- **What a returning visitor gets** (ADR 0012: "a returning visitor starts with three" lives): a run is kept for an interrupted visit,
  not forever. Choose how long (an hour, a day) and say why.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,462 now by the root build: 38 bytes of room. Put the new code in a
  lazy file where you can; if anything must touch the first script, move something out first (ADR 0080) and say what. Never raise the
  limit.
- **The front page:** 28 of 28 identical, `apps/landing` untouched.

## 0. Measure what a reload loses now

For a few levels of different kinds (Langkaia, a long one with several flags, a boss's level at its arena, Holmenkollen on the sledge,
a line 2 level, the encore): reload at the start, past the second flag, in the arena, and right after a lost heart. What scene opens,
where he stands, what the clock, hearts, lives, skilling and coins say, what the card says at the end. And what a closed page and a
killed tab (the same, for the page: a new load) do. Write it in before.md, with a picture of each.

## 1. A run kept (G81)

- **Kept as he plays:** the level, the last flag or bench he reached, and what you chose in the rules above, written when it changes
  (a flag, a bench, a heart, the skilling found) and when the page is hidden (`visibilitychange`, `pagehide`); small (well under a
  kilobyte), in `localStorage` beside `viking.progress`, under a key of its own or in the progress with its version mark raised (say
  which, and test the old version's reading).
- **Brought back:** a load of that level's address (or the game's own address, if the run is the newest thing he did) within the time
  you chose opens the level at that flag, with what was kept, his first frame standing at the flag as a respawn shows him. The help
  line or a note in the game's hand says, once, that he is back where he was.
- **Ended:** clearing the level, leaving it for the map, a Game over, or starting it again drops the kept run.
- **Bosses:** a run kept in a boss's arena comes back at the arena's flag, the boss as a lost life would leave it. Say for each boss.
- **The maze, the encore, the sledge and the T-bane:** say what each does; where a resume cannot be made right, keep today's behaviour
  there and say so.

## 2. The way back to the start

On a resumed run the level's start must stay easy to reach: the pause card's restart does it today, if it has one (say); if not, the
resume note itself offers "From the start" for its first seconds, in the game's hand, by any device. No new menu.

## 3. Seen by Lars

Add a `?debug` way to see a resumed run (a kept run pretended, as `?debug&cleared=` pretends progress), the addresses to
`apps/viking/tools/links.ts`, and a section in `for-lars.md` with what to try on his phone: play to the second flag, close the app or
swipe it away, open it again.

## Pictures

- before.md: each reload case above, as it is.
- after.md: the same cases, resumed, upright 390 x 844 and on a desktop 1280 x 800, in both languages; the resume note; the end card of
  a resumed run (with its best-time line as you chose).
- A boss's arena resumed.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0093** (where you were), amending 0012 (and 0088 if help's flag rules meet it). Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 111: where the kept run lives, when it is written, read and dropped, how a level change drops it,
  how to picture one.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: where you were, what to try.
- **`apps/viking/tools/review/o111/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your score for T3 (and S3 if a reload's cost touches failure) with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`, with tests for: writing and reading a kept run, an old save read as
    before, a broken or refused store, a run from a changed level dropped, the time limit, a reload never better than playing on (a
    lost heart, a lost life, a Game over), the best-time rule, a stepped page unchanged;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - order 51's walk: 380 of 380 byte-identical;
  - the front page (28 of 28 identical) and its sounds;
  - the mirrored walk no worse than order 110's (33 pass, 1 fail, Korketrekkeren's known gap).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build and the app's own; say what moved, if anything.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1 for a level with flags, no boss (the common case), with every rule above held.
3. Item 2.
4. Item 3 for what is done.
5. Item 1 for the bosses and the rest.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **A reload, before and after:** for each case in item 0, what opens and what is kept.
3. **The choices:** what a kept run holds and costs, how long it is kept, the best-time rule, the bosses, each with its reason.
4. **Access:** keys, touch, game pad, screen reader: how the resume note and the way back to the start are reached.
5. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk and the mirrored walk;
   - the links and suite time.

   Say which did not finish.
6. **Files** under `~/.cache/claude-scratch-larshansen/o111/`, with the three pictures to look at first.
7. **For Lars:** what only a person can judge.
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
