# Order 92: nothing in the way

Written 14 December 2026 by the lead session, after order 91 (the game's own letters). This order covers the aspect map's P2
(responsiveness and latency: 3.5 of a target 5, weight 3, priority 4.5).

Lars on Silksong: "its reponsiveness in controls (its really godlike here)". Part of that feel is that nothing a player pressed is ever
lost, and order 78 and order 72 already took care of it. This order is about the other part: nothing the game does holds the player
longer than it must, and what is drawn is the newest state, not the last step's. Our player is still held in four places:
- **The shield's raise:** 6 steps standing, and a jump waits until down is let go.
- **The walk through a door:** 44 steps.
- **The arrival from the front page:** 70 steps.
- **The rune's flight to its slot:** 50 steps before the card.

The hero is also drawn blended between the last two steps, so a press shows up to a step late.

## Why

- **G02** (P2.3; impact 2, effort M; #320): there is no written cancel table; the shield's raise holds him, and the door and arrival
  locks run 44 to 70 steps. (A jump cancelling a dash was done by order 78.)
- **G04** (P2.1; impact 1, effort S; #321): the hero is drawn blended between the last two steps (`apps/viking/src/main.ts`,
  `blend(shown, p.body, before, a)`), so a press shows up to one step late.
- G01 (every press buffered) is done (order 78). G03 (touch-to-light on a phone) needs a camera and a phone; item 5 gets the nearest
  number the game can give itself.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and P1, P2 and P3 in `model.md` and `state.md`;
  - ADRs 0003, 0024 (the shield), 0059, 0071, and the records of orders 72 and 78;
  - `apps/viking/tools/review/o72/hand.md`, the table of every place the page holds him, with its numbers. It is the starting point.
- **Then the code:**
  - the viking game's `game/play.ts` (the dash, the kept jump and dash, `held`) and `game/shield.ts` (`step`, `RAISE`, `JUMP_KEPT`);
  - `main.ts`: `frozen`, `ARRIVE_STEPS`, `FLIGHT_STEPS`, `state.flight`, `tryEnter`, `goThrough` and the blend;
  - `game/hand.ts` and `hand.test.ts`;
  - the kit's `scene.ts` (`startThrough`, `stepThrough`, `walkIn`), which is shared with the front page.
- **Branch.** The lead has made `nothing` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o92/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`.
  - ADR 0014 stands.
  - The front page and the maze use the kit's door walk and the classic body. Their pictures (28 of 28) and runs stay byte-identical,
    so every change here is the viking page's, or opt-in in the kit.

## The rules that cannot bend

- **Nothing a player pressed is lost.** Every press order 72's and order 78's tests keep is still kept. `hand.test.ts` stays green, and
  grows.
- **The classic body does not change.** The classic run files and the maze stay byte-identical. Rules for the body go in the snappy
  body only, each as a field of `Feel` (as order 89 did) that the classic body leaves off, each with a `?debug&...=0` switch. Rules for
  the page (door, arrival, flight, drawing) are the viking page's.
- **Every run file set is accounted for.** If the snappy run files or snappy's own routes change, take them again and say which levels
  changed, by how many steps, and why. A route made shorter by a cancel is the point; a route broken is not.
- **No lock is cut to nothing where the eye needs it.** A transition still reads as one: he walks into the door, the scene fades. Cut
  the waiting, not the telling. Each lock's new length gets its reason in the cancel table.
- **The first script** stays under 59,400 bytes gzipped (59,015 now).

## 1. The cancel table, written

In `apps/viking/docs/DESIGN.md`, write one table of every state that holds him or holds a press:
- the dash, the shield coming up, the shield up, sitting on a bench, hurt and knocked back, a stomp's bounce, in a cannon;
- the walk through a door, the arrival, the rune's flight, the card, a respawn, a talk panel.

For each, give:
- what he can do in it;
- what cuts it short, and from which step;
- what a press in it does (kept, taken, or swallowed, and why);
- its length before and after.

Measure each length from the code and a stepped run, not from memory. A test in `game/hand.test.ts` (or a sibling) reads the table's
numbers from the code, so the table cannot drift.

## 2. The shield, a stance he can leave

In the snappy body:
- **A jump** pressed while the shield comes up or is up drops it and jumps at once. Today the jump waits for down to be let go.
- **A dash** pressed then drops it and dashes, if the pole is his.
- **A turn** while it is up brings it round faster than a raise from nothing, or say why not.

The shield still stops what it stops today, from the step it is up. Holding down with no other press is exactly as now. ADR 0024
stands, with an amendment: a stance he can leave by a jump or a dash. Write the rules in `shield.ts`'s header. Test each in the rules'
tests with the snappy body, and the classic body's old behaviour too.

## 3. The page's locks, shorter or skippable

- **The door walk** (44 steps of "enter"): measure press-to-control from a door to the next place's first step of his own, the fetch
  included, at each kind of door (a level's, the map's, the T-bane, the mound). Cut it by at least a third on the viking page:
  - a shorter walk-in and fade, and the next scene fetched as he starts to walk, not after;
  - a press kept across it (order 72 does this already).

  The front page's door walk is unchanged.
- **The arrival from the front page** (70 steps frozen, the helmet and cape): any press of move, jump or dash ends it at once. The
  helmet and cape are put on in that step, with a small flourish, and the press is taken as his first. Left alone, it plays as now.
- **The rune's flight** (50 steps, Slottet's flourish longer): after a short beat (say 12 steps, enough to see the rune leave), a press
  of jump or the card's key takes him to the card at once. The card still holds its first 24 steps against a stray press, as order 72
  made it.
- **A respawn and a card's button to play:** measure both and put them in the table. Shorten only if a step is waiting for nothing.

## 4. The newest state on the screen

The hero is drawn blended between the last two steps. Make what is drawn answer a press on the very next frame, without judder at 60,
90 and 120 Hz. Measure and choose one, and say why:
- draw the newest step plus a forward extrapolation by velocity, clamped so he never shows inside a wall or below the ground;
- draw the newest step with no blend on the frame after a press, and blend otherwise;
- something better you find.

The camera can stay blended; say if it lags him visibly. Hold it by a test: with the page stepped by hand, a press's change (a turn,
the jump's first rise, a dash) shows in the first frame drawn after the step that takes it. A still frame's picture (`?debug&steps=N`)
must not change where nothing moved.

## 5. The press-to-draw number, in "How it ran"

Order 90's "How it ran" card counts frames. Add input-to-draw:
- **The measure:** from the press event's `timeStamp` to the `requestAnimationFrame` time of the frame that first draws its change.
- **What the card shows:** the median and the 95th percentile, per kind of input (key, touch, pad).
- **Privacy:** nothing is stored or sent, as before.

This is the nearest the game can get to G03 without a camera. Say what it does not count (the screen's own scan-out and the touch
digitiser).

## Pictures, and looking at them

These tests are about time, so the pictures are few:
- the shield dropped into a jump: three frames;
- the arrival skipped by a press;
- the rune's flight skipped to its card;
- a door walk before and after, as a strip of frames, phone upright;
- "How it ran" with its new lines, in EN and NB.

Look at each. Does any transition now look like a jump cut?

## Docs, in the same change

- **ADR 0074** (nothing in the way):
  - the cancel table's rules and their reasons;
  - the shield's amendment to 0024;
  - the page's lock lengths, and the drawing rule.

  Add its row in `docs/adr/README.md`, and amend 0024.
- **DESIGN.md:** the cancel table.
- **HANDOVER:** a section for order 92.
- **The handbook:**
  - start-here, roadmap ("In flight" while building), lessons and resources;
  - `for-lars.md`: where to feel each change, the `=0` switches, and "How it ran"'s new lines.
- **`apps/viking/tools/review/o92/`:**
  - `before.md` and `after.md`, with every lock's length before and after, in steps and ms;
  - `aspects.md`, with your scores for P2 (P2.1, P2.3), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - the classic run files and the maze, byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **The snappy sets:** taken again if they change, with every change named.
- **Order 51's walk:** how many frames changed and why (the drawing rule may move him by a pixel).
- **links.ts** passes, and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places.

## If you cannot do all of it

In this order:
1. The cancel table with its test.
2. The shield.
3. The arrival and the rune's flight.
4. The door walk.
5. The newest state drawn.
6. The press-to-draw number.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The cancel table**, as written, with every length before and after.
3. **The drawing rule:** what was chosen, and how it was measured at 60 and 120 Hz.
4. **The measures:** tests, tsc, sizes per chunk, the front page, the run file sets (which changed, and why), the maze, the walk,
   suite time and frame time.
5. **Pictures** under `~/.cache/claude-scratch-larshansen/o92/shots/`, with the first five to look at.
6. **For Lars:** what only a person can judge. Does the shield feel free? Does any skipped moment feel abrupt? Does he notice the
   drawing?
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Confirm nothing of yours is left running.
