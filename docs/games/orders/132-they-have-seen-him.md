# Order 132: they have seen him

Written 25 December 2026 by the lead session, after order 131 went live (PR #462). It takes the half of the independent look's third change (`docs/games/aspects/reassessed-2026-12-24.md`: "enemies that notice him") that does not
touch difficulty. The other half, enemies that *do* something new when they see him, waits for Lars (#448). It serves the second promise ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)), and the
first: what he does is answered. **What a player will notice:** the pigeon looks up as he comes, turns its head after him as he jumps over it, and the one beside it jumps when he lands on its friend.
The aspects are **P4** (enemies), **V6** (animation) and **P5** (what answers him).

## What I saw

- About 130 enemies in sixteen levels, in some 35 looks. **Walkers, flyers, jumpers and what stands and burns never read where he is** (`walk` and `fly` in `src/game/enemies.ts`); only throwers do. That is
  a rule, and it stays.
- **But they do not show it either.** A look is two frames still, four moving, and a wind-up for one that throws (`Looks` in `alive/foes.ts`). A rat walks past a viking in full helmet as if the street
  were empty. The bosses, the crowd, the gulls on the masts and the ducks answer him already (`alive/answers.ts`); those who want to hurt him do not.
- The commonest: pigeons (25 or so), rats (17), gulls and crows (some 25 between them), guards (10), foxes (7).

## What I want to see

**Every enemy has seen him, and each shows it in its own way.** Four moments, in this order of worth:

1. **He comes near** (some five or six tiles, and in view): the head comes up and turns to him, and the eyes stay on him. Once, as it first sees him, a start of its own: the pigeon's neck goes long, the
   rat sits up in mid-step, the guard's shades slide down, the fox's ears turn first.
2. **He goes over it or past it:** the head follows, over its back if it must. It walks on the way it was walking, looking the other way. This is the funniest thing here, and it costs nothing.
3. **One beside it is stomped:** it flinches, feathers or fur on end, and hurries its feet for a moment (its legs, not its speed).
4. **It has hit him:** a second of being pleased with itself.

And one rule over them all: **it is a character, not an effect.** No mark over a head, no letters, no light. If a look has nothing worth showing at one of the four, leave it out.

Take the commonest looks first, whole, and look at them at a phone's size, where a head is five pixels: a turned head that cannot be read there is not worth its frames. Then the level by level ones, line 1 before
line 2. What stands and burns (braziers, grills) may flare a little toward him, or not at all.

## The rules that cannot bend

- **No rule changes.** No box, speed, timing, position, clock or throw. The 51 run files and the maze's ghosts byte-identical. What they see is read by the drawing alone.
- **It never looks like a warning, and never hides one** (ADR 0098). A thrower's wind-up, a jumper's crouch and the violet that says "now" are what he reads to live. While any of them is on, nothing of this is
  drawn. No start may look like the beginning of a throw or a leap: show them side by side in the hand-back.
- **It is still the same enemy at a glance** (ADR 0039, 0040): the red outline, the neon, the outline's size to a pixel or two, its feet on the ground where its box is. Nothing reaches outside the box so that he
  thinks he is hit when he is not, or the other way.
- **Nothing flashes** (ADR 0098): a flinch is one start and a settling, not a shiver.
- **Contrast** no lower than today's for any enemy along the routes.
- **Not a crowd act:** with several in view, their starts do not come in the same step.
- **Reduced motion:** the head turns and the eyes follow; no start, no flinch.
- **No new sound**, but for one: the voice an enemy already has may be used once for its start, quietly, at most one in two seconds, and never over a throw's own.
- **What it may cost:** the first script at most 100 bytes gzipped more; a frame at most 0.5 ms more on average along Slottet's route; no first sight over 12 ms (frames made ahead, ADR 0103).
- No image or font file (ADR 0002). Nobody real.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0014, 0039, 0040, 0050, 0051, 0076, 0081, 0098, 0103, 0108; DESIGN.md's sections on the
  enemies' figures.
- **How a figure is made:** `foeFrame` chooses, `drawFoe` draws. The pigeon's head is a part of its own (`PIGEON_HEAD`), so it can turn for a few rows of letters; most others are drawn whole. A flyer's raised wing may stand
  over its box only as far as the stomp rule allows (`above`, order 38): a head that comes up obeys the same rule. Each frame has a glammed self, a natural self and what flies off between them (order 27): make the
  new ones hold in all three.
- **Then the code:** `alive/foes.ts`, `render/looks.ts`, the levels' own `foeLooks`, `game/enemies.ts` (read only), `alive/answers.ts`, `alive/lead.ts` (`dangerOf`, for how near is near), `render/warning.test.ts`, `render/flash.test.ts`.
- **Branch.** The lead has made `noticed` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in orders 129 and 131. Yours goes under `~/.cache/claude-scratch-larshansen/o132/`; `main-dist` and `runs-main` there are the live build and its run files, `bin/` the
  tools (order 131's, with the paths changed; look at each before you trust it). **Measure once, at the end, on the last commit with code in it**, the independent checks side by side: order 131 spent two of its four
  hours measuring again. Every browser batch with `TMPDIR=~/.cache/claude-scratch-larshansen/o132/tmp`.

## Pictures for the hand-back

- **One sheet of every look you changed**, large: as today, seeing him, looking after him, flinching, pleased; and a thrower's wind-up beside its start.
- Three strips of a runner at a phone's size: past a pigeon, over a rat, and a stomp with a neighbour. Name the four I should open first.

## Docs, in the same change

- ADR 0111: what an enemy shows and what it does are two things; what it may show. Its row in `docs/adr/README.md`.
- DESIGN.md: how to give a new look its four moments. `HANDOVER.md`, start-here, roadmap, lessons, and `for-lars.md` with addresses and at most two questions.
- `apps/viking/tools/review/o132/`: `before.md` (short), `after.md`, `aspects.md` (P4, V6, P5).

## Measures

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build. The frame walk; the mirrored walk no worse (33 pass, 1 fail).
- An address under `?debug` (`&unseen`) that switches all of it off. With it, the 85 places are byte-identical to origin/main's, both ways up.
- The front page 28 of 28. The 51 run files and the ghosts byte-identical. Suite time at most 15 s over origin/main's.
- A test that nothing of it is drawn while a wind-up or a crouch is on, and that no frame leaves its box by more than its old frames did.

## If you cannot do all of it

**Pigeon, rat, gull and crow, all four moments, very good.** They are half of all the enemies in the game. Then the guard and the fox, then the rest of line 1. Start nothing new when about half your context is used.

## Hand back

As in order 129: each look, done, partly or not; the four pictures; proudest and weakest; the measures with what is not met; for Lars; undo in one line; departures and found; the branch and commits.
