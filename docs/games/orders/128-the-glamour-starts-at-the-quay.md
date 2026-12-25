# Order 128: the glamour starts at the quay

Written 24 and 25 December 2026 by the lead session. An independent look at ten sides of the game (24 December, `docs/games/aspects/reassessed-2026-12-24.md`) put
this first of the five changes that would do most for someone who plays the game for the first time on a phone: **they do not meet the premise.**
The game is about a god of mischief who lays loud glam rock over calm Oslo. A new player starts at Langkaia and sees a calm quay. The story is
told on the map after the level, Loki is a poster until all sixteen runes are held, and the wonderful half of the idea, that the neon pigeon
**is** an ordinary pigeon under a spell, is shown only at a level's end.

The level's own plate says it: *Langkaia. The glamour starts at the quay.* This order makes it true. The aspects are **W1** (narrative), **Q1**
(identity) and **S4** (moments), with S5 (the first minute).

## What I saw

Langkaia's opening upright, by day and by night, 45 px lower than a player sees it (`~/.cache/claude-scratch-larshansen/o124/pics/final/iphone/langkaia-day-1.png` to `-3`,
`langkaia-night-1.png`):

- He stands outside the Opera under a lovely sky. At the right edge half a pink billboard says "LOK". That is all of the villain there is.
- Eight seconds later he jumps on a pink and violet pigeon. Nobody has told him, in words or pictures, why it is pink.
- The sheds have thin pink edges and a pink window. They read as a style, not as something done to them.
- What is there to build on: every enemy has a **natural self** already drawn (`natural` in `render/feel.ts`), and `lifted` turns each one back as
  the rune's ring of daylight passes it. Loki has a figure, poses, a chord and a glitter (`render/loki.ts`, the encore). The billboard has tubes.

## What I want to see

**One short show, that he plays through.** He can run from the first step; nothing is held, no box covers the view, no word is new.

1. **Calm first.** The quay as it would be on any day: a grey pigeon, a plain gull, brown sheds, the billboard dark. It is only there for a breath, and
   it must be enjoyed: this is the Oslo he is going to win back.
2. **Loki.** At his first press, or after a second and a half without one, the billboard comes on, tube by tube, and there on top of it, in view upright
   and on its side before he has moved, stands Loki with his back turned. He spins round, strikes his pose, and the one chord rings.
   Upright, only half the billboard is in view at the start: if he does not fit there, find him a stage that is (the sign may not move: it is a level's own scenery).
3. **The glamour runs out from him** as a ring along the quay, the daylight's ring turned round: each thing it passes changes with a small pop: the
   pigeon goes neon, the sheds get their edges, the signs their tubes, a flamingo stands up. Those who see it understand the whole game without a word.
4. **He is gone.** He sees the viking, is delighted, blows a kiss or tips his shades, and leaves in a puff of glitter that hangs for a moment. About five
   seconds from the first tube to the last speck. From then on the level is exactly as it is today.

It should make somebody laugh the first time. Draw it with more care than its five seconds seem to ask for.

**Then twice more in the game, far off:** a glimpse of him in line 1 (Slottet, on the palace balcony, taking the crowd's flags for himself) and one in line 2
(Bjørvika, up in a crane's jib, checking his hair), small, in the background layer, gone the moment he comes near. No sound but a far echo of the chord. If
Langkaia is not finished very well, leave these out.

**The encore stays the only meeting.** Here he does not fight, hurt, speak or come within reach, and he is never close enough to be studied: the hair,
the shades and the shoulders, not the face.

## First: the view stands where it will stand (#451)

Found on 25 December, while order 127 was reviewed. `still()` (`main.ts`) sets the camera and then draws, and the pad is `off` until its first `frame`, which comes with the
drawing. So the camera's first place takes no account of the touch buttons (`padKit.room`), and from the next frame the view eases 45 to 70 px up (upright; 22 on
its side). Two things follow, and the second stands in the middle of this order's five seconds:

- **Every stepped picture of a phone** is taken from where no player looks. Mend it so that a still picture is what a running page shows once it has settled.
- **A visitor's first half second probably slides**, and perhaps each level's start, since the pad is off while a level's file is on its way. Read in the code, not seen: look first
  (`&live=N` from a start with no steps gives the page real frames, and lists how far the camera moved at each). If it is so, the view should stand right from the first frame.

Do this alone, as your first commit, with a test that a still picture and thirty live frames agree. It changes what every upright picture shows, so **your baseline is that commit**: build
it to `o128/base-dist`, and wherever this order says "origin/main's pictures", compare with it. Pictures on a desktop, and the front page's 28, stay byte-identical to origin/main's.
The run files cannot change: the camera is no rule. Say in after.md how far each place moved.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0014, 0050, 0052, 0058, 0065, 0090, 0091,
  0098, 0102 to 0105; HANDOVER's sections for orders 21, 27, 29, 83, 84, 108, 109 and 122 to 127; `docs/games/aspects/reassessed-2026-12-24.md`, change 1.
- **Then the code:** `apps/viking/src/levels/langkaia.ts`, `alive/invasion.ts` (the billboard, the flamingos), `render/feel.ts` (`natural`, `lifted`,
  `daylight`, `stab`, glitter), `render/loki.ts`, `game/loki.ts` (his poses' timing only), `alive/moments.ts` and `alive/gifts.ts` (once per browser, how a debug
  address shows it), `main.ts` (what a first visit does, when the sound may start).
- **Branch.** The lead has made `glamour` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do not delete
  any branch. End each commit message with the `Co-Authored-By:` line Claude Code gives you, with your own model's name.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching. Split a slow check into the part you need now,
    and leave the whole of it for the end.
  - Preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID, never `pkill -f`, or `pgrep -f` plus kill, with a pattern that
    matches your own shell. Remove `/tmp/tmp-*.xpi`. Scratch scripts run with `bun --no-install` and absolute paths.
  - Everything of yours goes under `~/.cache/claude-scratch-larshansen/o128/`; order 126's tools are in `o126/bin/`, order 127's in `o127/bin/`. `o128/main-dist` is
    origin/main's build (the one that is live) and `o128/runs-main/` its 51 run files.
  - A headless picture needs `&steps=<n>` or `auto` in its address, or it is blank.
  - **Never request a file of the live site that does not exist yet** (Cloudflare keeps the wrong answer for hours).
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`; `packages/pixelkit` but for an opt-in the viking page alone asks
  for, with why, first in after.md; the story's words (`game/story.ts`) and every sign; every issue labelled `waits-for-lars`. GitHub is read only for you.
- **Your context is limited.** Keep tool output short. Pictures are the one thing to spend on: this is a small piece of animation, so look at strips.

## The rules that cannot bend

- **Drawing and sound only.** No box, speed, timing, position or rule changes, and no hold: the 51 run files and the maze's ghosts byte-identical. The level's
  clock starts when it does today.
- **He is never fooled.** An enemy that can hurt him has its glammed look and its red outline **before** it can reach him or be reached, however fast he runs: the
  ring is always ahead of him. Hold it with a test over a full run from the first step. If he stops in the middle of it nothing waits for him.
- **When it is shown:** once per browser, the first time Langkaia is entered, as the gifts do. Not after a lost life, not on a second visit. Whoever has cleared
  Langkaia already has it once too, the next time he goes in. `?debug&glamour` shows it on any visit, and every other debug address, tool, route and test sees the level as
  it is today.
- **A second visit is byte-identical** to your baseline at Langkaia in all its hours, and so is every other level but the two with a glimpse, which are identical
  outside it.
- **The way in is not slower.** Loki's drawing comes in a file of its own, asked for after the level's first picture is drawn; the encore's file is not
  fetched. If it has not come in time, the glamour is simply on, as today. The first script grows by at most 150 bytes gzipped; the first frame of
  Langkaia costs no more than 10 ms over origin/main's; no frame of the show is more than 12 ms over its neighbours (`tools/first.ts`).
- **No flashing** (ADR 0098): the tubes come on one after another, the ring is one soft edge, never more than three changes of a large area in a second. With
  reduced motion there is no ring and no spin: the calm quay fades to the glammed one over a second, he stands there, and fades.
- **Colours** (`palette.test.ts`): the ring and the puff are the glamour's pinks and lime, never the red that hurts, the violet that says "now", the yellow of the ledges or
  the cyan of the doors.
- **Sound:** what the encore has (the chord, the glitter), quieter than the pigeon's stomp, in the key of the level's piece, and only if the page may sound. No new tune.
- The limits of ADR 0050 and 0052 on Loki's likeness stand word for word. He is nobody real.
- No image, sound or font file (ADR 0002). Nothing about whose home anything is (ADR 0014).

## Pictures for the hand-back

- The show as a strip of twelve frames, upright and on its side, by day and by night, and with reduced motion.
- The quay calm and glammed side by side, whole width.
- The two glimpses, if they are in. Name the four I should open first.

## Docs, in the same change

- ADR 0106: Loki is seen early, from afar, and met once (amends 0052; what 0050 and 0052 say of his likeness stands).
- `apps/viking/docs/DESIGN.md`: a short section. The handbook: start-here, roadmap ("In flight"), lessons; `HANDOVER.md`: a short section; `for-lars.md`: a section with
  the address and at most three questions, one of them whether the story should now come before Langkaia (his to say, asked before in "The way in").
- `apps/viking/tools/review/o128/`: `before.md` (short), `after.md`, `aspects.md` (W1, Q1, S4, S5 with evidence; the lead moves the scores).

## Measures that must hold

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build.
- The 85 places and the day walk byte-identical to your baseline, both ways up; the front page 28 of 28, `apps/landing` untouched.
- The 51 run files and the maze's ghosts byte-identical. The frame walk passes; the mirrored walk no worse (33 pass, 1 fail, Korketrekkeren).
- Of `links.ts` run only your own new addresses; the lead runs them all. Suite time at most 10 s over origin/main's.

## If you cannot do all of it

**The view's place and Langkaia's five seconds, very good**, are the whole round. Start nothing new when about half your context is used. Write after.md as you go and commit
each step.

## Hand back

1. **The view's place, the show, and each glimpse:** done, partly or not, and why.
2. **The four pictures to open first**, then where the rest are.
3. **What you are proudest of and what still looks weakest.**
4. **The measures**, with what did not finish.
5. **For Lars:** what only a person can judge.
6. **Undo** in one line.
7. **Departures, doubts, and found and not fixed**, one line each, with where.
8. **The branch and commits**, and what of yours is still running, if anything.
