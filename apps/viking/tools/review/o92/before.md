# Order 92: before

origin/main at 6aa1c2b (order 91 merged), read and run on the Pi before any change. A step is a sixtieth of a second (16.7 ms).
Three kinds of measure: the code's constants; the rules stepped in Bun (`locks.ts` in the scratch folder: `stepPlay` on Langkaia's
ground, both bodies); the page stepped by hand in headless Firefox (`?debug`, `__game.step()`, a press latched for one step, as a tap);
and the door walk clocked in real time in headless Firefox (`clock.ts`: a same-origin frame driven by `__game.frame(performance.now())`
every 16 ms, he is stood at the door, up is pressed, and the clock stops on the first step he is in the next place with control; three
runs a door, the median; once with the scripts answered at once from the Pi, once with every script fetched after the page opened 300 ms
late, as a phone's network might). Headless Firefox on the Pi runs slower than a phone, so the milliseconds are an upper bound; the steps
are the page's own.

## The rules' locks, stepped (classic, snappy)

| Lock | Classic | Snappy | What a press does in it |
|---|---|---|---|
| The dash: press to his own step again | 10 steps | 8 | a jump: kept to the dash's end, made then (11 / 9 steps from the dash's press when pressed on its 2nd step); pressed in its last 3 steps on the ground (`DASH_CANCEL`), ends it and jumps at once; a dash: kept for the body's buffer (6 / 8 steps) |
| Between two dashes (`DASH_REST`) | 24 | 24 | a dash pressed in the rest is kept for the buffer |
| The shield, down pressed to up (`RAISE`) | 6 | 6 | while down is held: left and right turn it (a turn starts the raise again, 6 steps to up the other way), jump and dash are swallowed: a jump pressed is made only if down is let go within 6 steps of it (`JUMP_KEPT`); a dash is lost (a kept dash is not taken while the shield is up) |
| The shield, a jump or a dash pressed at its step 2 or 10, down held | never | never | as above |
| A knock, hit from the side: steps in the air | 22 | 17 | his keys lean on the knock, as in any jump |
| The hold after a hit (`HOLDS.hit`, the loop not stepped) | 4 | 4 | waits, taken on the first step after |
| The hold after a stomp (`HOLDS.stomp`) | 3 | 3 | waits; a jump held makes the bounce the higher (`STOMP` 6 against 4.2) |
| A cannon loaded (`LOAD_STEPS`), then the world's throw | 20 | 20 | nothing: the page holds him (`held`), a press is swallowed |
| A bench: sitting | until a press | until a press | left, right or jump stands him up in that step (the jump made); up does nothing more, dash nothing |
| Respawn after a fall (`putBack`) | 0 | 0 | he stands at the flag in the step he fell; his next step is his own |
| A life lost (`BEAT`, the loop held) | 30, cut from step 8 | 30, cut from 8 | any key or touch cuts it short; the press kept for his first step |
| A boss met (`ENTRANCE`, the loop held) | 60, cut from step 12 | 60, cut from 12 | the same |
| The talk panel | nothing held | nothing held | his keys are his while it speaks |

The snappy body's jump keeper (order 72, `game/hand.ts`): a jump pressed in the last 7 steps of a page's hold (a door's wait, the arrival)
is taken on his first step of his own. The classic body keeps nothing.

## The page's locks

| Lock | Length | A press in it |
|---|---|---|
| The arrival from the front page (`ARRIVE_STEPS`) | 70 steps, 1167 ms | **swallowed**. Stepped: a tap of right at the arrival's step 1 or 20, a dash at 5, a jump at 40: he never moves (held keys walk him from step 71). A jump at step 65 is taken at step 71 (the keeper). |
| The rune's flight (`FLIGHT_STEPS`, or the level's flourish if longer) | 50 steps; with a flourish 120 to 150 (Langkaia 150, 2.5 s) | **swallowed**. Stepped on Langkaia: a tap of nothing, of jump at step 5 or 13, of right or dash at 30: the card comes at step 150 every time. |
| The card after a clear | keys wait `CARD_GRACE` 24 steps; a tap on the game goes to the map at once; on its own after `CARD_AUTO` 360 | a key in the first 24 steps is swallowed (a stray jump from the run) |
| The pause's resume (`RESUME_BEAT`) | 20 steps | the world still; presses wait |
| The door walk (the kit's `walkIn`, `WALK_IN_STEPS`) | 44 steps: drawn to the door's middle (10), the door open as he fades (20), the dark (14); then the next place opens | a jump kept by the keeper (snappy); anything else swallowed |
| The next place opening (`state.mode` "away") | until its files have come; at most 300 steps | the same |

## A door, press to control (the clock)

Steps from the press of up to his first step with control in the next place (the walk, the address's change, the fetch if any, the scene
opening), and the milliseconds that took in headless Firefox on the Pi. The walk alone is 44 steps (733 ms).

| Door | Steps | Press to control, scripts at once | With scripts 300 ms late | What it waits for |
|---|---|---|---|---|
| The map, a station into a level (Langkaia) | 53 | 932 ms (908 to 933) | 942 ms | the walk, then 9 steps to open the place (its file fetched ahead by the map) |
| A level's T-bane to the map (Akershus) | 54 | 945 ms | 936 ms | the same (the map's look fetched as the page starts) |
| The map's mound into the maze | 48 | 929 ms | **1534 ms** (83 steps) | the walk, then the maze's scene, words and rules, not fetched ahead |
| Nordmarka's mound into the maze | 50 to 55 | 1540 ms | **2085 ms** (75 steps) | the same, and the walk itself slower (the level's dark frames are heavy here: 1049 ms for 44 steps) |
| The map's encore stop into the encore | 53 | 1028 ms | 1019 ms | the walk, then 9 steps (fetched ahead once every rune is lit) |

What the order's measure is: press to control at a level's door and the map's, 932 to 945 ms; to cut by a third is to come under
about 620 ms. The front page's door walk (the kit's, 44 steps) is not the viking page's to change.

## Drawing

The hero is drawn `blend(shown, body, before, alpha)`: between the last two steps by how far the clock is into the next. A press taken in a
step shows in the first frame drawn after it only by that fraction (a turn and a pose at once: they are the newest step's). Measured in
item 5's simulation, before any change (`after.md`, "The newest state drawn").

## Sizes

The first script 59,015 bytes (GNU gzip; `index-C_E1Wq_k.js`), feel's file 97.87 kB (vite's count).
