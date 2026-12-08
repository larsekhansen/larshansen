# Order 76, item 1: them, moving (before)

Looked at on origin/main (ce5a2c8, order 75 merged), before anything of order 76 was changed. Order 73 gave him his poses for the snappy
body's pace; orders 38 and 39 marked every other figure standing still on a table. This file marks how the enemies and the bosses move:
their cycles, their turns, their tells, how each goes when he stomps it, beside a man who is now a quarter faster.

## How it was looked at

- **Strips, a step or a frame a cell at three and four times** (`~/.cache/claude-scratch-larshansen/o76/bin/motion.ts`, with `lib.ts`):
  every enemy look in the first level it is met in (a look drawn as another, `drawAs`, its own: the balloon cart, the hare, the bicycle,
  the forklift), the level played by the real rules (`stepPlay`) with the snappy body and feel's answers attached as the page attaches
  them (`before`, `react`, `step`), each step's drawing recorded as the page draws it: outlined in the warning red or the calm pale, in its
  level's lean; beaten, feel's broken glamour (`beaten`); natural, feel's `lifted`. Him beside it as feel's `pose` draws him. Rows: its
  move cycle as it goes in play (each frame with the steps it is held), its idle, a step a cell round its first turn, a thrower's
  wind-up and throw and a jumper's water and leap, a statue going to stone, its natural self going, a stomp (him dropped onto it, a step a
  cell from two before to nine after, then every four steps to its end) and its hit on him (run into it, or stood in a throw's way).
  `strips/before/<look>.json`, `.txt` (a line a step) and `.png`; the montages in `shots/overview-before/` (`moves-1` to `-4`: the cycle,
  the idle, the turn and the tell of every look; `stomp-1` to `-3`: every stomp's first seven steps).
- **The bosses** (`bin/bosses.ts`): each fight played by its level's scripted route with the snappy body, the boss drawn by its own art
  each step: every change of its drawing in order with its phase and the steps held, and a step a cell round each event of the fight
  (wake, wind-up, slam, charge, hit, dud, beaten). `strips/before/boss-<name>.png`.
- **In place at 390 x 844** (`bin/places76.ts`, `bin/shoot.ts`, origin/main's build served on 5184): every look in its first level with
  him running at it from 72 px off with the snappy body (glammed and `&natural`); the frames drawn after the step he stomps it and one and
  three steps on (the stomp found by playing the rules: a wait, a run, a jump of some length; 26 looks; a flyer or a thrower high up, and
  what is spiky, not found or not stompable); the frames after a walker's or flyer's facing changes and one and three on (37 looks):
  `shots/inplace-before/` (242 pictures, the addresses in `work/places.tsv`).
- **Along the routes** (`bin/seen.ts`): every level's scripted route with the snappy body, its own where it has one: how often a look's
  facing changes within 200 px of him (303 turns in all) and how often he stomps it (65 stomps). The routes lose no heart, so nothing hit
  him along them.
- **Item 3's measures** (`strips/item3-before.tsv`): on the step he stomps it, how far his feet are from the top of its drawn body,
  whether it is outlined from a step before to three after and how many of its pixels are solid; on the step it hurts him, how far apart
  the two drawings are and whether a thrown thing is drawn.

The mound's raven was looked at on its sheet (`figures/maze-raven.png`) and in the order 64 and 69 walks' pictures: the maze is not
touched by this order (its runs must stay as they are). Langkaia's cabin gulls, the fieldfares and every bird that answers him are not
enemies and were not looked at.

## Three questions, a mark each

Order 51's marks, for motion only: **1** holds, **2** holds with a weakness, **3** does not read.

- **Moves**: does it move as the creature or the machine it is (weight, a foot that holds, a wing that beats, a head that leads), and is its
  idle alive.
- **Facing and tell**: can its facing and its tell be read in the time the snappy body gives (2.0 px a step at a full run; a thrower's
  wind-up is 60 steps, 120 px of his run; a jumper's water 60 steps).
- **Out**: does it go out as itself when beaten.

## What every enemy shares (seen in every strip)

- **The turn.** Every enemy turns in a step: a walker at its range's end (it stands a step and is mirrored), a flyer at its range's end, a
  thrower as he passes it (it faces him every step), a swan or a statue toward him. Mirrored from one step to the next, no pose between.
  Along the snappy routes 303 such turns within 200 px of him (the gull 58, the crow 43, the rat 28, the pigeon 23, the crab 21). Only the
  umbrella has a turn of its own (it blows inside out). At the snappy pace he closes 2 px a step; a facing that jumps between two steps is
  read late or not at all (2 for every side-on look). Face-on looks (the owl, the bat, the crab, the fortress guard, the trolley, the
  forklift) mirror into themselves: nothing to read (1).
- **The stomp.** On the step he lands and the next (`DEATH.fold`, two steps), its glammed shape a pixel up, flashed pale (mixed 0.55 with
  white), drawn with **no outline**; from the third step its natural self in the calm outline, hopping, then leaving its way. Measured:
  on the hit's two steps a third of the solid pixels it had a step before (the pigeon 126, then 44 and 48; the gull 154, then 45 and 49;
  the hot-dog cart 418, then 148 and 152) and no outline (`outlined -1..+3: y n n y y` for every stompable look). In place at 390 x 844 it
  is a pale smudge the size of its body without its rim, on Langkaia's quay and Holmenkollen's snow nearly the ground's own colour: it reads
  as gone two steps early, then back as its natural self. And every kind goes out alike: a bird is not flattened, a machine not dented. 2
  for every stompable look (a person sees the break; the first two steps are a ghost); the bosses have their own (1).
- **His feet on it.** On the stomp's step his feet are 1 to 3 px into the flashed shape (it was drawn a pixel up): no air between them.
- **Its hit on him.** A walker or a flyer touches him (the drawings 0 to 3 px apart on the hurt step, the penguin 3). **A thrown thing that
  hits him is taken away by the rules on the step it hits** (`play.ts`), so the frame of the hit, which the page holds four steps (ADR
  0040), shows him hurt by nothing: on the hurt step the nearest drawing to him is its thrower, 37 to 42 px off (the gull with chips, the
  kid, the squirrel, the slinger, the ring-throwers, the nesting gull, the riveter); a step before, the snowball or the bolt was drawn
  touching him. 3: the enemy's own drawing goes a frame early.
- **Idles.** A walker never stands in play (it patrols); a thrower breathes, two frames a second; a flyer beats on its own clock; a fire
  flickers, ants crawl. Alive enough everywhere (1).
- **Cycles.** Walkers by the distance they cover, three pixels a frame, so their feet hold; flyers by their clock; wheels by the distance
  they roll; the snappy body changes none of it (the world is not retuned). 1 everywhere but where said.

## The table

Met in: the levels (first one first). Marks: moves / facing and tell / out, then the look's mark (its worst), and why.

| Figure | Met in | Moves (in play) | Facing and tell | Out | Marks | Mark |
|---|---|---|---|---|---|---|
| pigeon | Langkaia, Rådhuset, Slottet, Stortinget, Bygdøy, Vigelandsparken, Bjørvika | walks, its head nodding as a foot lands, 4 frames by distance | turns in a step (23 seen on the routes) | the ghost, then flies off (17 stomps on the routes, the most) | 1 / 2 / 2 | **2** |
| gull (on the wing) | Langkaia, Rådhuset, Slottet, Akerselva, Bygdøy | beats through four shapes (order 38) | turns in a step at its range's end (58 seen, the most) | the ghost, flies off | 1 / 2 / 2 | **2** |
| rat | Langkaia, Akershus, Akerselva, Stortinget, Bygdøy, Bjørvika, Gamlebyen | runs, its tail trailing | turns in a step (28) | the ghost, runs off | 1 / 2 / 2 | **2** |
| crow | Akershus and six more | beats as the gull | turns in a step (43) | the ghost, flies off | 1 / 2 / 2 | **2** |
| fortress guard | Akershus | marches, face on | face on: a mirror changes nothing | the ghost, walks off shaking his head (7 stomps) | 1 / 1 / 2 | **2** |
| brazier | Akershus | flames on its clock | still | spiky: never stomped | 1 / 1 / - | **1** |
| gull with chips | Rådhuset | stands, looks down; rears to throw | snaps to face him as he passes; wind-up 60 steps | the ghost; its chip vanishes the step it hits him | 1 / 2 / 2 (its throw 3) | **3** |
| e-scooter | Rådhuset, Stortinget | rolls, its wheels turning by distance | turns in a step | the ghost; a machine, not dented | 1 / 2 / 2 | **2** |
| balloon cart (a pigeon's box) | Slottet | rolls, its balloons bobbing | turns in a step (8) | the ghost, rolls off | 1 / 2 / 2 | **2** |
| hot-dog cart | Slottet | rolls, wheels turning | turns in a step | the ghost (418 px to 148) | 1 / 2 / 2 | **2** |
| kid | Holmenkollen, Gamle Oslo, Korketrekkeren | breathes; raises the snowball, throws | snaps to him; wind-up 60 steps | the ghost on white snow; its snowball vanishes the step it hits him | 1 / 2 / 2 (its throw 3) | **3** |
| fox | Holmenkollen, Nordmarka, Gamle Oslo, Korketrekkeren | trots, its tail up and down | turns in a step (12) | the ghost on snow, runs off | 1 / 2 / 2 | **2** |
| grill | Holmenkollen, Akerselva | flames | still | spiky | 1 / 1 / - | **1** |
| mountain hare (a hedgehog's box) | Holmenkollen | hops | turns in a step | spiky | 1 / 2 / - | **2** |
| salmon | Akerselva | leaps, turns over at the top | its water swells and breaks 60 steps (orders 38, 39) | the ghost, dives | 1 / 1 / 2 | **2** |
| mallard | Akerselva, Østensjøvannet | waddles | turns in a step | the ghost, runs off | 1 / 2 / 2 | **2** |
| wasp | Akerselva, Ekeberg | beats on its clock | turns in a step (11) | the ghost, flies off | 1 / 2 / 2 | **2** |
| hedgehog | Akerselva, Nordmarka, Ekeberg, Holmenkollen | walks | turns in a step | spiky | 1 / 2 / - | **2** |
| owl | Nordmarka, Gamle Oslo, Korketrekkeren, Gamlebyen | four wing shapes, face on | face on | the ghost, flies off | 1 / 1 / 2 | **2** |
| squirrel | Nordmarka, Ekeberg | breathes, nibbles; raises the cone | snaps to him; wind-up 60 steps | the ghost; its cone vanishes the step it hits | 1 / 2 / 2 (its throw 3) | **3** |
| bat | Nordmarka | beats, face on | face on | the ghost | 1 / 1 / 2 | **2** |
| anthill | Nordmarka | ants | still | spiky | 1 / 1 / - | **1** |
| pigeon in flight | Stortinget | beats (order 38) | turns in a step | the ghost | 1 / 2 / 2 | **2** |
| shopping trolley | Stortinget | rolls, face on | face on | the ghost; not dented | 1 / 1 / 2 | **2** |
| track rat | Stortinget | rises, tops, falls kicking | its stones on the rail's cover, small (ADR 0040, left) | the ghost | 1 / 2 / 2 | **2** |
| commuter's bicycle (a scooter's box) | Stortinget | rolls, wheels turn | turns in a step | the ghost; not dented | 1 / 2 / 2 | **2** |
| umbrella | Stortinget | spins | turns inside out: its own turn | spiky | 1 / 1 / - | **1** |
| magpie | Ekeberg | hops, its tail | turns in a step | the ghost, flies off | 1 / 2 / 2 | **2** |
| cat | Gamle Oslo | walks | turns in a step | the ghost, runs off | 1 / 2 / 2 | **2** |
| crab | Bygdøy | scuttles, face on | face on (21 turns, all mirrors of itself) | the ghost | 1 / 1 / 2 | **2** |
| penguin | Bygdøy | waddles | turns in a step (13); its hit drawn 3 px off him | the ghost | 1 / 2 / 2 | **2** |
| slinger | Bygdøy | breathes; swings the sling | faces one way; wind-up | the ghost; its stone vanishes the step it hits | 1 / 1 / 2 (its throw 3) | **3** |
| granite statue, bronze statue | Vigelandsparken | a stiff stride while he looks away; stone in a step when he looks (the "!") | turns toward him in a step | spiky | 1 / 2 / - | **2** |
| the Angry Boy | Vigelandsparken | stamps, leaps | its tell before it leaps | the ghost | 1 / 1 / 2 | **2** |
| ring-throwers | Vigelandsparken | fling the boa as they wind up | faces one way; wind-up | the ghost; its ring vanishes the step it hits | 1 / 1 / 2 (its throw 3) | **3** |
| sledger | Korketrekkeren | leans in, slides | always faces down the run | the ghost | 1 / 1 / 2 | **2** |
| swan | Østensjøvannet | swims; its neck down to tell; charges | turns toward him in a step | calm or spiky: never stomped | 1 / 2 / - | **2** |
| coot | Østensjøvannet | walks | turns in a step | the ghost, swims off | 1 / 2 / 2 | **2** |
| nesting gull | Østensjøvannet | sits; dives at him (its dive is its throw) | faces one way; wind-up | the ghost; its dive vanishes the step it hits | 1 / 1 / 2 (its throw 3) | **3** |
| forklift (a pigeon's box) | Bjørvika | rolls, face on | face on | the ghost; not dented | 1 / 1 / 2 | **2** |
| riveter | Bjørvika | breathes; throws bolts | faces one way; wind-up | the ghost; its bolt vanishes the step it hits | 1 / 1 / 2 (its throw 3) | **3** |
| the bishop's guard | Gamlebyen | stone until he is near, then walks, halberd levelled | turns in a step | the ghost | 1 / 2 / 2 | **2** |
| archer | Gamlebyen | draws, looses | faces one way; wind-up | the ghost; its arrow vanishes the step it hits (by the rule; not staged here) | 1 / 1 / 2 (its throw 3) | **3** |
| goose | Gamlebyen | walks, hisses | turns in a step | the ghost | 1 / 2 / 2 | **2** |
| dog | Gamlebyen | runs | turns in a step | the ghost | 1 / 2 / 2 | **2** |
| the troll | Nordmarka | walks by distance, raises its club (violet), slams, turns to stone in parts as the dawn hits it | turns in a step as it retreats; every tell its own | stone at last, its own | 1 / 2 / 1 | **2** |
| the snow plough | Gamle Oslo | drives, wheels turning; revs (violet blade), charges with spray, sticks in the snow | turns in a step as it backs off | parks, its own | 1 / 2 / 1 | **2** |
| the sea serpent | Gamlebyen | rears, lashes its tail, spits, dives, dazed with stars | its ring of foam, its swelling throat | its own | 1 / 1 / 1 | **1** |
| Loki | the encore | struts, slams, poses with stars, reels as each piece flies off, plain at last with his thermos | every move borrowed with its tell | his own | 1 / 1 / 1 | **1** |
| the mound's raven | Jernhaugen | sits, turns its head, blinks (order 38's face) | it does not fight | it is not beaten | 1 / 1 / - | **1** (not touched: the maze) |

## Ranked, worst first

1. **What is thrown vanishes the step it hits him** (3; seven throwers): the frame of the hit, held four steps, shows him hurt by nothing.
2. **The stomp's two steps** (2; every one of the 37 stompable looks, 65 stomps along the snappy routes): a pale ghost with no outline, a
   third of its pixels, the same for every kind; then its natural self pops in.
3. **The turn** (2; every side-on walker, flyer and thrower, 303 turns seen along the routes): mirrored from one step to the next.
4. The bosses' turns (2: the troll and the plough as they retreat; they are their own drawings and every tell of theirs is timed: left).
5. The rest hold (1): every cycle, idle and tell.

Order 76's item 2 takes them in this order, but the bosses: what all the small ones share is redrawn once, in the props kit's way (a
piece of drawing every look goes through), so every kind gets it at once.
