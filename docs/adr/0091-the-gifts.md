# 0091. The gifts: the ski pole, the shield and the raven's feather each staged as a moment

Decided 2026-12-20 by the order 109 implementer, on the lead's order (`docs/games/orders/109-the-gifts.md`), from the aspect map's G101
(S4.7, peaks; issue #386) and S5 (each control shown when first needed). Amends [0065](0065-the-moments.md) (a moment may now be a gift's,
and a gift's press is swallowed, not kept), [0024](0024-the-shield-is-a-held-stance.md) (his bubble as the shield is given is not shown
after its moment, which said it) and the finish card (order 42, `render/finish.ts`) only in this: its line for the ski pole is not shown
where the moment said it. Within [0039](0039-colour-says-what-a-thing-is.md) (the pad is furniture: its lit button is in the board's
cream), [0040](0040-felt-at-a-glance.md) (the answers are pictures and sounds), [0043](0043-the-game-in-the-hand.md) (the phone's
screen is the game's), [0062](0062-the-score.md) (the theme; the sting is made of its notes),
[0073](0073-the-games-own-letters.md) (the plate is in the game's letters), [0080](0080-room-and-the-raft.md) (the
first script's limit: it is smaller, not larger), [0089](0089-voices.md) and [0090](0090-the-way-in.md), which stand. Before and after:
`apps/viking/tools/review/o109/`.

## Context

The game has three gifts, the moments a player's hands change: the ski pole (the dash) with Holmenkollen's rune, the shield at Bygdøy's
prow, and the raven's feather (the double jump; gold where the mound's bracteate made it gold) outside the mound. None was staged
(`o109/before.md`): the pole was a line among others on the finish card; the shield a fanfare, a ring of gold and a bubble over him
while the level ran on; the feather floated down with a bubble and three high notes, the map running on. A boss's first waking had been
staged since order 83 (a held second, the sound falling away, the headliner's chord, a plate); the gifts, the least staged peaks of all,
had nothing of it.

## Decision

Everything here is the page's (`apps/viking/src/alive/gifts.ts`, a moment in `alive/moments.ts`, wired in feel's file). The rules, every
box, timing and move, the run files and the maze are as they were; the loop gives the game no step while a gift's moment holds, as for a
boss's waking, so nothing that can hurt him moves.

**1. A gift's moment.** The game held 150 steps (two and a half seconds): the music, the bed and the places' sounds fall away (`hushed`,
asked each held step, as an entrance asks it), and at step 12 the gift's sting sounds: the theme's own notes rising, D, A and B (the
Dorian sixth, the theme's "proud lift") and the high D held over the open fifth D and A under it (`gift` in feel's voices), soft, at his
own events' rank; the same for every gift, so it is learned as "you got something". The world under a veil (0.6 of the night's ink); the
thing drawn large in its own warm light (three steps of a disc in whole figure pixels; the golden feather's light gold), from the game's
own figure (`skiPole`, `drawShieldFace`, the kit's `FEATHERS`) scaled by a whole number of art pixels, about a quarter of the room's
height, outlined in ink where it has no edge of its own (the pole's grey shaft against its light), floating a figure pixel up and down,
a glint off its corner on and off. Under it its plate in the game's letters: the name in the cream, a rule, and how to use it in the use
role's cyan (the hints' colour) in the device's words, on as many rows as it needs, the rows as even as they can be. Everything in the
middle of the room between the bar and the pad; on a phone on its side between the pad's controls. On a touch screen the pad's button it
names is lit in the board's cream, a solid rim and a glow (the pad is furniture: none of the roles' colours,
[0039](0039-colour-says-what-a-thing-is.md)), the Dash button shown for it though he has not had the pole before. It comes in over 8
steps and goes over 16 after the hold, while the game runs again (the ski pole's goes at once: the card comes up in its place). The
page's own controls over the stage, the map's Feel, Walk and Help buttons and the help line, are hidden while it shows (`body.gifting`); the
pad stays. A screen reader is told the name and the line (`announce`).

**2. The words.** The names are new, in the voice of the bosses' plates: "Skistaven / The ski pole", "Skjoldet / The shield",
"Ravnefjæra / The raven's feather", "Gullfjæra / The golden feather". How to use each is the game's own line where there is one, held to
it by a test: the pole's the card's (`finishPole`, `finishPoleTouch`; "B or RB" as the game pad's help names them), the shield's his
words as it is given (`SHIELD_WORDS.given`, `givenTouch`), the feather's `featherLine`'s own ("Jump once more in mid-air") with the
control: "Space or up again", "Jump again" (the pad's button), "A again". The device is the help line's (`useDevice`: the last thing he
played with), told feel's file every step.

**3. Where each comes.** The ski pole at Holmenkollen's end, between the rune's flight and the card (`toCard`): the card waits for the
moment, and its line for the pole is dropped where the moment said it (kept where it did not: a stepped page, or a browser that had it
before). The shield at the prow as he takes it (`ev.gift`); his bubble that said the same words is not shown after it (`said`). The
feather as it reaches him outside the mound (`FEATHER_FALL`), after its three notes; his bubble at the mound (`featherLine`) waits while
the feather falls and comes after the moment, whose plate said what it is.

**4. Anyone can pass it.** Any key, a tap, a click or a game pad's button (read in the held steps: the game, which reads the pad each
step, is not stepped) ends it once its first 30 steps (half a second) are over; a press before then waits and ends it then. The press
that ends it does nothing else (amends 0065, whose beat and entrance keep the press for his first step): the input's presses are
cleared as it ends, so it neither jumps nor dashes. A key held through it stays held (a held direction walks on, a held shield stays up),
as a key held through any hold. Reduced motion: the same moment, nothing moving: no fade in or out, no float, the glint still.

**5. Once each per browser** (`viking.gifts` in the browser's storage, the kinds given; once a page where it keeps nothing). A boss is
met once a visit because a visit is when it is met again; a gift is had for good (the pole and the feather once a game, the shield every
visit to Bygdøy until it is cleared), and a second shield taken, a second clear of Holmenkollen after a reset, or a second feather is not
news. Only where the loop holds the game: a stepped page (the tests, the pictures, the walk) stages none and remembers none.

**6. To see one.** `?debug&gift=pole|shield|feather|gold` on a running page: that gift's moment on its own, now, whatever was given
before, and not remembered (`asked` in `gifts.ts`); with `steps=0&film=N`, at the film's first step, a picture N steps in.

## Not chosen

- **The world moving under it.** The rules step every step they are given (0040, 0061); the bosses' wakings hold the loop, and so does a
  gift, mid-level at the prow included: the slinger in the yard does not move while the shield's plate is up.
- **A new drawing of each gift.** The game's own figures read large once outlined; the ski pole's shaft is one pixel wide, and read as a
  pole at every size measured.
- **A hint added for the first use** (item 2). The shield's lesson passage is 4.6 tiles past the prow with its key hint over him; the
  dash's first use is Akerselva's second sign, "The ski pole", 28 tiles from its start on flat dry ground (the curtain that needs it
  is 137 tiles in, and missing it costs no heart); the feather is given on the line map, where a jump costs nothing, and is needed only
  for the bracteates (optional). Nothing was missing (`o109/after.md`, item 2).
- **A sting per gift.** One sting, learned once, is the point.

## Consequences

- The first script is smaller (58,492 to 58,455 bytes gzipped by the app's build): the rune's flight's places moved into feel's file
  (`flightTo`) pay for the two calls the gifts need (the device to feel's `react`, the card through `toCard`). Feel's file grows by
  about 4.0 kB gzipped (115,925 to 119,954 bytes).
- A gift's moment is a third place where presses are swallowed, not kept (with a card's and the pause's): tested (`alive/gifts.test.ts`).
- The order 83 entrance is still not cut short by a game pad's button (only keys, taps and the touch pad's): found here, not changed.
- Undo: every gift, `moments.gift(` in feel's file's `react`, `feather` and `toCard` to `false && moments.gift(`; the card's line,
  `moments.told === "pole" ?` in feel's `card` to `false ?`; the bubbles, `|| moments.said(b.lines)` out of `settle`; the swallowed
  press, `input.endStep?.()` out of `moments.wait`; once per browser, `given(k)` in `moments.gift` to `false`; the controls hidden,
  the `body.gifting` rule out of `styles.css`; the first script's move, `drawFlight` back to its own places (`git show
  f418743:apps/viking/src/main.ts`).
