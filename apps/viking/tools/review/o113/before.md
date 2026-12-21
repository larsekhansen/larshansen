# Order 113: before

origin/main 5e90cc0 (order 112 merged), its own build (`~/.cache/claude-scratch-larshansen/o113/main-dist`, first script 58,455 bytes
by GNU gzip), served at `/viking/` on 5186 and pictured by `tools/shots.ts` (`o113/bin/before.sh`): upright as an iPhone (390 x 844,
ratio 3, touch), on its side (844 x 390, the same), a desktop (1280 x 800, a mouse), and the settings card on two small phones on their
side (667 x 375 at 2, 640 x 360 at 3, touch). Each picture is a fresh Firefox profile. The table is read from the code (`main.ts`,
`game/pause.ts`, `alive/setup.ts`, `render/settings.ts`, `render/feel.ts`'s `cardPad`, `render/wayin.ts`, `alive/moments.ts`,
`packages/maze/src/scene.ts`) and checked against the pictures where a picture can show it. A pad is pretended as the tools pretend one:
the page reads `navigator.getGamepads()`, which the tests stand in for; no pad was ever held on this Pi.

## What pauses, scene by scene and hand by hand

"Pauses" means the loop gives the game no step (its clock and every rule stop), the sound is held and the pause card is up; going on is
a press, then a third of a second with the world still (order 85), none while the encore's band plays.

| Scene | Keys | Touch | A pad | The page hidden | The window blurred (desktop) |
|---|---|---|---|---|---|
| A level | Esc or P: the pause card; Esc or P again resumes; R starts again at once, paused or not | the bar's pause button (where the restart stood): the card; the button again, Resume, or a tap on the card off its other buttons resumes | **nothing**: Start (button 9) is not read in a level; the pause card's buttons cannot be reached by a pad (`cardPad` runs in feel's `step`, and the pause gives no steps) | pauses (`visibilitychange`); coming back does not go on | pauses (`blur`); coming back does not go on |
| A boss's arena | as a level (a boss's entrance, a hold, pauses too: `may` does not ask about holds) | as a level | nothing | pauses | pauses |
| The encore | as a level; the band's notes are on the level's clock and the sound is held with it (`sfx.hold`), so the music stops where the game stops; resuming gives no beat while the band plays (ADR 0067) | as a level | nothing | pauses | pauses |
| The line map | **nothing**: Esc and P open nothing (`may` refuses the map) | no pause; the map's Settings control (order 112) opens the settings card | Start opens the settings card (order 112, `padStart`) | nothing held (the map has no clock and nothing at stake) | nothing held |
| The mound (Jernhaugen inside the page) | Esc **leaves the mound** (the maze's own, `packages/maze/src/scene.ts`); P nothing | no pause (on a phone the bar shows the sound there) | nothing (feel's `step` does not run in the mound) | no frames come while hidden, so no steps; on coming back the maze goes on at once, with no press and no card | nothing: the maze's clock runs on |
| The way in's story (first visit, over the map) | any key goes on, Esc passes it (Skip) | a tap goes on; Skip | A or Start goes on, B or Select passes it; **and Start also opens the settings card under the story** (`padStart` runs in the same step: the map is up and no `#finish` card is) | the story waits (its beats are paced by steps) | the same |
| A gift (the game held 150 steps) | Esc or P pause (a hold is no bar to a pause) | the pause button pauses | nothing: Start is not read while the game is held (`wait`, not `step`) | pauses | pauses |
| A level's end (the card after a rune) | no pause (`may` refuses a finished level); any key, a tap or six seconds go to the map | the same | **nothing reaches its one button**: `cardPad` drives only cards of two buttons or more; under reduced motion (no six seconds) a pad player cannot leave the card | not held (nothing at stake) | not held |
| Game over | no pause; Tab, Enter or Space on its buttons (Start again, To the map; help's offer) | its buttons | the cross or the stick left and right, A presses (`cardPad`, after `CARD_GRACE`); up and down do nothing; and **the focus can be moved onto buttons that are not shown** (`#finish-set` and `#finish-ran`, hidden by `styles.css` on every card but the pause's, and "How it ran"'s Copy and Back): `cardPad` drops only buttons with `hidden` set | not held | not held |

## The pause card and the settings card, by each hand

| Card | Keys | Touch | A pad | A screen reader |
|---|---|---|---|---|
| The pause card (Resume, Start again, To the map, Sound, Settings, How it ran) | Resume focused; Tab, Enter, Space; Esc or P resume; R starts again | each button; a tap off them resumes | **none of it** | the card is a `status` region; "Paused" said; each button by its name |
| The settings card, over the pause card or the map | Tab or the arrows move; Enter or Space; Escape goes back from choices to the rows and from the rows out | each row | the cross or the stick **up and down** move (left and right do nothing, though on its side and on a desktop the rows stand three across); A presses; B or Start go back one step (from the language's choices to the rows, from the rows out) | a modal dialog named by its title; each new value said |

The card's line (`#finish-line`) on the pause card says "Esc or P to resume, R to start again." when the keys were played last, nothing
when touch or a pad was (help's words after it when help is on).

## Sizes

- Upright (390 x 844) the pause card is six plates in a column; the settings card five rows (Sound, Language, Motion, Walk, Start over),
  the access line and Back, with room under it.
- On its side (844 x 390) the pause card is one row of six; the settings card three rows across, Back in view.
- **667 x 375 (ratio 2) and 640 x 360 (ratio 3), on their side:** the settings card is two across (three would clip "Language: as the
  device"), three rows of rows, then the access line in three lines; **Back is below the screen's foot** in both, over the map and over
  the pause card: the card scrolls to reach it (#403, item 3).
- Desktop (1280 x 800): the pause card one row; the settings card three across, Back in view.

## Found while measuring

- `render/pad.ts` still lists `finish-walk` among the thumb's controls it words (`walks`), though order 112 took `#finish-walk` out of
  the page (#403, item 8).
- Start on the way in's story opens the settings card under it (above), from reading the code.
- A pad cannot leave a level's end card under reduced motion, and on a Game over can move the focus to buttons not shown (above).

## Pictures

`~/.cache/claude-scratch-larshansen/o113/pics/before/`: `iphone/`, `iphone-side/`, `desk/` (each `pause-level`, `map`, `map-settings`,
`pause-settings`), `667x375/` and `640x360/` (`pause-settings`, `map-settings`); a sheet of each (`sheet-*.png`).
