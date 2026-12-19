# Order 106: a hand when wanted

Written 19 December 2026 by the lead session, after order 105 (the materials, turned). This order covers the aspect map's S3
(challenge, difficulty and failure: 3 of a target 4, weight 3), its gaps G29 (no assists) and G31 (a Game over outside a boss replays
the whole level), and touches X1 (accessibility and options). V2 reached its target with order 105. Of the aspects that rank highest,
A1, Q3 and A3 wait for Lars's ears and hands, and P2, P3, T1 and V4 for a phone in a hand. S3's assists are the largest gap left that a
builder can close and a lead can check without a person.

The game is played on phones by people who came to Lars's site, most of whom do not play platformers. A Game over away from a boss sends
them back to the level's start: 45 to 100 s of play again. Nothing offers a hand. Celeste's assist mode is the model: help that a player
chooses, that changes nothing for anyone who does not, and that is offered without shame.

## Why

- **G29** (#376; S3.4; impact 2, effort M): no assists of any kind: no extra hearts, no slower game, no skip. ADR 0008 (Lars's) keeps three
  hearts, and it stays the default.
- **G31** (#377; S3.3; impact 2, effort S): a Game over outside a boss's fight replays the whole level (`loseLife`, `play.ts`). At a boss it
  goes on from the bench before it (ADR 0017, `againAtBoss`). Changing that for everyone would change every level's difficulty, which
  Lars's rule forbids, so it becomes part of the help.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - S3 and X1 in `docs/games/aspects/model.md` and `state.md`;
  - `apps/viking/docs/DESIGN.md` (hearts, lives, flags, benches, the cancel table);
  - ADRs 0008 (hearts, lives: Lars's), 0016 (both languages), 0017 (Game over at a boss), 0018, 0059 (two bodies; how the Feel switch
    and the times kept by body work), 0065 (the moments: a lost life seen), 0067 (the bar and the cards in the game's own hand), 0080
    (the first script's room), 0081 (the hurt area);
  - issues #238 (the ending remembered per phone) and #286 (the bar's rough edges).
- **Then the code:**
  - `game/play.ts` (`HEARTS`, `LIVES`, `loseLife`, `bossBench`, `againAtBoss`, where a bench fills the hearts), `game/progress.ts`
    (`timeKey`, `PROGRESS_KEY`), `game/card.ts`, `game/i18n.ts`;
  - `levels/kartArt.ts` (`feelControl`, `KART_WORDS`) and `main.ts` (the Feel and Walk buttons, `?debug&hearts=`, the bar's hearts
    `heartsEl`, `shownHud`), `index.html` (`#feel`, `#walk`), `styles.css` (`.hearts`, the map's bar folded on a phone);
  - `render/feel.ts` (`heartsShown`), the rules' tests (`game/rules.test.ts`, `progress.test.ts`, `card.test.ts`), and how the run files
    are played (`game/runfiles.test.ts`, `record.ts`).
- **Branch.** The lead has made `hand` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o106/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), and at desktop size.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`, `packages/pixelkit` (nothing here needs
    the kit; if something does, say why first in after.md).
  - ADR 0014 stands. What help is on stays on the phone (localStorage); nothing is sent.
- **Your context is limited.** The last builders handed back near 320,000 to 350,000 tokens, before their measures finished.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 105's measures chain (`~/.cache/claude-scratch-larshansen/o105/bin/measures105.sh` and what it calls) and start it the
    moment the code is final. Drop its steps that measured materials. **Copy its inputs too, and make each step check that its input
    exists** (order 104's perf step once measured nothing).
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Help is off by default, and with it off nothing changes:** all 51 run files and the maze's ghosts byte-identical; every level's
  difficulty, hearts, lives, flags and benches as they are; the sloppy players' clears with help off the same as origin/main's. Order
  51's walk: frames may differ only where the map's bar shows the new control; say which.
- **ADR 0008 is Lars's.** Three hearts stays the game's rule. Help is a choice the player makes, never made for them, and never on
  without a press. Write in the ADR that Lars may veto it, rename it or change what it does.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,446 now: 54 bytes of room. Find the room the rules need by moving
  something out of the first script, as order 98 did (ADR 0080). Never raise the limit. Words, the control and the card's button belong
  in the map's look or feel's chunk.
- **The bar** keeps every target measured at the phones (order 85's and 102's measures). Nothing on the bar or the map's bar overlaps
  or wraps to a new row where it did not.
- **Both languages** for every new word (ADR 0016; `game/words.test.ts`), seen at 360 wide.
- **The front page:** 28 of 28 identical, `apps/landing` untouched.
- **Cost:** nothing drawn per frame is added.

## 1. Help, a switch (G29)

One switch on the line map, beside Feel (`#feel`), in the game's own letters as Feel is (order 102), off by default, remembered on
the phone with Feel. Propose its words in both languages. It is "Help: off / Help: on" unless you find better; list the other wordings
you weighed in after.md for Lars. The pause card says when help is on. Add `?debug&help` so tests and pictures can turn it on.

## 2. Five hearts with help

With help on, a level starts with five hearts, and a lost life and a bench fill them to five. The bar draws five waffle hearts.
Measure the bar at 360 x 640, 390 x 844 and 412 x 915 upright, at 844 x 390 and 800 x 360 on its side, and at 1280 x 800. If five do not
fit at a width as they are, choose between smaller hearts there and a heart with a count, and say why. The lost-life beat (ADR 0065)
and the hearts breaking and filling (`render/feel.ts`) work with five.

## 3. A Game over goes on from the flag, with help (G31)

With help on, a Game over away from a boss goes on as ADR 0017 does at a boss: from the last flag or bench he reached (or the start, if
none), with full lives and full hearts. The clock runs on, and what he has found stays. Reuse `againAtBoss`'s path, not a copy of it.
With help off, a Game over is as it is.

## 4. Offered when wanted

When a Game over away from a boss happens with help off, the Game over card offers it: a second button beside starting again,
"Go on from the flag, with help" or your better words, that turns help on and goes on as item 3 does. Make it a button of the same kind
and size as the card's other buttons; keys and the gamepad reach it. If there is no room for it at a width, the card says in one line
that help is on the map. Test it in `card.test.ts`.

## 5. Times kept apart

A run made with help on keeps its best time under its own key (`timeKey`'s pattern: "help:snappy:langkaia", or what fits), so it is
never set against a run without help. The map shows a helped time as helped (a small mark, both languages). Reaching the ending with
help counts as reaching it. A test for each.

## 6. Measure it

With the sloppy players (`tools/review/fresh.ts`, as order 72 measured), in every level with the snappy body: clears and hearts lost
per run, with help off and on, with the same seeds. Then say which levels help changes most, and whether any level becomes trivial
(cleared without a heart lost in nearly every run). This is S3's evidence; write it as a table in after.md.

## Pictures, and looking at them

- The map's bar with Help, off and on, at every phone size above, both languages.
- The bar with five hearts, in a level, at every phone size above.
- The Game over card with its new button, upright and on its side, both languages.
- A helped time on the map.
- Look at each one yourself before you hand back. Say which five the lead should look at first.

## Docs, in the same change

- **ADR 0088** (a hand when wanted), amending 0008 and 0017 by adding the help; the default unchanged. Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 106 (how help changes the rules, where it is kept, how to test with it on).
- **`apps/viking/docs/DESIGN.md`:** help in the rules, with hearts and the Game over.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: what to try on his phone and the words to judge.
- **`apps/viking/tools/review/o106/`:**
  - `before.md` (the sloppy players' table with help off, the bar's measures, the pictures' paths) and `after.md`;
  - `aspects.md`, with your score for S3 (S3.3, S3.4) and X1 with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged with help off:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical);
  - `hear.ts --check`;
  - the sloppy players' clears and hearts.
- **Order 51's walk:** say how many frames changed and why.
- **The frame walk** (`frame.test.ts`) passes on every route; the mirrored walk (`MIRROR=1 bun test src/game/frame.test.ts -t "pad
  does not hide"`) is no worse than order 105's (33 pass, 1 fail, Korketrekkeren's known gap).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped; say what moved to make room.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Items 1 and 3 (the switch and the Game over from the flag).
2. Item 5 (times apart: without it, a helped time can beat a real one).
3. Item 2 (five hearts).
4. Item 4 (the card's offer).
5. Item 6 (the measure).

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The words** you chose, in both languages, and the ones you weighed.
3. **The bar and the card:** the measures at every size, with the pictures' paths.
4. **The sloppy players' table**, help off and on.
5. **The measures:**
   - tests, tsc and sizes, and what moved out of the first script;
   - the front page, the run files and the maze;
   - the walk, the frame walk and the mirrored walk;
   - the links and suite time.

   Say which did not finish.
6. **Pictures** under `~/.cache/claude-scratch-larshansen/o106/shots/`, with the first five to look at.
7. **For Lars:** what only a person can judge. Are the words right? Is the offer on the Game over card kind, or does it nag? Is five
   the right number of hearts?
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
