# Order 83, before: a lost life and a boss met, as they were

Written from a build of `origin/main` (38014aa, order 82 merged) with only `?debug&film` added to the debug file (`src/debug.ts`) and
the page's loop split into its step and its drawing so that mode can call them (`tick`, `aim` and `draw` in `main.ts`, the same code
in the same order). Nothing a player sees changes with it; its first script grew by 33 bytes (58,205 to 58,238). The camera measure
is from `origin/main`'s own files.

## How it was looked at

- **The film.** A stepped page (`?debug&steps`) steps the rules alone and puts the camera where it should be at once: it cannot show a
  hold or the camera easing. `?debug&steps=0&film=N&on=<event>` steps the page by the loop's own step instead, a sixtieth of a second
  a step, the camera easing as when the page runs; at the event it begins to draw, and the picture is frame N after it. A run of
  pictures is the same address with N = 0, 2, 4 and so on. Headless Firefox fires no animation frames; this needs none.
- **The sequences.** On a touch screen at 390 x 844 and 844 x 390, pixel ratio 1, by day:
  a life lost to an enemy (Langkaia's quay, one heart, running right into the first one), to the troll, to the serpent (the bot to
  the wake, then the keys); the last life lost (Game over); each boss waking (the troll, the plough, the serpent, Loki). Frames 0 to 50
  after a lost life, 0 to 120 after a wake (the serpent to 210). `~/.cache/claude-scratch-larshansen/o83/shots/before/`, a contact
  sheet a sequence in `sheets/`. At a pixel ratio of 1 an upright 390 x 844 screen is 391 art pixels across (`viewFor`); a phone at
  3 shows 294 and at 2 shows 261. So the upright pictures show about a third more of the level across than a phone does (noticed
  after this page was first written); on its side every ratio shows 423. The camera's share below is measured at the phone's 294.
- **The camera's share.** `o83/bin/fight.ts` walks each boss level's own route (the snappy body's and the classic's) with the page's
  camera as the frame test mirrors it (`game/framewalk.ts`), at 390 x 844 and 844 x 390 with the bar and the touch pad, and counts the
  steps of each fight, from the wake to the boss beaten, on which the boss's whole body is in view, clear of the pad.

The plough's lost life is not pictured: running right after its wake he stops at the terrace's wall and it never reaches him, and no
other key list loses a life to it in reach of the bot. The lost life is the same code whatever takes it.

## A lost life, step by step

The same at both sizes; only how far the camera goes differs.

- **The step he is hit.** The rules take the life and put him back at the flag (or the boss's bench) in that same step (`loseLife`,
  `putBack` in `game/play.ts`). The heart goes, the hurt sound and the lost life's falling three notes play, the music dips under
  for 1.6 s. The burst of sparks and the ring are drawn round him where the rules now have him: at the flag.
- **Steps 1 to 4.** The hit's hold (ADR 0061, four steps): the game stands still and the camera with it, on the place he was hit.
  He is not there; the enemy that hit him is. On the quay the view shows the enemy alone on the quay for four frames.
- **Steps 5 to about 16.** The camera eases from the place he was hit to the flag: a quick pan across the level, a fifth of a
  second (frames 6 to 16 in `lost-enemy`). On the quay it crosses about 300 pixels of art, the Opera's roof, in that time.
- **At the flag.** He flashes red three steps, blinks while he cannot be hurt; the ring closes on him.

So the moment itself is never seen: the picture of him hit is the picture of him already gone. At 844 x 390 the pan is shorter
(the wider view keeps more of the way) but it is the same cut.

**By what took it.** An enemy: as above. The troll: the boss's bench is just before the clearing, so the view hardly moves; he is at
the bench in red at frame 0, the troll gone back to its boulder in the same step (the rules put it to sleep). The serpent: the bench is
on the quay, the view moves a little; the serpent sinks back. A fall into the water or a pit: the splash and the ring, then the same pan.

**The last life.** The Game over card comes up in the same step, over the place he was hit; under the card the camera pans to the flag
(frames 4 to 12 in `over`). He is not seen. The music goes out, the bed goes under.

## Each boss waking

| Boss | Camera at the wake, 390 x 844 | 844 x 390 | Its arena across in view (upright, on its side) | Sounds | Until it can hurt him |
|---|---|---|---|---|---|
| The troll | on him; the troll out of view (384 px to his right) | the same, out of view | 31 %, 47 % | the statue's wake, the headliner's chord and a "!" over it at once; its layer on the piece's next bar | 90 steps of waking (its body hurts then, but it is far off); then it walks |
| The plough | on him on the terrace; the plough out of view | out of view | 0 %, 3 % | the same | 60 steps of waking, then it moves |
| The serpent | on him; the serpent wholly in view | wholly in view | 51 %, 66 % | the same | a ring 90 steps, rising 30, rearing 90: 210 steps before its first ball |
| Loki | on him; Loki out of view | partly in view | 37 %, 49 % | his band's intro (by the level's clock), the "!" and the chord | 90 steps of waking |

At every wake the boss's words come up at once as bubbles over the play (two or three lines), and nothing stops. On the troll's
the bubbles stand over him and the troll is off the screen: the words say it stands up while it cannot be seen
(`wake-troll` frames 0 to 120 at 390 x 844). On the plough's the camera follows him up the steps and the plough comes on from off the
right edge (`wake-plough`). The serpent's is the only one framed: it rises in the middle of the view. Loki's is his band's intro and
his line in the talk panel, his face beside it; his stage is at the view's right edge upright.

## The camera's share of each fight

The share of the fight's steps on which the boss's whole body is in view (clear of the touch pad in brackets), on each body's route.

| Boss | 390 x 844 snappy | 390 x 844 classic | 844 x 390 snappy | 844 x 390 classic |
|---|---|---|---|---|
| The troll | 63 % (63 %) | 62 % (62 %) | 76 % (76 %) | 75 % (75 %) |
| The plough | 44 % (44 %) | 31 % (31 %) | 61 % (39 %) | 49 % (25 %) |
| The serpent | 68 % (68 %) | 69 % (69 %) | 92 % (92 %) | 92 % (92 %) |
| Loki | 87 % (87 %) | 81 % (81 %) | 99 % (99 %) | 99 % (99 %) |

The fights last 1,429, 1,404, 2,480 and 897 steps on the snappy routes (about 24, 23, 41 and 15 seconds). Upright the plough is out of
view more than half its fight: the camera is his, and the plough sweeps the street from off the right edge.

## What this order is for, from these pictures

1. The lost life is a jump cut: he is never seen hit. The pan to the flag is the only thing that says it, and it says it backwards
   (the view leaves the place it happened). G46.
2. Three of the four bosses wake out of view, and the words that announce them stand over nothing. G57, G101.
3. In the fights the camera is his alone: upright, a third to over half of the plough's fight is played against a boss off the screen.
   G25.
