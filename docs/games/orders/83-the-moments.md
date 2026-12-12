# Order 83: the moments (a lost life seen, the bosses' entrances staged)

Written 12 December 2026 by the lead session, after order 82 (a colour script). The aspect map's rounds A to C are done. This is the
first of what its README lists next, "After these, in priority order": the hero's death animation (G46), then boss arenas framed and
staged (G25, G57, G101).

## Why

Lars, 11 December, on Silksong: its controls feel "godlike", its art and parallax too, and it is polished; ours "really doesnt feel
polished". Polish shows most in a game's moments: the instant a life is lost, and the first time a boss is met. In both, ours does
almost nothing:

- **A lost life is not seen.** When his last heart goes, the rules put him back at the flag in the same step (`loseLife` and `putBack`
  in `game/play.ts`). The page then draws a ring closing on him there (`render/feel.ts`). There is no blow, no fall and no beat between,
  so the player sees a jump cut. `state.md` V6.1: "no death animation". Silksong gives every death a beat: a strike, a held frame, a
  burst, a fade, and only then the bench.
- **A boss is met like any enemy.** The troll in Nordmarka, the snow plough in Gamle Oslo and the serpent in Gamlebyen wake with the
  "!" (order 22), the headliner sting (order 27) and their words in a bubble. Since order 80 each also has a music layer. But nothing
  stops, the camera does not frame the arena, there is no silence before the sting and no name on the screen (`state.md` P4.6, P6.4,
  S4.7). Silksong stops for a boss: the camera settles on the arena, the sound falls away, and the name comes up in large type.

The gaps, as GitHub issues labelled `aspects`:
- G46, no death or lost-life animation (#259);
- G25, no framing for boss arenas (#260);
- G57, boss fights look and sound like the level (#261);
- G101, peaks never staged with the camera, silence or a name (#262).

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (the newest first);
  - `docs/games/aspects/README.md`, and in `model.md` and `state.md`: V6 (V6.1), P6 (P6.4), P4 (P4.6) and S4 (S4.7);
  - ADR 0061 (heard and felt: the hold after a stomp or a hit, the page letting steps pass without stepping the game), ADR 0040
    (felt at a glance: the still answers with reduced motion), ADR 0050 (the bosses as headliners), ADR 0052 (the encore), ADR 0062 (the score: the bosses' layers and the
    duck) and ADR 0019 (the upright view);
  - order 82's hand-back (`apps/viking/tools/review/o82/after.md`);
  - then the code: `loseLife`, `putBack` and `bossBench` in `game/play.ts`; the hold in `main.ts` (`stopped`, `holding`,
    `feel.stop()`); `camera()` in `main.ts` and the kit's `camera.ts`; how the bosses wake (`game/troll.ts`, `plough.ts`,
    `serpent.ts`, `loki.ts`; `ev.troll === "wake"` and `ev.boss === "wake"` in `render/feel.ts`); the "!" and the headliner sting in
    `render/feel.ts`; the music's `woke` in `game/score/`.
- **Branch.** `git fetch origin`; `git checkout --no-track -b moments origin/main`. The first commit is this order, as
  `docs/games/orders/83-the-moments.md`. Commit as you go. Do not push, do not delete any branch.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189. Kill your own headless Firefox by PID and remove its `/tmp/tmp-*.xpi` files.
  - Keep pictures and working files under `~/.cache/claude-scratch-larshansen/o83/`.
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands.
- **The front page** shares the kit (his sheet, the camera, the loop): its 28 pictures stay byte-identical. Anything new in the kit is
  opt-in for the viking page.

## The rule that cannot bend: the rules do not change

Everything in this order is the page's: what is drawn, what is heard, where the camera looks, and steps the page holds without
stepping the game (ADR 0061's hold). **The rules do not change.** No box, timing, body number, put-back place or boss move changes, and
the game is stepped exactly as before, so every run file and the maze stay byte-identical. If a moment cannot be staged without a
change to the rules, stop and write down why instead.

Three more:
- **A press is never lost.** Every hold keeps the presses made during it, as ADR 0061's hold does, and any key or touch cuts a moment
  short: the death's beat, the boss's entrance and its name. Holding a direction through a hold must not throw him off a ledge on the
  first step after it. Test that.
- **Reduced motion.** With reduced motion: no shake and no flying parts, a short still beat, a fade, the name without motion. Nothing
  blinks.
- **Not at the encore's beat.** The encore's band is scheduled by the level's clock and cannot be held (ADR 0061 and `game/tune.ts`).
  Loki's entrance is his song: stage him only where the clock allows (before the band starts, or with the music, not against it), or
  leave him as he is and say why.

## Look first

Write `apps/viking/tools/review/o83/before.md` before changing anything:

- **A lost life, step by step.** Stepped pictures, both sizes (390 x 844 and 844 x 390), of the last heart going and the steps after
  it: one by an enemy, one by a boss, the last life (game over). What does a player see?
- **Each boss's waking, step by step:** the troll, the plough, the serpent and Loki. Where is the camera? Is the boss in view, and how
  much of its arena, upright and on its side? What sounds and when? How long until it can hurt him?
- **The camera in each fight.** For each boss, the share of the fight's steps in which the boss is wholly in view, by the bot's run or
  the run files, both sizes.

## 1. A lost life seen (G46)

When his last heart goes, the page shows it before he is put back:

- **A beat of 20 to 30 steps**, held by the page, from the blow to the put-back. Ideas, not orders:
  - the step he was hit held whole for a moment, the colours flashed;
  - he is knocked up and back, his helmet flies off and spins, and he falls flat, or he sits down dazed;
  - the view darkens or fades toward where he will be put back, and he comes back there with the ring that is drawn now.
- **His frames are per-pixel frames in his sheet**, drawn by the game's own methods (`PLAN.md` §3 and the drawing ADRs). The sheet is in
  the kit: new frames are opt-in, and the front page and the maze are unchanged.
- **Where he fell.** The rules have already put him back. The page draws the beat where he was the step before (the page will need to keep that; `debug.ts`
  already notes it for its own use), then moves the camera to the flag: a cut under the fade, or a quick move.
- **The last life.** The beat plays, then the "over" card as now.
- **The sound.** The `lifeLost` voice exists. The music fades instead of cutting (round B, G13, ADR 0062); time the voice and the fade to the beat. Do not add a
  new sound unless the beat is silent without it.
- **A pit fall** costs a heart, not a life: leave it as it is, or give it a beat of a few steps only. Say which, and why.
- **Cut short by any press**, after a few steps at least, so a player who dies often can skip it.

## 2. The bosses' arenas framed (G25)

A camera zone, as data in a level's file: a rectangle and how the camera leads in it. While he is in a boss's zone and the boss is
awake, the camera keeps the arena framed instead of following him alone:

- **On its side:** the whole arena in view where it fits; otherwise him and the boss both in view, with the boss's tells readable.
- **Upright:** him and the boss in one view wherever the arena allows; the bar and the pad cover none of the boss's tells.
- **In and out:** the camera eases in over a few tenths of a second and out after the boss is beaten. It never snaps.
- **For the troll, the plough and the serpent;** the encore's stage only if it helps.
- **The zone is the page's.** The kit's camera is shared with the front page: add an opt-in, or do it in the viking page.
- **Measure it:** the share of the fight's steps with the boss wholly in view, before and after, both sizes.

## 3. The entrances staged (G57, G101)

The first time a boss wakes in a visit to its level:

1. **A held beat of about a second** (the page's hold). The camera settles on the arena (item 2).
2. **The sound falls away**: the level's music and its place sound drop to silence for a moment. Then the headliner sting, and the
   boss's music layer comes in (order 80) on its next bar as now.
3. **Its name on a plate**: a name in large type with a short line under it, in both languages, in the game's own type and colours
   (the calm Oslo hand for the plate, the boss's glamour in its line, ADR 0058). Ideas: "Trollet / Nordmarkas headliner", "Brøytebilen
   / Gamle Oslos siste hinder". Words are new, so they go through the words test (`game/words.test.ts`): they wrap, fit every phone
   size, both languages, and stand clear of the bar and the pad.
4. **Then the fight**, with its words in a bubble as now, or folded into the plate if both together are too much. Say which.

After a lost life the boss wakes again: no plate, no hold, at most the camera easing in. Loki at the encore: see "Not at the encore's
beat" above.

## Pictures, and looking at them

- **Before and after:** each moment, stepped, both sizes. A lost life by an enemy and by each boss; each boss's entrance from his
  first step into its zone to the first moment it can hurt him.
- **Look at every one yourself.** Is it clear what happened? Is he found at once after the put-back? Is the boss's name read before
  the fight starts? Does nothing cover him or the boss's tells?
- **For the lead:** a contact sheet of each sequence, and the first five pictures to show Lars.

## Docs, in the same change

- ADR 0065, "The moments": the death's beat and the boss's entrance as the page's holds; camera zones; the name plates; ADR 0061
  amended if the hold's rules change. Its row in `docs/adr/README.md`.
- HANDOVER: a section for order 83.
- DESIGN.md: how a life is lost and how a boss is met.
- The handbook: start-here, roadmap ("In flight" while building), lessons, and `for-lars.md` (what to try on a phone).
- `apps/viking/tools/review/o83/`: `before.md`, `after.md`, and `aspects.md` with your scores for V6 (V6.1), P6 (P6.4), P4 (P4.6) and S4
  (S4.7), with evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages and with `REACH=classic`; tsc clean inside each app and from the root; `bun run build` clean.
- **The first script** under 58,700 bytes (58,205 now). Give each chunk's growth; new frames and plates belong in a chunk, not the
  first script.
- **Unchanged:** the front page 28 of 28 byte-identical, `apps/landing` untouched; every run file; the maze's runs and ghosts;
  `hear.ts --check`.
- **Order 51's walk** may change where the camera now frames an arena: say how many frames and why. Nothing it held about reading (what
  lies over a target) gets worse; the census holds.
- **A press kept:** a test that a jump or a direction pressed during each new hold is kept, and that any press cuts a moment short.
- **The heaviest frame** of each level within 5 % of order 82's.
- **The viking suite's time** against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

In this order:
1. A lost life seen (G46).
2. The troll's entrance staged, with its arena framed.
3. The plough's and the serpent's.
4. Camera zones through each whole fight.
5. Loki.

Docs for what was done are never skipped.

## Hand back

1. Each item: done, partly or not, and why.
2. Per boss, a line each: the share of the fight with it wholly in view before and after, both sizes; the entrance's length; its plate's
   words.
3. The measures: tests, tsc, sizes, the front page, run files, maze, walk frames changed, suite time.
4. The contact sheets and pictures under `~/.cache/claude-scratch-larshansen/o83/shots/`, with the first five to look at.
5. What only a person can judge, for Lars on his phone: does a lost life feel like a beat or a delay; does each boss feel like an
   event; does the camera's framing ever lose him.
6. Every undo in one line.
7. Departures, doubts, and found and not fixed (one line each, with where).
8. The branch and commits. Confirm nothing of yours is left running.
