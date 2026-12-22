# Order 118, item 0: measured first

On `warning` at the order's commit (origin/main `05afbc2`, order 117 merged). 60 steps are a second; half a second is 30 steps.

## 1. Every timed or moving rule, and the warning it gives

**How they were found.** From the code, not from memory: every field of `LevelDef` that holds a rule (`timed`, `hazards`, `zones`,
`carriers`, `cannons`, `grounds`, `rules`, `troll`, `boss`), read for all sixteen levels and the encore by a script that loads each
level; every case of the enemies' step (`game/enemies.ts`: walker, spiky, flyer, thrower, jumper) and every level's own enemy rule
(`rules.enemy`: Vigelandsparken's statues, Korketrekkeren's sledgers, Østensjøvannet's swans, Gamlebyen's guards); and every phase of
the four bosses' rules (`game/troll.ts`, `plough.ts`, `serpent.ts`, `loki.ts`), followed from each `to(...)` to the next phase, asking
for each one that hurts what comes before it. The leads below are read from the rules' own clocks by `src/render/fair.test.ts`
(`FAIR_TABLE=1` prints them), with him put on the thing or the route played, as the page's harness stages it; "the bite" is the
step the rule acts on him (a ledge gone, a gust pushing, a hazard live, a carrier setting off, a throw, a pad under water with him on
it, a boss's touch), and "the warning" the first step its sign is drawn (lit, where it blinks).

| Level | Rule | What it does to him | Seen | Heard | Lead (steps / s) | 0.5 s? |
|---|---|---|---|---|---|---|
| Rådhuset, Slottet, Holmenkollen, Bygdøy (oars), Vigelandsparken | Ledges on a beat (bells, banners' plinths, ice slabs, oars, the plinth's step) | gone under him | the ledge shakes a pixel to and fro and its warning ring blinks; its paint in dashes (gives way) | a rattle as its warning starts (near him), a crumble as it goes | 60 / 1.0 (Slottet 50 / 0.83) | yes |
| Vigelandsparken | The loose slab over the broken span (on the Angry Boy's beat) | drops for 50 steps | it shakes, grit falls, cracks open; the boy stamps a second before | none | 30 / 0.5 (and the stamping's 60 before it) | yes, just |
| Langkaia, Rådhuset, Akershus, Holmenkollen, Akerselva, Stortinget, Ekeberg, Nabolaget, Bygdøy, Vigelandsparken, Bjørvika (125 carriers) | A lift, a train, a tram, a ferry or a log that stands, then sets off (Akerselva's logs then go under) | carries him off, or leaves him | its paint's marks march (its stripe flashes) | a ding-dong near him (`leave`) | 32 to 40 / 0.53 to 0.67 (every setting off in 4,000 steps: 704 of them) | yes |
| Slottet, Holmenkollen, Nordmarka, Rådhuset, Akerselva, Bjørvika | Carriers that move all the time (banners, the chairlift, travelling hooks, wheels, rafts that bob) | carries him | it moves in plain sight; marks in its paint | a clunk and a ding-dong at a landing (DESIGN) | always shown | yes |
| Ekeberg, Bjørvika | Gusts (zones on a beat) | push him | leaves or dust streaming through | none | 60 / 1.0 | yes |
| Akerselva | The falls (zones always on) | push him down | the falling water | none | always | yes |
| Korketrekkeren | The crossing's barrier (a hazard on a beat) | a heart | its lights blink, the warning red's edge blinking | none | 60 / 1.0 | yes |
| Bjørvika | The welder's sparks (a hazard on a beat) | a heart | three sparks dripping, the red edge blinking | none | 52 / 0.87 (lit from the first even eighth) | yes |
| Stortinget, Korketrekkeren | The third rail, the branches (hazards always on) | a heart | the warning red's edge, steady | none | always | yes |
| Stortinget | Belts; Akershus, Holmenkollen ice; Holmenkollen's inrun | carry him, slide | their surfaces | none | always | yes |
| Bygdøy | A bundle of balsa | sinks with him (40 steps firm) | it trembles, its paint in dashes | none (a splash as he goes in) | 35 / 0.58 (first tremble to the heart lost) | yes |
| Østensjøvannet | A lily pad | sinks with him (100 firm) | trembles | none (a splash) | 35 / 0.58 | yes |
| Østensjøvannet | The heron | flies off 60 steps after he lands | it shifts its feet (trembles) | none | 42 / 0.70 | yes |
| Gamlebyen | The stone that sinks | sinks with him (60 firm) | trembles | none (a splash) | 39 / 0.65 | yes |
| Bygdøy | Rocking decks | tilt him up and down | the deck tilting | none | always | yes |
| Gamlebyen | Stones rising, a wall closing behind him | block, nothing hurts | the ground trembles, cracks, dust | none | set off by his passing | (no bite) |
| every level | A thrower's wind-up (gull, squirrel, kid, slinger, ring-throwers, nesting gulls, riveters, archers) | the throw | a pose, 18 px or more of outline | none (the throw itself) | 60 / 1.0 | yes |
| Akerselva, Stortinget, Vigelandsparken | A jumper's ripple, the track rat's ballast, the Angry Boy's stamping | the leap | the water swells, stones stir, he stamps | none | 60 / 1.0 | yes |
| every level | Walkers, spiky ones, flyers | their touch | they move in plain sight, outlined red; an arrow at the edge before one comes into view | none | always | yes |
| Vigelandsparken, Gamlebyen, Østensjøvannet | A statue walking, a guard waking, a swan turning | their touch | outline calm to red, the "!"; the swan's neck down, hissing | the grind (a statue), the hiss (a swan) | swan 60 / 1.0; statue and guard by his own back or his coming within 5 tiles | yes (the statue by his own act) |
| Korketrekkeren | A sledger setting off | its touch | it leans in over its nose (from 14 tiles off until 12 steps after) | none | in view, slower than him | yes |
| Nordmarka | The troll waking, its club raised | the slam, its wave | it rises from the boulder; the club up in the violet, a glint | a growl | 90 / 1.5; 60 / 1.0 | yes |
| Nabolaget | The plough waking, revving, turning | its drive, its charge | the beacon on; beacons fast, blade up; the turn itself | the rev | 60, 60, 36 / 1.0, 1.0, 0.6 | yes |
| **Nabolaget** | **The plough pulling free of the bank (stuck, 170 steps) or setting off after resting (300)** | **it drives at him and its touch hurts** | **nothing: stuck it shakes all along, resting it stands** | **none** | **0** | **no** |
| Gamlebyen | The serpent's ring, its rearing, its fin | it rises, the ball of brine, the tail's lash | foam ring in the violet; throat swelling; fin growing | the rear | 90 (again 60), 90/75/60, 60 | yes |
| the encore | Loki's show, club, rev, ring | strut, slam, slide, jaws | the show; club up; beacons on his pads; neon foam | the growl, the rev, the rear (ADR 0052) | 90, 60, 60, 90 | yes |
| **the encore** | **Loki's pose (150 steps) or his reel after a hit (80) ending in the strut** | **his touch hurts again; a stomp coming down is a touch** | **nothing: the stars turn on until the last step** | **none** | **0** | **no** |
| Akershus, Holmenkollen | Cannons | throw him on their arc | the dotted arc while he is in the barrel | none | 20 / 0.33 from his own walking in | **no, by his own touch** (left) |
| Slottet, Ekeberg | Drums, sheep | bounce him | they stand there | none | by his own touch | (left) |
| Vigelandsparken | Statues | walk while his back is turned | outline to red, "!" | the grind | the step he turns | **no, by his own act** (left) |

**Verdict.** Every rule on a clock warns half a second or more before it bites, but two: the plough driving again after it was stuck
or rested, and Loki's strut after his pose or his reel. In both an opening closes by the boss's own clock and the next step its body
hurts to touch, with nothing drawn or heard before it. Three bite at his own touch and cannot warn before it without changing when they
bite: a cannon (20 steps in the barrel), a drum or a sheep, and a statue he turns his back on; they are left.

## 2. Everything that flashes (WCAG 2.3.1)

**The limits.** A flash is a pair of opposing changes in relative luminance of 0.1 or more where the darker is under 0.8 (a red flash:
to or from a saturated red, R / (R + G + B) at least 0.8, a change in (R - G - B) x 320 over 20). It fails when more than three flash
in any one second over more than a quarter of a ten-degree field. That field is WCAG's 341 x 256 CSS px at desktop size, and on a
phone held at 30 cm about 320 x 240 CSS px (a 390 px wide phone is about 6.4 cm across, so 61 CSS px a centimetre; ten degrees at
30 cm is 5.25 cm). In art pixels (`viewFor`: 1.66 CSS px an art pixel upright, 2.0 on its side, 4.0 at 1280 x 800) a quarter of the
field is **6,996** art pixels upright, **4,800** on its side and **1,376** at desktop size.

**How measured.** `src/render/flash.test.ts` (`FLASH_TABLE=1`): each thing drawn as the page draws it (after dark, with its lights),
art pixel by art pixel, a step at a time, for two seconds (a level's ledges and hazards together where they stand, through their
longest beat and a second more); per pixel its flashes in every second; the most pixels flashing more than three times in the same
second inside any window the size of a ten-degree field. What the test cannot draw (him, on the text canvas; particles) is measured
from the code below.

| What | Flashes a second (most) | Over (art px, worst ten-degree field, upright / side / desktop) | Red? | Verdict |
|---|---|---|---|---|
| The hurt blink (his figure half there every other fifth of a step, a pale figure over it) | 6 | about 10 x 16 = 160 (the figure) | no | passes by area: 1.2 %, 1.7 %, 12 % of the limit |
| A life lost: his figure filled with the warning red for 3 steps | 1 | 160 | yes, once | passes (one flash) |
| A blow on a boss (`alive/blow.ts`: 4 steps, then 8 to 10) | 2 | the boss | its own colours | passes (two) |
| The plough revving: its beacons (every 4 steps, the two by turns), their glow, and the windup's shake (a pixel, every 2 steps) | 15 (the shake's edges) | 753 / 753 / 753 | no | passes: 11 %, 16 %, **55 %** of the limit |
| The plough stuck (its shake all along) | 15 | 717 | no | passes: 52 % at desktop |
| Loki revving (the beacons on his pads, twice a second) | 2 | 0 over three | no | passes |
| Loki posing (his stars turning) | 5 | 7 | no | passes |
| The encore: mirror ball (a frame each 8 steps), the beams' slow sweep (8.7 s a sweep), the neon (steady) | at most 3 by ADR 0052; the ball 2.5 | the ball, 9 x 9 | no | passes |
| Ledges on a beat through their warning, every level's together (ring every 8 steps) | 4 | Rådhuset 328 / 246 / 164; Holmenkollen 228; Vigelandsparken 164; Slottet 124; Bygdøy 100 | no | passes: at most 12 % at desktop |
| Hazards on a beat (the warning red's edge, every 8 steps) | 3 to 4 | Bjørvika 6; Korketrekkeren 0 over three | its edge is the warning red, but 1 px | passes |
| A lift or train leaving (its marks march every 4 steps, the stripe every 8) | 3.75 | a few pixels of marks | no | passes |
| The gifts' moments (`alive/gifts.ts`, a 16-step blink) | 1.9 | the gift | no | passes |
| Slottet's fireworks (13 particles a burst) | under 3 | particles | no | passes |
| Lightning | none in the game | | | |

**Verdict.** Nothing fails at any of the three sizes; the nearest is the plough's windup at desktop size (55 % of a quarter field), from
its shake, not its beacons. With reduced motion nothing blinks (the test draws each with reduced motion too: no pixel changes and back
more than once a second, and that once is a ledge's own going and coming back).

## 3. Idle drawing

`bin/idle.ts` (order 118's scratch): the kit's loop (`scene.ts`, `createLoop`) with the viking page's rest (`game/rest.ts`, order 90,
ADR 0072), its animation frames and timers faked, each screen held as `main.ts` names it (`screen` in the light's call), draws counted
after the first five seconds. Headless Firefox here fires no animation frames, so the page itself cannot be counted on the Pi.

| Screen | Draws a second at 60 Hz / 120 Hz | What still moves on it |
|---|---|---|
| A level being played | 60 / 120 | everything |
| A level's end card, the Game over card ("card") | 15 / 15 (after 30 frames) | the world behind the card steps on (water, enemies, clouds); the card's six seconds to the map |
| The line map at rest | 15 / 15 (after 30 frames still) | the fjord, the boats' bob, the stations' lanterns, the encore's stop's ball |
| The line map with something of its own moving (a walk, a flight, the helmet, a bubble) | 60 / 120 | that |
| The pause card, and the settings card from it ("halt") | 1 / 1 (after 30 frames) | nothing; the steps are held (the town hall's clock kept by the beat) |
| The settings card from the line map ("map") | 15 / 15 | the map behind it |

**Verdict.** Already right since order 90 (ADR 0072): no idle screen draws at the display's full rate. The aspect map's "full-rate
drawing on idle screens" (G100) is out of date.

## 4. Text under 12 CSS px

| Where | Size | When it shows |
|---|---|---|
| The site's links in the header (`.apps`, `styles.css`, max-width 480 px) | 11 px | in the system font only: with `?type=system`, or where the lettered links would not keep one row (`.apps.plain`: a touch screen 390 to 760 px wide, the Pixel upright). Lettered, they read as 16 px bold (`PAGE_CAPS.button`) |
| The site's links on a touch screen (`body.touch .apps a`, under 1024 x 600) | 11 px | the same |
| The plain links (`body .apps.plain a[data-lt]`) | 11 px | the Pixel upright (412 x 915 at 2.625) |
| `?perf`'s corner (`.perf`) | 11 px monospace | with `?perf` (no `?debug` needed) |
| A frame strip's labels (`debug.ts`) | 11 px | `?debug` only: not the page's |

Everything else on the page is 12 px or more (the record's well 12 px, the cards' text 13 to 16, the bar's numbers 16), and every
word in the game's own letters has a capital of at least 11.66 CSS px, as 16 px bold.
