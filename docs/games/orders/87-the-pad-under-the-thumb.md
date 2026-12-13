# Order 87: the pad under the thumb

Written 13 December 2026 by the lead session, after order 86 (depth that lives). This is the aspect map's P1, controls and input, at
2.5 of a target 4 (weight 3, priority 4.5), with the pad's look left over from order 85. Lars put Silksong's controls first among what
he loves: "its reponsiveness in controls (its really godlike here)". Most players will hold a phone, and on a phone the controls are
the touch pad.

## Why

The rules answer a press at once (P2 is 3.5). The pad between the thumb and the rules is where it is lost (`state.md` P1, the red team):
- **G14** (P1.8, impact 3; #292): the move pad is fixed, 156 x 72 CSS px. A finger presses only while it is inside the control it went down
  on (`createThumbs`, `presses()` in `render/pad.ts`), so a left thumb that drifts off the pad at speed lets go, and he stops. There is
  no slack and no floating origin.
- **G16** (P1.1, impact 2; #293): Dash sits left of and above Jump on the same right thumb. To dash then jump, the thumb must lift off Dash
  and come down on Jump. Lifting off Jump while rising also cuts the jump to 0.45.
- **#284:** the pad is the only part of the screen in a phone's hand still in the web's smooth style: round see-through buttons, smooth
  SVG arrows and web words. Order 85 drew the bar and the cards in the game's own hand (ADR 0067).
- **G17** (P1.4, impact 1; #294): a gamepad pulled out mid-hold leaves its held actions stuck until the page loses focus, and the help's
  words are chosen once at load (touch or keys) and never switched when the player changes device.
- **G15** (P1.5, impact 1; #295): no mirror, move or resize for the left-handed.

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (the newest first);
  - `docs/games/aspects/README.md`, and in `model.md` and `state.md`: P1 (all of it, with P1.9 comfort) and P2;
  - ADRs 0043 (the game in the hand: the pad over the picture), 0067 (the bar and the cards in the game's hand), and the ADRs on the pad
    and its words that `docs/adr/README.md` names;
  - DESIGN.md "In the hand" (rule 6: what the pad may cover);
  - orders 21's and 85's parts of `HANDOVER.md` and order 85's hand-back (`apps/viking/tools/review/o85/after.md`);
  - then the code: `render/pad.ts` (`SIZE`, `padLayout`, `createThumbs`, `wireThumbs`, `createPad`) and `pad.test.ts`, the kit's
    `input.ts` (the gamepad poll and the release on blur), `index.html`'s `#pad`, `styles.css`'s pad rules, and `game/frame.test.ts`
    and `game/framewalk.ts` (what the pad covers).
- **Branch.** The lead has made `pad` from origin/main with this order as its first commit. Commit as you go on it. Do not push, do not
  delete any branch.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern
    that matches your own shell's command line. Remove your runs' `/tmp/tmp-*.xpi` files.
  - Keep pictures and working files under `~/.cache/claude-scratch-larshansen/o87/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`).
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands.
- **The front page and the maze:** the front page's 28 pictures stay byte-identical. If you touch the kit's `input.ts` (G17), the
  change must leave the front page and the maze's runs and ghosts as they are.

## The rules that cannot bend

- **The rules do not change.** This order is about the hand, not the game. Every run file and the maze's runs and ghosts stay
  byte-identical. A press reaches the rules in the same step it does now, or sooner, never later.
- **No action is pressed that the thumb did not mean.** Slack must never turn a thumb that left the pad on purpose (to rest, to reach the
  bar) into a held move for long; a slide between buttons must never press Jump by passing over it on the way somewhere else. Say what
  rule you chose and test it.
- **Nothing he needs is covered.** The pad covers nothing he needs (DESIGN.md "In the hand" rule 6; `frame.test.ts`) on the three phones,
  upright and on its side. Targets stay at least 56 CSS px.
- **Every finger is its own.** A second finger never cancels the first; every release path (`pointerup`, `pointercancel`, lost
  capture, blur, a hidden page, a rotation) still clears what it held.

## 1. The move pad holds the thumb (G14)

- **Slack:** a finger that went down on the move pad keeps steering until it lifts, though it drifts off the pad. Left or right is read
  from where the finger is against where it went down, or against the pad's middle: you choose, and say why. Choose a dead zone in the
  middle, so a resting thumb does not walk him.
- **A floating origin** where the thumb lands, inside a zone around the pad, is worth trying. Weigh it against how a player finds the pad
  without looking.
- Test it with synthetic pointers in `pad.test.ts`: a drift of 40, 80 and 120 px off the pad still holds; a lift still releases; the
  dead zone holds nothing; two fingers stay separate.

## 2. Dash, then jump, on one thumb (G16)

Let the right thumb go from Dash to Jump without lifting. A finger that slides from one action button onto another presses the new
one, as many touch platformers do. Decide:
- whether the first stays held;
- how far into the new button the finger must be before it counts;
- whether a slide off Jump while rising cuts the jump, as a lift does now.

Test the slide both ways. Show that it cannot press a button the thumb only grazes on its way somewhere else.

## 3. The pad in the game's own hand (#284)

Draw the pad in the same hand as the bar and the cards of order 85 (ADR 0067):
- pixel frames, pixel arrows and pixel words, at whole device pixels;
- see-through enough that the play shows under it;
- a pressed state that answers the thumb at once (the frame darkens or lights in the same frame as the press);
- the targets as large as now, or larger.

The context slot (Go in, Sit, Shield, Duck) and the words in both languages keep working.

## 4. Smaller things, as time allows

1. **G17:** a gamepad pulled out releases every action it held. The help's words follow the last device used (touch, keys or a pad),
   switched live. This is in the kit's `input.ts`: opt-in or harmless to the front page, which must stay byte-identical.
2. **G15:** a mirrored layout (move pad on the right, Jump and Dash on the left), a switch on the map beside the feel switch,
   remembered.

## Pictures, and looking at them

- **Before and after,** on the three phones (upright and on its side): a level's start with the pad; the pad with each control pressed;
  the context slot in each of its words; the mirrored layout if made.
- **Look at every pair yourself.** Does the pad belong to the game now? Does a pressed button answer clearly? Is the play still seen
  through it?
- **For the lead:** a contact sheet of the pad before and after, and the first five pictures to show Lars.

## Docs, in the same change

- ADR 0069: the pad's slack and slide rules, the floating origin if made, the pad's look, the mirror if made. A note in ADR 0043 and
  ADR 0067. Its row in `docs/adr/README.md`.
- HANDOVER: a section for order 87. DESIGN.md "In the hand": the new rules.
- The handbook: start-here, roadmap ("In flight" while building), lessons, resources, and `for-lars.md` (what to try with his thumbs).
- `apps/viking/tools/review/o87/`: `before.md`, `after.md`, and `aspects.md` with your scores for P1 (P1.1, P1.3, P1.4, P1.5, P1.8,
  P1.9), with evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages and with `REACH=classic`; tsc clean inside each app and from the root; `bun run build` clean.
  Read the pass and fail counts; do not grep for "pass" alone.
- **The first script** under 58,900 bytes gzipped (58,524 now). Give each chunk's growth.
- **Unchanged:** the front page 28 of 28 byte-identical, `apps/landing` untouched; every run file; the maze's runs and ghosts;
  `hear.ts --check`.
- **The frame tests** (what the pad covers) pass on the three phones, upright and on its side.
- **The pad's tests** cover slack, the dead zone, the slide, two fingers and every release path.
- **Order 51's walk:** say how many frames changed and why (the pad's look).
- **links.ts** passes, and every for-lars address comes up as named.
- **The viking suite's time** against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

In this order:
1. The move pad holds the thumb.
2. Dash, then jump, on one thumb.
3. The pad in the game's own hand.
4. The gamepad and the help's words; the mirror.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. Each item: done, partly or not, and why.
2. The pad before and after: each control's target in CSS px on each phone; the slack, the dead zone and the slide's rules in numbers.
3. The measures: tests, tsc, sizes, the front page, run files, maze, walk frames changed, suite time.
4. The contact sheet and pictures under `~/.cache/claude-scratch-larshansen/o87/shots/`, with the first five to look at.
5. What only a person can judge, for Lars on his phone: does the thumb stay on the move pad at speed; does dash-then-jump flow; does the
   pad look like the game's own; does anything press that he did not mean.
6. Every undo in one line.
7. Departures, doubts, and found and not fixed (one line each, with where).
8. The branch and commits. Confirm nothing of yours is left running.
