# The aspects of a game, and where Vikingfjorden stands

Made 11 December 2026 because Lars asked for a map of "aspects of a game" (graphics, visual style, music
and the rest), built by comparing established frameworks and finding their holes, with Hollow Knight:
Silksong as the bar, "understanding where we actually lag behind and arent good at all" so that the
game can be made polished on purpose rather than by "just saying polish it". His words, whole, are in
[`../handbook/conversations.md`](../handbook/conversations.md); the decision to work from this map is
[ADR 0060](../../adr/0060-polish-by-aspects-silksong-as-the-bar.md).

## How to read it

| File | What it holds |
|---|---|
| this page | The summary: the scores, the gaps grouped into rounds, what only Lars can judge, how it was made |
| [`model.md`](model.md) | The model: 36 aspects in nine families, 229 sub-aspects, and for each what excellent looks like (Silksong first, the better reference where Silksong is not the best), a 1/3/5 rubric and a checklist |
| [`state.md`](state.md) | Vikingfjorden on every aspect: the score, the evidence (file and line), the red team's challenge and the final decision |
| [`gaps.md`](gaps.md) | Every gap found (103), ranked, each with a first step written so it can open a work order |
| [`frameworks.md`](frameworks.md) | The 146 frameworks, the crosswalk of frameworks against aspects, the holes in the frameworks, and the citation audit |
| [`reassessed-2026-12-28.md`](reassessed-2026-12-28.md) | An independent look at the whole game on 28 December, all sixteen levels dressed: fifteen aspects scored, what is still not polished, and the five changes it puts first. **Read this one first** |
| [`reassessed-2026-12-24.md`](reassessed-2026-12-24.md) | An independent look at ten aspects on 24 December: the scores with evidence for and against, and the five changes it puts first |
| [`data/`](data/) | The same as tables (TSV). A source written `p1-feel:S31` is the row with file `p1-feel.md` and id `S31` in [`data/sources.tsv`](data/sources.tsv) (the research agents' files are kept on the Pi, not here) |

The scale, for every aspect: 0 absent, 1 rudimentary, 2 functional, 3 solid, 4 excellent, 5 reference
(Silksong's level, or the better reference's). Each aspect has a weight (3: felt every second of play,
2: every session, 1: now and then) and a target. **Priority = weight x (target - score).**

## The scores

Scored at commit `3bc0ec5` (origin/main on 11 December, order 76 live; order 77, the bosses' own motion,
was built but not merged and is not counted). Moved since, on evidence, each with its reason in [`state.md`](state.md): after order 78, A3 1.5 to 2, P2 3 to 3.5, P5, P6 and I2 2.5 to 3, T4 3 to 3.5, and the sub-aspect X1.8 1 to 3. After order 79, A1 1 to 2.5 and A2 2.5 to 3. After order 80, A1 2.5 to 3 and A3 2 to 2.5. After order 81, V5 2.5 to 3. After order 82, V1 3 to 3.5 and V3 2.5 to 3. After order 83, V6 and P4 2.5 to 3, P6 3 to 3.5. After order 84, V4 2.5 to 3 (P6 held at 3.5). After order 85, I1 2.5 to 3 and I2 3 to 3.5. After order 86, V5 3 to 3.5 (V3 held at 3). After order 87, P1 2.5 to 3. After order 88, V2 2.5 to 3 (V1 held at 3.5). After order 89, P3 2.5 to 3 (P1 held at 3). After order 90, T1 2.5 to 3 (P2 held at 3.5). After order 91, I1 3 to 3.5 (V1 held at 3.5). After order 92, P2 3.5 to 4. After order 93, A3 held at 2.5 (the mix at a handheld level by the model; 3 once heard). After order 94, V6 3 to 3.5 and P5 3 to 3.5. After order 95, V4 held at 3 (the bosses' arenas wider than an upright view). After order 96, V5 held at 3.5 (the upright sky filled, not deepened). After order 97, P1 3 to 3.5. After order 98, T1, P3 and P1 held (room in the first script, the raft, loose ends). After order 99, P4 3 to 3.5 (V6 held at 3.5; the bosses' blows and ends, his hurt area). After order 100, S2 held at 3 (each level's shape written down; the waits measured, no cut kept). After order 101, S2 3 to 3.5 (rides cut as pure shifts at four levels). After order 102, V1 3.5 to 4 (every short label in the game's letters; I1 held at 3.5). After order 103, V5 3.5 to 4 (a layer of each place's own things between the mid-ground and the lane; the speeds counted and held). After order 104, V2 3 to 3.5 (the ground under the lane carries its material down; no wall repeats a face side by side). After order 105, V2 3.5 to 4 (value steps where a hue cannot turn; Ekeberg's woods; Korketrekkeren's snow). After order 106, S3 3 to 3.5 (help a player chooses: five hearts, a Game over that goes on from the flag, offered on its card). After order 107, A2 3 to 3.5 (his voice: effort, grunt, a lower grunt, a sigh; talk blips; the interface's click and tick). After order 108, S5 3 to 3.5 (the story in the game's own hand; and a first visit, measured, opens in Langkaia with control in about a second, no text before play). After order 109, the sub-aspect S4.7 3 to 4 (the gifts each staged as a moment; S4 held at 3). After order 110, T2 3 to 3.5 (installable, full screen, the game's own icon; offline after one visit; T1 and T3 held at 3). After order 111, T3 3 to 3.5 (a level in play kept through a killed tab or a closed page, back at the last flag or bench within the hour; G82, a reset, stands). After order 112, T3 3.5 to 4, X1 3 to 3.5, X2 3 to 3.5 (a settings card: language, motion, vibration, Start over; P5 held at 3.5 until a person has felt the pulses). After order 113, I2 3.5 to 4 (a pad's Start pauses a level and drives the cards; the line map's pause is the settings card; P1 held at 3.5 until a pad has been held to it). After order 114, nothing moved: V1 4, W2 3 and V3 3 held (Vigelandsparken's sculptures, Munch's sky and two far views finished; unjudged by a person). After order 115, nothing moved: P5, I1, P6, P4 and V6 held at 3.5 (small rough edges closed: the lost life cut short, the boss's "!", the entrances' camera, the bar, the track rat's tell, the salmon; unfelt by a person). After order 116, A3 2.5 to 3 (music and effects volumes, ten steps each; a fade from where it is; the door, gate and thud given a body for a phone's speaker; the quiet sounds into their families; A2 held at 3.5; unheard by a person). After order 117, V1 4, V3 3 and W2 3 held (the moon upright, the churches readable, Bygdøy's second gap, the boards' grain, the penguin as wide as its box; unseen on a phone by a person). After order 118, S1 3 to 3.5 (every timed rule warns half a second before it bites, held by a test; X1 held at 3.5 with the flash limits measured; P1.9's sub-score 2 to 2.5, P1 held at 3.5). After order 119, A3 3 to 3.5 (the world's sounds panned to where they happen, Mono; A2 held at 3.5 with beds by the hour and four bodies a phone plays; X1 3.5 and T1 3 held, the first script 5.3 kB lighter). After order 120, A1 3 to 3.5 (line 1's piece in four moods by place, a level's piece as two stems that thin while he stands still, three stingers made from the motif; A3 held at 3.5; unheard by a person). After order 121, all held (A1 at 3.5 with a lost life heard as a fall of the motif, unheard; T4 at 3.5 with the backlog's 188 items checked and nine mended). After order 122, T1 3 to 3.5 (the ten heaviest places upright 48.6 to 35.8 ms on the Pi, Nordmarka's middle 72 to 40, every picture byte-identical; the ladder's rung 1 keeps the key light; V3 held at 3; no phone timed). After order 123, all held (a sweep of fourteen small items: a pad on the broken step's card, the worker keeping no tool's files, f and j kerned; T4, P1, I1 and T2 held). After order 124, V3 3 to 3.5 (the light falls in eleven places: sides, cast shade, shafts, water, windows on the ground, and on him; V1, V5 and W2 held; no phone). After order 125, all held (143 frames that held down to 58 and the worst from 242 ms to 25 on the Pi, and a shot that stopped the game at two places mended; T1, P2 and T4 held; no phone). After order 126, all held (light in the seven dark places, three sunrises, what he takes lit at every quality step; V3 3.5, V1 4, V5 4 and W2 3 held; no phone). On 25 December an independent look at ten aspects ([`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): Q1 2.5 to 3, W2 3 to 3.5, S2 and P4 3.5 to 3 (the play has stood still while the looks were polished: waiting, and enemies that never notice him), six held. Order 127, all held: W2 at 3.5, V1 at 4 and S4 at 3 (the line map keeps five days of the year; one screen of the game, and nobody has seen it on a phone). After order 128, W1 3 to 3.5 (Loki is seen in the first seconds, turning a calm quay to neon); held: Q1 at 3, S4 at 3, S5 at 3.5 and P6 at 3.5 (the view on a phone right from the first frame). After order 129, Q1 3 to 3.5 (the glamour is on the city and a flag takes it off; ADR 0108 says what the game should feel like); held: W2 at 3.5, S4 at 3 and P5 at 3.5. Order 130, all held: V4 at 3, P6 at 3.5 and V1 at 4 (upright, eight levels a fifth larger; nobody has seen it on a phone). Order 131, all held: Q1, W1, W2 and P5 at 3.5 and S4 at 3 (five levels of sixteen dressed up, and Loki nearly caught in the fourth). Order 132, all held: P4 at 3, V6 and P5 at 3.5 (128 of 182 enemies show that they have seen him; what they do is unchanged, and nobody has seen it on a phone). Order 133, all held: Q1, W2 and P5 at 3.5 and S4 at 3 (seven levels of sixteen dressed up, the last two by one idea each). Order 134, all held: S4 and S2 at 3, P5 and A1 at 3.5 (on the long rides of four levels he can play the game's theme with his feet; the waits are as long as before, and nobody has heard or felt it). Order 135, all held: V4 at 3, I1, S5 and P6 at 3.5 (a sign's words stand clear of him and can be read without stopping; nobody has tried it on a phone). Order 136, all held: V1 at 4, V3, Q1, W2 and S5 at 3.5, S4 and V4 at 3 (nine levels of sixteen dressed up, the last of line 1 by its whole sky; nobody has seen it on a phone). Order 137, all held: Q1, W2, V3 and S5 at 3.5, S4 and V4 at 3 (eleven levels of sixteen dressed up, coins seen all the way round; nobody has seen it on a phone). Order 138, all held: V5 at 4, P6, T1 and V6 at 3.5 (upright nothing far away jumps with him any more; nobody has played it). Order 139, all held: Q1, W2 and P5 at 3.5, S4 at 3 (twelve levels of sixteen dressed up; nobody has played it). Order 140, all held: Q1, W2 and P5 at 3.5, S4 at 3, V4 at 3, S5 at 3.5 (thirteen levels of sixteen dressed up; seventeen edges seen from the air; nobody has played it). Order 141, all held: Q1, W2, P5 and S5 at 3.5, S4 at 3 (fourteen levels of sixteen dressed up; the swans tell how long he has; nobody has played it). Order 142, all held: Q1, W2, P5, S5 and T1 at 3.5, S4 at 3 (fifteen levels of sixteen dressed up; one sees which of two throws next; nobody has played it). Order 143, all held: Q1, W2, P5 and T1 at 3.5, S4 and P4 at 3 (all sixteen levels dressed up, and every enemy has seen him; nobody has played it). On 28 December, from an independent look at the whole game: S1 and S5 3.5 to 3, V5 4 to 3.5; twelve others looked at and held. Order 144, all held: P3, S2, S4, S6 and S1 at 3 (what would move them is a trial behind an address until Lars has answered; the map shows where the gold is). Order 145, both held: T1 and T4 at 3.5 (lighter frames and a page that lasts; no phone has been timed). After order 146, V4 3 to 3.5 (P6, V3 and T1 held at 3.5). After order 148, all held: P3, S2 and S4 at 3 (P3 at 3.5 once a thumb has felt the jump), T1 at 3.5. After order 147, W1 held at 3.5 and W3 at 3, and both got target 5 and weight 3 for what Lars said on 29 and 30 December (#503). After order 149, all held: P4, S4 and W3 at 3 (P4 at 3.5 once it makes Lars smile), P5 at 3.5. After order 150, all held: W1 and I1 at 3.5, W3 and S5 at 3 (W1 at 4 once line 1 is told). After order 151, all held: W1 and I1 at 3.5, W3 at 3. After order 152, all held: W1, I1 and S3 at 3.5, W3 at 3. After order 153, all held: W1, A2 and I1 at 3.5, W3 and S4 at 3. After order 154, all held: W1 and I1 at 3.5, W3 and S4 at 3. After order 155, all held: the same four at the same. After order 156, all held: the same four, and P1 and V4 at 3.5. After order 157, all held: the same four, V6 at 3.5 and S6 at 3. After order 158, all held: W1 at 3.5, S5 and S6 at 3, T3 at 4, V3 at 3.5. After order 159, all held: W1, I1 and T4 at 3.5, W3, S4 and S6 at 3, Q3 at 1.5. After order 160, all held: W1 and W2 at 3.5, S4 at 3, Q3 at 1.5. (Until then the table below still had S1, S5 and V5 as they were before 28 December.)

| # | Aspect | Weight | Target | Score | Confidence | Priority |
|---|---|---|---|---|---|---|
| 1 | W3 Tone, humour & writing | 3 | 5 | 3 | medium | 6 |
| 2 | Q3 Playtesting & iteration | 2 | 4 | 1.5 | high | 5 |
| 3 | A1 Music & score | 3 | 5 | 3.5 | low | 4.5 |
| 4 | V5 Depth, parallax & layering | 3 | 5 | 3.5 | medium | 4.5 |
| 5 | W1 Narrative & characters | 3 | 5 | 3.5 | medium | 4.5 |
| 6 | P2 Responsiveness & latency | 3 | 5 | 4 | medium | 3 |
| 7 | P3 Movement & physics feel | 3 | 4 | 3 | low | 3 |
| 8 | S2 Level design & spaces | 3 | 4 | 3 | low | 3 |
| 9 | V1 Art direction & visual identity | 3 | 5 | 4 | medium | 3 |
| 10 | P4 Combat, enemies & bosses | 2 | 4 | 3 | medium | 2 |
| 11 | S1 Core mechanics & systems | 2 | 4 | 3 | low | 2 |
| 12 | S4 Pacing, novelty & volume | 2 | 4 | 3 | low | 2 |
| 13 | S5 Onboarding & teaching | 2 | 4 | 3 | low | 2 |
| 14 | A2 Sound effects, ambience & voice | 3 | 4 | 3.5 | low | 1.5 |
| 15 | A3 Mix & audio implementation | 3 | 4 | 3.5 | medium | 1.5 |
| 16 | P1 Controls & input | 3 | 4 | 3.5 | medium | 1.5 |
| 17 | P5 Feedback & juice | 3 | 4 | 3.5 | low | 1.5 |
| 18 | P6 Camera & framing | 3 | 4 | 3.5 | medium | 1.5 |
| 19 | S3 Challenge, difficulty & failure | 3 | 4 | 3.5 | low | 1.5 |
| 20 | T1 Performance, frame pacing & loading | 3 | 4 | 3.5 | low | 1.5 |
| 21 | V4 Readability & visual hierarchy | 3 | 4 | 3.5 | medium | 1.5 |
| 22 | V6 Animation & effects | 3 | 4 | 3.5 | low | 1.5 |
| 23 | Q2 Player experience | 1 | 4 | 2.5 | low | 1.5 |
| 24 | I1 HUD, text & legibility | 2 | 4 | 3.5 | medium | 1 |
| 25 | Q1 Vision, coherence & identity | 2 | 4 | 3.5 | medium | 1 |
| 26 | T2 Platform & device integration | 2 | 4 | 3.5 | medium | 1 |
| 27 | T4 Robustness, bugs & QA | 2 | 4 | 3.5 | medium | 1 |
| 28 | V3 Colour, light & atmosphere | 2 | 4 | 3.5 | medium | 1 |
| 29 | W2 World, setting & sense of place | 2 | 4 | 3.5 | medium | 1 |
| 30 | S7 Social & shared play | 1 | 2 | 1 | high | 1 |
| 31 | V2 Pixel art & rendering craft | 3 | 4 | 4 | medium | 0 |
| 32 | I2 Menus, screens & flow | 2 | 4 | 4 | medium | 0 |
| 33 | S6 Progression, reward & replay | 2 | 3 | 3 | medium | 0 |
| 34 | T3 Save, session & continuity | 2 | 4 | 4 | high | 0 |
| 35 | X1 Accessibility & options | 1 | 3 | 3.5 | high | 0 |
| 36 | X2 Localisation & culturalisation | 1 | 3 | 3.5 | medium | 0 |

**In one paragraph.** Seventy-seven rounds went almost all into drawing, and it shows: the figures,
places, light and words are solid, nothing scores below 2.5 there, and the pixel grid, the colour roles
and the words are held by tests. What lags is everything a player hears, much of what a player feels in
the thumb, and the depth Lars loves in Silksong. **Sound is the weakest part of the game**: music in one
scene of seventeen, no ambience, no variation, a quiet mix, and an audio unlock that may leave an iPhone
silent. **Feel is functional, not polished**: the input is sound (latched, buffered jump, generous edge
forgiveness), but the stomp has no hold, the camera bobs with every jump, a dash swallows a jump, and
nobody has tuned either body by playing. **Depth is thin**: four scroll speeds, fifteen foreground pieces
in the whole game, an empty sky on an upright phone. And **nobody has watched anyone play it**: fifteen
scores are low-confidence for that reason alone.

## First: one person, a phone, sound on, thirty minutes

Not a ranked row but a precondition (the red team's change 3): fifteen scores wait on it, and every
round built since 17 November is unjudged by a person. What to do and what to write down is under "What
only Lars can judge" below. Until it happens, the rounds below still go ahead (they are the cheapest to
undo), and each ends with a short list for Lars to check on his phone.

## The gaps, grouped into rounds

Priority says where the game lags most; it does not count effort. The red team (change 5) asked that
work be ordered by impact over effort, so the day-sized fixes that change the feel soonest come first.
Gap numbers are from [`gaps.md`](gaps.md) and [`data/gaps.tsv`](data/gaps.tsv).

### Round A: heard and felt (mostly small, large in effect)

| Gap | What | Effort |
|---|---|---|
| G70 | Unlock audio on the events a finger tap counts as (pointerup, touchend, click), so the first tap on a phone starts the sound | S |
| G71 + G103 | Raise the mix toward a handheld loudness behind a limiter on the master, with some energy above 1 kHz so a phone speaker plays it; the limiter is the hearing safety | S |
| G72 | A hint when the iPhone silent switch is muting the game | S |
| G48 | Every voice varies a little (pitch and noise), footsteps first | S |
| G18 | A real hold on a stomp: the rules pause 2 to 3 steps, not only the picture (off with reduced motion) | S |
| G22 | A vertical camera window: the view stops bobbing with every jump and re-centres on landing | S |
| G01 + G08 | Buffer the dash; a jump pressed during a dash is kept, and the dash's last steps can jump | S |
| G83 | One error in a step or a draw no longer freezes the game silently | S |
| G51 | A frame-time readout in `?debug` for Lars to read on his phone in the heaviest level | S |
| G77 | A pause: a button, Escape or P, and automatically when the page is hidden | M |

### Round B: the score (Lars's first love in Silksong; the largest gap)

| Gap | What | Effort |
|---|---|---|
| G10 | Decide, in an ADR, which scenes get music and which are silent on purpose (the calm Oslo / loud glamour theme of ADR 0058 suggests calm, sparse themes for the levels and the loud glam only where Loki is) | S |
| G11 | A short calm Nordic motif, first on the line map, so it can return in the levels and, bent out of shape, at the encore | L |
| G47 + G67 | An ambient bed per line (sea and wind on the quay, city hum in the streets) and one sound of place per level tied to something seen | M |
| G12 | A boss layer over the line's theme that drops when the boss is beaten, reusing the encore's layer mechanism | L |
| G13 | Music fades instead of cutting on cards, deaths and a hidden page | S |

### Round C: depth (Lars's "godlike" parallax)

| Gap | What | Effort |
|---|---|---|
| G41 | A near-foreground band in every level, below the lane so it never hides what he reads | M |
| G42 | Two more layers per line (a mid-ground and a far skyline band) and a filled sky on an upright phone | L |
| G43 | Vertical parallax on tall screens and climbing levels | S |
| G33 + G68 | A colour script for the sixteen levels with an arc toward the encore; each day level its own sky | M |

After these, in priority order: the hero's death animation (G46), boss arenas framed and staged (G25,
G57, G101), readability of the hero on an upright phone (V4), the screens between (I2), and the rest of
[`gaps.md`](gaps.md).

## What averages hide (the red team's change 4)

Sub-aspects near zero inside aspects that score 2.5 or 3: **ambience 0** (A2.4), **sound variation 0.5**
(A2.3), **hearing safety 1** (X1.8: one fixed gain, no limiter, no volume), **no pause** (I2.4), **no
death animation** (V6.1), **foreground in nine levels of sixteen, fifteen pieces in all** (V5.3), **boss
entrances staged with a sting but never with the camera, music, silence or a name** (S4.7, 2.5), **no
way for a player to tell the maker anything** (Q3.3).

## What only Lars can judge

One session on his own phone, sound on, about thirty minutes (the gaps it answers in brackets):

1. Is there sound at all from the first tap? Too quiet? (G70, G71)
2. Langkaia and Akerselva in both bodies, five minutes each: one line per body. (P3, G09)
3. The three worst and the three best sounds. (G49)
4. Does the camera's bob on a jump bother you? Does the hero read as a figure or a speck upright? (G22, V4)
5. Film one jump in slow motion (240 fps) with the screen in view: how many frames from thumb to hero? (G03)
6. Then hand the phone to someone who has never seen the game, say nothing, and note the first ten
   seconds, where they die and where they smile. (G55, G64)

## How it was made, and how far to trust it

- **Phases.** A planner (Opus, maximum effort) designed the study. Six research agents (Sonnet) mapped
  frameworks by area: holistic, feel, look, sound and words, play, technical. One agent (Opus) built
  the model, the crosswalk and the rubric. One (Opus) scored the game. A red team (Opus) hunted for
  missing aspects blind, audited citations and challenged every score of 3 or more. The lead session
  decided every disputed score in writing ([`state.md`](state.md), "decision").
- **Frameworks.** 146 distinct frameworks (32 holistic), 746 elements mapped, 543 checklist items. By
  how they were read: 32 primary, 69 secondary (abstracts, summaries, reviews), 45 from memory. Half
  the holistic frameworks' item lists rest on memory; where that matters, `frameworks.md` says so.
- **Holes in the frameworks.** No holistic framework covers depth and parallax or localisation; none at
  all covers the screens between play, sound as heard on a phone, or measuring against budgets; every
  experience framework assumes a person playing on the device.
- **The citation audit.** 24 sources checked by the red team: 19 hold, 5 have a wrong detail, none
  invented; all 8 Silksong claims the rubric relies on hold. The wrong details: Costikyan's 1994
  definition (the "struggle" and "endogenous meaning" parts are his 2002 revision); Hoober's 2013
  percentages (of 780 people, not of 1,333 touches; the 75 % thumb figure is not in the article);
  a 1 to 64 ms touch figure that comes from a stylus study (Annett et al. 2014), not Jota et al. 2013;
  Davies's pacing model has four parts, tempo among them (tempo added to the rubric); Lewis et al.'s
  failure types were overstated (Truelove et al. 2021). The controls research (FEEL) had 2 of its 4
  audited sources wrong in a detail: its memory-marked sources should be read as unverified.
- **The scores.** Every fact that moved a score was opened in the code at `3bc0ec5` or seen in a
  picture. Nothing about feel, motion or sound has been checked by a person; those scores are low
  confidence. The red team lowered 12 of 39 scores it challenged and raised none; the lead took 9 of
  its lowerings and split 2 (P5, A2); the weight of A3 went from 2 to 3 and of Q2 from 3 to 1.
- **Cost.** The weekly allowance went from 57 % to about 61 % over the whole study (planner 54 to 57).
- **Kept.** The working files (each agent's file, the crosswalk, the prompts and `crosswalk.py`) are
  on the Pi under `~/.cache/claude-scratch-larshansen/aspects/`; `crosswalk.py` can rebuild the
  ranking when a round changes a score.

## Keeping it true

A round that changes an aspect says so in its hand-back; the lead moves that aspect's score in
[`state.md`](state.md)'s table here only with evidence (file and line, or a person's judgement), and
re-ranks. The model itself changes only by an ADR.
