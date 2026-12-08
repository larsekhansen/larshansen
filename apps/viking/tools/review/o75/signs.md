# Order 75, item 1: a sign he outruns

A sign speaks while he stands within 28 px of it (`render` in `main.ts`). At a full run that was 35 steps with the classic body and 28
with the snappy one (0.58 and 0.47 s), too short to read (order 74's walk). Since this order, once a sign has begun to speak its words stay
up, though he runs on, for a time that fits their length: 90 steps (1.5 s) at least, 3.6 steps (60 ms) a character beyond 20, 240 steps
(4 s) at most (`stayOf` and `STAY` in `apps/viking/src/render/say.ts`), counted from the step it began to speak. Where he stands at a
sign, it behaves as before: its words are up while he is there, and if he stays longer than their time they go when he leaves. The words
stay where the sign said them (on the sign, not on him), go at once when their time is up (no bubble fades, now or before; with reduced
motion the same), and give way at once to anything else that speaks: the next sign's words, a boss's words, the shield given, the
encore's talk panel, a door, a card. They also go where they would no longer stand clear where they were said: under the bar, over a
control of the pad, past the screen's foot (`standsClear`); the page never moves them to make room, as it moves a sign's words he stands
at. If he jumps up into them he is drawn in front of them, as in front of every bubble (his frame is drawn on the words' canvas after the
bubble). No word changes; `game/story.ts` is not touched.

The line to undo it: in `apps/viking/src/main.ts`, `render`, the line after the hint,
`bubble = feel?.linger(bubble, spoke, state.steps, ...) ?? bubble;` (and `spoke` beside it). The rest (`lingering` in `render/say.ts`,
`linger` in feel's file) then does nothing.

Where the sign itself scrolls off the screen before its words' time is up (upright, 42 of the 57 signs that speak along the snappy
route; on its side 31), the words stay at the screen's edge on the sign's side, where the kit slides every bubble to keep it on the
screen. Going with the sign would have cut 19 of them under a second and a half upright (the soonest, Korketrekkeren's second, 64 steps
after it began to speak), so they stay their time. Kept up, they stand over what is behind them at that height: other signs' boards, the
sky band, a bird; he is drawn in front of them.

## The census of every route

`~/.cache/claude-scratch-larshansen/o75/bin/census75.ts` (and `sum75.py`, `signs75.py`): every level and the encore along its scripted
route with each body on its own route, every step played by the real rules with feel attached as the page attaches it, the camera as the
page frames it on a phone at 390 x 844 and 844 x 390 (a pixel ratio of 3, the pad up, a step a frame), and every word the page shows on a
touch screen by the page's own choice (a sign he stands at, a boss's line, the shield given, the encore's talk panel, a door, the card),
in English and in Norwegian, with the checkout's `lingering` and the same `standsClear` at each screen (measured in the widest font the
game is seen in here, `render/widest.ts`), each bubble's plates where `settle` puts them. On origin/main's archive (no lingering) and on
the branch:

| Along all routes, both sizes, both languages | origin/main, classic / snappy | branch, classic / snappy |
|---|---|---|
| Steps with two texts at once (a bubble and the talk panel, or two bubbles) | 0 / 0 | 0 / 0 |
| Steps with words under the bar, over a button, off the screen's side or foot | 0 / 0 | 0 / 0 (of the kept words: 0 / 0) |
| Steps the kept words stand behind him (he jumps up into them; he is drawn in front), 390 x 844 and 844 x 390, the two languages summed | none kept | 6,386 and 2,271 / 6,429 and 1,709, of 38,056 / 37,488 steps of kept words |
| Signs whose words were up under 90 steps (1.5 s) at 390 x 844 in English | 57 of 58 / 56 of 58 (all but where the route stands at one) | 3 of 58 / 6 of 58 |

How the kept words went along the snappy route (each sign, at 390 x 844 and at 844 x 390, in English): their time 77, the next sign 12,
the pad 10 (on its side, as a sign low on the screen sinks toward the move pad as he climbs), the bar 5 (on its side, as he drops), a
boss's words 6, a door 2, the card 1, the screen's foot 1; Ekeberg's third sign never speaks (the route passes over it in the air, as
order 74 found). The six under 90 steps upright: Nordmarka's third (the troll wakes, 83), Ekeberg's third (never), Gamle Oslo's third
(the fourth sign at 89) and fourth (the plough, 25), Korketrekkeren's third (the card, 64), Gamlebyen's fourth (the serpent, 70).

## A sign a level, along the snappy route

Each sign by its number along the level, its characters as a touch screen shows them (English / Norwegian), its time by them (steps),
the steps its words showed along the snappy route before (within 28 px, the same in both languages) and after (at each size and
language), and how they went (at 390 x 844 / 844 x 390, in English: `time` their time was up; `next sign`, `boss`, `door`, `card` that
took them; `pad`, `bar`, `foot` where they no longer stood clear).

| Level | Sign | Characters en / nb | Its time en / nb | Before (en and nb) | After 390 x 844 en / nb | After 844 x 390 en / nb | Went (390 / 844, en) |
|---|---|---|---|---|---|---|---|
| Langkaia | 1 | 74 / 54 | 240 / 212 | 26 | 201 / 201 | 201 / 201 | next sign / next sign |
|  | 2 | 66 / 66 | 240 / 240 | 24 | 219 / 219 | 219 / 219 | next sign / next sign |
|  | 3 | 110 / 110 | 240 / 240 | 19 | 240 / 240 | 240 / 240 | time / time |
|  | 4 | 68 / 64 | 240 / 240 | 28 | 240 / 240 | 240 / 240 | time / time |
| Akershus | 1 | 59 / 61 | 230 / 238 | 23 | 230 / 238 | 230 / 238 | time / time |
|  | 2 | 70 / 54 | 240 / 212 | 194 | 240 / 212 | 231 / 212 | time / pad |
|  | 3 | 71 / 73 | 240 / 240 | 21 | 240 / 240 | 192 / 192 | time / pad |
|  | 4 | 57 / 56 | 223 / 220 | 7 | 223 / 220 | 64 / 64 | time / bar |
| Rådhuset | 1 | 58 / 44 | 227 / 176 | 28 | 227 / 176 | 227 / 176 | time / time |
|  | 2 | 85 / 82 | 240 / 240 | 28 | 240 / 240 | 240 / 240 | time / time |
|  | 3 | 44 / 36 | 176 / 148 | 29 | 176 / 148 | 168 / 148 | time / foot |
|  | 4 | 44 / 41 | 176 / 166 | 28 | 176 / 166 | 176 / 166 | time / time |
| Slottet | 1 | 87 / 70 | 240 / 240 | 28 | 240 / 240 | 240 / 240 | time / time |
|  | 2 | 36 / 37 | 148 / 151 | 56 | 148 / 151 | 148 / 151 | time / time |
|  | 3 | 83 / 68 | 240 / 240 | 13 | 240 / 240 | 240 / 240 | time / time |
|  | 4 | 57 / 54 | 223 / 212 | 28 | 223 / 212 | 124 / 124 | time / pad |
| Holmenkollen | 1 | 85 / 80 | 240 / 240 | 28 | 240 / 240 | 240 / 240 | time / time |
|  | 2 | 78 / 76 | 240 / 240 | 15 | 240 / 240 | 184 / 184 | time / bar |
|  | 3 | 56 / 46 | 220 / 184 | 32 | 220 / 184 | 83 / 83 | time / pad |
|  | 4 | 106 / 103 | 240 / 240 | 12 | 240 / 240 | 73 / 73 | time / bar |
| Akerselva | 1 | 96 / 90 | 240 / 240 | 28 | 203 / 203 | 203 / 203 | next sign / next sign |
|  | 2 | 75 / 68 | 240 / 240 | 28 | 240 / 240 | 240 / 240 | time / time |
|  | 3 | 92 / 86 | 240 / 240 | 28 | 240 / 240 | 240 / 240 | time / time |
|  | 4 | 50 / 44 | 198 / 176 | 28 | 198 / 176 | 198 / 176 | time / time |
| Nordmarka | 1 | 105 / 92 | 240 / 240 | 28 | 240 / 240 | 240 / 240 | time / time |
|  | 2 | 53 / 47 | 209 / 187 | 28 | 144 / 144 | 144 / 144 | door / door |
|  | 3 | 99 / 86 | 240 / 240 | 28 | 83 / 83 | 83 / 83 | boss / boss |
| Stortinget | 1 | 93 / 89 | 240 / 240 | 28 | 240 / 240 | 240 / 240 | time / time |
|  | 2 | 91 / 84 | 240 / 240 | 32 | 240 / 240 | 171 / 171 | time / pad |
|  | 3 | 93 / 85 | 240 / 240 | 14 | 240 / 240 | 240 / 240 | time / time |
| Ekeberg | 1 | 80 / 76 | 240 / 240 | 22 | 240 / 240 | 240 / 240 | time / time |
|  | 2 | 79 / 81 | 240 / 240 | 28 | 240 / 240 | 189 / 189 | time / bar |
|  | 3 | 54 / 53 | 212 / 209 | 0 | 0 / 0 | 0 / 0 | - / - |
|  | 4 | 90 / 77 | 240 / 240 | 31 | 240 / 240 | 240 / 240 | time / time |
| Gamle Oslo | 1 | 113 / 84 | 240 / 240 | 28 | 240 / 240 | 172 / 172 | time / pad |
|  | 2 | 105 / 86 | 240 / 240 | 20 | 193 / 193 | 79 / 79 | pad / pad |
|  | 3 | 59 / 60 | 230 / 234 | 27 | 89 / 89 | 89 / 89 | next sign / next sign |
|  | 4 | 65 / 68 | 240 / 240 | 25 | 25 / 25 | 25 / 25 | boss / boss |
| Bygdøy | 1 | 74 / 69 | 240 / 240 | 25 | 240 / 240 | 240 / 240 | time / time |
|  | 2 | 100 / 88 | 240 / 240 | 16 | 240 / 240 | 240 / 240 | time / time |
|  | 3 | 97 / 94 | 240 / 240 | 18 | 240 / 240 | 240 / 240 | time / time |
|  | 4 | 58 / 61 | 227 / 238 | 68 | 237 / 238 | 237 / 238 | time / time |
| Vigelandsparken | 1 | 37 / 41 | 151 / 166 | 31 | 151 / 166 | 151 / 166 | time / time |
|  | 2 | 67 / 64 | 240 / 240 | 28 | 240 / 240 | 240 / 240 | time / time |
|  | 3 | 70 / 56 | 240 / 220 | 28 | 240 / 220 | 93 / 93 | time / pad |
| Korketrekkeren | 1 | 68 / 61 | 240 / 238 | 22 | 240 / 238 | 240 / 238 | time / time |
|  | 2 | 89 / 79 | 240 / 240 | 37 | 240 / 240 | 240 / 240 | time / time |
|  | 3 | 63 / 52 | 240 / 205 | 28 | 64 / 64 | 53 / 53 | card / bar |
| Østensjøvannet | 1 | 69 / 51 | 240 / 202 | 31 | 240 / 202 | 240 / 202 | time / time |
|  | 2 | 56 / 51 | 220 / 202 | 28 | 220 / 202 | 220 / 202 | time / time |
|  | 3 | 64 / 51 | 240 / 202 | 31 | 240 / 202 | 240 / 202 | time / time |
| Bjørvika | 1 | 56 / 51 | 220 / 202 | 28 | 195 / 195 | 195 / 195 | next sign / next sign |
|  | 2 | 44 / 57 | 176 / 223 | 113 | 176 / 223 | 176 / 223 | time / time |
|  | 3 | 59 / 55 | 230 / 216 | 27 | 230 / 216 | 230 / 216 | time / time |
| Gamlebyen | 1 | 73 / 59 | 240 / 230 | 16 | 215 / 215 | 215 / 215 | next sign / next sign |
|  | 2 | 44 / 38 | 176 / 155 | 28 | 176 / 155 | 108 / 108 | time / pad |
|  | 3 | 45 / 52 | 180 / 205 | 32 | 180 / 205 | 180 / 205 | time / time |
|  | 4 | 69 / 57 | 240 / 223 | 28 | 70 / 70 | 70 / 70 | boss / boss |

With the classic body on the classic routes the same table differs only in the steps before (35 at a full run where the snappy body has
28) and in a few that went differently: 3 of 58 signs under 90 steps upright in English after it.

## Pictures

The page as a phone opens it (`?debug&told&touch&level=<id>&auto&steps=<before it>&live=<frames>`: stepped to five steps before the
sign speaks, then that many frames as the page runs them, a sixtieth of a second each, each drawn), from origin/main's build and the
branch's, at 390 x 844 and 844 x 390: Langkaia's first sign (`sign-langkaia-s117-liveNNN`, 0 to 240 frames) and Holmenkollen's second
(`sign-holmenkollen-s429-liveNNN`, which the snappy route passed in 15 steps), in `~/.cache/claude-scratch-larshansen/o75/shots/`
(`signs-main-390x844/`, `signs-branch-390x844/`, and the same at 844 x 390), with the two builds' rows side by side in `shots/sheets/`.
