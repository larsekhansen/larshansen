# 0077. Every fight in view: the boss with what it holds out framed, clear of the pad on its side, him kept in his room where the camera will be, a boss's jump and the fight's start eased; the lean only at what can reach him; Frognerseteren's heads clear of the bar

Decided 2026-12-15 by the order 95 implementer, on the lead's order (`docs/games/orders/95-every-fight-in-view.md`), from the aspect
map's V4 (V4.1, the boss in view; V4.4, the camera's calm). Issues #275 (the bosses upright), #265 and #149 (on its side: the pad, the
dragon heads), #274 (him at the side), #161, #162 and #163 (the bosses' loose ends), #332 item 1 (the belt). Amends
[0065](0065-the-moments.md) (the arenas framed) and [0066](0066-him-larger-on-an-upright-phone.md) (the lean). Within
[0008](0008-hearts-lives-enemies-pits.md) (the promise) and [0002](0002-code-drawn-pixels-no-asset-files.md), which stand. Before and
after: `apps/viking/tools/review/o95/`.

## Context

Order 83 framed a boss's arena: where it fits, all of it; else him and the boss's body together, each with room; else toward the boss as
far as keeps him in his room. Order 84 made the view upright narrower (216 art px at least) and leaned the camera toward anything that
could reach him. Measured along each level's snappy route on the page's own camera (`game/framewalk.ts`'s order, stepped in bun, from the
rules' own state):

- **Upright** the troll was wholly in view in 71 to 74 % of its fight's steps on the four views (the three phones and 360 x 800 at 2), the
  plough in 49 to 51 %. Nearly all the rest is geometry: him and the boss do not fit one view with him in his room. On the iPhone the
  troll fits in 1,090 of its 1,444 steps (75.5 %), the plough in 897 of 1,725 (52 %); 19 of the troll's out-of-view steps were the
  camera's lag. No step had the boss out of view up or down.
- **On its side** the plough's body and blade stood clear of the pad's controls in 59 % of its steps on the iPhone (82 and 85 % on the
  others), the troll's in 93 to 99 %. Order 84's framing put the pair's middle in the view's middle, under the buttons.
- **The camera** swung: its speed across changed by up to 6.74 px in one step in the serpent's fight (the serpent comes up at another
  place and the framing jumped 56 px), and by 1.7 to 2.1 on its side in the troll's and the plough's. In the plough's fight upright, him
  went 6.9 px out of the view: the framing put him at his room's edge, and the camera's ease trailed him past it.
- **The lean** counted his full run toward anything he faced, so standing still facing a walker 280 px off the view leaned at it and
  held him 8 px from the side. His middle was under 16 px from the view's side in 5.7 % of all steps on the iPhone, 9.8 and 9.6 % on
  the Androids.
- **Frognerseteren's dragon heads** stood behind the bar on a phone on its side: 2 to 3 % of a head clear of it on the iPhone, 36 % on
  the 360 x 800 phone, 53 % on the 412 x 915.

## Decision

The camera only, and drawing. No box, speed, timing or rule changed; every run file and the maze are byte-identical; the front page
is untouched. No rule reads the camera (checked in `play.ts`, every boss's and enemy's rules, the bot and every level's `RULES`).

**1. What is framed is the boss's body with what it holds out ahead** (`Arena.ahead`, `readBox` in `alive/arena.ts`): the troll's club
17 px past its box, the plough's blade 19, on the side it faces. Its tells stay in view with it.

**2. On its side, the boss is kept clear of the pad's columns before anything but him** (`framedX`): the view's middle is held first
where the boss's box clears the pad's column on its side (or its own room, whichever is more), then where he clears the pad's, and last,
strictly, where he has his own room. The pad's columns are the left and right reach of its controls (`padSides`), as order 84 had them.
Controls by the boss's own rows were tried and were worse (see Not chosen).

**3. He keeps his room where the camera will be.** The camera trails what it aims at by its ease (the kit's 130 ms, about 7.8 steps of
his speed: `LAG`). The framing is moved by as much: toward each side the larger of his speed now and his speed followed with the
camera's own ease (`Zone.v`), and only away from the boss's side's clamp when he runs that way. He never ends behind the view's edge
(the least, his middle 6.0 px in on the narrow views and 20 on the wide).

**4. Where the boss cannot be wholly in view with him anyway, he gets more room**: his room grows by how far the two are apart past
16 px, up to 16 px (`EASY`), so he is not held at the very side for a few pixels more of a boss that is out of view in any case.

**5. A jump of what is framed is followed, not jumped to** (`LEAP`, `LEAP_MS`): when the framed box moves more than 8 px in a step (the
serpent up at another place, a boss turning so its club or blade is on its other side), the framing holds it where it was and comes
after it over 120 ms, eased in and out.

**6. The fight's framing blends in and out eased** (a smoothstep on the zone's weight, `ZONE_MS` as before), and from where the lead
and the threats left the view: in feel's `framing` the threats now come first and the arena after (they were the arena, else the
threats), so a fight's start and end ease from where the view was.

**7. The lean only at what can reach him** (`dangerOf`, `threats` in `alive/lead.ts`). A mover counts its own speed and his motion
toward it in the last step, what carries him included (a belt, a cart; his speed if he was put somewhere), and no longer his full run
because he faces it. While a threat is only coming in, his room at the view's side is 16 px (`EASY`), giving way to the lead's 8 as its
share of the framing comes to all of it.

**8. A height kept clear of the bar** (`LevelDef.above`, `lookUp` in `alive/arena.ts`): at Korketrekkeren, from the start until four
tiles before the sledge, the camera looks up so the dragon heads' top row stands two pixels under the bar, eased out over four tiles
past the place, at most a quarter of the view. Upright it asks nothing (the heads are clear).

**9. One switch to compare**: `?debug&fight=0` (`FIGHT95` in `alive/lead.ts`) frames the fights and leans as before (the order, the
room, the lag, the jump, the blend, the look up); the bosses' loose ends and the belt stay mended.

**10. The bosses' loose ends**, drawing only: the troll's club turns to stone with it at the last of the dawn and stays in its hand
(#162; it vanished the step the troll was stone); the beaten serpent's gold bursts from its head where it lay (`Boss.end`, #161; it
burst at its top, about 60 px over); the serpent's spit is drawn where it struck him for the strike's step and the two after, as order
76 draws anything thrown (#163; noted on the step it bursts by Gamlebyen's rules' `after`, as feel's `react` notes anything else, so a
frame that draws two steps at once still holds it; nothing in the rules reads it). And standing still on a belt counts as standing (#332): he breathes there.

## What it costs, measured

Snappy body; the iPhone, the 360 x 800 and 412 x 915 phones, and 360 x 800 at 2 (241 across) upright; the three on their side.

- **The bosses upright**, wholly in view: the troll 74.4, 70.8, 71.1, 73.3 → 74.7, 71.4, 71.6, 73.7 %; the plough 51.3, 48.8, 48.9,
  50.4 → 51.2, 48.6, 48.8, 50.3; the serpent 99.0, 98.0, 98.1, 99.0 → 98.8, 97.7, 97.8, 98.7; Loki 97.5, 96.6, 96.7, 97.5 → 97.7, 96.9,
  96.9, 97.6. With its club or blade: the troll 72.0 → 72.9 on the iPhone, the plough 48.9 → 49.7. The 90 % the order asked for the
  troll and the plough is not reachable by the camera: they do not fit one view with him. A narrower arena would change the fights and
  their run files; not done.
- **On its side**, clear of the pad: the plough 59.1, 82.4, 85.1 → 76.5, 87.1, 88.4 %; the troll 93.6, 93.2, 98.9 → 94.3, 98.1, 99.0;
  the serpent and Loki 100 and 99.8 to 100 as before. The plough is wholly in view in 90.1 to 92.9 % of its steps on its side at best
  (the arena is wider than the view): 95 % is not reachable.
- **The camera's swing** (the largest change of its speed across in a step, in a fight): the serpent's 6.74 → 1.12; on its side the
  troll's and the plough's 1.7 to 2.1 → 1.4 to 1.7; upright the troll's 0.6 to 0.7 → 0.4 to 0.8; the plough's 0.6 to 0.7 → 1.48 (a
  stand-to-run toward the view's side with him at his room: the trail made up at once; on plain ground the lead's own turn is 1.15).
- **Him in view**: the least of his middle from the view's side in a fight 6.0 to 7.0 upright (was -6.9 for the plough: out of view).
- **Him at the side** (his middle under 16 px from it), of all steps along every route: 5.7, 9.8, 9.6, 1.4 % → 2.3, 4.0, 3.9, 0.3 %;
  outside the fights 2.8, 7.1, 6.9, 1.5 → 0.6, 2.3, 2.2, 0.3 % (the order asked 2 % at most); on its side 0 to 0.3 → 0. What is left
  outside the fights is nearly all the lean where a threat must be wholly in view and only fits with him nearer the side (1,157 of
  1,180 steps on the 360 x 800): the promise (0008) asks for it, and on the narrowest view the longest reach fits only with his 8 px.
- **The promise**: the same faults on every view before and after (1, 1, 1, 1 upright: Akershus's brazier, `SHORT`; 3, 2, 2 on its
  side: also Akerselva's rat and Bygdøy's slinger, as before).
- **Frognerseteren's heads on its side**, the share of a head clear of the bar standing at x 72 and 312: the iPhone 3 and 2 → 72 and
  83 % (the pad's room for the ground under him wins: order 21), the 360 x 800 36 → 100, the 412 x 915 53 → 100. Walking past them,
  a head wholly clear in 857 and 858 of the 975 steps with one in view on those two (none before); on the iPhone never a whole head.
- **The first script**: 59,398 bytes gzipped, before and after (the root build).

## Not chosen

- **A narrower arena** for the troll and the plough: the fights' ground and the boss's run change, and with them the run files.
- **Pulling the view down**: no step of any fight had the boss out of view up or down.
- **The pad by the boss's own rows** (the controls at its height, from the camera's y): the shares fell and the swing rose past 4 px.
- **The lead's 8 px for him in a fight on the narrow views**: it cost the serpent's fight a third of its steps on the 217 view.
- **The trail from his raw speed alone** (the camera swung 1.5 px on every start) **or his smoothed speed alone** (he reached the view's
  edge on a start): the larger of the two toward each side.
- **Dropping the facing term alone** in `dangerOf`: Slottet's hot dog then came at him unseen while he stood on a moving carrier (his
  speed nought); counting what carried him mends it.

## Consequences

- Upright the troll and the plough stay out of view about a quarter and a half of their fights: the fights are wider than a phone held
  upright with him in his room. A person with a phone judges whether that reads as a fight or as a chase off screen.
- The camera eases more and trails less: a person judges whether the fights read calmer.
- Order 51's walk differs in the fights, at Korketrekkeren on its side, and where the lean no longer leans (`o95/after.md`).
- Undo: `?debug&fight=0` shows it; for good, `FIGHT95.on = false` in `alive/lead.ts`, and `above` out of Korketrekkeren's def.
