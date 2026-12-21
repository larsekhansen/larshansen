# 0095. The pause, by every hand: a pad's Start pauses a level and its cross, A and B drive the cards; the line map's pause is the settings card; the mound as it was

Decided 2026-12-21 by the order 113 implementer, on the lead's order (`docs/games/orders/113-pause-by-every-hand.md`), from issues #403
(items 1, 3 and 8) and #200, and the aspect map's P1 and I2. **Amends [0067](0067-the-bar-and-the-pause-in-the-games-hand.md)** (the
pause and its card: a pad's Start and B pause and resume, and a pad drives the card), **[0094](0094-felt-in-the-hand-and-a-place-for-settings.md)**
(the settings card: Start goes on instead of going back a step, the cross's left and right move too, Escape and P open it on the map, it
fits a small phone on its side without scrolling) and [0088](0088-a-hand-when-wanted.md) point 4 (`cardPad`: up and down move too, only
buttons shown, and a card of one button). [0061](0061-heard-and-felt.md)'s rules for the page hidden and the window blurred stand
unchanged. Within [0080](0080-room-and-the-raft.md) (the first script's limit: nothing new in it), [0093](0093-where-you-were.md) (the
kept run comes back under the pause card as before) and [0014](0014-personal-details-discreetly.md). Before and after:
`apps/viking/tools/review/o113/`.

## Context

Silksong pauses on Start everywhere, and its pause menu is driven by the pad alone: the stick or the cross moves, one button chooses,
another backs out. Here a pad could rumble (order 112) but not stop the game: its Start was read only on the line map, where it opened the
settings card, and the pause card's buttons were reachable by keys and touch only, since the pad was read in feel's `step` and the pause
gives no steps. A player on a couch with a pad who had to answer the door lost a heart. On the map and in the mound nothing paused
(#200). On a phone on its side under about 375 px tall the settings card scrolled to reach Back (#403, item 3). `o113/before.md` has the
whole table, scene by scene and hand by hand.

## Decision

**1. Start pauses a level, a boss's arena and the encore, and Start again resumes.** `alive/padpause.ts` (feel's file) reads Start in
feel's `step` and `wait`, after the step's rules, and calls the page's own `pause` (`game/pause.ts`'s, handed to feel's `back` as each
level opens): the same pause as Escape, P and the bar's button, refused where they are refused (a finished level, a door, his arrival,
another card), so the clock, every rule and the sound stop as they do for Escape, and resuming gives order 85's beat. A Start pressed in
the step of a jump comes after that step's rules: the jump is kept. While the game is held (a life's beat, a boss's entrance, a gift)
Start pauses too, as Escape does. In the encore, where the band's notes are scheduled ahead by the level's clock (#201), a pad's pause
is Escape's to the note: the music's bus comes down and the audio context is held (`sfx.hold`), so the notes scheduled ahead wait with
the game's clock and go on in step with it; resuming gives no beat while the band plays (ADR 0067). Not while the way in's story is up (its own Start goes on a beat; before this, Start there also opened
the settings card under the story).

**2. A pad drives the pause card, and every card of the game's.** While the pause card is up and a pad is there, an animation frame of
the file's own reads it (the loop rests at one frame a second while paused; with no pad nothing is read):
- the cross or the stick moves the focus among the card's buttons shown: up or left back, down or right on, stopping at the ends (the
  card is a column upright and a row on its side and on a desktop, so both axes move);
- A presses the button with the focus (Resume, where the card puts it first);
- B or Start resume (B backs out: the pause card's way back is the game); in "How it ran" B is its Back, Start still resumes.

On the settings card over it B is Back, a step at a time, as before, and **Start goes on**: the card closes from any panel and the game
resumes (over the map the card closes). One press of Start paused; one press goes on, wherever in the pause the player stands. Order
112's Start went back a step there, which made two presses of Start pause and resume two different things. The cross's left and right
move the focus on the settings card too (its rows stand three across on its side).

The game's other cards (a Game over, a level's end, a level's file that did not come) keep order 106's rules (after `CARD_GRACE`, A let
go first) with three mends: up and down move as left and right do; only buttons shown are reached (the stylesheet hides Settings and "How
it ran" on every card but the pause's, and "How it ran"'s own Copy and Back, which `cardPad` reached since order 112); and a card of one
button is driven too, so A goes on from a level's end, which under reduced motion (no six seconds) a pad could not leave before.

**3. The card's line names the pad's buttons** where the pad paused or was the last thing played with (order 97's rule for the help
line): "Start or B to resume, the cross and A to choose." / "Start eller B fortsetter, korset og A velger.", help's words after it when
help is on, as after the keys'.

**4. Nothing held carries through.** As the pause comes the page lets go of what is held (as before); as it goes (by any hand) the pad's
state is read into the page's input and let go of (feel's `letGo`: the kit's `pollPad`, then `clear`), so a direction or a button held
through the pause, or the A or B that resumed, must be let go and pressed again to count: order 87's rule for a pulled pad. Start must be
let go before it pauses again. Where the page had not read the hand yet (a kept run brought back under the pause card at load), the first
step after the beat lets go of it all instead.

**5. The line map's pause is the settings card.** There is nothing at stake on the map: no clock, no hearts, nothing that moves by
itself that the player must catch. A second card with Resume, Settings and Sound would be a card to pass to reach the card that already
has the sound and a Back. So the keys, touch and a pad agree on the one card: Escape or P open it (pressed plainly, not on a focused
button, no card up; `mapPauseKey` in `alive/setup.ts`), the map's Settings control for a finger, Start for a pad (order 112). Escape, its
Back, B or Start close it; P too when the map's pause opened it. The page hidden or blurred still holds nothing on the map: nothing would
be lost.

**6. The mound as it was.** The page holds the mound's steps already (the loop calls `maze.step()`; held, the maze's clock, which is
its steps, stops), but a pause like a level's cannot be had there without changing `packages/maze` or the first script:
- Escape in the mound is the maze's own (`packages/maze/src/scene.ts`, `onKey`): it closes the maze's level list if it is open, or
  leaves the mound. A pause by Escape needs the maze to give the host the key first (a `host.escape?(): boolean` asked before its own
  use) or to say whether its list or its card is up (`maze.busy()`), so a pause is never put over them;
- the card's "To the map" must leave as the maze leaves (`leave()`, its card hidden, `left` set): the maze would return it on `Maze`;
- the page's pause (`may`, `cardUp`, "To the map" in `main.ts`) refuses everything but a level; letting it take the mound costs the first
  script about 60 to 100 bytes against 39 of room (moved out first, by ADR 0080's rule);
- the touch pause button is not in the mound's bar (`#mazehud`; the sound has its place on a phone), and Start in the mound is read by
  no step (feel's `step` runs for levels and the map only): the glue (`src/mound.ts`) could read it in a wrapped `step`.

So in the mound Escape still leaves, nothing else pauses, and the page hidden still stops the steps (no frames) and goes on without a
press. What the maze needs is listed above; the page's side is small once the maze offers it.

**7. The settings card fits a small phone on its side.** On its side under 420 px tall and 760 px wide (667 x 375 at a ratio of 2, an
iPhone SE; 640 x 360 at 3) the rows stand three across (two before), each column as wide as its longest row (the longest, "Bevegelse:
som enheten" and "Language: as the device", are 200 CSS px in the game's letters at a ratio of 2, 167 at 3: equal thirds would clip them
at 667), the card 8 px from each side of the screen (16 before) with less board round its words (10, 14 and 12 px; 16, 28 and 18
before), the buttons' sides padded 8 px (20), and the access line 2 px under the rows at a line height of 1.2 (6 px, 1.3): Back is in
view at 667 x 375 and 640 x 360, in both languages, over the map and over the pause card, with Vibration's row shown too. Every target
stays 56 px tall and wider than tall, as the pause card's; the words stay 13 px and over.

**8. The pad's focus is drawn.** A browser draws its focus ring for a focus moved by a script only when the keys moved the last one, so
after a tap or a click a pad's player would not see where the focus stood. While a pad drives a card (it paused, or pressed anything on a
card) the page carries `body.gamepad-hand`, and the focused button of the pause card and the settings card is drawn as the keys' ring is (the
light gold, 3 px); a finger, a mouse or a key takes it away.

**9. Seen by Lars.** `?debug&steps=40&paused&padfocus=N#<level>`: the pause card as a pad player sees it, the line naming the pad's
buttons and the focus on its button `N` (0 Resume, 1 Start again, 2 To the map, 3 the sound, 4 Settings, 5 How it ran);
`&settings&padfocus=N` the settings card over it with the focus on its row `N`. The chosen button is also marked (`data-padfocus`),
since no headless window on the Pi has the focus and `:focus` never draws in its pictures. In `tools/links.ts`, which checks the line and
the focus.

## Held

- `alive/padpause.test.ts`: Start pausing and resuming a level (one press each, Start held not a second press), the clock and the rules
  stopped while paused and the beat after; a jump in the same step as Start kept; a held walk and the A that pressed Resume let go on
  resume; the cross and the stick moving the focus, A pressing, B resuming, "How it ran"'s Back; the settings card over it keeping B to
  itself; the settings card's own reading (the cross, the stick, A, B, Start); Start on the map opening the settings card and not under
  the way in's story; Escape and P on the map; the other cards (grace, only buttons shown, one button); with no pad, the steps the same.
- With nobody pausing: the 51 run files, the maze's ghosts and order 51's walk byte-identical; the front page's 28 pictures (`o113/after.md`).

## Consequences

- No pad has pressed any of this: the Pi has none. The pretended pad of the tests is the standard layout's (A 0, B 1, Start 9, the
  cross 12 to 15); a pad the browser does not map to it may put Start elsewhere.
- The pause card's poll runs an animation frame while paused and a pad is connected (the settings card's does the same while open).
- The first script is unchanged in code; its size moves by a few bytes with the chunks' names, as every order's does.

## Not chosen

- *A small pause card on the map* (Resume, Settings, Sound): a card to pass before the card that already has the sound and a Back.
- *Start going back a step on the settings card* (order 112): one press of Start paused; one press should go on.
- *The mound by the page alone*: see 6.
- *B going back a step on the pause card's "How it ran" and resuming elsewhere*: it is, as its Back button.

## Undo

`alive/padpause.ts` (and its test), its three lines in `render/feel.ts` (`wirePadPause`, `padHand?.step` in `step` and `wait`, `device`
and `pause` kept) and `letGo` with `hands` in `handIntent`; order 106's `cardPad` back from git. The settings card: `onSettings` back to
its own reading in `render/settings.ts` (`goOn` out, Start back to `cancel`), P's line in its `keydown`. The map's keys: the `keydown`
listener and `mapPauseKey` in `alive/setup.ts`. The small screens: the `max-height: 420px` block under `#settings` in `styles.css`. The
ring: the `body.gamepad-hand` rule in `styles.css` and `padShown`, `padFocus` in `alive/padpause.ts`; `padfocus` in `debug.ts` and
`tools/links.ts`.
