# Order 129: he has dressed the city up

Written 25 December 2026 by the lead session. It is the fifth of the five changes the independent look of 24 December asked for
(`docs/games/aspects/reassessed-2026-12-24.md`), and it stands on order 128: the player has just seen Loki turn a calm quay to neon. **Now he should be able to win
it back, and see that he is doing it.** The aspects are **Q1** (identity), **W2** (the place), **S4** (moments) and **P5** (what answers him).

The look put the closer upright view (its number 4) before this. I take this first because it follows straight from order 128, and because a closer view is nearer to the
question of difficulty that waits for Lars (#448).

## What I saw

The first four levels, standing at twelve of their flags, upright and on its side (`~/.cache/claude-scratch-larshansen/o129/look/up.png`, `side.png`):

- **The city is not under any spell.** The enemies are neon. The town behind them is Oslo on a nice day. At the twelve flags I counted the saunas' pink tubes, one small
  heart on a pole and one poster. Akershus has two small things in 280 columns, Rådhuset two in 228.
- **So there is nothing to win back.** He raises a flag: a thin white pole, a small ring, a tick. It says "saved". It does not say "this street is Oslo again".
- The game's idea, in Lars's words (ADR 0058), is calm, quaint Oslo against the loud glamour. Half of it is on the screen.

## What I want to see

**Loki has dressed the landmarks up as himself.** Not pink tubes round everything: his own things, on Oslo's things. A teased wig on a tower. His shades across two towers.
A feather boa wound round a lamp post. A bench in leopard print. Platform boots on a pier's posts. It is silly at a glance, it needs no word, and it is his
handwriting, because the player has just seen that wig and those shades on the quay.

**At a flag it comes off.** He raises the flag, a ring of daylight runs out from it, and what stands in the stretch behind him is Oslo again:

1. **Each thing comes off in its own way**, in about a second: the wig slides down over one side of the tower and drops into the fjord; the boa unwinds and floats off;
   the shades fall, one arm hanging on for a moment. One small joke each. Drawn as well as Loki was.
2. **Something calm comes back in its place.** The gulls that sat somewhere else settle on the tower. A lamp is a lamp again, warm after dark. A cat lies down on the bench.
3. **It stays so.** Behind the last flag is plain Oslo, and ahead is his. After a lost life, and when a kept run is taken up again (order 111), the stretches behind raised flags are plain at
   once, with no ring. A new visit to the level begins dressed up, as the enemies do today.

**It must be seen from where he stands.** An upright phone shows 216 art px. A thing that comes off outside that is a joke nobody hears. So every piece stands where he has it in view **as
he touches the flag**, upright and on its side, and is already in view for a second or more as he comes toward it.

### Where

- **Langkaia, Akershus and Rådhuset, every flag** (five each). One large piece on a landmark in each level, the best you can think of; the other flags get smaller ones from a kit of about
  six that can be used again. No two neighbouring flags have the same.
- **All sixteen levels:** the pieces that stand there already (`PLACES` in `alive/invasion.ts`: posters, heart signs, flamingos, the mirror ball) follow the same rule, so each needs its
  ordinary self: a poster of the place, a plain town sign or clock, a heron or a garden thing, a crane's hook.
- **Then, if the three levels are finished very well: Slottet**, with order 128's first glimpse in it (#454). Loki is on the palace balcony, far off, waving to the 17 May crowd as if it had
  come for him. At the flag before the palace the ring reaches the balcony, he sees who it is, and he ducks in behind the curtain, the wig last.

If it is too much, do fewer levels, not weaker ones. Langkaia first, whole.

## The rules that cannot bend

- **Drawing and sound only.** No box, speed, timing, position or rule changes. The 51 run files and the maze's ghosts byte-identical.
- **He is never fooled.** An enemy keeps its neon look and its red outline until it is stomped, or the rune's ring reaches it, exactly as today, **also behind a raised flag**: it can still
  hurt him. Only scenery changes back.
- **What he must read stays first.** Every piece stands behind the lane (ADR 0039, 0044), and none within the distance `invasion.test.ts` keeps from a jump. No scenery has a red outline.
  An enemy, a hazard, a ledge's edge and what he takes stand no less than 25 (CIE76) from a piece behind them, and nowhere more than 5 lower than today. Measure it along the three routes, by
  day and after dark, and write the lowest ones down.
- **Colours keep their meaning** (`palette.test.ts`): the glamour's pinks, lime, orange and leopard; never the red that hurts, the violet that says "now", the ledges' yellow, the doors' cyan.
- **It is still Oslo.** At most one large piece and two small ones on an upright screen at a time. The landmark must be known under what it wears.
- **No flashing** (ADR 0098). With reduced motion there is no ring, and nothing falls: the piece fades to its plain self over half a second.
- **After dark** a piece glows only where something of it is a lamp or a tube (ADR 0054; the census of lights holds it).
- **Order 128's show comes first.** On the first visit to Langkaia every new piece asks `ring.calm(x, y)` (`alive/ring.ts`), so the calm quay is calm, and Loki's ring dresses it up.
- **Sound:** the voices there are, quieter than the flag's own, one per flag. No new tune.
- **Words:** none. LOKI on a poster is all the writing there is. The story and the signs are not touched.
- **His likeness** (ADR 0050, 0052): nobody real. No image, sound or font file (ADR 0002). Nothing about whose home anything is (ADR 0014).
- **What it may cost:** the first script at most 100 bytes gzipped more; a frame at most 1.0 ms more, on average, along each of the three routes, upright and on its side; no first sight over
  12 ms (`tools/first.ts`), so make each piece ahead (`soon`, ADR 0103). A level's own pieces live in that level's file; the kit in a file fetched with `feel`.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0014, 0039, 0044, 0050, 0051, 0052, 0054, 0058, 0098, 0103, 0106;
  HANDOVER's sections for orders 27, 48, 49, 111, 119 and 122 to 128; DESIGN.md's "Loki, seen from afar" and "Calm Oslo, loud glamour".
- **Then the code:** `alive/ring.ts`, `alive/quay.ts`, `alive/invasion.ts` and its test, `show/loki.ts` (his wig is drawn there, lock by lock: draw the city's from it), `render/feel.ts`
  (`lift`, `daylight`, what a flag does now), `game/play.ts` (`checkpoints`, read only), `alive/back.ts`, the three levels' files.
- **Look before you draw:** pictures at all fifteen flags, both ways up, and what is in view there. Choose the pieces from those, and put the list in `before.md`.
- **Branch.** The lead has made `dressed` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do not delete any branch. End each
  commit message with the `Co-Authored-By:` line Claude Code gives you, with your own model's name.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching. Split a slow check into the part you need now, and leave the whole of it for the end.
    A measuring script should be done in about a minute.
  - Preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID, never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches your own shell. Remove
    `/tmp/tmp-*.xpi`. Scratch scripts run with `bun --no-install`, and **every path absolute** (`shoot.ts` with a relative folder writes nothing and says 0 of 12).
  - Everything of yours goes under `~/.cache/claude-scratch-larshansen/o129/`; order 128's tools are in `o128/bin/`. `o129/main-dist` is origin/main's build (the one that is live) and
    `o129/runs-main/` its 51 run files.
  - A headless picture needs `&steps=<n>` or `auto` in its address, or it is blank. `x=` is in pixels: column 62 is `x=992`.
  - **Never request a file of the live site that does not exist yet** (Cloudflare keeps the wrong answer for hours).
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`; `packages/pixelkit` but for an opt-in the viking page alone asks for, with why, first
  in after.md; the story's words and every sign; every issue labelled `waits-for-lars`. GitHub is read only for you.
- **Your context is limited.** Keep tool output short. Pictures are the one thing to spend on: every piece on and off, and the second in between as a strip.

## Pictures for the hand-back

- Every flag of the three levels just before and just after it is raised, side by side, upright.
- The three large pieces coming off, each as a strip of eight frames, upright; one of them on its side and one by night.
- One flag with reduced motion. Name the four I should open first.

## Docs, in the same change

- ADR 0107: the glamour lies on the city too, and a flag lifts it (amends 0050, and 0051's "should the glamour touch it: no"). **Add its row to `docs/adr/README.md`.**
- `apps/viking/docs/DESIGN.md`: a short section, with how to dress up a landmark in another level. The handbook: start-here, roadmap ("In flight"), lessons; `HANDOVER.md`: a short section;
  `for-lars.md`: a section with addresses and at most three questions.
- `apps/viking/tools/review/o129/`: `before.md` (short), `after.md`, `aspects.md` (Q1, W2, S4, P5 with evidence; the lead moves the scores).

## Measures that must hold

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build.
- An address under `?debug` (`&undressed`) that switches all of it off. With it, the 85 places are byte-identical to origin/main's, both ways up. Without it, they differ only inside the
  pieces, what comes back in their place, and the ring.
- The front page 28 of 28, `apps/landing` untouched. The 51 run files and the maze's ghosts byte-identical. The frame walk passes; the mirrored walk no worse (33 pass, 1 fail,
  Korketrekkeren).
- Of `links.ts` run only your own new addresses; the lead runs them all. Suite time at most 15 s over origin/main's.

## If you cannot do all of it

**Langkaia's five flags, very good, and the rule for the pieces that stand in every level** are the round's heart; then Akershus, then Rådhuset, then Slottet. Start nothing new when about half
your context is used. Write after.md as you go and commit each step.

## Hand back

1. **Each level, and the rule in all sixteen:** done, partly or not, and why.
2. **The four pictures to open first**, then where the rest are.
3. **What you are proudest of and what still looks weakest.**
4. **The measures**, with what did not finish.
5. **For Lars:** what only a person can judge.
6. **Undo** in one line.
7. **Departures, doubts, and found and not fixed**, one line each, with where.
8. **The branch and commits**, and what of yours is still running, if anything.
