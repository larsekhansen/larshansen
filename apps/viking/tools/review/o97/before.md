# Order 97: before

The branch `thumbs`, from origin/main f5b6f84 (order 96 merged), the order in bc1daa7. Measured before any change, on origin/main's
code: the pad's rules stepped in Bun from a thumb's path, as `render/pad.test.ts` steps them (`~/.cache/claude-scratch-larshansen/o97/bin/turn.ts`);
the rules of items 3 and 4 stepped in Bun (`bin/presses.ts`); the pictures from origin/main's build (`before-dist`, first script 59,437
bytes gzipped) on the three phones as the tools take them (`tools/shots.ts --phone=`), in `~/.cache/claude-scratch-larshansen/o97/shots/before/`.

## 1. The pad and a thumb that has drifted (#297)

Left and right are read against the move pad's drawn middle (order 87, ADR 0069), with a band of 10 px either side of it where he
stands (`DEAD`). A thumb that went down on the pad's right half, slid out past its right end by the drift, and then back a px at a time:

| Drift past the pad's end | Upright (pad 156 wide): stands after | turns after | On its side (136 wide): stands after | turns after |
|---|---|---|---|---|
| 0 px (at the end) | 68 px | 88 px | 58 px | 78 px |
| 30 px | 98 | 118 | 88 | 108 |
| 60 px | 128 | **148** | 118 | 138 |
| 127 px (128 is the slack's edge, where he stops) | 195 | 215 | 185 | 205 |

The same on the three phones in CSS px. 148 px is the issue's number: about 24 mm on an iPhone, most of the way across the pad.

**The kit's `.pad` rules reach the viking page** (#297, item 2): `chrome.css`'s `.pad`, `.pad button`, `.pad svg`, `.pad .enter` and
the rest are the front page's row of buttons; the viking page's pad inherits `position: fixed`, `touch-action`, `user-select` and the
`[hidden]` rule from them, and overrides the rest (`.pad svg`'s stroked 26 px, `.pad .enter`'s hidden red) in its own styles.

## 2. "Go in" in its button (#318, item 2)

The slot (Go in, Sit, Shield, Duck) is 70 x 66 CSS px on every phone, both ways up. The words are set by `wordFit`: three CSS px a cell
in one line where it fits, else two lines at three, else two px. "Go in" and "Gå inn" do not fit one line at three, so they stand as
two lines at three ("Go" over "in"), 36 and 39 px wide and 63 tall in the letters: the tall stack Lars saw. Shield, Skjold, Duck and Dukk
stand in one line at two px, Sit at three, "Sett deg" in two lines at three. (Pictures: `before/<phone>/door.png`, `before/<phone>-nb/nb-door.png`.)

## 3. A shield tapped in the air (#208)

Stepped: he jumps from still ground, down is held for two steps `k` steps before he lands and let go. On landing the shield does nothing,
with either body, for every `k` (2, 4, 6, 8, 10, 14): the tap is lost. Held as he lands, it comes up (as before, and kept).

## 4. A jump through a dash on moving ground (#202)

Stepped: he stands, dashes, a jump is pressed in the dash's second step; the steps from the dash's end to the jump:

| | Still ground | A raft going across | A raft bobbing |
|---|---|---|---|
| Classic | 1 | 2 | never (he falls through it) |
| Snappy | 1 | 2 | never (he falls through it) |

On a raft going across, `standing` (`play.ts`) knows only the tiles, so the jump is kept into his landing a step later. On a raft that
bobs, the raft moves a whole pixel at a time; when it rose a pixel during the dash, his feet are a pixel inside it as the dash ends,
and he falls through it into the water (with a kept jump or without one).

## 5. A gamepad (#294, G17)

A pad pulled out lets go of what it held since order 87 (`pollPad`, `pixelkit/src/input.test.ts`). The help line's words are chosen
once at load by the pointer (`touch` in `main.ts`): keys on a desktop, the pad's words as notes on a touch screen; there are no words for
a gamepad, and a key pressed on a phone or a gamepad on a desktop changes nothing.

## 6. A mirrored layout (#295, G15)

None: the move pad is always in the bottom left, Jump and Dash in the bottom right.

## 7. The bar on its side under a card (#212)

Pictures on the three phones on their side, a level's end card (`?debug&card`), the pause's How it ran card (`&ran`) and play
(`before/<phone>-side-card/`). Under the level's end card the bar holds the site's links, the runes, the lives, the gold and the sound:
the clock, the hearts and the skilling are gone (`body.touch:not(.playing) .clock, .hearts, .coins { display: none }`, order 85: "The
card says the time and the skilling"). Under the pause's card the bar is as in play (the pause keeps the bar, order 85).
