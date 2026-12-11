# The aspects of a game: the model

Each aspect: what it is, its parts, what excellent looks like, how to score it (anchors 1, 3 and 5) and its checklist.

| Family | Aspect | Weight | Target | Sub-aspects |
|---|---|---|---|---|
| Play feel | P1 Controls & input | 3 | 4 | 9 |
| Play feel | P2 Responsiveness & latency | 3 | 5 | 6 |
| Play feel | P3 Movement & physics feel | 3 | 4 | 8 |
| Play feel | P4 Combat, enemies & bosses | 2 | 4 | 7 |
| Play feel | P5 Feedback & juice | 3 | 4 | 6 |
| Play feel | P6 Camera & framing | 3 | 4 | 7 |
| Structure of play | S1 Core mechanics & systems | 2 | 4 | 6 |
| Structure of play | S2 Level design & spaces | 3 | 4 | 8 |
| Structure of play | S3 Challenge, difficulty & failure | 3 | 4 | 5 |
| Structure of play | S4 Pacing, novelty & volume across the game | 2 | 4 | 5 |
| Structure of play | S5 Onboarding & teaching | 2 | 4 | 7 |
| Structure of play | S6 Progression, reward & replay | 2 | 3 | 5 |
| Structure of play | S7 Social & shared play | 1 | 2 | 3 |
| World and words | W1 Narrative & characters | 1 | 3 | 6 |
| World and words | W2 World, setting & sense of place | 2 | 4 | 4 |
| World and words | W3 Tone, humour & writing | 1 | 3 | 5 |
| Visuals | V1 Art direction & visual identity | 3 | 5 | 5 |
| Visuals | V2 Pixel art & rendering craft | 3 | 4 | 7 |
| Visuals | V3 Colour, light & atmosphere | 2 | 4 | 5 |
| Visuals | V4 Readability & visual hierarchy | 3 | 4 | 5 |
| Visuals | V5 Depth, parallax & layering | 3 | 5 | 5 |
| Visuals | V6 Animation & effects | 3 | 4 | 7 |
| Audio | A1 Music & score | 3 | 5 | 6 |
| Audio | A2 Sound effects, ambience & voice | 3 | 4 | 7 |
| Audio | A3 Mix & audio implementation | 3 | 4 | 7 |
| Interface | I1 HUD, text & legibility | 2 | 4 | 7 |
| Interface | I2 Menus, screens & flow | 2 | 4 | 7 |
| Technical quality | T1 Performance, frame pacing & loading | 3 | 4 | 8 |
| Technical quality | T2 Platform & device integration | 2 | 4 | 7 |
| Technical quality | T3 Save, session & continuity | 2 | 4 | 5 |
| Technical quality | T4 Robustness, bugs & QA | 2 | 4 | 9 |
| Reach | X1 Accessibility & options | 1 | 3 | 7 |
| Reach | X2 Localisation & culturalisation | 1 | 3 | 7 |
| The whole game | Q1 Vision, coherence & identity | 2 | 4 | 6 |
| The whole game | Q2 Player experience | 1 | 4 | 9 |
| The whole game | Q3 Playtesting & iteration (meta) | 2 | 4 | 6 |

## Play feel

### P1 Controls & input

How the player's intentions get into the game on every device: scheme, devices, mapping, reliability, discoverability.

Sub-aspects:

- P1.1 Control scheme & mapping: Which inputs do what; number of buttons; contextual buttons; consistency across levels and modes.
- P1.2 Keyboard & desktop play: Keys and alternatives, click or tap to walk, key repeat, focus behaviour.
- P1.3 Touch controls: layout & reach: On-screen controls on a touch screen: layout, size, thumb reach, transparency, sliding between controls, multi-touch, pressed feedback, what they cover.
- P1.4 Gamepad support: Gamepad use, mapping, hot-plug, prompts that match the device.
- P1.5 Customisation & remapping: Rebinding; moving or resizing touch controls; left-handed layouts; sensitivity.
- P1.6 Input reliability: No dropped, stuck or ghost inputs; focus loss, page hide, rotation, slides off a button, OS gestures.
- P1.7 Prompts & discoverability: The game says which input does what, in the device's own terms, when it matters.
- P1.8 Thumb anchoring & drift: Whether touch controls are fixed, floating or follow the thumb, and how they forgive a thumb that drifts or slides off a control.
- P1.9 Comfort over a session: The body's cost of 10 to 30 minutes of play on a phone: thumb and wrist strain, eye strain from flicker or small text, ear fatigue, heat in the hand. (Added by the lead from the red team: ISO 25010 comfort in use.)

**Added after the red team (the lead, 11 Dec):** P1.9 Comfort over a session is judged in this aspect; only a person can answer it fully (low confidence without one): grip and reach over 10 to 30 minutes, flicker and small text, heat.

**Why it matters.** Controls are used every second, and a missed or stuck input is blamed on the game. On a phone there is no edge to feel, so layout, size and tolerance of finger position carry all the trust.

**What excellent looks like.** Silksong is played with a pad or keys; reviewers call its controls tight and fluid (`p1-feel:S25`, `S26`), with no published numbers. It is not the reference for touch. For phones the best reference is Oddmar, a viking platformer whose touch controls reviewers rank above a controller (`p1-feel:S31`, secondary: the bar rests on reviews, its scheme was not read in detail). Behind it stand Apple's game-control guidance (`p1-feel:S18`: thumb-sized targets of at least 44 pt, a visible pressed state, a movement control that appears where the thumb lands, fewer buttons by merging actions), Dead Cells on phones (movable and resizable buttons, optional auto-hit; `p1-feel:S32`), Super Mario Run (one thumb, tap length sets jump height; `p1-feel:S33`), Hoober (about half of phone use is one-handed; `p1-feel:S19`) and Baldauf (direction buttons precise but attention-hungry, pads and sticks drift; `p1-feel:S20`). The sources disagree on the shape of the move control: Apple prefers a floating stick, Baldauf finds buttons most precise. Resolve it by testing, not by citation.

**Anchors.**
- **1:** Controls fit one device only, or touch targets are under the platform minimum, or inputs stick or drop on focus loss, rotation or a second finger; the player has to guess what a control does.
- **3:** Every action is reachable on touch, keys and pad with a small consistent set; targets are above the platform minimum; multi-touch, cancels and interruptions release cleanly; prompts use the device's own words. But the layout is fixed: nothing can be moved, resized, mirrored or rebound, and a thumb that drifts off a control loses it.
- **5:** As 3, and the movement control finds the thumb (floating or recentring) and forgives drift; the layout can be moved, resized and mirrored; keys can be rebound; prompts follow the device in use live; people with small and large hands make no mis-presses at speed over a long session.

**Measurables.** Smallest target in CSS px or pt (at least 44 pt, `p1-feel:S18`); slack in px before a drifting thumb releases the move control; verbs that must be pressed together per thumb (0 is best); seconds before prompts follow a device change.

**Only a person can judge.** P1.1-3, P1.3-5 (felt drift), P1.7-2 on hybrid devices, and thumb comfort over twenty minutes.

**Key sources.** `p1-feel:S18`, `S19`, `S20`, `S31`, `S32`, `S33`; FEEL-HIG (one framework with LOOK-HIG and TECH-HIG).

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| P1.1-1 | P1.1 | must | Every action the game needs is reachable with a small, consistent set of inputs on each device. | count of inputs per device; same action on same input in every level |
| P1.1-2 | P1.1 | should | A context button states what it does now and is dimmed, not removed, when idle. | yes/no per context (door, bench, shield, duck) |
| P1.1-3 | P1.1 | must | No two verbs that must be used together share one thumb on touch. | list verb pairs used together and their thumbs |
| P1.2-1 | P1.2 | should | Keyboard offers two or more key sets for move and jump. | count of alternative keys per action |
| P1.2-2 | P1.2 | must | Key repeat and focused buttons do not cause double actions or page scroll. | yes/no |
| P1.2-3 | P1.2 | should | The keys are named to the player when they matter. | where the help line appears and for how long |
| P1.3-1 | P1.3 | must | Every touch target is at least the platform's thumb size. | at least 44 x 44 pt (Apple) for frequent controls |
| P1.3-2 | P1.3 | must | Fingers are tracked independently: a second finger never cancels the first. | yes/no from the pad's logic |
| P1.3-3 | P1.3 | must | The pad is see-through and the camera keeps the hero and the ground ahead clear of it. | yes/no; tiles kept clear |
| P1.3-4 | P1.3 | must | A pressed control shows a visible pressed state at once. | yes/no; delay in frames |
| P1.3-5 | P1.3 | must | The movement control tolerates thumb drift: it follows the thumb or forgives sliding off. | yes/no; slack in px |
| P1.4-1 | P1.4 | should | A connected gamepad plays the whole game with a standard mapping. | yes/no; mapping listed |
| P1.4-2 | P1.4 | should | Connecting and disconnecting a pad mid-play never leaves a stuck input. | yes/no |
| P1.4-3 | P1.4 | nice | Prompts show the connected pad's own glyphs. | yes/no |
| P1.5-1 | P1.5 | should | Keys can be rebound. | yes/no |
| P1.5-2 | P1.5 | should | Touch controls can be moved, resized or mirrored for left-handed play. | yes/no |
| P1.5-3 | P1.5 | nice | The player can tune how sharp the body feels. | yes/no; options offered |
| P1.6-1 | P1.6 | must | Focus loss, page hiding and rotation release every held input. | yes/no per event |
| P1.6-2 | P1.6 | must | Pointer cancel, lost capture and sliding off a control release cleanly. | yes/no |
| P1.6-3 | P1.6 | should | A tap shorter than one physics step still counts. | yes/no |
| P1.7-1 | P1.7 | must | On touch the words on controls and notes are the pad's own, never key names. | yes/no |
| P1.7-2 | P1.7 | should | The prompt set switches with the device actually in use (touch, keys, pad). | yes/no; hybrid devices handled |
| P1.8-1 | P1.8 | should | The movement control can be placed where the thumb lands (floating or recentring), at least as an option. | yes/no; offered by default or as a setting |
| P1.8-2 | P1.8 | should | The slack before a drifting thumb lets go of the movement control is stated in px and tested. | px of slack; test present yes/no |

### P2 Responsiveness & latency

How quickly and consistently the game answers an input; the feel of instant control.

Sub-aspects:

- P2.1 Input-to-action latency: Frames and milliseconds from a press to the state change and to the first frame that shows it.
- P2.2 Loop order & input sampling: When input is read relative to simulation and drawing; events vs polling; fixed step vs display refresh.
- P2.3 Action priority & cancels: Animation never blocks control unless designed to; which actions interrupt which.
- P2.4 Input buffering: Early presses kept and carried out when possible (jump, dash, block, enter); window lengths.
- P2.5 Timing consistency: Same input, same result, at 60, 90 or 120 Hz and through hitches.
- P2.6 Platform & touch input latency: What the platform adds between a touch or key and the game: event handling, listeners, suppressing double-tap zoom, long-press, scrolling and pull-to-refresh.

**Why it matters.** This is what the owner calls "godlike" in Silksong. Players do not count frames, but a late or lost press is felt at once as the game's fault, and latency research shows touch performance falls as delay rises (`p1-feel:S21`, `S22`, secondary).

**What excellent looks like.** Silksong: impressions only (`p1-feel:S25`, `S26`); no latency or buffer figure was found, and none is claimed. The engineering bar is clear and testable: input latched between steps and read at the start of a fixed step (TECH-FIEDLER, TECH-NYSTROM); a press changes the state in that step; the first drawn frame shows it; every designed lock on control is short and stated; early presses are kept for every action that can wait (Thorson, `p1-feel:S08`); the same input gives the same result at any refresh rate. Celeste's source gives the reference window for the sibling aid, coyote time, at 0.1 s (`p1-feel:S09`). Web budgets (RAIL's 50 ms response, INP's 200 ms "good") are page budgets, far looser than a game's, and should not be used as targets here.

**Anchors.**
- **1:** Input is read at draw time or lost between frames; results change with the refresh rate; animations hold control without design; nothing is buffered.
- **3:** Fixed step, latched input, a press changes the state within one step; the jump is buffered; designed locks are short. But other actions are not buffered, cancels are undefined, the hero is drawn a fraction of a step behind the state, and nobody has measured touch-to-light latency on a phone.
- **5:** Every action that can wait is buffered (jump, dash, block, enter) and kept through held moments; a written cancel table with every lock in steps; the first frame after a press shows it; touch-to-light latency measured on target phones with a high-speed camera and no more than one frame above the platform's floor; identical arcs at 60, 90 and 120 Hz verified on devices; players call the controls instant.

**Measurables.** Steps from press to state (1 at 60 Hz, 16.7 ms); frames from state to first visible change (0 extra); buffer windows per action in steps; list of locks in steps; end-to-end ms on two phones; arc identity across refresh rates (yes/no on a device).

**Only a person can judge.** P2.1-3 (with a camera), P2.5-1, P2.6-3, and whether control feels instant.

**Key sources.** `p1-feel:S08`, `S09`, `S21`, `S22`; TECH-FIEDLER, TECH-NYSTROM, TECH-RAIL, TECH-INP (`p1-tech`).

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| P2.1-1 | P2.1 | must | A press changes the body's state within one physics step. | steps from event to first changed number |
| P2.1-2 | P2.1 | should | The first drawn frame shows the response at once, not one step late. | frames; interpolation lag in ms |
| P2.1-3 | P2.1 | should | End-to-end latency from finger to light has been measured on a real phone. | yes/no; ms |
| P2.2-1 | P2.2 | must | Input is sampled at the start of the step, before the simulation. | yes/no from the loop |
| P2.2-2 | P2.2 | must | The simulation runs at a fixed step with an accumulator; drawing interpolates. | yes/no; step rate |
| P2.2-3 | P2.2 | must | A press between two steps is latched and not lost. | yes/no |
| P2.2-4 | P2.2 | should | A long frame cannot cause a spiral of steps. | max steps per frame; time clamp |
| P2.3-1 | P2.3 | must | Animation never blocks control unless designed to; each designed lock is short. | list of locks with duration in steps |
| P2.3-2 | P2.3 | should | It is clear which actions interrupt which (dash, shield, jump, hurt). | table of cancels |
| P2.4-1 | P2.4 | must | A jump pressed shortly before landing is kept and taken. | window in steps at 60 Hz; Celeste coyote 0.1 s as a benchmark for the sibling window |
| P2.4-2 | P2.4 | should | Other actions (dash, shield, enter) are buffered too. | yes/no; windows |
| P2.4-3 | P2.4 | should | A jump pressed during a held moment (door, respawn, dash) is kept. | yes/no per moment |
| P2.5-1 | P2.5 | must | The same input gives the same arc at 60, 90 and 120 Hz screens. | yes/no; verified on a device |
| P2.5-2 | P2.5 | should | The camera and effects use elapsed time, not frame counts. | yes/no |
| P2.5-3 | P2.5 | should | A slow frame gives a slow game, not a changed jump. | yes/no |
| P2.6-1 | P2.6 | must | Touch controls act on pointer-down, not on click. | yes/no |
| P2.6-2 | P2.6 | must | The page suppresses double-tap zoom, long-press and scrolling over the play area. | yes/no; CSS touch-action |
| P2.6-3 | P2.6 | should | The first press's sound is not lost to audio unlocking. | yes/no |

### P3 Movement & physics feel

The character's motion: weight, speed, arcs, control in the air, forgiveness, special moves.

Sub-aspects:

- P3.1 Ground movement: Acceleration, top speed, deceleration, turning, skids, standing starts.
- P3.2 Jump: Height, distance, rise vs fall gravity, variable height, apex hang, fall speed cap, landing.
- P3.3 Air control & momentum: Steering in the air; momentum from runs, slopes, carriers, launchers.
- P3.4 Special moves & traversal: Dash, stances, bounces, vehicles, conveyors, carriers, launchers: feel and consistency.
- P3.5 Timing forgiveness & safe recovery: Windows in time: late jumps after an edge (coyote time), early presses kept (buffers); recovery after a hit or fall without a second punishment.
- P3.6 Collision & surfaces: Precision and predictability of collision; slopes, one-way and moving platforms, ice, water.
- P3.7 Expressiveness & skill ceiling: Room for mastery, speed and style; movement that is fun on its own.
- P3.8 Spatial forgiveness & intent assists: The game nudges outcomes toward what the player meant in space: corner correction, ledge snap, dash correction, generous stomp, pickup and landing areas, aim or target assists.

**Why it matters.** Movement is the platformer: players spend nearly all their time in it. If it is right, simple levels are fun; if it is off, nothing else rescues it. Forgiveness separates a hard game that feels kind from one that feels cheap (`p1-feel:S08`).

**What excellent looks like.** Silksong: impressions only. Hornet has "more weight and less hang time" than the first game's hero (`p1-feel:S27`, secondary); ledge pulls feel good (`p1-feel:S26`); a fan mod that lengthens coyote time to 0.2 s by default suggests the stock window is short (`p1-feel:S34`), and players report a short grace for dash-jumps (`p1-feel:S30`, anecdotal). These are Silksong's possible weak spots. The hard reference is Celeste's published player code (`p1-feel:S09`, fetched): run 90 px/s reached at 1000 px/s² (about 0.09 s); air control 0.65 of ground; jump 105 px/s with 0.2 s of variable hold; gravity 900 px/s², halved near the apex while jump is held; 0.1 s of coyote time; 4 px of corner correction on head bumps and dashes; a dash of 240 px/s for 0.15 s. Thorson adds popping onto semi-solid ledges and keeping a lift's momentum (`p1-feel:S08`); Pittman shapes rise, apex and fall separately (`p1-feel:S10`). Compare in proportion to hero height and view width, not in raw pixels.

**Anchors.**
- **1:** Movement is on or off, floaty or leaden; no variable jump; collision snags or tunnels; no forgiveness; moving is a chore.
- **3:** Quick starts, stops and turns; variable jump; faster fall than rise, capped; coyote time and a jump buffer; exact collision. But no apex ease, no spatial forgiveness (corner nudge, ledge help), special moves that do not chain, more than one gravity for the hero's flights, and no person has tuned it.
- **5:** Every phase of the arc shaped on purpose; forgiveness in time and in space; special moves that chain and cancel by stated rules under one gravity; room for expressive technique; players enjoy moving in an empty room; tuned by people with side-by-side variants (`p1-feel:S11`).

**Measurables.** Steps to full run, stop and turn; rise-to-fall gravity ratio and fall cap; air control as a share of ground (Celeste 0.65); shortest hop against full jump; coyote and buffer in steps (Celeste coyote 6); corner correction in px against hero width (Celeste 4 px; compare as a share of each hero's width); apex gravity change (yes/no).

**Only a person can judge.** P3.6-3, P3.7-2, and the feel of every number above. Note: P3.5-3 (corner nudge) and P3.5-4 (stomp leniency) belong in substance to P3.8.

**Key sources.** `p1-feel:S08`, `S09`, `S10`, `S11`, `S27`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| P3.1-1 | P3.1 | must | The body reaches full speed, stops and turns in a few steps. | steps to full run / to stop / to turn at 60 Hz |
| P3.1-2 | P3.1 | should | Ground speed is graded (analog or by hold time), not only on or off. | yes/no |
| P3.1-3 | P3.1 | should | The skid, start and stop are shown in the pose and in dust. | yes/no |
| P3.1-4 | P3.1 | nice | Top speed relative to body width and to screen width is in a good range. | body widths per second; screen crossing time; Celeste about 90 px/s with 8 px body |
| P3.2-1 | P3.2 | must | Releasing jump early gives a shorter jump. | yes/no; shortest hop in px |
| P3.2-2 | P3.2 | must | Falling is faster than rising and capped. | gravity ratio; max fall |
| P3.2-3 | P3.2 | should | Gravity eases at the apex so the player can aim a landing. | yes/no; Celeste halves under 40 px/s |
| P3.2-4 | P3.2 | should | Landing has a short visible cost or cue, without losing control. | yes/no |
| P3.3-1 | P3.3 | must | Steering in the air is strong enough to correct a jump. | air accel vs ground accel; Celeste 0.65 |
| P3.3-2 | P3.3 | should | Speed from carriers, launches and slopes carries into the air. | yes/no |
| P3.3-3 | P3.3 | should | One consistent gravity governs every flight the player is in. | yes/no; list of exceptions |
| P3.4-1 | P3.4 | should | A dash is fast, short, committed and its rules are consistent. | speed, steps, uses per air |
| P3.4-2 | P3.4 | should | A dash can chain into or be cancelled by a jump. | yes/no |
| P3.4-3 | P3.4 | nice | Stance moves (shield) are quick to enter and leave. | steps to raise |
| P3.5-1 | P3.5 | must | A jump still works a short time after walking off a ledge. | steps at 60 Hz; Celeste 0.1 s (6 steps) |
| P3.5-2 | P3.5 | must | A jump pressed early is kept. | steps; see P2.4-1 |
| P3.5-3 | P3.5 | should | A head bump or a dash into a corner is nudged round it. | yes/no; px; Celeste 4 |
| P3.5-4 | P3.5 | should | Stomps and landings on a small target are generous in what counts as from above. | px of leniency |
| P3.5-5 | P3.5 | must | A fall or hit puts the player back safely, with no cheap second punishment. | yes/no |
| P3.6-1 | P3.6 | must | Collision is exact, deterministic and per axis, with no tunnelling at top speed. | max px per step against tile size |
| P3.6-2 | P3.6 | should | Slopes, one-way ledges, moving platforms and slippery ground are handled. | list |
| P3.6-3 | P3.6 | should | A wall touch while moving gives no sticky or jittery stop. | yes/no |
| P3.7-1 | P3.7 | should | There is room for skill: variable jump, dash, tech beyond the plain route. | list of techniques |
| P3.7-2 | P3.7 | should | Movement is fun in an open space, apart from the level. | yes/no; needs a person |
| P3.7-3 | P3.7 | nice | Best times or other records invite mastery. | yes/no |
| P3.8-1 | P3.8 | should | A jump that ends a pixel or two below a ledge's top, or inside a one-way platform's top, lifts the hero onto it. | yes/no; px of help |
| P3.8-2 | P3.8 | nice | Pickup, goal and checkpoint areas are a little larger than their drawings. | px of margin per kind |

### P4 Combat, enemies & bosses

The moment-to-moment design of threats and the player's answers to them.

Sub-aspects:

- P4.1 Player verbs against threats: Attacks, stomps, blocks, dodges: their depth, risk and reward.
- P4.2 Hitboxes & fairness: Hurt and hit areas against drawings; contact rules; generosity; consistency.
- P4.3 Damage, recovery & health: Knockback, invulnerability time, health display, healing; what a hit costs.
- P4.4 Enemy design & behaviour: Roles, behaviours, variety, states, reactions to the player.
- P4.5 Telegraphs & attack anatomy: Anticipation, active and recovery phases of every attack (startup, active, recovery); reaction windows; tells in sight and sound.
- P4.6 Boss design: Patterns, phases, arenas, learning curve, spectacle, fairness, retry flow.
- P4.7 Encounter composition: Threats combined with each other and with terrain; escalation.

**Why it matters.** The player's relation to risk is set here. Readable, fair danger makes a hit feel deserved; unreadable danger destroys trust. In a game without an attack button, the tells and recovery windows carry the whole fight.

**What excellent looks like.** Silksong: attacks in several directions, tools, a heal that costs time, heavy hits that take two masks, bosses that choose both attack and movement, enemies built for a fast hero (`p1-feel:S25` to `S29`); fights read as "a careful dance" (`p1-feel:S26`). Its weak spots, from reviews: sponge-like boss health, hard contact damage and long runbacks (`p1-feel:S25`); the first patch eased early bosses (`p1-feel:S28`). No Silksong frame data was found. For a stomp-based platformer Silksong is not the reference; the natural one is the Mario family, which nobody read for this study: **the bar for stomp combat is thin**. The method references are firmer: startup, active and recovery as one system (`p1-feel:S16`); a boss as a test of taught skills and as a story in beats, with a defensive option so it is never stuck (Stout, `p1-feel:S17`); a short freeze to stress force (Sakurai, `p1-feel:S14`).

**Anchors.**
- **1:** Threats hurt without warning; hit areas are larger than what is drawn; enemies behave alike; bosses are damage sponges or one-answer puzzles with long runbacks.
- **3:** Several enemy roles that react to the player; every attack has a tell and a recovery window; stomp and hurt rules consistent and colour-coded; bosses test what was taught, with a checkpoint next door. But tells are long and uniform, the player has one offensive verb, the hurt area is the whole body, and fights have no spectacle of framing or sound.
- **5:** A small verb set with real risk and reward; attack anatomy tuned per enemy and tightened as the game goes on; player hurt areas smaller than the drawing; bosses with phases, framed arenas and their own sound; retry within seconds; players call the fights fair and exciting.

**Measurables.** Wind-up, active and recovery in steps for every attack (a table); hurt area against drawing in px; seconds from a death to control at a boss; number of enemy roles and of verbs; whether tells shorten from line 1 to line 2. FEEL's 0.3 to 0.6 s for a sharp tell is an impression, not a source: use it only as a question.

**Only a person can judge.** P4.2-3, P4.6-4, P4.5-2 (sharp or slow), and whether fights feel fair and exciting.

**Key sources.** `p1-feel:S14`, `S16`, `S17`, `S25`, `S26`, `S28`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| P4.1-1 | P4.1 | must | The player has an offensive verb whose use has risk and reward. | list of verbs |
| P4.1-2 | P4.1 | should | The player has a defensive verb (block, dodge, shield) with a cost. | list of verbs; cost |
| P4.1-3 | P4.1 | nice | Using the verb well pays more (a higher bounce, a stagger, a bonus). | yes/no |
| P4.2-1 | P4.2 | must | The body's hurt area is the same as, or smaller than, its drawing. | px of hurtbox against sprite |
| P4.2-2 | P4.2 | must | Stomp and hurt rules are consistent: what hurts from above is marked. | yes/no |
| P4.2-3 | P4.2 | should | Enemy and attack hit areas match what is drawn at every phase. | tested at steps; needs a person |
| P4.3-1 | P4.3 | must | A hit costs a small, known amount and grants a clear period of safety. | hearts; invulnerable steps |
| P4.3-2 | P4.3 | should | Knockback is brief and control returns quickly. | steps to control |
| P4.3-3 | P4.3 | must | Health is shown clearly and can be restored in a fair way. | yes/no; heal sources |
| P4.4-1 | P4.4 | should | Enemies come in several roles that ask for different answers. | count of kinds |
| P4.4-2 | P4.4 | should | Enemies react to the player (aim, turn, wake, retreat). | list |
| P4.4-3 | P4.4 | should | Enemy speed and threat are well matched to the player's speed. | px per step vs the player's |
| P4.5-1 | P4.5 | must | Every attack that hurts has a visible wind-up before it. | wind-up in steps per attack |
| P4.5-2 | P4.5 | should | The wind-up is long enough to react and short enough to feel sharp. | steps; about 0.3 to 0.6 s for fast play (impression) |
| P4.5-3 | P4.5 | should | The tell is also in sound and has a still form under reduced motion. | yes/no |
| P4.5-4 | P4.5 | must | After an attack there is a recovery window in which the player may strike. | steps |
| P4.6-1 | P4.6 | must | Each boss tests skills the game has taught. | yes/no per boss |
| P4.6-2 | P4.6 | should | The fight escalates with phases or hits. | yes/no per boss |
| P4.6-3 | P4.6 | must | Retry is quick: a checkpoint near the boss and no long runback. | distance or seconds of runback |
| P4.6-4 | P4.6 | should | The arena, camera and sound give spectacle. | yes/no; needs a person |
| P4.7-1 | P4.7 | should | Threats are combined with terrain and with each other. | yes/no; examples |
| P4.7-2 | P4.7 | should | Pressure escalates through a level without spikes. | yes/no |
| P4.5-5 | P4.5 | should | Every enemy and boss attack has a stated startup, active and recovery time, kept in one table. | table present; steps per phase per attack |

### P5 Feedback & juice

How every action and event is answered to the senses: impact, clarity, restraint.

Sub-aspects:

- P5.1 Every action acknowledged: Each input and event answered at once, where it happens, in sight and sound (and touch where possible).
- P5.2 Impact: Hit-stop, shake, flashes, particles, layered sound at hits, stomps, deaths, damage.
- P5.3 Movement feedback: Dust, footsteps, landing squash, turn puffs, trails.
- P5.4 State feedback: Low health, invulnerability, ability ready or spent, checkpoint reached, pickups.
- P5.5 Proportion & restraint: Bigger events answer bigger; signal over noise; no fatigue from constant effects.
- P5.6 Haptics: Vibration where the device allows; its design; a switch.

**Why it matters.** Feedback makes a simple action feel as if it did something. It is built from many small effects (`p1-feel:S04`, `S05`); experiments find that embellishment lifts appeal, helps the sense of competence only under some conditions, and can hurt when overdone (`p1-feel:S06`, `S07`). Restraint is a choice, not a saving.

**What excellent looks like.** Silksong: crisp, weighty hits by every account; no hit-stop or shake figure was verified. The method references: Nijman's list (a pause on impact, shake with fast decay, kick, flashes, lasting marks; `p1-feel:S05`) and Jonasson and Purho's tweaks (`p1-feel:S04`). A true hit-stop pauses the simulation, not only the picture (Sakurai, `p1-feel:S14`; folded here from FEEL's proposal). For touch, Apple pairs visible press states with haptics (`p1-feel:S18`); on the web the vibration call exists on Android but not in Safari on iPhone (`p1-feel:S23`, the Safari part unverified).

**Anchors.**
- **1:** Many actions or events pass without a sight or sound answer; hits feel weightless; or effects are so constant that they become noise.
- **3:** Every event is answered at once, where it happens, in sight and sound, sized by importance and with still forms under reduced motion. But impact is light: the freeze is picture-only or missing on common hits, shakes are small fixed offsets, the hero's body does not squash, and there is no touch channel.
- **5:** Every event answered at once in sight, sound and, where the device allows, touch; a true hit-stop scaled by event; shake with a decay curve; layered impact sounds per type; the hero's body answers landing and take-off; a ranked list of event sizes; effects that never tire over an hour; a person with sound on calls the hits heavy.

**Measurables.** Frames from event to answer (2 or fewer); hit-stop: does the simulation stop, for how many steps, on which events; shake amplitude in art px and decay; haptic pulses in ms on devices that have them; the ranked event-size table.

**Only a person can judge.** P5.2-4, P5.5-3, P5.1-2 (the pad's own sound), and whether hits feel heavy.

**Key sources.** `p1-feel:S03`, `S04`, `S05`, `S06`, `S14`, `S18`, `S23`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| P5.1-1 | P5.1 | must | Every event in the game is answered within two frames at the place it happened. | yes/no; the event table |
| P5.1-2 | P5.1 | must | A touch press is answered by sight (and sound and haptic where possible). | yes/no per channel |
| P5.1-3 | P5.1 | should | An action that does nothing (a dud, a blocked move) is also answered. | yes/no |
| P5.2-1 | P5.2 | must | A hit freezes the action briefly (true hit-stop) so it feels heavy. | frames; whether the simulation also stops |
| P5.2-2 | P5.2 | should | Hits, stomps and deaths shake the view briefly with fast decay. | px; steps; decay curve |
| P5.2-3 | P5.2 | should | Impacts use flash and particles in the role's colour. | yes/no |
| P5.2-4 | P5.2 | should | Impact sounds are layered and distinct per type. | yes/no; needs headphones |
| P5.3-1 | P5.3 | should | Dust, steps and landing cues accompany movement. | list of cues |
| P5.3-2 | P5.3 | nice | The dash leaves a visible trail or streak. | yes/no |
| P5.3-3 | P5.3 | should | The body changes shape (squash, dip, stretch) on landing and jump. | yes/no |
| P5.4-1 | P5.4 | must | Low health and invulnerability are shown on the body and the bar. | yes/no |
| P5.4-2 | P5.4 | should | An ability that is ready or spent is shown on the control. | yes/no |
| P5.4-3 | P5.4 | should | Pickups and checkpoints answer where they are and in the bar. | yes/no |
| P5.5-1 | P5.5 | should | Bigger events answer bigger. | ranking of events by size |
| P5.5-2 | P5.5 | should | Effects are budgeted so the screen never fills with noise. | particle cap |
| P5.5-3 | P5.5 | nice | Effects do not tire over a long session. | needs a person |
| P5.6-1 | P5.6 | should | Phones that can vibrate do so on hits, stomps and hard landings. | yes/no; where the API is present |
| P5.6-2 | P5.6 | should | There is a switch for vibration. | yes/no |
| P5.6-3 | P5.6 | nice | The gap on platforms with no API (iPhone Safari) is acknowledged and covered by sight and sound. | yes/no |

### P6 Camera & framing

How the view follows, frames and reveals the play.

Sub-aspects:

- P6.1 Follow model: Window, smoothing, forward focus, platform snapping; how far ahead the view leads.
- P6.2 Look-ahead & threat visibility: Seeing where you will land and what is coming, at speed, in every orientation.
- P6.3 Vertical behaviour: Jumps, falls, climbs: when and how far the camera moves up or down.
- P6.4 Zones, cues & locks: Boss arenas, set pieces, framing hints, locks and their transitions.
- P6.5 Smoothness: No jitter or judder; sub-pixel motion against the pixel grid; easing.
- P6.6 Field of view & on-screen scale: How much world is visible on each screen shape; the size of the hero and of threats on the target screen, in device and CSS pixels.
- P6.7 Camera vs interface: The camera keeps the play clear of on-screen controls, notches, the HUD and text.

**Why it matters.** A camera is noticed only when it fails (`p1-feel:S13`): judder, a jump that drags the view, a hero near the edge at speed. On a phone the screen is small and thumbs cover its lower corners, so framing decides whether a threat is seen in time.

**What excellent looks like.** Silksong's camera was not described in any source found: **the bar rests on method, not on Silksong**. Keren (`p1-feel:S12`, fetched) is the reference: forward focus, camera windows, platform snapping (the view ignores a jump and re-centres on landing), tall vertical windows with slow re-centring, and the warning that smoothing lags fast targets. Swink: see obstacles seconds ahead (`p1-feel:S02`). For phones: keep the important view away from the thumbs (`p1-feel:S18`). On-screen scale is part of framing: the hero and the threats must be large enough on the smallest target phone to read a pose and a tell; no source gives a minimum, so judge it against the smallest tell the game asks the player to read.

**Anchors.**
- **1:** The camera jitters, lags so far that the hero nears the edge at speed, lurches with every jump, or lets threats hide under the thumbs.
- **3:** Time-based easing with a lead in the facing direction; falls shown ahead; play kept clear of the touch controls in every orientation; motion per frame bounded. But the view moves on every jump, lag at full run cancels most of the lead, turns whip, nothing frames a boss or a set piece, and the hero is small on an upright phone.
- **5:** A lead that grows with speed; a vertical window or platform snapping; look up and down where needed; placed zones that frame arenas and set pieces with blended changes; no judder at 60 or 120 Hz on a phone; hero and threats readable on the smallest target screen; nobody notices the camera.

**Measurables.** Lead in art px against view width; steady-state lag at full run against the lead; px the view moves in a plain jump (0 with snapping); largest change of camera speed on a turn; hero height in CSS px on a 390 x 844 phone; tiles kept clear above the pad.

**Only a person can judge.** P6.5-1, P6.6-1 (readable or not), and whether the camera feels calm.

**Key sources.** `p1-feel:S02`, `S12`, `S13`, `S18`; LOOK's hero-size measure (`p1-look`, folded into P6.6).

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| P6.1-1 | P6.1 | must | The camera leads the hero in the way he faces. | px of look-ahead against view width |
| P6.1-2 | P6.1 | must | Easing uses time, not frames, and its time constant is suited to the player's speed. | ms; steady-state lag in px at top speed |
| P6.1-3 | P6.1 | should | Turning does not whip the camera. | largest camera speed change on a turn |
| P6.2-1 | P6.2 | must | The player sees what is coming at least as far as threats can reach. | tiles of view ahead against reach |
| P6.2-2 | P6.2 | must | At top speed the view ahead is still more than behind. | px ahead minus px behind |
| P6.2-3 | P6.2 | should | On a phone upright and on its side the visible range is checked. | yes/no |
| P6.3-1 | P6.3 | must | The camera is steady in jumps (platform snapping or a vertical window). | yes/no; px moved in a jump |
| P6.3-2 | P6.3 | must | A fall shows the landing before the hero gets there. | yes/no; px |
| P6.3-3 | P6.3 | nice | The player can look up or down where needed. | yes/no |
| P6.4-1 | P6.4 | should | Boss arenas and set pieces have framing cues or locks. | yes/no per boss |
| P6.4-2 | P6.4 | should | Transitions between camera modes are blended. | yes/no |
| P6.5-1 | P6.5 | must | There is no jitter or judder at 60 and 120 Hz. | needs a device |
| P6.5-2 | P6.5 | should | Camera easing, shake and the pixel grid do not fight each other. | yes/no |
| P6.5-3 | P6.5 | should | The most the camera moves per frame is bounded. | px per frame |
| P6.6-1 | P6.6 | must | The hero is large enough on the smallest target screen to read pose and tell. | CSS px of hero height at 390 x 844 |
| P6.6-2 | P6.6 | must | The visible world is wide enough in every orientation. | art px wide and high |
| P6.7-1 | P6.7 | must | The camera keeps the hero and the ground ahead out from under the touch controls. | tiles kept clear; tested sizes |
| P6.7-2 | P6.7 | should | The cost of that room is bounded and smooth. | max lift in px; max jolt per frame |
| P6.7-3 | P6.7 | should | Interface and banners stay off the play. | yes/no |
| P6.6-3 | P6.6 | must | The size of the hero and of the smallest threat is stated in CSS px for the smallest target phone and checked against the smallest tell the player must read. | CSS px; the tell's size |

## Structure of play

### S1 Core mechanics & systems

The rules and systems that make the play: loop, verbs, world rules, resources.

Sub-aspects:

- S1.1 Core loop: What the player does second to second, minute to minute, session to session.
- S1.2 Mechanics set & depth: Verbs times world rules; interactions; depth from few rules.
- S1.3 Level rules & gimmicks: Rules particular to a level or place: clarity, consistency, reuse, development.
- S1.4 Resources & economy: What each resource is for (health, lives, currency, collectibles); sources, sinks and loops, rewards included; whether they matter.
- S1.5 Rules clarity & predictability: Players can predict outcomes; rules are consistent.
- S1.6 Systemic interplay: Systems combining into situations nobody scripted.

**Why it matters.** A tight set of rules makes every moment feel intended. A vague rule is blamed on the game, which reads as unpolished even when the numbers are right.

**What excellent looks like.** Silksong (from memory and press; `p1-play:S20`): a few core verbs (needle, dash, jump) whose combinations change with tools and crests; a currency lost on death and spent on benches, maps and travel. Its weak spot: the economy was called harsh at launch and patched (`p1-play:S20`, `S21`). For a level-based platformer the better reference is Celeste: the same verbs throughout, one new rule per chapter (bubbles, moving blocks, wind) (memory; `p1-play:S23`). For the economy (resources and rewards are one system here, by decision), Adams and Dormans' method: draw the sources, sinks and loops of everything the player gains or spends (`p1-play:S14`).

**Anchors.**
- **1:** Few, shallow verbs; level rules are one-off gimmicks that bite without warning; resources change nothing; outcomes are hard to predict.
- **3:** A clear loop; each verb has more than one use; each level adds a rule that is introduced before it is tested and returns later combined; hazards are readable. But the economy is thin (a currency with one use, collectibles that change little), interplay is mostly scripted, and nobody has said the loop is fun.
- **5:** A few verbs that meet every rule in many situations; every rule warns before it bites; each resource changes a decision, with sources and sinks drawn and no farming; unscripted combinations exist and are welcome; players repeat the loop for its own sake.

**Measurables.** A grid of verbs against level rules (distinct situations); per resource: the decisions it changes, its sources and sinks; the warning time of every timed or moving rule in seconds; the share of scripted sloppy runs that clear off the scripted route (a proxy for more than one solution).

**Only a person can judge.** S1.1-1.

**Key sources.** `p1-play:S14`, `S20`, `S23`; PLAY-ADAMS, PLAY-BALANCE.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| S1.1-1 | S1.1 | must | The second-to-second loop (move, jump, stomp or avoid) is satisfying on its own, before any level rule. | playtest: do testers repeat it for fun; code: verbs and their feedback |
| S1.1-2 | S1.1 | should | The minute-to-minute and session loops are clear (level, card, map, next station) and each step has a goal. | count steps from card to next level start |
| S1.2-1 | S1.2 | should | Each verb has more than one use (the stomp attacks, bounces and reaches). | list uses per verb; at least 2 for the main verbs |
| S1.2-2 | S1.2 | should | The verbs combine with level rules into situations that differ per level. | count distinct verb by rule pairings in the levels |
| S1.3-1 | S1.3 | must | Every level has its own rule, introduced before it is tested. | one new rule per level; introduction before the first test |
| S1.3-2 | S1.3 | should | A level's rule comes back later, combined with others (the twist). | count rules reused in later levels |
| S1.3-3 | S1.3 | must | A level rule shows its state before it bites (a warning, a tell). | each timed or moving rule has a visible or audible warning of 0.5 s or more |
| S1.4-1 | S1.4 | should | Each resource (hearts, lives, skilling, cheese) changes what the player decides. | per resource: a decision it changes |
| S1.4-2 | S1.4 | should | The currency has a use or sink beyond one purpose; it cannot be farmed. | list sinks; check farming loops are closed |
| S1.5-2 | S1.5 | should | The same situation always gives the same result (no hidden randomness). | levels step by fixed beats; no random in rules |
| S1.6-1 | S1.6 | nice | Systems combine into unscripted situations the designers did not place. | list emergent cases (throw, shield, bounce, flight) |
| S1.6-2 | S1.6 | nice | A challenge has more than one valid solution. | compare scripted route and sloppy-player routes |

### S2 Level design & spaces

The spaces the player moves through and the order of challenges in them.

Sub-aspects:

- S2.1 Layout & critical path: Flow through the level; branches; dead ends; backtracking.
- S2.2 Rhythm, rests & intensity: Challenge in groups with rests between; regular beats; build-up, peaks and rests within a level, as one structure.
- S2.3 Mechanic introduction & development: Introduce, develop, twist, conclude; teaching through layout.
- S2.4 Wayfinding & landmarks: Knowing where to go; signposting; landmarks; readable exits.
- S2.5 Optional paths & secrets: Exploration rewards; hidden things; alternative routes.
- S2.6 Spatial variety & set pieces: Verticality, interiors, vistas, memorable moments.
- S2.7 Checkpoints & respawn points: Placement, spacing, runbacks.
- S2.8 Length & density: Level length, time to clear, density of challenge and content.

**Why it matters.** A level that reads easily, with beats and rests, feels designed. A flat stretch or a corner with no clue feels unfinished, however good the art.

**What excellent looks like.** Silksong (memory): one connected world with landmarks, benches as rests, shortcuts that open, bosses as set pieces; its weak spot at release was long runbacks (`p1-play:S20`). For a game of separate levels, Celeste is the better reference: one problem per screen, a safe spot between groups, a checkpoint at nearly every screen (memory). The rhythm model of platformer levels treats challenge and rest as one structure of groups and rests (`p1-play:S02`, `S03`; S2.2 now holds it, merged from S4.1). Nintendo's four steps inside a level: introduce, develop, twist, conclude (`p1-play:S04`). Taylor: navigation first (`p1-play:S05`).

**Anchors.**
- **1:** Levels are flat or confusing; dead ends exist; new rules are first met where failure is costly; checkpoints are far apart; long stretches with nothing to do.
- **3:** One clear path with optional side finds; no softlock; first meetings with a rule are safe; every level ends in a set piece; checkpoints are frequent. But rhythm groups and rests are not designed or measured, much of some routes is spent standing on carriers, and secrets are known to be reachable only by a search.
- **5:** Every level a readable chain of groups and rests rising to a peak; every rule introduced, developed, twisted and concluded, and checked against that; landmarks orient; players find secrets unaided; no death costs more than about a minute of replay.

**Measurables.** Groups and rests per level; longest stretch between checkpoints in seconds (one minute at most, S2.7-1); dead ends found by the reach search (0); safe first meetings (rules held by tests).

**Only a person can judge.** S2.4-1, S2.5-2, and whether a level is a pleasure to cross.

**Key sources.** `p1-play:S02`, `S03`, `S04`, `S05`, `S20`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| S2.1-1 | S2.1 | must | A level reads as one clear path from start to goal, with side paths optional. | levels are one scrolling map with a rune at the end |
| S2.1-2 | S2.1 | must | No spot the player can reach has no way on or back; no softlock. | dead-end test over the reach graph |
| S2.2-1 | S2.2 | must | Challenge comes in groups with a rest between them. | per level: count groups and rests; no enemy at a flag or bench |
| S2.2-2 | S2.2 | should | Beats are regular where timed rules are used (same on every visit). | timed ledges keyed to the step count |
| S2.3-1 | S2.3 | must | Each level follows teach, practise, twist, set piece. | check a level against four parts; a test that holds it |
| S2.3-2 | S2.3 | must | The first meeting with a new rule is where failure is cheap. | no enemy near a take-off; nothing deadly beside the new rule |
| S2.4-1 | S2.4 | must | The player always knows which way to go. | direction left to right; playtest: stalls over 10 s |
| S2.4-2 | S2.4 | should | The goal is easy to see and what to stand on is marked. | the rune; colour code for ground |
| S2.5-1 | S2.5 | should | Each level has optional finds reached by a choice. | secrets per level |
| S2.5-2 | S2.5 | should | A secret can be found by a player without a guide. | cue visible; playtest |
| S2.6-1 | S2.6 | should | Levels differ in kind of space (vertical, interior, vehicle, water). | list spaces across 16 levels |
| S2.6-2 | S2.6 | should | Each level ends in a set piece or boss. | list endings |
| S2.7-1 | S2.7 | must | Checkpoints are close enough that a death never costs more than about a minute of replay. | longest stretch between flags or benches in seconds |
| S2.7-2 | S2.7 | must | A respawn point is safe: nothing can hit him as he arrives. | no enemy or thrower reach at flags and benches |
| S2.8-1 | S2.8 | should | Levels are of a stated length and none is far out of line. | columns and scripted clear time per level |
| S4.1-1 | S2.2 | should | Each level builds, peaks and rests. | intensity over distance; peak near the end |
| S4.1-2 | S2.2 | should | There are real rests (a bench, a quiet stretch) within each level. | benches and flags per level |
| S2.2-3 | S2.2 | should | Each level's rhythm groups and rests are written down or drawn, and checked against the level as built. | groups and rests per level |

### S3 Challenge, difficulty & failure

How hard the game is, how that changes, and what failing costs.

Sub-aspects:

- S3.1 Difficulty curve: Across levels, chapters, bosses and extras.
- S3.2 Fairness, spikes & failure ownership: Unfair hits, unseen hazards, sudden spikes; what a first-time player meets; whether a failure feels like the player's own fault.
- S3.3 Cost of failure & retry: Respawn speed, runbacks, lives, game over; respect for the player's time.
- S3.4 Difficulty options & assists: Modes, assists, alternative physics, game speed, skips: whom they serve, as difficulty design and as access, and how they are offered.
- S3.6 Kinds of challenge: Reaction, timing, precision, knowledge, endurance: the mix.

**Why it matters.** A fair death with a fast retry feels crafted; a cheap hit or a long walk back feels sloppy. A game with no way to tune difficulty asks every player to fit one curve, and on a phone many players are not practised.

**What excellent looks like.** Silksong is hard by design with no difficulty modes (`p1-play:S20`); bosses were re-tuned within days of release (`p1-play:S21`); its weak spots are runbacks and a steep start. **Celeste is the better reference**: the hard path stays, and Assist Mode changes speed, air dashes and invincibility, offered without judgement; the developers removed a save-file mark after criticism (`p1-play:S08`, `S22`). Juul: players want a failure to feel like their own (`p1-play:S06`). Chen: challenge matched to skill, chosen by the player (`p1-play:S07`; HOL-CHEN and PLAY-FLOW are one framework). The sources disagree on who owns difficulty: the player (Celeste, Chen), the game quietly (dynamic adjustment, `p1-play:S18`), or nobody (Silksong). For a free phone game played by occasional players, the player-chosen assist is the safer reference. Assists as access (former X1.6) are scored here, once.

**Anchors.**
- **1:** Difficulty jumps without reason; hazards hit unseen; a death sends the player far back; one curve for all and no help.
- **3:** Difficulty measured per level, spikes listed with a decision each; hazards visible a second ahead; safe respawns near the cause. But the measured curve is not the intended shape, there are no assists, the cost of failure is not measured in seconds, and nobody has tuned it with people.
- **5:** An intended curve, plotted and met; spikes removed or kept on purpose; deaths felt as one's own; control back within seconds; assists (speed, hearts, skip) offered without judgement; tuned with first-time players on phones.

**Measurables.** Hearts lost per run per level (scripted players) against the intended curve; levels where over 10 % of runs give up; seconds from a death to control; replay cost of a Game over (seconds); the assist list.

**Only a person can judge.** S3.1-1 as felt, S3.2 (whose fault it felt like), and S3.4 (whether assists would be used).

**Key sources.** `p1-play:S06`, `S07`, `S08`, `S09`, `S18`, `S20`, `S21`, `S22`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| S3.1-1 | S3.1 | must | Difficulty rises across the game as intended (or its shape is chosen). | hearts lost per run per level, plotted |
| S3.1-2 | S3.1 | should | Difficulty was re-measured after the body or rules changed. | a table per body |
| S3.2-1 | S3.2 | must | A first-time player is never hit by a hazard they could not see. | hazard visible 1 s ahead on every screen shape |
| S3.2-2 | S3.2 | must | The known spike spots are listed and each has a cause and a decision. | list of levels with give-ups over 10 percent |
| S3.3-1 | S3.3 | must | After a death the player is back in play within a few seconds, near the cause. | respawn delay; distance back |
| S3.3-2 | S3.3 | should | The cost of a Game over is bounded and told in advance. | time to replay; text on the card |
| S3.4-1 | S3.4 | must | There are assist options that change the rules (speed, hearts, invincibility). | list of options |
| S3.4-2 | S3.4 | should | Options are offered without judgement or a mark. | wording; any penalty |
| S3.6-1 | S3.6 | should | The game mixes kinds of challenge: reaction, timing, precision, knowledge. | list per level |
| S3.6-2 | S3.6 | should | Knowledge challenges (bosses) teach their answer in play. | hints when the move is true |
| X1.6-3 | S3.4 | nice | Game speed can be changed. | yes/no |

### S4 Pacing, novelty & volume across the game

The shape of the whole game in intensity, novelty and length; waits and dead time.

Sub-aspects:

- S4.2 Pacing across the game: Chapters, bosses, hubs, minigames, extras: the shape of the whole.
- S4.3 Novelty cadence: How often something new appears; repetition.
- S4.4 Content volume & value for time: Levels, enemies, mechanics, bosses; hours of play; what the player gets for the time (or money) spent.
- S4.5 Downtime & waits: Waiting for platforms, vehicles, cards, loading; dead time.
- S4.7 Staging of key moments: How the game directs its peaks: a boss's entrance, a new line's first sight, an ability gained, a level's end, the encore's opening; camera, timing, silence, a sting, a name on screen. (Added by the lead from the red team.)

**Added after the red team (the lead, 11 Dec):** tempo, the fourth part of Davies's pacing model (how fast the action comes moment to moment), is judged here with the other three. S4.7 Staging of key moments is judged here too: a 1 has no peak staged (a boss simply starts); a 3 stages some (a name, a sting, a held camera) but not the rest; a 5 directs every peak with camera, timing, silence and sound.

**Why it matters.** Good pacing is invisible: the player never feels the lull or the wall. Bad pacing is the "this goes on" feeling that no art fixes, and on a phone it ends the session.

**What excellent looks like.** Silksong (memory): long loops of tension and benches, set-piece bosses, new areas every few hours; criticised for a hard first act (`p1-play:S20`). For a level game, Celeste: each chapter a new rule and an optional harder side (memory; `p1-play:S23`). Taylor's interest curve with lulls (`p1-play:S05`) and Davies' three parts of pace, impetus, threat and tension (`p1-play:S10`). The sources do not agree on one curve; use Taylor for the whole game's shape and Davies for waits and standing still. Intensity inside a level is scored in S2.2; flow as a felt state in Q2.3.

**Anchors.**
- **1:** One idea repeated; long waits; a flat shape; too little content for what the game promises.
- **3:** A new idea per level, bosses at fixed places, a finale, short forced waits. But some levels are largely spent standing still, the trip between levels is unjudged, and nobody has drawn the whole game's intensity curve.
- **5:** A whole-game curve drawn and met; novelty at a steady rate with late twists; no dead time; the length matches the promise and leaves the player wanting a little more.

**Measurables.** New rules per level; longest forced wait (about 5 s at most, S4.5-1); share of each route spent standing still; minutes to finish for a scripted sloppy player and, later, for a person.

**Only a person can judge.** S4.2-2, and whether any stretch drags.

**Key sources.** `p1-play:S05`, `S10`, `S20`, `S23`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| S4.2-1 | S4.2 | should | The whole game has a shape: openings, bosses at fixed places, a finale. | list of boss positions |
| S4.2-2 | S4.2 | should | The map between levels gives a breath, not a chore. | steps between levels |
| S4.3-1 | S4.3 | must | Something new arrives at a steady rate (about one idea a level). | new rules per level |
| S4.3-2 | S4.3 | should | Repetition is broken by changes of cast, place and rule. | enemy kit per level |
| S4.4-1 | S4.4 | should | The amount of content is stated and enough for the promise (levels, hours). | levels, bosses, minutes of play |
| S4.4-2 | S4.4 | nice | There is variety in what the player fights (kinds of enemy and boss). | enemy kinds, bosses |
| S4.5-1 | S4.5 | must | Forced waits are short (about 5 s or less). | longest forced wait |
| S4.5-2 | S4.5 | should | Little of a run is standing still. | share of the route still |
| S4.2-3 | S4.2 | should | The whole game's intensity is drawn as a curve and compared with an intended shape. | curve present yes/no; levels off the intended shape |

### S5 Onboarding & teaching

How a new player learns to play and gets to the fun.

Sub-aspects:

- S5.1 First minute & time to fun: From opening the game to the first satisfying moment.
- S5.2 Teaching the controls: Per device (touch, keys, gamepad): the controls taught in the device's own terms.
- S5.3 Teaching mechanics in context: Safe spaces, show don't tell, a lesson before a test.
- S5.4 Hints & help: Help text, signs, hints after failure; the right word at the right time.
- S5.5 Re-teaching & return: Reminders for returning players.
- S5.6 Approachability: For people who rarely play; reading load; the first failures.
- S5.7 Order of lessons: The order in which skills are taught across the game, so each lesson needs only what was taught before.

**Why it matters.** The first minute decides whether a phone player stays. Teaching by layout feels effortless; text walls and early unexplained deaths feel rough.

**What excellent looks like.** Silksong (memory): almost no text, the first area teaches by layout, and it is less generous with tutorials than the first game (`p1-play:S20`). **The better reference is Super Mario Bros. World 1-1** (`p1-play:S13`): a safe first screen, a first enemy that must be dealt with, terrain that shows jump height, no words. Cook: teach one skill at a time, in a chain (`p1-play:S11`; the order across the game is S5.7). Andersen and colleagues: tutorials help complex games and add little to simple ones (`p1-play:S12`). For a simple game, teach by layout and keep words for the touch controls, which layout cannot show.

**Anchors.**
- **1:** A wall of text or nothing; touch controls unexplained; early deaths from things never shown.
- **3:** A safe first level; each control shown when first needed, in the device's words; hints after failure. But teaching leans on signs, nobody has watched a first-time player, and the time to first control is unmeasured.
- **5:** First control within seconds of arrival and a first good moment within a minute; every rule taught by layout before it is tested, in a stated order; words only where layout cannot teach; watched first-time phone players never stall.

**Measurables.** Taps and seconds from arrival to first control (shared with I2.5); words read before first play; signs per level; stalls per watched first session.

**Only a person can judge.** S5.1-3 (time to fun), S5.2-1, S5.3-2.

**Key sources.** `p1-play:S11`, `S12`, `S13`, `S20`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| S5.1-2 | S5.1 | must | The first level is safe to fail in and has few threats. | enemies and hazards in the first level |
| S5.2-1 | S5.2 | must | The touch pad is understood without a manual. | the help line in the pad's words; playtest |
| S5.2-2 | S5.2 | must | Each new control is shown when first needed (dash, shield, duck). | key or button shown at first use |
| S5.3-1 | S5.3 | must | New rules are shown in a safe spot, then tested. | check teach spot per rule |
| S5.3-2 | S5.3 | should | Teaching is by seeing, with little text. | words read before first play; show-not-tell |
| S5.4-1 | S5.4 | should | Hints come after failure and say only what is true. | hint rules by boss |
| S5.4-2 | S5.4 | should | Help sits where it can be read safely (no sign under fire). | no thrower reaches a sign |
| S5.5-1 | S5.5 | should | A returning player is reminded of controls when something changes. | help line returns; map shows progress |
| S5.5-2 | S5.5 | should | Progress is restored on return. | what is saved |
| S5.6-1 | S5.6 | should | Reading load is low and the voice is the same in each language. | lines per sign; words per card |
| S5.6-2 | S5.6 | must | The first failures are gentle. | hearts, blink, free fall after a hit |
| S5.1-3 | S5.1 | should | A first-time player reaches a first satisfying moment (a stomp, a clean jump, a find) within the first minute. | seconds to the first moment a watched player enjoys |
| S5.7-1 | S5.7 | should | Skills are taught in an order in which each needs only skills already taught, written as a chain or table. | chain present yes/no; lessons that need an untaught skill |

### S6 Progression, reward & replay

Goals, rewards, unlocks and reasons to come back.

Sub-aspects:

- S6.1 Goals at every scale: Level, chapter, whole game; visibility of goals.
- S6.2 Rewards & collectibles: The moment of getting a reward: its feedback, display and pleasure.
- S6.3 Ability progression: Unlock moments, gating, growth of the moveset.
- S6.4 Completion & ending: Endings, extras, completion feedback.
- S6.5 Replay value: Times, records, modes, secrets, extras.

**Why it matters.** Goals always in view and rewards that answer at once make a game feel generous; a pickup that changes nothing feels like a missing feature. On a phone, a reason to come back is what turns a try into a habit.

**What excellent looks like.** Silksong (memory): abilities open new routes; a currency with real sinks; quests and a world to return to. For a level game, Celeste: strawberries as pure optional challenge, harder sides and a final chapter that reward skill, Assist Mode opening the same content to everyone (`p1-play:S08`, `S23`). Adams and Dormans' lock-and-key progression (`p1-play:S14`). Motivation (former S6.6) is scored in Q2 as felt; here only what the game gives.

**Anchors.**
- **1:** No goal beyond the end; pickups do nothing; no reason to play again.
- **3:** Goals at level, line and game scale, always visible; abilities given at marked moments and gated fairly; an ending that shows what the player did; records to beat. But collectibles change little, and no reward changes how the game is played.
- **5:** Every collectible matters and its pickup is a small event; abilities reopen old places; optional challenge rewards skill; completion is marked and worth chasing; players come back of their own accord.

**Measurables.** Per collectible: its effect; abilities and the levels they reopen; listed reasons to replay.

**Only a person can judge.** Whether collecting feels worth it (S6.2-2 as felt) and whether players return.

**Key sources.** `p1-play:S08`, `S14`, `S23`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| S6.1-1 | S6.1 | must | There are goals at level, line and whole-game scale. | list the goals |
| S6.1-2 | S6.1 | should | The goals are always visible to the player. | header or map shows them |
| S6.2-1 | S6.2 | must | Each pickup answers at once with sight and sound. | per pickup: feedback |
| S6.2-2 | S6.2 | should | Each collectible changes something the player cares about. | per collectible: its effect |
| S6.3-1 | S6.3 | must | An ability is given at a marked moment and used soon after. | unlock events |
| S6.3-2 | S6.3 | must | Earlier levels never need an ability the player does not yet have. | gating rule and its test |
| S6.4-1 | S6.4 | should | There is an ending and it shows what the player did. | ending states |
| S6.4-2 | S6.4 | should | Completion beyond the ending is marked (clean runs, all finds). | marks kept |
| S6.5-1 | S6.5 | should | There are reasons to replay (times, records, clean runs). | list |
| S6.5-2 | S6.5 | nice | There are replay reasons beyond a number (modes, secrets, extras). | list |

### S7 Social & shared play

Play with, against or beside other people, sharing and showing, and belonging around the game; including a deliberate absence of these.

Sub-aspects:

- S7.1 Play with others: Co-operative, competitive or asynchronous play: shared screens, ghosts, boards, passing the device.
- S7.2 Sharing & showing: Sharing a result, a picture or a link; showing the game to someone.
- S7.3 Belonging & community: Relatedness to other players or to the makers; community around the game; or a stated choice to have none.

**Why it matters.** Many holistic frameworks treat play with and around other people as its own aspect (MDA's fellowship, `p1-hol:S01`; PENS relatedness, `p1-hol:S04`; GEQ's social module, `p1-hol:S22`; Lazzaro's people fun, `p1-hol:S35`). For a single-player phone game it matters little to the feel in the hand; it matters to how a free game is shown and passed on.

**What excellent looks like.** Silksong has no multiplayer; its social life (speedruns, community) lives outside the game, so it sets no bar for features. For a free web game without accounts, the reference is a result that can be shared without tracking: a copied line of text or a card with the game's face (Wordle's shared result grid is the familiar case; memory, not in the phase 1 sources). **The bar is thin**: no phase 1 agent researched it, and the 13 framework elements that name it were mapped as forced fits.

**Anchors.**
- **1:** Nothing social and no decision about it; or a social feature that needs accounts or tracking against the game's own privacy rules.
- **3:** A written decision on social play; a way to share a result or a picture without an account; a way for players to reach the makers.
- **5:** Sharing is a small pleasure (a result card with the game's face); the phone can be passed to a second player without harming the first one's save; the absence of online play is stated and fits the game.

**Measurables.** Taps from an end card to a shared result; accounts or trackers needed (0); players per device supported.

**Only a person can judge.** Whether anyone would share.

**Key sources.** `p1-hol:S01`, `S04`, `S22`, `S35`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| S6.7-1 | S7.2 | nice | A player can share a time or a picture, or their absence is a choice written down. | share feature or decision |
| S6.7-2 | S7.2 | nice | A best time or a record can be compared with others, or the absence is chosen. | feature or decision |
| S7.1-1 | S7.1 | nice | The game supports some play with others (a shared device, ghosts, boards), or their absence is a written decision. | feature or decision |
| S7.3-1 | S7.3 | nice | Players can reach the makers or each other (a link, a credits page), or the absence is a stated choice. | channel or decision |

## World and words

### W1 Narrative & characters

The story and the people in it, and how they are delivered.

Sub-aspects:

- W1.1 Premise & stakes: Why the hero acts; what is at stake.
- W1.2 Structure & ending: Beginning, middle, end; payoff.
- W1.3 Delivery: Cards, bubbles, dialogue panels, signs, environment.
- W1.4 Protagonist: Personality through lines, poses, reactions.
- W1.5 Antagonists & others: Villains, bosses, enemies, bystanders.
- W1.6 Ludonarrative fit: Mechanics that express the story.

**Why it matters.** Nobody plays a platformer for its story, but a clear premise, a face to beat and an ending that pays off give each level a reason and the whole game a shape. Characters are where the tone becomes personal.

**What excellent looks like.** Silksong (memory, unverified by SOUND): a compact premise, the story told by places, by the people met and by optional pieces a player may never find; a silent heroine shown through action. Jenkins' four forms, evoked, enacted, embedded and emergent, say a game tells story mostly through space and action, not text (`p1-sound:S16`, fetched). Hocking's ludonarrative check: rules and story must agree (`p1-sound:S20`). For a light story in a small game, the premise fits one screen and the rest lives in the places. **The bar is thin**: Silksong's narrative details were not verified.

**Anchors.**
- **1:** No premise, or one that the play contradicts; characters are labels; the ending does not pay off the start.
- **3:** A premise in a few lines; a beginning, middle and end that pay off; story arriving by several routes; rules that express the story. But the hero has no voice or reaction outside one scene, the villain appears only at the end, and the stakes are told rather than felt.
- **5:** Stakes felt in play; a hero whose personality shows in poses and reactions throughout; antagonists that build before they are fought; story carried mostly by places and action, with optional depth; players can retell it.

**Measurables.** Lines in the premise; levels before the main antagonist is seen; scenes in which the hero reacts; places with embedded story.

**Only a person can judge.** W1.1-2, and whether the story moves anyone.

**Key sources.** `p1-sound:S16`, `S20`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| W1.1-1 | W1.1 | must | The premise can be said in a few lines at the start. | lines |
| W1.1-2 | W1.1 | should | The stakes are felt in play, not only stated. | design question |
| W1.2-1 | W1.2 | must | The game has a beginning, middle and end with a payoff. | yes/no |
| W1.2-2 | W1.2 | should | The ending pays off the opening in tone and content. | yes/no |
| W1.3-1 | W1.3 | should | Story arrives by several routes: card, sign, bubble, panel, place. | count of routes |
| W1.3-2 | W1.3 | nice | The story can be read again after the opening. | yes/no |
| W1.3-3 | W1.3 | should | Story text per screen is short enough not to stop play. | lines per sign |
| W1.4-1 | W1.4 | should | The hero has a personality shown by lines, poses or reactions. | yes/no; where |
| W1.4-2 | W1.4 | nice | The hero's personality is shown outside the one scene that talks. | yes/no |
| W1.5-1 | W1.5 | should | The villain appears early enough to build up before the fight. | levels before first appearance |
| W1.5-2 | W1.5 | should | Each boss has a voice or a line of its own. | count with lines |
| W1.5-3 | W1.5 | should | Ordinary enemies belong to their place. | yes/no |
| W1.6-1 | W1.6 | should | The rules express the story (stomping breaks the spell). | yes/no |
| W1.6-2 | W1.6 | should | Level rules fit the place they happen in. | yes/no |

### W2 World, setting & sense of place

The game's world: identity, logic, culture, life.

Sub-aspects:

- W2.1 Setting identity: Each place recognisable and itself; the frame that joins them.
- W2.2 Environmental storytelling & optional lore: Places that tell what happened or what goes on; story depth a player may find or miss, rewarding curiosity without blocking play.
- W2.3 World logic & consistency: The world's rules; what belongs where.
- W2.5 Living world: Ambient life, answers to the player, time of day.

**Why it matters.** A game set in a real city is judged by those who know it and loved by those who do not, if the place feels specific. Places that tell what happened make a short level memorable.

**What excellent looks like.** Silksong (memory, unverified): regions with their own architecture, creatures, music and rules that hang together. Wolf: a world's maps, cultures and languages agree with one another, and the best hint at what lies beyond (`p1-sound:S19`). Carson and Smith and Worch: stage evidence so a player can say what happened (`p1-sound:S17`, `S18`). Night in the Woods is the reference for a specific, small, real-feeling place with a deadpan voice (`p1-sound:S32`, secondary). Optional lore (merged here from SOUND's proposal) is how Silksong-like worlds reward curiosity. Edwards' "allegorical distance" is the lens for how a real place reads to outsiders (`p1-sound:S25`); that reading is scored in X2.5.

**Anchors.**
- **1:** Places are generic backdrops; the world breaks its own rules; nothing lives.
- **3:** Every level a recognisable place inside a frame that ties them; world rules stated and held in picture; evidence in signs and props; life shown in pictures. But the world is silent, time and weather change only the sky, and optional lore is thin.
- **5:** Each place specific to someone who knows it and intriguing to someone who does not; world rules held in picture, sound and words; places that tell what happened; optional lore that rewards a look; a world that lives in sight and sound and answers the player.

**Measurables.** Places with staged evidence; breaks of the world's rules in sound or picture (count); optional lore pieces off the main path.

**Only a person can judge.** W2.2-2, and the reading of a local and of an outsider.

**Key sources.** `p1-sound:S16`, `S17`, `S18`, `S19`, `S25`, `S32`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| W2.1-1 | W2.1 | must | Each level is a recognisable place that is itself. | levels with a named real place |
| W2.1-2 | W2.1 | should | A frame ties the places together (a line, a map, a vehicle). | yes/no |
| W2.2-1 | W2.2 | should | Places carry evidence of what happened or goes on, in signs and props. | signs per level |
| W2.2-2 | W2.2 | nice | A player can say what happened in at least some places. | playtest question |
| W2.3-1 | W2.3 | should | The world has stated rules: what belongs where, what the invaders look like. | yes/no |
| W2.3-2 | W2.3 | should | Colour and sound obey the same rules as the story does. | yes/no |
| W2.5-1 | W2.5 | should | Places have ambient life that shows without the player. | yes/no |
| W2.5-2 | W2.5 | nice | The sound of a place changes with time of day or weather. | yes/no |

### W3 Tone, humour & writing

The voice of the game in words and attitude.

Sub-aspects:

- W3.1 Tone & consistency: The intended tone and control of it.
- W3.2 Humour: Jokes, timing, voice; whether they land.
- W3.3 Writing quality: Lines, signs, cards, hints: clarity, brevity, character.
- W3.4 Voice in every language: Equal quality and character in each language.
- W3.5 Emotional range & arc: Wonder, tension, triumph, warmth: the range and its shape.

**Why it matters.** A dry voice held across every sign gives a small game a character that screenshots cannot. Because the voice is plain, a slip (a joke that misses, a rule broken) shows at once.

**What excellent looks like.** Humour: Dormann and Biddle's three theories (superiority, incongruity, relief) and the finding that humour can smooth and sustain play (`p1-sound:S21`, secondary); Dormann's catalogue of verbal and visual devices (`p1-sound:S30`). Night in the Woods for place-rooted dry humour (`p1-sound:S32`). Silksong: terse speech from small characters (memory). Translation keeps the experience, not the words (O'Hagan and Mangiron, `p1-sound:S22`). Silksong's own weak spot here: its Simplified Chinese text drew heavy criticism at launch and was replaced by a fan translation in a patch (`p1-sound:S27`, secondary). Content risk from naming real people is scored in X2.7; whether such a joke lands is scored here.

**Anchors.**
- **1:** No consistent voice; jokes misfire; text is long or unclear; one language is a poor copy.
- **3:** A written voice rule mostly held; short, clear signs measured on phone sizes; both languages complete. But some lines break the rule, no native speaker has reviewed either language, words carry wit but little warmth or tension, and no one is on record as having laughed.
- **5:** An unmistakable voice in every line of both languages; jokes that land with locals and outsiders in a watched session; words that carry warmth and tension as well as wit, in a planned arc.

**Measurables.** Breaks of the written voice rule (count); lines per sign and words per line; native review (yes/no per language).

**Only a person can judge.** W3.2-1, W3.4-2, W3.5-2.

**Key sources.** `p1-sound:S21`, `S22`, `S27`, `S30`, `S32`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| W3.1-1 | W3.1 | must | The intended tone is written down and the text holds to it. | rule found; deviations, count |
| W3.1-2 | W3.1 | should | Rules about voice (exclamation marks, puns) are kept in all text. | deviations, count |
| W3.2-1 | W3.2 | must | The jokes land with a player; none misfires or offends. | playtest question |
| W3.2-2 | W3.2 | should | Humour is rooted in the place and its manners. | examples |
| W3.3-1 | W3.3 | must | Signs and cards are short and clear. | lines per sign; words per line |
| W3.3-2 | W3.3 | should | Hints appear when the player needs them and no sooner. | yes/no |
| W3.3-3 | W3.3 | should | One word means one thing (glamour, rune, bracteate). | yes/no |
| W3.4-1 | W3.4 | must | Both languages are complete and in step. | automated test, yes/no |
| W3.4-2 | W3.4 | must | Each language reads as native and keeps the joke. | native review, yes/no |
| W3.5-1 | W3.5 | should | The game shows more than one feeling: calm, tension, triumph, warmth. | list |
| W3.5-2 | W3.5 | nice | The feelings change over the game in a planned shape. | yes/no |

## Visuals

### V1 Art direction & visual identity

The visual concept and its rules, held across everything.

Sub-aspects:

- V1.1 Style definition & its upkeep: A stated style (bible, rules, constraints), its fit to the game, and the sheets, checks and tools that keep new art in it.
- V1.2 Coherence across assets: One hand: figures, places, props and effects belong together (the interface's share is judged in I1.7).
- V1.3 Colour script: Each level's palette and light as part of a planned whole.
- V1.4 Shape language & silhouettes: Shapes that say what things are and how they feel.
- V1.5 Originality & memorability: A screenshot that is recognisably this game.

**Why it matters.** A player forgives a plain look but not a mixed one. One loose piece (a different typeface, a smooth gradient, a stock icon) tells the eye that the whole was assembled, not made. The owner loves Silksong's art; the target is 5.

**What excellent looks like.** Silksong keeps one hand across a large world: figures drawn with thick dark outlines and simple shapes, backgrounds painted in layers, each area its own colour and mood, one interface style; the gilded excess of its citadel is planned against a calm green start (`p1-look:S22`; area-palette details partly memory). No public numbers exist for its art. For planning colour over a whole work, the colour script of animated film is the better reference (`p1-look:S15`). For pixel identity, Celeste: one outline policy and a strict palette per chapter (memory). Silksong has no documented weak spot here.

**Anchors.**
- **1:** No stated style; figures, places, words and effects come from different hands; levels are coloured one by one with no plan; a screenshot could be any game.
- **3:** A written style bible enforced by checks; figures and places share one hand; one distinctive idea runs through the game. But the interface and its words are a second hand, no colour script plans the order of levels, several levels share one sky, and shape language is left to colour.
- **5:** One hand in everything on screen, the interface included (or a contrast so deliberate it reads as part of the style); a colour script across the whole game with an arc; shape language that says what things are without colour; any single screenshot names the game.

**Measurables.** Pieces on five screenshots that do not belong to the hand (count); a colour script (yes/no) and levels that share a palette family; silhouette distance between threat classes (the game's test uses 12 art px).

**Only a person can judge.** V1.5-1 (blind recognition by three people), and whether the whole feels like one thing.

**Key sources.** `p1-look:S15`, `S16`, `S22`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| V1.1-1 | V1.1 | must | A written style definition exists (pixels, colour, words, motion). | yes/no; where it lives |
| V1.1-2 | V1.1 | should | The definition is enforced by checks a new asset must pass. | count of automated checks that hold it |
| V1.2-1 | V1.2 | must | Figures, places, interface and effects read as one hand on a screenshot. | judge on 5 screenshots; list the pieces that do not belong |
| V1.3-1 | V1.3 | must | Each level has a planned palette, time of day and mood, written down. | yes/no per level |
| V1.3-2 | V1.3 | should | The order of levels has a planned arc of colour and light. | yes/no; a colour strip exists |
| V1.4-1 | V1.4 | must | Each threat class has a silhouette unlike the others. | minimum distance between silhouettes, in art pixels |
| V1.4-2 | V1.4 | should | Shape tells friend from foe, not colour alone. | yes/no with examples |
| V1.5-1 | V1.5 | should | A single screenshot is recognisably this game. | blind ID by 3 people |
| V1.5-2 | V1.5 | should | One distinctive visual idea runs through the whole game. | name it; count levels that carry it |

### V2 Pixel art & rendering craft

The craft of the pixels and how they reach the screen.

Sub-aspects:

- V2.1 Grid integrity & scaling: One pixel size; no mixed resolutions; integer scaling; crisp on high-density screens; sub-pixel choices.
- V2.2 Ramps, shading & materials: Tones per material, hue shifting, light direction.
- V2.3 Lines & clusters: Outlines, jaggies, clusters, anti-aliasing, dithering; no pillow shading or noise.
- V2.4 Detail density & noise: Detail where the eye should go; calm elsewhere.
- V2.5 Character & creature sprites: Proportions, appeal, faces, consistency.
- V2.6 Environment & props: Tiles, buildings, props: variation, seams, materials.
- V2.7 Motion on the pixel grid: How things moving by less than one art pixel are shown (camera, layers, figures, shake): snapped to whole pixels or drawn between them, by one rule, without shimmer or stepping.

**Why it matters.** Crisp, consistent pixels are seen every second. Broken scaling or noisy clusters read as cheap even to someone who cannot say why.

**What excellent looks like.** Silksong is not pixel art and is not the bar. **Celeste is** (memory, not verified this session): a small hero that reads through a strict palette, few tones, a strong hair-colour signal and chunky clusters, at a screen of about 320 x 180 art pixels; Owlboy for pixel light and detail, Eastward for scene density (memory). The craft rules come from the teaching sources: clusters, not scatter; even line steps; no pillow shading; no one-pixel limbs; hue shifted along a ramp (about 20 degrees a step per Slynyrd); a few tones, never a gradient (`p1-look:S04` to `S07`). The game's own earlier study found its grain (hero about 1/14 of the screen height on desktop) in line with loved games, and tones, frames and tile texture to be the gap (`p1-look:S13`). Motion on the pixel grid (V2.7, merged from FEEL's and LOOK's proposals) is scored here: everything that moves by less than an art pixel follows one stated rule. Drawing everything in code (ADR 0002) makes pixel work costly to author: judge the result, not the method.

**Anchors.**
- **1:** Mixed pixel sizes, blur or non-integer scaling; noisy clusters, pillow shading, banding; figures without appeal.
- **3:** One grid at integer scale, crisp on every density; clean clusters; ramps of 3 to 5 tones; one light direction; textured ground without seams; every enemy with its own frames. But a second pixel size exists by design, ramps barely shift hue, the lane's backdrops compete in detail, slow motion has no stated grid rule, and the hero's appeal at phone size is unjudged.
- **5:** Celeste-grade: one pixel size everywhere, ramps that shift hue on purpose, detail placed where the eye should go, figures with appeal at the size the phone shows them, one rule for sub-pixel motion with no stepping or shimmer.

**Measurables.** Scale factor on three phone sizes (whole numbers); exceptions to one pixel size (list); tones and hue step per ramp (about 20 degrees a step as reference); saturation and brightness of backdrops against the lane.

**Only a person can judge.** V2.5-1, and whether slow motion steps or shimmers on a phone (V2.7).

**Key sources.** `p1-look:S04`, `S05`, `S06`, `S07`, `S13`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| V2.1-1 | V2.1 | must | The art is scaled by a whole number of device pixels and drawn crisp. | yes/no; scale factor on 3 phone sizes |
| V2.1-2 | V2.1 | must | Nothing drawn in the world breaks the single pixel size (rotation, blur, half-pixels, a second grid). | list exceptions |
| V2.2-1 | V2.2 | must | Each material is a ramp of 3 to 5 tones with a shift of hue from light to shade. | count tones; hue step in degrees (reference 20) |
| V2.2-2 | V2.2 | should | One light direction holds across figures, ground and props. | yes/no |
| V2.3-1 | V2.3 | must | There is one outline policy and it is applied everywhere. | yes/no; list exceptions |
| V2.3-2 | V2.3 | should | The sprites are free of pillow shading, banding, stray pixels and one-pixel limbs. | inspect each sheet at 4x |
| V2.4-1 | V2.4 | must | Detail is concentrated on the play lane; backgrounds are calmer. | compare detail near and far on 5 shots |
| V2.4-2 | V2.4 | must | Background saturation and brightness bands sit below those of the lane things. | measured bands (reference: calm far, strong near) |
| V2.5-1 | V2.5 | must | The hero has appeal and a recognisable face or head shape at phone size. | judge at the phone scale |
| V2.5-2 | V2.5 | must | Every enemy has an idle, a move cycle and a death built from its own shape. | count frames per kind |
| V2.6-1 | V2.6 | should | Surfaces are textured, tile without visible seams and vary. | inspect ground sheets |
| V2.6-2 | V2.6 | should | Props belong to their place and are not reused wrongly. | count unique props per level |
| V2.7-1 | V2.7 | should | One stated rule governs how everything that moves by less than one art pixel is drawn (camera, layers, figures, shake). | rule found yes/no; exceptions listed |
| V2.7-2 | V2.7 | should | Slow movers (clouds, far layers, a slow camera ease) neither step visibly nor shimmer at 60 Hz on a phone. | judged on a device; needs a person |

### V3 Colour, light & atmosphere

Value, palette, lighting and air in each scene.

Sub-aspects:

- V3.1 Value structure: Light and dark grouping; focal contrast.
- V3.2 Palette harmony: Colour relations within a scene.
- V3.3 Lighting: Sources, time of day, night, glow, shadows.
- V3.4 Atmosphere: Haze, weather, particles in the air.
- V3.5 Mood per place: Each place's feeling through colour and light.

**Why it matters.** Value decides what the eye reads first; harmony and light make a picture feel finished; mood makes each place worth arriving in.

**What excellent looks like.** Silksong colours each area as its own mood and keeps a clear value gap between the play plane and what lies behind (play memory; the one fetched source on its layers says nothing of blur or focus, `p1-look:S22`). The method references: Gurney on value groups, light temperature and the loss of contrast with distance (`p1-look:S14`); the colour script (`p1-look:S15`); Team Fortress 2 on warming toward light, cooling toward shade, and marking play features by value (`p1-look:S09`, fetched); Slynyrd's ramp rules (`p1-look:S06`).

**Anchors.**
- **1:** Flat or muddy value; colours unrelated; lighting absent or contradictory; places differ only in props.
- **3:** Time of day per level with its light (tints, lamps, windows); the hero separated by value from every ground (tested); air and haze per level. But bright day backdrops crowd the lane, many day levels share one sky, figures get no light from lamps, and no one has checked whether a mood can be named from a screenshot.
- **5:** Every scene built on a clear value plan with the lane strongest; a small, related palette per scene; light that touches figures and props; weather and air where the place calls for them; a mood a stranger can name from one picture.

**Measurables.** Brightness and saturation bands of backdrops against lane things; distinct sky and palette families across the levels; CIEDE2000 distance of figures to grounds (the game tests it); levels with weather or particles.

**Only a person can judge.** V3.5-2.

**Key sources.** `p1-look:S06`, `S09`, `S14`, `S15`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| V3.1-1 | V3.1 | must | The play plane has the strongest value contrast in the scene; far layers are compressed. | brightness and saturation bands, lane versus backdrop |
| V3.1-2 | V3.1 | must | The hero is separated by value from every ground in the game. | minimum colour difference (CIEDE2000) versus a stated threshold |
| V3.2-1 | V3.2 | should | The colours in one scene are few and related. | count colours; hue spread |
| V3.2-2 | V3.2 | should | New colours go through a shared palette and are not written ad hoc. | count of inline colours |
| V3.3-1 | V3.3 | must | Each level has a stated time of day and its light follows it (tint, lamps, windows). | yes/no per level |
| V3.3-2 | V3.3 | should | Figures and props cast shadows that agree with the light. | yes/no; the direction |
| V3.4-2 | V3.4 | nice | Weather or particles in the air exist where the place calls for them. | list levels |
| V3.5-1 | V3.5 | must | Each place feels different in colour and light from its neighbours. | count distinct sky and palette families across 16 levels |
| V3.5-2 | V3.5 | should | The mood intended for a place can be named from a screenshot. | 3 observers name it |

### V4 Readability & visual hierarchy

What matters for play is seen first, at a glance, at speed, on a small screen.

Sub-aspects:

- V4.1 Figure-ground separation: Hero, threats and things to use stand off their backgrounds: value, outline, rim or edge light.
- V4.2 Role coding: Colours and shapes that mean hurts, stand here, take, use.
- V4.3 Silhouettes at screen size: Shapes readable at the size a phone shows them.
- V4.4 Noise in the play space: Busy backgrounds, crowds and effects competing with play.
- V4.5 Readability in motion: At speed, during effects, at night.

**Why it matters.** An unreadable threat feels unfair; an unreadable platform feels like a missed jump. A beautiful game is still clumsy if the eye cannot parse it at speed on a small screen.

**What excellent looks like.** Team Fortress 2 states the method: a unique silhouette for every class, readable without shading; value and hue for shading; rim light to lift figures; value to mark play features (`p1-look:S09`, fetched; rim light folded into V4.1 from LOOK's proposal). Silksong (play memory, unverified): dark, outlined figures on softer grounds, foreground leaves blurred and darkened; its known weak spot is that dark, busy areas can hide small hazards. For pixel games, Shattered Pixel Dungeon makes floors dull and dark, sprites bright, and puts a shadow under every figure (`p1-look:S13`). Norman's signifiers apply to role marks (`p1-look:S11`).

**Anchors.**
- **1:** The hero or threats blend into grounds; colours mean different things in different places; effects and decoration hide the play.
- **3:** A role code (what hurts, what moves, where to stand, what to use) held across all levels and kept off scenery; threats stand out by colour, rim and shadow, also at night; nothing in front hides the lane (tested). But the hero is found by position rather than shape on a phone, small bosses and enemies are unmeasured at phone size, and reading at speed is untested.
- **5:** Hero and threats found at once at the phone's real size, at speed, at night and during effects; silhouettes that read in black fill at that size; the busiest scenes still put the lane first; a first-time player never misreads a role.

**Measurables.** Time to find the hero in a 390 x 844 screenshot (a second or less); colour distance per pair (tested); boss and enemy size in CSS px on that phone; role colours used by scenery (0).

**Only a person can judge.** V4.1-1, V4.5-2.

**Key sources.** `p1-look:S09`, `S11`, `S13`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| V4.1-1 | V4.1 | must | The hero is found at once on every background, at phone size. | time to find in a screenshot at 390 x 844 (reference: under 1 s) |
| V4.1-2 | V4.1 | must | Every threat is found at once on every background. | same test |
| V4.2-1 | V4.2 | must | A fixed colour or mark means hurts, stand here, take, use. | the table; consistency across 16 levels |
| V4.2-2 | V4.2 | should | Role colours are not used by scenery. | automated check yes/no |
| V4.3-2 | V4.3 | should | The bosses and small enemies are legible at phone size. | size in CSS px at 390 x 844 |
| V4.4-1 | V4.4 | must | Nothing in front hides what must be read. | automated check yes/no |
| V4.4-2 | V4.4 | should | Effects and decoration do not compete with the lane. | judge on the busiest 3 shots |
| V4.5-1 | V4.5 | must | Threats stay readable at night and in dark places. | judge night shots |
| V4.5-2 | V4.5 | should | Readability holds at speed and during effects (flash, shake, dash). | play test on a phone |

### V5 Depth, parallax & layering

The illusion of depth: layers, motion parallax, atmosphere, foreground.

Sub-aspects:

- V5.1 Layers & speeds: Number of layers, spread of speeds, independent motion of layers.
- V5.2 Atmospheric perspective: Value, saturation and detail falling off with distance.
- V5.3 Foreground layers & focus: Things in front of the play plane; framing; near and far layers softened or darkened so they do not compete; never hiding what must be read.
- V5.5 Parallax quality: Smoothness, pixel snapping, vertical parallax, seams.
- V5.6 Other depth cues: Occlusion, scale, shadows, light; receding planes.

**Why it matters.** Motion parallax is felt every second of scrolling and is what turns a scene into a place. The owner named Silksong's parallax and layered depth as a love: the target is 5.

**What excellent looks like.** Silksong builds its world from layers placed at real depths in a 3D scene, so parallax follows the camera naturally (`p1-look:S22`, fetched; it cites a fan's debug tool and gives no layer count). Blur, focus and a layer count could not be verified: **no anchor uses a Silksong number**. Perception research: occlusion and relative size work at every distance, motion parallax is strongest near, aerial perspective at long range (Cutting and Vishton, `p1-look:S12`). The best pixel reference with numbers is Open Surge's background files as measured by this repository's earlier study (`p1-look:S13`): 15 to 20 layers a theme, up to 15 speeds in one level, 13 or 14 layers moving on their own, and 3 layers in front of the player in an indoor theme. Near and far layers are softened or darkened so they never compete with the lane (focus, folded into V5.3). Independent motion in layers is a depth cue (V5.1); ambient animation itself is scored in V6.7.

**Anchors.**
- **1:** One flat backdrop, or two layers at one speed; nothing in front of the lane; distance does not fade.
- **3:** Three or four scroll speeds with aerial fade toward the air; a few foreground pieces in some levels; snapped, seamless parallax by design; shadows ground the figures. But few distinct speeds, foreground in under two thirds of the levels, little vertical parallax on upright screens, and smoothness never seen on a phone.
- **5:** Many distinct speeds from sky to lane (Open Surge's range), several layers moving on their own, foreground in every level that frames without hiding, near and far layers softened so the lane stays first, vertical parallax on tall screens, and a person on a phone calls the scrolling smooth and deep.

**Measurables.** Distinct scroll speeds between sky and lane (Open Surge up to 15; 5 as a floor); layers moving on their own; foreground pieces per level and share of levels with any; fade fraction per layer; vertical parallax (yes/no).

**Only a person can judge.** V5.5-1, and the felt depth while scrolling.

**Key sources.** `p1-look:S12`, `S13`, `S22`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| V5.1-1 | V5.1 | must | The scene has many distinct scroll speeds between sky and lane. | count (reference: 5 minimum, Open Surge up to 15) |
| V5.1-2 | V5.1 | should | Some layers move on their own. | count |
| V5.2-1 | V5.2 | must | Value and saturation fall off with distance. | fade fraction per layer |
| V5.2-2 | V5.2 | should | Detail falls off with distance. | judge on 3 shots |
| V5.3-1 | V5.3 | must | There are things in front of the play plane, often enough to be felt. | count per level; share of levels |
| V5.5-1 | V5.5 | must | Parallax is smooth and snapped to the device pixel, with no seams. | code review; felt smoothness needs a phone |
| V5.5-2 | V5.5 | should | Vertical parallax exists on tall levels and upright screens. | yes/no |
| V5.6-1 | V5.6 | should | Occlusion, scale and receding planes are used. | list |
| V5.6-2 | V5.6 | should | Figures are tied to the ground by shadows. | yes/no |
| V5.1-3 | V5.1 | should | Distinct scroll speeds between sky and lane are counted per level (speeds, not canvases). | speeds per level; Open Surge up to 15 |

### V6 Animation & effects

Motion of figures and effects: coverage, principles, craft.

Sub-aspects:

- V6.1 Hero animation set: States covered, frame counts, idles, transitions.
- V6.2 Animation principles: Anticipation, follow-through, squash and stretch, arcs, timing and spacing.
- V6.3 Transitions & blending: No pops between states.
- V6.4 Enemy & boss animation: Idles, cycles, tells, hits, deaths.
- V6.5 Secondary motion: Cloth, hair, props reacting.
- V6.6 Visual effects: Particles, impacts, weather, water, light effects; coherence with the style.
- V6.7 Environmental & ambient animation: Props, crowds, nature, machines, water, clouds and life moving on their own, in every layer.

**Why it matters.** The hero is on screen every second; his motion is the surface of the controls. Game animation exists to serve responsiveness (Cooper, `p1-look:S02`): rich motion that never delays an input is the target.

**What excellent looks like.** Silksong is hand-animated with a very large set of frames for its heroine (a fan sprite sheet reports over 400, `p1-look:S23`, secondary: **not used in any anchor**). In the first game, animation ran at a lower rate than the controls and backgrounds were animated in code (`p1-look:S24`, secondary). The twelve principles and Cooper's fundamentals give the checklist (`p1-look:S01`, `S02`). For pixel budgets, Shattered Pixel Dungeon's rat has 15 frames over four states (idle 2, run 5, attack 5, death 4; `p1-look:S13`). Celeste is the better reference for a small hero in a precise platformer (memory). Environmental and ambient animation (V6.7) now includes life moving in the background layers.

**Anchors.**
- **1:** States without poses; figures slide; pops between states; effects out of style.
- **3:** Every hero state has a pose; enemies have idle, move, tell, hit and death by rule; cloth lags the body; dust and trails in style; machines, crowds and water move. But cycles are short (a 4-frame run), anticipation is missing where it would not delay control, bosses share the enemies' machinery, and loops are unjudged in motion.
- **5:** Cycles long enough to read as weight (run 6 to 8 frames or more), anticipation and follow-through wherever they cost no control, no pops, standing turns, bosses animated richer than enemies, props and plants that answer the player, and effects that a person calls alive and in style.

**Measurables.** Frames per state for the hero (run, idle, land) and per boss; states without a pose (0); known pops (0); reacting props per level.

**Only a person can judge.** V6.7-2, V6.5-2 (whether reactions read), and the felt timing.

**Key sources.** `p1-look:S01`, `S02`, `S13`, `S24`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| V5.4-1 | V6.7 | should | Water, clouds, birds, smoke and flames move without the player. | list |
| V6.1-1 | V6.1 | must | Every state the hero can be in has its own pose. | list states without a pose |
| V6.1-2 | V6.1 | should | Run, idle and landing have enough frames. | frames per cycle (reference: run 5 to 8, idle 2 or more) |
| V6.2-1 | V6.2 | should | Anticipation, follow-through and squash appear where they should and are cut to few frames. | list moves with and without |
| V6.2-2 | V6.2 | should | Timing and spacing are chosen, not uniform. | frame spacing of 3 moves |
| V6.3-1 | V6.3 | must | No pops between states. | list known flicker or pose-pop faults |
| V6.3-2 | V6.3 | should | Turning has its own motion. | yes/no for hero and enemies |
| V6.4-1 | V6.4 | must | Each enemy has idle, move, tell, hit and death. | count per kind |
| V6.4-2 | V6.4 | must | Bosses are animated richer than enemies. | frame counts, states |
| V6.5-1 | V6.5 | should | Cloth and hair lag the body. | yes/no |
| V6.5-2 | V6.5 | nice | Props and plants react to the player. | list |
| V6.6-1 | V6.6 | should | Dust, impacts and trails exist and match the style. | list |
| V6.6-2 | V6.6 | should | Effects stay inside the style (no blur, gradient, rotation where the bible forbids it). | list exceptions |
| V6.7-1 | V6.7 | should | Props, crowds, machines and nature move. | list per level |
| V6.7-2 | V6.7 | nice | Loops are varied and seamless. | judge |

## Audio

### A1 Music & score

The music: where it plays, what it is, how it follows play.

Sub-aspects:

- A1.1 Coverage: Where music plays; silence by choice vs absence.
- A1.2 Composition & identity: Themes, leitmotifs, instrumentation and timbre; memorability.
- A1.3 Variety: Per place, chapter, boss, menu, extra.
- A1.4 Adaptivity: Layers, re-sequencing, stingers; music that answers play.
- A1.5 Transitions & loops: Seamless loops, crossfades, loop fatigue.
- A1.6 Fit with art and theme: The music's world matches the picture's.

**Why it matters.** Music is what a player carries out of a game and hums. A score present where it should be, tied to places and quiet by choice makes a game feel finished at once; its absence is felt in every second of every level. The owner named Silksong's score as one of the things he loves, so the target is 5.

**What excellent looks like.** Silksong (`p1-sound:S33`, fetched interview with the composer): a hybrid of live recording and samples with solo violin and viola, more strings and woodwinds than the first game; each area its own palette (sacred choral writing for the Citadel, a choir with mining percussion for the Docks; a boss track whose strings are played to sound like a distorted guitar); every track in at least two stems so the arrangement can thin in small spaces; silences valued because they make the music hit harder. Its weak spot, in the composer's words: the heroine's theme was meant to recur more, but the music had to follow the areas. No track count was verified; do not state one. For a score made by a synth, **Shovel Knight** is the reference (`p1-sound:S26`, fetched): a fixed set of synthesised voices, a few added channels in the same idiom, music written as tracker data, effects layered over the music so no part drops out. ZzFXM shows songs as arrays of numbers in a size budget (`p1-sound:S29`). A synth cannot match an orchestra's timbre; it can match the structure: themes per place, layers that thin, chosen silence, a returning motif. Those are what to score.

**Anchors.**
- **1:** Music in one place or nowhere; silence that is absence, not a decision.
- **3:** Music in every main context (by level, line or group of levels, bosses, the map) or a written, tested decision of silence for each place without it; a recognisable theme; seamless loops. But few pieces, little that answers play, and one side of the game's theme unscored.
- **5:** Themes for places and for both sides of the game's theme; a motif that returns across pieces; stems that thin and swell with play; stingers at events; failure and transitions treated musically with fades or bridges; loops long enough not to tire; players hum it afterwards.

**Measurables.** Share of scenes with music or a recorded decision of silence; number of distinct pieces; shared motifs; stems per piece and what drives them; loop length against time spent in the scene; hard cuts against fades.

**Only a person can judge.** A1.5-1, A1.5-3, and whether the music is memorable.

**Key sources.** `p1-sound:S26`, `S28`, `S29`, `S33`; SOUND-ADAPTIVE, SOUND-COLLINS.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| A1.1-1 | A1.1 | must | Every level scene has its own music, or a recorded decision that it is silent. | count scenes with music or a decision, of all scenes |
| A1.1-2 | A1.1 | should | The line map and the cards between levels have music or a designed ambience. | yes/no per screen |
| A1.1-3 | A1.1 | nice | Where music is absent by choice, the choice is written down and tested. | yes/no |
| A1.2-1 | A1.2 | must | A theme or motif returns in at least two pieces, so the score has an identity. | count of shared motifs |
| A1.2-2 | A1.2 | should | The timbres are chosen to say something about the place or the side (calm or loud). | design question |
| A1.2-3 | A1.2 | must | The music is original and carries no real song, riff or melody. | yes/no |
| A1.3-1 | A1.3 | must | Distinct pieces exist for places, bosses, the map and the ending. | count of distinct pieces |
| A1.3-2 | A1.3 | should | The two lines of the game and the three bosses sound different from each other. | yes/no per group |
| A1.4-1 | A1.4 | should | Music layers add or drop with the play state. | number of layers; what drives them |
| A1.4-2 | A1.4 | should | Events are marked by stingers or musical transitions, not only by effects. | yes/no |
| A1.4-3 | A1.4 | nice | A lost life or a restart is handled musically. | design question |
| A1.5-1 | A1.5 | must | Loops start and end on a bar line with no audible seam. | yes/no; unknown without listening |
| A1.5-2 | A1.5 | should | The music ends or changes with a fade or a bridge, not a hard cut. | yes/no |
| A1.5-3 | A1.5 | should | Loop length is long enough for the time a player spends in the scene. | loop seconds against scene seconds |
| A1.6-1 | A1.6 | must | The music's world matches the picture and the stated theme on both sides of it. | design question |
| A1.6-2 | A1.6 | should | The score treats the quiet side of the theme (calm Oslo) as seriously as the loud one. | yes/no |
| A1.1-4 | A1.1 | should | Each place without music has a designed sound instead (an ambient bed, a stinger) or a written reason for silence. | places with neither |

### A2 Sound effects, ambience & voice

Every sound that is not music.

Sub-aspects:

- A2.1 Event coverage: Every action and event has a sound.
- A2.2 Quality, character & sonic palette: Timbre and design of each sound; a stated palette (waveforms, envelopes, registers) that every sound obeys; a sonic identity.
- A2.3 Variation: Pitch and timing variation, alternates; no repetition fatigue.
- A2.4 Ambience & soundscapes: Place sounds, weather, crowds, water, room tone.
- A2.5 Voice & vocalisation: Grunts, barks, talk blips, shouts.
- A2.6 Interface sounds: Menus, map, cards, buttons.
- A2.7 Sound as information: The game can be read by ear: tells, hazards, pickups and states are told apart by sound alone where it matters.

**Why it matters.** A jump, a hit and a pickup are felt through the ear as much as the eye; good animation with thin sound feels thin in the hand. Variation and ambience keep a good sound from turning into noise by the fiftieth hearing.

**What excellent looks like.** Silksong's sound-effect design was not documented in any source SOUND could open: **treat its effects bar as unverified** and use practice. The practice bar: every event covered; neighbouring events differ by ear (IEZA's effect and interface domains, `p1-sound:S02`); repeated sounds vary in pitch, timing or by alternates (`p1-sound:S06`); each place has a continuous bed under the events (IEZA's zone domain); characters and the interface have voices; the game can be read by ear where it matters (A2.7, from Jorgensen's usability function, `p1-sound:S03`). For a synthesised set, the sfxr parameter model (a few waveforms, a three-stage envelope, a slide, mutation into variants; `p1-sound:S14`) and Shovel Knight's rule that effects must not displace music (`p1-sound:S26`). A phone speaker plays little below a few hundred hertz, so thump must also carry in the middle frequencies (A3.7).

**Anchors.**
- **1:** Many events are silent; sounds are harsh or alike; nothing tells a place by ear.
- **3:** Every event has its own sound from one family; neighbouring events differ; tells have sounds. But a repeated sound is identical every time, there are no ambient beds, the hero has no voice, the touch controls are silent, and nobody has listened on a phone.
- **5:** Every event covered, varied and readable by ear; a bed for each place that changes with weather and time; voices for the hero and for speakers (blips at least); interface sounds in the same family; on a phone speaker a person tells every important sound apart and none grates after an hour.

**Measurables.** Events without a sound (0); share of frequent sounds with variation; places with a bed; share of each sound's energy under 250 Hz.

**Only a person can judge.** A2.2-2, A2.1-2 by ear, and A2.7 (reading the game by ear).

**Key sources.** `p1-sound:S02`, `S03`, `S06`, `S14`, `S26`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| A2.1-1 | A2.1 | must | Every action and event the player can cause has its own sound. | events without a sound, count |
| A2.1-2 | A2.1 | should | Neighbouring events can be told apart with the eyes shut. | pairs tested |
| A2.1-3 | A2.1 | should | Dangers and tells are announced in sound as well as sight. | yes/no per boss and hazard |
| A2.2-1 | A2.2 | should | The effects share one sonic family, with a stated palette. | yes/no |
| A2.2-2 | A2.2 | must | The sounds have been listened to by a person on a phone speaker. | yes/no |
| A2.2-3 | A2.2 | should | The important sounds have energy in the range a phone speaker plays. | share of energy under 250 Hz per sound |
| A2.3-1 | A2.3 | must | A repeated sound varies in pitch, timing or alternates. | randomisation present, yes/no |
| A2.3-2 | A2.3 | should | The most frequent sound (the step) does not repeat identically. | yes/no |
| A2.3-3 | A2.3 | nice | Chains of rewards rise or change so they do not feel the same each time. | yes/no |
| A2.4-1 | A2.4 | should | Each place has a continuous ambient bed. | places with a bed, count |
| A2.4-2 | A2.4 | nice | Weather, water or wind are heard, not only seen. | yes/no |
| A2.5-1 | A2.5 | should | The hero has a voice: effort, hurt, landing. | yes/no |
| A2.5-2 | A2.5 | should | Bosses and creatures have voices. | count of creatures with a voice |
| A2.5-3 | A2.5 | nice | Spoken words have a talk sound or a voice. | yes/no |
| A2.6-1 | A2.6 | should | Buttons, the map, cards and the touch pad answer with a sound. | yes/no per control |
| A2.6-2 | A2.6 | nice | Interface sounds are in the same family as the world's. | yes/no |
| A2.7-1 | A2.7 | should | With the screen covered, a listener can tell apart a hurt, a stomp, a pickup, a tell and a checkpoint. | pairs confused by a listener; needs a person |

### A3 Mix & audio implementation

How sound is balanced and delivered on real devices.

Sub-aspects:

- A3.1 Mix balance, priority & voice budget: Categories, ducking, what wins; a cap on simultaneous voices and a rule for which is dropped.
- A3.2 Loudness & dynamics: Targets; phone speakers; headphones; no clipping.
- A3.3 Sync & latency: Sound on the frame of its event.
- A3.4 Spatialisation: Panning and distance.
- A3.5 Audio controls: Mute, separate volumes, settings remembered.
- A3.6 Platform audio behaviour: Audio unlock on the first gesture, the device's silent switch, hidden or backgrounded app, interruptions.
- A3.7 Phone speaker fit: Sounds and music carry enough energy above a small speaker's low cut-off, and the whole sits at a handheld listening level.

**Why it matters.** The best sounds are lost if the whole is too quiet to hear on a train, if ten of them stack into mud, or if the page stays silent after the first tap. This is where a phone player loses the audio, and it is cheap to get right.

**What excellent looks like.** Loudness: Sony's figures as stated in 2012 are about -23 LUFS (±2 LU) for a home console and about -18 LUFS (±2 LU) for a handheld, measured over 30 minutes of play (`p1-sound:S08`, fetched; a later report of -24 for home is unverified). A mobile figure of -16 is quoted by an aggregator but could not be read at its source (`p1-sound:S09`). Mobile mixes want a smaller loudness range (`p1-sound:S31`). The sources do not agree on one number: **use -18 to -16 LUFS integrated as the phone target**, with true peak under -1 dBTP. Voices: a cap with stealing, ducking for key sounds (`p1-sound:S06`); only a few things in front at once (SOUND-MURCH). The web: a context resumes after a user gesture (`p1-sound:S10`); the HTML standard counts a touch pointer's up and a touchend as activation, not its down (`p1-sound:S11`, fetched); on iPhone, Web Audio obeys the ringer switch (`p1-sound:S12`, secondary). Silksong's mix is not documented; its audible care is stems that thin in small rooms (`p1-sound:S33`).

**Anchors.**
- **1:** On a phone the game is silent on the first tap or with the ringer off, or far too quiet, or it clips; one switch for everything.
- **3:** Mute in reach and remembered; nothing clips; sounds start on their step; music sits under effects. But the level is well below the handheld range, there is no voice cap or limiter, no separate volumes, the first-tap unlock on touch is uncertain and the silent switch is unhandled.
- **5:** Integrated loudness within -18 to -16 LUFS over a session with a small range; a limiter; a voice cap with stealing; ducking; separate music and effect volumes; sound on the first touch and with the ringer off (or a clear message); a person confirms the mix is clear on a phone speaker in a noisy place.

**Measurables.** Integrated LUFS over a scripted session render; true peak; loudness range in LU; voice cap; first-tap result on iOS Safari and Android Chrome; result with the ringer off; share of mix energy above a phone speaker's low cut-off.

**Only a person can judge.** A3.6-1 and A3.6-2 on devices, A3.2-4, and clarity on a speaker (A3.7).

**Key sources.** `p1-sound:S06`, `S08`, `S09`, `S10`, `S11`, `S12`, `S31`, `S33`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| A3.1-1 | A3.1 | must | Music sits under effects by design, and effects never cut music voices. | yes/no |
| A3.1-2 | A3.1 | should | There is a cap on simultaneous voices with a stealing rule. | yes/no; the cap |
| A3.1-3 | A3.1 | nice | Music or minor effects duck under key sounds. | yes/no |
| A3.2-1 | A3.2 | must | Typical session loudness is near the handheld target. | integrated LUFS against -18 plus or minus 2 |
| A3.2-2 | A3.2 | must | Nothing clips at the loudest moment. | peak below 0 dBFS; true peak -1 dBTP |
| A3.2-3 | A3.2 | should | A limiter or compressor on the master bus protects against stacking. | yes/no |
| A3.2-4 | A3.2 | should | The loudness range suits noisy, small-speaker play. | LU |
| A3.3-1 | A3.3 | must | Each sound starts on the step of its event. | yes/no |
| A3.3-2 | A3.3 | should | The audio output latency is known or set. | ms measured, or latencyHint set |
| A3.3-3 | A3.3 | nice | Timed lines and visuals agree with the music's beat. | yes/no |
| A3.4-1 | A3.4 | nice | Sounds are panned to where they happen. | yes/no |
| A3.4-2 | A3.4 | nice | Distance changes level or tone. | yes/no |
| A3.5-1 | A3.5 | must | There is a mute reachable in play on every device. | yes/no |
| A3.5-2 | A3.5 | should | Music and effects can be set apart. | yes/no |
| A3.5-3 | A3.5 | must | The setting is remembered between visits. | yes/no |
| A3.6-1 | A3.6 | must | The audio context is unlocked by an input that counts as activation on touch. | first tap works on iOS and Android |
| A3.6-2 | A3.6 | should | The game is heard with the iOS ringer switch on silent, or tells the player. | yes/no |
| A3.6-3 | A3.6 | should | Hiding the page, locking the phone and calls are handled: music stops, the context resumes. | yes/no |
| A3.7-1 | A3.7 | should | The music and the whole mix, not only single sounds, are checked against a phone speaker's range (a band-limited render or a device). | share of mix energy above about 300 Hz; device check yes/no |

## Interface

### I1 HUD, text & legibility

In-play information, and every word on the screen as it is seen.

Sub-aspects:

- I1.1 HUD content: What the HUD shows and whether each item earns its place.
- I1.2 HUD placement: Where it sits on phones and desktop; notches; controls; unobtrusiveness.
- I1.3 In-world information: Signs, bubbles, marks: diegetic and spatial information.
- I1.4 Typography: Fonts and their fit with the art; sizes; weights.
- I1.5 Legibility & contrast: Text readable on every background at phone size.
- I1.6 Iconography: Icons clear and consistent.
- I1.7 Interface coherence: The HUD, menus, screens between play, text and on-screen controls belong to the art's hand and the game's fiction.

**Why it matters.** The HUD is the one part of the picture read in a glance mid-action. On a phone, small text and a bar that eats the picture are felt at once, and words in a different hand from the art say "assembled".

**What excellent looks like.** Silksong (memory): a minimal HUD at the top left (health as masks, silk as a spool), nothing else in play, and information carried by the world (benches, bells, signs). Its reported weak spot is small text on handhelds (memory). Beyond the HUD found that a HUD matching the game's theme mattered more to immersion than the kind of display (`p1-look:S16`); that finding is why interface coherence (I1.7) is scored here. The numbers: contrast at least 4.5 to 1 for normal text and 3 to 1 for large (`p1-look:S19`); Steam Deck accepts 9 px text at 1280 x 800 and recommends 12 (`p1-look:S20`); Xbox's mobile figure is about 18 px at 100 DPI, scaling with density, with text scalable to 200 % (`p1-look:S18`); Apple's body text is 17 pt with about 11 pt as a floor (`p1-look:S21`, memory). The sources conflict: Xbox's figure was written for streamed play at a distance. For a phone held close, **use Apple's floor (about 11 pt) as the minimum and 17 pt as comfortable**, and 4.5 to 1 contrast on every plate.

**Anchors.**
- **1:** The HUD covers play or shows things nobody uses; text is tiny or low in contrast; the interface looks like another product.
- **3:** The HUD folds to what matters in play and keeps clear of notches; information is carried in the world on plates. But the words are system type in a hand apart from the art, some text is under 12 CSS px, text contrast has never been measured, icons come in two styles, and whether health reads in a glance is unjudged.
- **5:** A minimal HUD that reads in a glance at phone size; every word at or above the platform floor with 4.5 to 1 contrast on its plate; type, icons, cards and controls in the art's hand and fiction (or a deliberate contrast that reads as part of the style); the world carries information first.

**Measurables.** HUD share of screen height upright and on its side; smallest text in CSS px against the floor; contrast ratio of every text-plate pair; icon sizes in CSS px; interface pieces outside the art's hand (count).

**Only a person can judge.** I1.1-2, I1.6-2, and whether the interface feels part of the game (I1.7).

**Key sources.** `p1-look:S16`, `S18`, `S19`, `S20`, `S21`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| I1.1-1 | I1.1 | must | Every HUD item earns its place during play. | list items; mark each used or not |
| I1.1-2 | I1.1 | must | The state that matters (health, lives, ability) is readable in a glance. | judge at phone size |
| I1.2-1 | I1.2 | must | During play the HUD takes little of the screen and avoids notches. | share of height on 390 x 844 and 844 x 390 |
| I1.2-2 | I1.2 | must | The controls and the HUD do not cover play. | yes/no on 3 shapes |
| I1.3-1 | I1.3 | should | Information is carried in the world (signs, bubbles, marks) as well as on the HUD. | classify displays by the four kinds |
| I1.3-2 | I1.3 | should | Hints appear near what they are about. | yes/no |
| I1.4-1 | I1.4 | should | Type fits the art. | judge: same hand yes/no |
| I1.4-2 | I1.4 | must | Text is at least the platform minimum size on the target phone. | CSS px and device px versus S18, S20, S21 |
| I1.5-1 | I1.5 | must | Text meets contrast on every background it appears on. | ratio 4.5 to 1 normal, 3 to 1 large |
| I1.5-2 | I1.5 | should | Text in the world has a plate or outline. | yes/no |
| I1.6-1 | I1.6 | should | Icons are clear and in one style. | judge |
| I1.6-2 | I1.6 | should | Icons are large enough at phone size. | CSS px |
| I1.7-1 | I1.7 | must | The HUD, cards, map and menus are drawn in the art's hand, or their contrast with the art is a stated and consistent choice. | pieces outside the hand, count; a written reason |
| I1.7-2 | I1.7 | should | The on-screen touch controls belong to the art's hand and the game's fiction. | judge on phone pictures |

### I2 Menus, screens & flow

The shell: every screen that is not play, and the ways between them.

Sub-aspects:

- I2.1 Entry & title: Arrival, the opening screen, the title.
- I2.2 Map & level select: The hub, world map or level select as a menu.
- I2.3 Screens between play: Level end, game over, results and ending screens.
- I2.4 Pause, restart & quit: Pausing (explicit and automatic), restarting, leaving.
- I2.5 Navigation & taps to play: Consistency, back behaviour; steps, taps and seconds from arrival to the first input in play.
- I2.6 Transitions & loading presentation: How screens change; what shows while loading.
- I2.7 Error states: Offline, failed loads, unsupported browsers.

**Why it matters.** The shell is touched at the start of every session and between every level. On a phone a menu that needs a precise tap, a second screen or a wait is friction before play begins. Pause and error handling are felt only when something goes wrong, and then hard.

**What excellent looks like.** Silksong: a title screen with save slots, a pause menu reachable at any time, a short settings list, and a pause when a controller disconnects (patch 3; `p1-tech:S24`, secondary). That is the console norm: pause anywhere, resume exactly. For a phone browser: Apple's advice to pause on interruption and keep settings easy to find (`p1-tech:S09`, memory), Android's standard back behaviour and kept state (`p1-tech:S11`), and the web portals' rule that a game takes input within 5 s (`p1-tech:S07`). No framework found says how a hub map or a result card should work: **the bar for I2.2 and I2.3 rests on practice and judgement**. Time to first input is counted here (I2.5), merged from PLAY's split of S5.1.

**Anchors.**
- **1:** Title walls, loading waits, dead ends; no pause and no back; a failure screen loses progress.
- **3:** One clear action from arrival to play; result cards with one obvious next action; Back moves between screens; a failed load offers a retry. But there is no pause, nothing pauses when the page is covered, restart has no guard, a gamepad cannot drive the menus, and an unsupported browser gets no message.
- **5:** Play within one or two taps and a few seconds of arrival; a pause by one input on every device and automatic on any interruption, resuming exactly; every screen operable by touch, keys and pad; changes of screen that never pop; an honest message for every failure; map targets sized for a thumb.

**Measurables.** Taps and seconds from arrival to first input (5 s at most, `p1-tech:S07`); pause per device (yes/no); map target sizes in CSS px (44 pt as the touch reference); failure paths with a message (list).

**Only a person can judge.** I2.2-2, and whether a card's wait feels long.

**Key sources.** `p1-tech:S07`, `S09`, `S11`, `S24`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| I2.1-1 | I2.1 | must | A first-time visitor reaches play with one clear action and no title or loading wall. | taps and seconds from open to first control; reference: input within 5 s |
| I2.1-2 | I2.1 | should | A visitor arriving from a link or another page lands somewhere sensible (map with progress, first level without). | yes/no per arrival route |
| I2.2-1 | I2.2 | must | The map shows which stops are open, cleared, best time and bonus found. | yes/no; what is shown |
| I2.2-2 | I2.2 | should | Map targets can be hit by a thumb without mistakes. | CSS px of each target; reference 24 px minimum (WCAG), 44 to 56 px comfortable |
| I2.3-1 | I2.3 | must | The card after a level shows the result and one obvious next action; a tap anywhere advances. | yes/no |
| I2.3-2 | I2.3 | must | After a game over, play resumes in one tap with progress kept. | taps; what is lost |
| I2.3-3 | I2.3 | should | Cards do not hold a player longer than needed (a timer, a skip, a reduced-motion form). | seconds on a card; skip exists |
| I2.4-1 | I2.4 | must | A pause is reachable in play by one input on every device. | yes/no per device |
| I2.4-2 | I2.4 | must | The game pauses by itself when it is hidden or interrupted, and resumes without loss. | yes/no; what the player sees on return |
| I2.4-3 | I2.4 | should | Restart and leaving are reachable but not hit by accident. | yes/no; confirm or distance |
| I2.5-1 | I2.5 | should | A returning player is in play within two taps of opening. | taps |
| I2.5-2 | I2.5 | must | The browser's Back and the phone's back gesture move between screens as a player expects. | yes/no per screen |
| I2.5-3 | I2.5 | should | Every screen can be operated with the same input as play (touch, keys). | yes/no |
| I2.6-1 | I2.6 | should | Screen changes show what is happening (a name, a bar) and do not pop. | yes/no |
| I2.6-2 | I2.6 | should | A level that has to be fetched shows a loading state before play stops responding. | yes/no; seconds |
| I2.7-1 | I2.7 | must | A failed level load has a visible message and a way to retry. | yes/no |
| I2.7-2 | I2.7 | should | No JavaScript, offline and unsupported browsers each get an honest message. | yes/no for each |

## Technical quality

### T1 Performance, frame pacing & loading

Speed and smoothness on real devices, from the first byte to the end.

Sub-aspects:

- T1.1 Frame rate & budget: Frame time on target phones; headroom.
- T1.2 Frame pacing: Even frame times; fixed step vs refresh; interpolation; 90/120 Hz.
- T1.3 Hitches & allocation: Garbage-collection pauses, first-draw costs, lazy-load hitches.
- T1.4 Startup & time to interactive: From launch to first frame to first input accepted.
- T1.5 Footprint & caching: Download and install size, caching, offline play.
- T1.6 Battery & heat: Sustained performance; power use.
- T1.7 Measurement & budgets: Tools, budgets, regression checks.
- T1.8 Scaling to weak devices: The game detects or is told that it is slow and lowers its cost (resolution, pixel ratio, effects) by itself or by a setting.

**Why it matters.** A well-drawn game still feels poor if one frame in ten is late; players read uneven frames as lag faster than they read a low average. On a phone, heat makes it worse after ten minutes.

**What excellent looks like.** Silksong runs at a high or uncapped rate on PC and near 60 fps on the Steam Deck at 800p (press, `p1-tech:S24`, secondary); Valve's review asks only 30 fps at 800p (`p1-tech:S10`). The web references are stricter on loading: input within 5 s, initial data under 30 MiB (aim 15), no reproducible crash (YouTube Playables, `p1-tech:S07`); an initial download of 50 MB at most and 20 MB for the mobile home page (CrazyGames, `p1-tech:S08`); RAIL's 10 ms of work per frame and interactive within 5 s on a mid-range phone on a slow connection (`p1-tech:S16`). The loop: a fixed step from an accumulator, interpolated drawing, capped catch-up (`p1-tech:S13`, `S14`); the canvas rules: pre-render, layer by rate of change, whole-number coordinates, size by pixel ratio (`p1-tech:S18`). The sources disagree on frame rate (RAIL's budget, Valve's 30, CrazyGames' silence). For a precise platformer, **the bar is the display's own rate, with the 95th-percentile frame inside the display's frame time on a mid-range phone**; 30 fps is not acceptable. Scaling down on weak devices (T1.8) is scored here.

**Anchors.**
- **1:** Visible drops in ordinary play; long loads; hitches at a level's start; nothing measured.
- **3:** A sound loop; a size budget that fails the build; next levels prefetched so fetching never stalls; heavy views cut. But no number from a real phone, no frame readout on a device, idle screens draw at full rate, nothing works offline, and no frame-time check guards against regressions.
- **5:** 95th-percentile frame time inside the display's frame in the heaviest level on a mid-range phone, held for ten minutes; no visible garbage-collection or first-draw hitches; input within 5 s on a throttled mobile connection; offline after one visit; idle screens throttle; the game lowers its own cost on a weak device; frame-time regressions fail a check.

**Measurables.** Frame time at the 95th percentile on a real mid-range phone (16.7 ms at 60 Hz); first script size gzipped against its budget; seconds to first input on a throttled phone (5 s); total download for a full session; frame rate at minute 1 and minute 10.

**Only a person can judge.** Nothing here needs a person's taste, but T1.1-1, T1.1-3, T1.2-4 and T1.6-1 need a real phone, which this study does not have.

**Key sources.** `p1-tech:S07`, `S08`, `S10`, `S13`, `S14`, `S16`, `S18`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| T1.1-1 | T1.1 | must | The slowest level keeps its frame inside the display's frame time on a mid-range phone. | ms per frame at the 95th percentile on a real device; 16.7 ms at 60 Hz; 10 ms of own work (RAIL) |
| T1.1-2 | T1.1 | should | Draw cost is measured per level against a budget. | yes/no; the unit and number |
| T1.1-3 | T1.1 | should | The heaviest view (largest phone, highest pixel ratio, darkest level) keeps headroom. | ms and share of budget |
| T1.2-2 | T1.2 | must | What is drawn is interpolated between steps, the camera and layers too. | yes/no per moving thing |
| T1.2-4 | T1.2 | should | Display jitter (uneven rAF intervals) does not show in motion. | frame-time spread on a device |
| T1.3-1 | T1.3 | should | The per-frame code allocates little, so garbage-collection pauses stay unseen. | allocations per frame; longest pause in a run |
| T1.3-2 | T1.3 | should | The first draw of a level or effect (cache building) does not hitch. | ms for the first frame of each level |
| T1.3-3 | T1.3 | must | Fetching the next level never stalls play. | yes/no; where it is prefetched |
| T1.4-1 | T1.4 | must | A size budget for the first script is enforced by the build. | yes/no; kB gzipped |
| T1.4-2 | T1.4 | must | The game takes input within five seconds on a mid-range phone on a mobile connection. | seconds on a throttled device |
| T1.4-3 | T1.4 | should | Few requests lie between the page and the first frame. | number of requests |
| T1.5-1 | T1.5 | must | Built files are cached for long and pages are revalidated. | headers |
| T1.5-2 | T1.5 | should | Total downloaded in a full session is small. | MB; reference caps 20 MB mobile, 30 MiB initial (S07, S08) |
| T1.5-3 | T1.5 | nice | The game can be played offline after one visit. | yes/no |
| T1.6-1 | T1.6 | should | Frame rate holds through ten minutes of play on a phone. | fps at minute 1 and minute 10 |
| T1.6-2 | T1.6 | nice | Screens that do nothing (cards, map idle) do not burn full power. | draw rate on idle screens |
| T1.6-3 | T1.6 | should | The screen does not sleep during a long stretch without touch. | yes/no; wake lock used |
| T1.7-1 | T1.7 | should | A way to read frame times on a device exists. | yes/no |
| T1.7-2 | T1.7 | should | Draw cost and size are checked in the build or a test, so regressions fail loudly. | yes/no; what is checked |
| T1.7-3 | T1.7 | must | Any measured numbers come from a real phone. | yes/no |
| T1.8-1 | T1.8 | should | On a slow device the game lowers its cost by itself or by a setting (pixel ratio, effects, layers). | yes/no; what is lowered |

### T2 Platform & device integration

Being a good citizen of the phone and the browser.

Sub-aspects:

- T2.1 Compatibility: The target platforms and their versions (on the web, each engine and browser); old and weak devices.
- T2.2 Orientation & resize: Upright and on its side; rotation mid-play; window resize.
- T2.3 Safe areas & browser chrome: Notch, home bar, address bar, edge gestures.
- T2.4 Fullscreen & installed modes: Fullscreen, installed or standalone modes where the platform offers them.
- T2.5 Interruptions & lifecycle: Calls, app switches, locking, hidden page, a covered but still visible screen; pause and resume.
- T2.6 Display & scaling: Device pixel ratio, canvas size, integer scale, letterboxing.
- T2.7 Privacy, fairness & licensing: No tracking without need; no manipulative monetisation or engagement tricks; licences; IP hygiene.

**Why it matters.** A phone game is interrupted every few minutes. A game that loses the level, leaves a thumb "stuck", or draws under the notch feels unfinished, whatever its art.

**What excellent looks like.** Silksong is not a phone game and is no reference. The references: Apple's game guidance (pause on interruption, safe areas, rotation, state kept on suspend; `p1-tech:S09`, memory); Android's core quality list (`p1-tech:S11`); CrazyGames' web rules (Safari performance, no text selection, safe-area padding, audio resumed after an interruption on iPhone; `p1-tech:S08`); the web platform's lifecycle (pages hidden, frozen or discarded without notice), Screen Wake Lock, the missing Fullscreen on iPhone Safari, and the manifest for standalone mode (`p1-tech:S19`); WCAG's rule not to lock orientation without need (`p1-tech:S04`). A covered but visible page (a call banner, the shade) is part of T2.5, merged from TECH's proposal. Privacy and licences (T2.7) include the absence of any manipulative monetisation, merged from HOL's business-model proposal.

**Anchors.**
- **1:** Breaks in a major browser; draws under the notch; loses state or leaves an input stuck after a call or a turn.
- **3:** Both orientations with clean turns; safe areas respected; inputs released on every lifecycle event; crisp scaling by pixel ratio; no tracking. But never run on a real iPhone or Android phone, no install or fullscreen, a covered page plays on, and the address bar and edge gestures are untested.
- **5:** Verified on a real iPhone, an Android phone (one of them a budget model) and desktop browsers at every release; installable and standalone where the platform allows; pauses whenever covered; the screen stays awake while the player thinks; address bar and edge gestures handled; tablets and foldables handled; licences audited.

**Measurables.** Devices actually tested (list); lifecycle events handled (list); manifest and icons (yes/no); state after a turn mid-play; a covered-page pause (yes/no).

**Only a person can judge.** T2.3-2 and T2.3-3 need a device; T2.5-3's effect needs a person on a phone with a call.

**Key sources.** `p1-tech:S04`, `S08`, `S09`, `S11`, `S19`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| T2.1-1 | T2.1 | must | The game has been run on a real iPhone, a real Android phone and desktop browsers. | list of devices actually tested |
| T2.1-2 | T2.1 | should | Features that Safari or older browsers lack are detected and have a fallback. | yes/no per feature |
| T2.1-3 | T2.1 | should | An older or budget phone has been tried. | yes/no; device |
| T2.2-1 | T2.2 | must | Play works upright and on its side; turning mid-play keeps state and releases held inputs. | yes/no both ways |
| T2.2-2 | T2.2 | should | The game does not lock orientation without need. | yes/no |
| T2.2-3 | T2.2 | should | Resizing the window re-lays out without blur or stale canvas. | yes/no |
| T2.3-1 | T2.3 | must | Controls and key content stay clear of a notch and the home bar. | insets read from the device; pictures with insets |
| T2.3-2 | T2.3 | should | The address bar showing and hiding does not make the game jump or resize badly. | yes/no on a real phone |
| T2.3-3 | T2.3 | should | Edge gestures (system back swipe) do not collide with controls at the edge. | distance of controls from the edge |
| T2.4-1 | T2.4 | should | A fullscreen option exists where the browser has one. | yes/no |
| T2.4-2 | T2.4 | should | The game can be installed to the home screen and runs standalone. | manifest and icons present |
| T2.4-3 | T2.4 | nice | The browser's colours (theme colour, status bar) match the game. | yes/no |
| T2.5-1 | T2.5 | must | When the page is hidden or loses focus, held inputs are released and the simulation does not run away. | yes/no; the events handled |
| T2.5-2 | T2.5 | must | On return the game resumes without a time jump and with sound back. | yes/no; the elapsed-time limit |
| T2.5-3 | T2.5 | should | A call banner or notification shade (page still visible) pauses play. | yes/no |
| T2.6-2 | T2.6 | must | The canvas follows the layout on resize and pixel-ratio change. | yes/no |
| T2.6-3 | T2.6 | should | Extreme screens (tablet, foldable, very wide, very tall) are handled. | view in art pixels at each shape |
| T2.7-1 | T2.7 | must | There is no tracking, analytics or cookies, and the page says nothing it does not do. | yes/no |
| T2.7-2 | T2.7 | should | Dependencies and assets have licences that allow public hosting. | list |
| T2.7-3 | T2.7 | should | Real people, brands and bands are not used in ways that need review. | list of references checked |
| T2.1-4 | T2.1 | must | Every release is run on at least one real iPhone and one real Android phone before it ships. | yes/no per release; devices |

### T3 Save, session & continuity

Progress that survives, and sessions that fit a phone.

Sub-aspects:

- T3.1 Persistence: What is saved, when, how robustly.
- T3.2 Resume after interruption: Coming back mid-level after a reload or a killed tab.
- T3.3 Session fit: Short sessions; natural stopping points.
- T3.4 Progress view & reset: Seeing progress; resetting it.
- T3.5 Save versioning: Old saves after updates.

**Why it matters.** Players forgive a hard level, not a lost hour. On a phone the system kills tabs without warning, so returning must work from nothing; the session is ended by the device, not by the player, which makes mid-level state matter more than on a console.

**What excellent looks like.** Silksong saves at rest points and on quitting, in slots (memory). APX's "save early, save often" (`p1-tech:S03`); a saved-data cap of 3 MiB, aim 500 KiB (`p1-tech:S07`); state kept through suspension (`p1-tech:S09`, memory; `p1-tech:S11`). For the web the reference is an autosave on events into a small versioned record, falling back safely to fresh on broken data.

**Anchors.**
- **1:** Progress is lost on a reload or a killed tab; a broken save breaks the game.
- **3:** Progress written when earned, versioned, safe when storage is refused or broken; a reload returns to the scene. But mid-level state (checkpoint, hearts) is lost on reload, so closing mid-level costs the level so far, and progress cannot be reset on purpose.
- **5:** Any interruption, a killed tab included, returns the player to the last checkpoint with their state; stopping at any moment costs a small, stated amount; progress can be reset on purpose; old save formats are tested at every change.

**Measurables.** What survives a killed tab (scene, checkpoint, hearts); seconds of play lost by closing mid-level; save size; version mark.

**Only a person can judge.** None of taste; closing and reopening a tab on a real phone needs a device.

**Key sources.** `p1-tech:S03`, `S07`, `S09`, `S11`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| T3.1-1 | T3.1 | must | Progress is written at the moment it is earned, not only on exit. | the events that write |
| T3.1-2 | T3.1 | must | Refused or full storage (private window) does not break play. | yes/no |
| T3.1-3 | T3.1 | should | Settings are saved. | yes/no; which |
| T3.1-4 | T3.1 | nice | The save is small. | bytes; reference 500 KiB |
| T3.2-1 | T3.2 | must | After a reload or a killed tab the player returns to the same level or place. | yes/no |
| T3.2-2 | T3.2 | should | Mid-level state (hearts, position, checkpoint) survives a reload. | what is kept |
| T3.3-1 | T3.3 | should | One unit of play is short with a clean stop. | minutes per level |
| T3.3-2 | T3.3 | should | Stopping at any moment costs only a small, stated amount. | seconds or segment lost |
| T3.4-1 | T3.4 | should | The player can see progress (done of total, times, bonuses). | yes/no |
| T3.4-2 | T3.4 | nice | The player can reset progress on purpose. | yes/no |
| T3.5-1 | T3.5 | must | The save carries a version mark. | yes/no |
| T3.5-2 | T3.5 | should | Old saves are tested after each change of format. | yes/no; tests |
| T3.5-3 | T3.5 | must | A broken save falls back to fresh without harming other keys. | yes/no |

### T4 Robustness, bugs & QA

Freedom from defects, and the machinery that keeps it so.

Sub-aspects:

- T4.1 Crashes & softlocks: Never stuck, never dead.
- T4.2 Collision & physics defects: Clipping, getting stuck, falling through.
- T4.3 Visual defects: Draw order, flicker, popping, seams.
- T4.4 Audio defects: Clicks, stuck or doubled sounds.
- T4.5 Text defects: Overflow, missing translations.
- T4.6 Automated checks: Bots, reachability searches, tests: what they catch and miss.
- T4.7 Bug intake & triage: Where found problems go; how they are ranked.
- T4.8 Error containment & recovery: A runtime error in an update or a draw is caught, reported and recovered from, so one fault never freezes the game.
- T4.9 Release discipline & regressions: Each change that reaches players is checked against the last good build for feel, look, sound and saves; it can be rolled back; a tab left open on an old build is handled. (Added by the lead from the red team.)

**Added after the red team (the lead, 11 Dec):** T4.9 Release discipline & regressions is judged in this aspect: whether a change is checked against the last good build for feel, look, sound and saves before players get it, whether it can be rolled back, whether an open tab on an old build is handled.

**Why it matters.** One freeze or soft-lock outweighs hours of polish; a bug is a break in trust. For a game checked only by scripts, the unknown is what a person finds.

**What excellent looks like.** Silksong shipped with bugs and fixed them in patches within weeks (`p1-tech:S24`). Butt and colleagues find that manual testing still dominates and that audio testing is thin (`p1-tech:S21`). The kinds of testing: function, compatibility, regression, compliance, soak (`p1-tech:S23`, memory). A reproducible crash disqualifies a web game from a portal (`p1-tech:S07`). Error containment (T4.8, from TECH's proposal) is scored here: one fault must never freeze the game.

**Anchors.**
- **1:** Freezes, soft-locks or crashes reached in ordinary play; no tests.
- **3:** Many automated tests on every change; scripted players and reach searches on the real rules; a way out of any stuck state; found problems in one ranked list. But one runtime error stops the loop silently, nothing is checked on a real phone, drawing is checked only on a software renderer, sound never on a device, and players have no way to report a problem.
- **5:** Errors caught, reported and recovered from; a real-device pass on phones before each release; soak runs; drawing and sound checked on devices; a report path in two taps; errors in the field visible to the maker without tracking players.

**Measurables.** Tests and what they cover; a guard around the frame loop (yes/no); devices in the release pass; report channels; known soft-locks (0).

**Only a person can judge.** T4.6-3 and T4.4-2 need a person with a device.

**Key sources.** `p1-tech:S07`, `S21`, `S23`, `S24`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| T4.1-1 | T4.1 | must | No known soft-lock: each level can be finished from any reachable state. | reach search or test per level |
| T4.1-2 | T4.1 | must | A runtime error does not silently freeze the frame loop. | error handling around the loop |
| T4.1-3 | T4.1 | must | A stuck player always has a way out. | yes/no |
| T4.2-1 | T4.2 | should | Clipping, sticking and falling through are tested across levels. | tests per level |
| T4.2-2 | T4.2 | should | Collision results do not depend on refresh rate. | fixed step |
| T4.3-1 | T4.3 | should | Draw order, flicker and seams are checked across screen sizes and pixel ratios. | sizes covered |
| T4.3-2 | T4.3 | should | Drawing is checked on real phone GPUs, not only a software renderer. | yes/no |
| T4.4-1 | T4.4 | should | Sounds are checked for doubling and stacking. | measure per step |
| T4.4-2 | T4.4 | should | Sound faults are tested on a device. | yes/no |
| T4.5-1 | T4.5 | should | No text overflows at narrow widths in either language. | widths tested |
| T4.5-2 | T4.5 | should | No missing translations. | parity test |
| T4.6-1 | T4.6 | must | Rules have automated tests run on every change. | count; run time |
| T4.6-2 | T4.6 | should | Scripted players and reach searches run on the real rules. | yes/no; what they prove |
| T4.6-3 | T4.6 | must | A human playtest on a target device is part of the release routine. | yes/no |
| T4.7-1 | T4.7 | should | Found problems go to one place and are ranked. | where; how |
| T4.7-2 | T4.7 | should | A player can report a problem. | yes/no; channel |
| T4.7-3 | T4.7 | nice | Errors in the field are seen by the maker. | yes/no |
| T4.8-1 | T4.8 | should | After a caught runtime error the player keeps progress and is back in play within one tap. | taps; progress kept yes/no |

## Reach

### X1 Accessibility & options

Who can play, and the options that widen it.

Sub-aspects:

- X1.1 Motor: One hand, hold vs toggle, timing leniency, remapping.
- X1.2 Vision: Colour-blind safety, contrast, text size, zoom.
- X1.3 Hearing & second channel: Information carried by sound also shown; key information reaching the player through two senses; captions.
- X1.4 Cognition: Clear goals, reminders, low reading load, pause.
- X1.5 Photosensitivity & motion: Flashes, shake, parallax; reduced motion honoured, and what feedback survives when motion is reduced.
- X1.7 Settings & access information: A place for options; discoverable; remembered; the game says what access features it has and how to report a barrier.
- X1.8 Hearing safety: Peak and sustained levels stay within safe-listening limits in earbuds and on speakers; a master volume exists; loud passages are limited. (Added by the lead from the red team: ISO/IEC 25010:2023 safety, ITU-T H.872.)

**Added after the red team (the lead, 11 Dec):** X1.8 Hearing safety is judged in this aspect: a master volume, a limiter or a cap on peaks, no sudden loud passage. One master gain and no limiter is a 1 for this sub-aspect.

**Why it matters.** Access options help ordinary players too: one hand on a train, sound off in a meeting, a bright sun on the screen. A game with no options feels rigid to many players, not only to those with disabilities.

**What excellent looks like.** Silksong is not the reference: its settings are short and it has no difficulty options (`p1-tech:S24`). The references: Celeste's Assist Mode (now scored once, in S3.4) and the long options list of The Last of Us Part II (memory). The structured sets: the Game Accessibility Guidelines, whose basic tier asks for large, well-spaced touch controls, remapping, no flashing, readable text with contrast, no sound-only information, separate volumes, saved settings and a wide difficulty range (`p1-tech:S01`, fetched); the Xbox guidelines (`p1-tech:S02`); APX's patterns, including the second channel (`p1-tech:S03`; folded into X1.3). For the web, WCAG 2.2: three flashes, 24 px targets, contrast 4.5 and 3 to 1, orientation, motion from interaction (`p1-tech:S04`). Photosensitivity: no more than three flashes a second over a large area, limited red (`p1-tech:S05`, memory). The sources differ in depth: a portal asks only for good-faith WCAG AA (`p1-tech:S07`), while GAG and Xbox ask for game options WCAG never mentions. **Use GAG's basic tier as the floor for a 3.** Reduced-motion feedback (former P5.7) is scored in X1.5.

**Anchors.**
- **1:** Nothing beyond defaults; flashes unmeasured; colour carries meaning alone; small text and targets.
- **3:** Large targets; colour never alone (checked for colour blindness); the system's reduced motion honoured everywhere, with still forms for every event; every informative sound has a visual form; choices remembered. But no remapping, toggles or one-hand layout, no in-game motion or text-size setting, no separate volumes, no flash analysis, and no settings place.
- **5:** GAG's basic tier met in full and much of the next: remapping, hold-to-toggle, a one-hand layout, text size, an in-game motion switch, separate volumes, a passed flash analysis, a settings place within two taps that explains each option and says how to report a barrier; checked with players who need them.

**Measurables.** GAG basic-tier items met (count, from `p1-tech:S01`); flash analysis on a capture (pass/fail); smallest target in CSS px (24 at least, 44 to 56 good); text contrast ratios; options offered.

**Only a person can judge.** X1.5-1 needs an analyser on a screen capture; usability needs players with the relevant needs.

**Key sources.** `p1-tech:S01`, `S02`, `S03`, `S04`, `S05`, `S07`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| P5.7-2 | X1.5 | must | Every event and tell still has a still answer. | yes/no; tests |
| X1.1-1 | X1.1 | must | Every control target is at least 24 CSS px and ideally 44 to 56. | px |
| X1.1-2 | X1.1 | should | Held inputs (a stance, a move) have a toggle option. | yes/no |
| X1.1-3 | X1.1 | should | The game can be played one-handed, or offers another layout. | yes/no |
| X1.2-1 | X1.2 | must | Text and interface keep 4.5 to 1 contrast and meaningful graphics 3 to 1. | measured ratios |
| X1.2-2 | X1.2 | must | Colour is never the only carrier of information; shape or position backs it up. | yes/no; the test |
| X1.2-3 | X1.2 | should | Text size can be raised, or is at least 12 px equivalent on the smallest screen. | px; control |
| X1.2-4 | X1.2 | nice | The browser's own zoom and text size are honoured where the layout allows. | yes/no |
| X1.3-1 | X1.3 | must | Every sound that carries information has a visual form. | list of sounds without one |
| X1.3-3 | X1.3 | should | Any speech has captions. | yes/no or n/a |
| X1.4-1 | X1.4 | should | The player can stop to think without penalty. | pause exists; no timer pressure |
| X1.4-2 | X1.4 | should | Goals and controls are restated when needed. | yes/no |
| X1.4-3 | X1.4 | should | Reading load is low and in plain words. | words per card |
| X1.5-1 | X1.5 | must | Nothing flashes more than three times a second over a large area; red flashes are limited. | measured with an analyser |
| X1.5-2 | X1.5 | must | The operating system's reduced-motion setting is honoured throughout. | yes/no; tests |
| X1.5-3 | X1.5 | should | Motion can be turned down inside the game too. | yes/no |
| X1.5-4 | X1.5 | should | Pause or stop is possible for moving or blinking content that starts by itself. | yes/no |
| X1.7-1 | X1.7 | must | A settings place exists and can be found in two taps. | yes/no; taps |
| X1.7-2 | X1.7 | must | Choices are remembered. | yes/no |
| X1.7-3 | X1.7 | nice | Options are explained in the game. | yes/no |
| X1.3-4 | X1.3 | should | Every important state or warning reaches the player through at least two senses (sight and sound; touch where the device allows). | list of states with one channel only |
| X1.7-4 | X1.7 | should | The game says which access features it has and how to report a barrier. | yes/no; where |

### X2 Localisation & culturalisation

The game in other languages and cultures.

Sub-aspects:

- X2.1 Coverage & switching: Languages offered; how chosen; defaults.
- X2.2 Translation quality & parity: Accuracy, voice, completeness in each language.
- X2.3 Text fit: Expansion and line breaks in each language.
- X2.4 Characters & fonts: Every letter of every language offered rendered right everywhere: accents, special letters, scripts.
- X2.5 Cultural adaptation & outsiders: Local references and how they read to people from elsewhere: explained, optional, or kept on purpose.
- X2.6 Formats: Times and numbers.
- X2.7 Real people, politics & content risk: Content that names or evokes real people, parties, events or brands is a deliberate choice, reviewed for fit, risk and ageing, in every language and for every audience.

**Why it matters.** A player who gets the wrong language by accident, or meets a joke that needs local knowledge, loses the point. For a two-language game, getting it right is cheap and mostly mechanical. Content that names real people is a risk to manage, not a translation question (X2.7, ruled here).

**What excellent looks like.** Silksong launched in eleven languages with full interface and text (`p1-sound:S27`, secondary); its Chinese text is the lesson that translation needs context and review (`p1-sound:S24`). The method: internationalise first, give translators context and a style guide, test every language in the build (`p1-sound:S23`, `S24`); treat non-linguistic content as risk to manage, and watch how close the fiction sits to the real world (Edwards, `p1-sound:S25`). For real people, parties or events named in content, the reference practice is a listed and reviewed set: each name has a reason, someone outside the team has read it for risk and for how it will age, and it does not sit where a newcomer meets the game first unless that was chosen.

**Anchors.**
- **1:** One language, or a second that is incomplete; text overflows; references opaque to outsiders; real people named without any decision.
- **3:** Two languages complete and kept in step by a test; text fits at every phone size; special letters render; some local references explained; real-person content kept within written limits. But no language switch in the game, no native review, and no review of the content risk by anyone outside the team.
- **5:** A language switch in the game; a native review of each language; every reference explained, optional or knowingly local; real-world content listed and reviewed by an outsider for risk and ageing; numbers and dates follow the language.

**Measurables.** String parity (test); text-fit faults at five phone sizes (0); manual switch (yes/no); real people or brands named (count, each with a recorded reason and review).

**Only a person can judge.** X2.2-2 and W3.4-2 (native review); an outsider's reading of the references.

**Key sources.** `p1-sound:S23`, `S24`, `S25`, `S27`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| W2.4-2 | X2.5 | nice | Place names are kept in the local form in both languages. | yes/no |
| X2.1-1 | X2.1 | must | The languages offered cover the real audience. | languages offered |
| X2.1-2 | X2.1 | should | A player can switch language by hand. | yes/no |
| X2.1-3 | X2.1 | should | The default when nothing matches is sensible. | yes/no |
| X2.2-2 | X2.2 | should | A native speaker has reviewed each language. | yes/no |
| X2.3-1 | X2.3 | must | Both languages fit the screen at every phone size. | faults at tested sizes |
| X2.3-2 | X2.3 | should | Lines break well in both languages. | faults |
| X2.4-1 | X2.4 | must | The letters a, o with a stroke and a with a ring show correctly everywhere. | yes/no |
| X2.5-1 | X2.5 | should | References that need local knowledge are explained or optional. | examples |
| X2.5-2 | X2.5 | should | Content naming real people or politics is reviewed for risk. | yes/no |
| X2.6-1 | X2.6 | nice | Times, dates and numbers follow the language. | yes/no |
| X2.7-1 | X2.7 | must | Every real person, party, band or brand named or evoked in the game is listed with the reason it is there. | list present; names without a reason |
| X2.7-2 | X2.7 | should | Someone outside the team has read that content for risk (legal, reputational, ageing) and tone in each language. | yes/no; who and when |
| X2.7-3 | X2.7 | should | Content naming real people does not sit on the way in (title, first card) unless that place was chosen and reviewed. | yes/no |

## The whole game

### Q1 Vision, coherence & identity

The game as one thing: its goals, its consistency, its face.

Sub-aspects:

- Q1.1 Experience goals & pillars: Stated goals that decisions serve.
- Q1.2 Cross-aspect consistency: Every aspect serving the same game.
- Q1.3 Identity & hook: Title, premise, a memorable face.
- Q1.4 First impression & presentation: The first ten seconds; the way in; how it presents itself.
- Q1.5 Scope & finish: Finished parts over sprawling ones.
- Q1.6 Audience & context of play: Who the game is for, on what device and in what kind of session, stated and used in decisions.

**Why it matters.** Polish is felt as evenness of care: when one part is finished far above its neighbours, the weak part shows. A game that knows what it is for can refuse work that does not serve it. The owner's wish that the game be good "in most directions" is scored here as the spread between aspects.

**What excellent looks like.** Silksong (memory, unverified by HOL): an identity stated in a breath (a hand-drawn, dark-fairy-tale insect kingdom, a fast acrobatic heroine, a hard exploratory pace), with art, music, movement and world pulling the same way, shown in the first minutes. Its weak spots as a whole: a difficulty that sharply divided players, and uneven stretches in a large scope (memory). For stating intent, Librande's one-page design (`p1-hol:S16`) and Schell's lens of the essential experience (`p1-hol:S07`): one written line of what the player should feel, checked at every decision. For identity from a tiny team, Celeste holds one theme through mechanics, art, music and story (memory). The audience and context of play (Q1.6, from HOL's proposal) belong here: who it is for, on what device, in what session.

**Anchors.**
- **1:** No stated aim; parts pull in different directions; no recognisable face; some parts look or play like prototypes.
- **3:** Written pillars and a theme that most parts serve; a recognisable face in many screenshots. But finish is uneven across aspects (some near reference level, others nearly absent), the way in shows only part of the identity, and the audience and device are not cited when choices are made.
- **5:** A written experience goal specific enough to refuse work; every aspect within about one score point of the others; one sentence that makes someone want to play; the first ten seconds show look, sound and voice; everything finished to one level.

**Measurables.** The spread between the best and the worst aspect scores from phase 3 (HOL's flag: more than two points); parts below the common level (list); a written experience goal and audience (yes/no, where).

**Only a person can judge.** Q1.2-1, Q1.3-2, Q1.4-2.

**Key sources.** `p1-hol:S07`, `S16`; HOL-SCHELL, HOL-LIBRANDE, HOL-PXI (means-end chain, `p1-hol:S03`).

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| Q1.1-1 | Q1.1 | must | The game has a written statement of what the player should feel (an experience goal or pillars) that design decisions are checked against. | yes/no; find it in a design or decision document |
| Q1.1-2 | Q1.1 | should | The experience goal is specific enough to refuse some work (it says what the game is not). | yes/no; name one thing it ruled out |
| Q1.1-3 | Q1.1 | should | The audience (who it is for, on what device, in what kind of session) is stated. | yes/no |
| Q1.2-1 | Q1.2 | must | The look, sound, words, controls and rules express the same tone. | judgment from a walk-through; list any part that clashes |
| Q1.2-2 | Q1.2 | should | No aspect is more than two score points below the best aspect. | spread of final aspect scores |
| Q1.2-3 | Q1.2 | should | A decision in one aspect (say a new enemy) is shown to bring matching work in the others (art, sound, words, rules). | yes/no; trace one example |
| Q1.3-2 | Q1.3 | should | The game can be described in one sentence that makes someone want to play. | yes/no; write it |
| Q1.3-3 | Q1.3 | should | The title, the hero and one repeating motif are memorable and kept the same everywhere. | yes/no |
| Q1.4-2 | Q1.4 | must | The first ten seconds already show the identity (look, sound, voice). | judgment by a first-time player |
| Q1.4-3 | Q1.4 | should | Whatever surrounds play (title, menus, cards) is at the same level of finish as play. | yes/no; compare |
| Q1.5-1 | Q1.5 | must | Everything in the game is finished to the same level; no part looks or plays like a placeholder. | list parts below the common level |
| Q1.5-2 | Q1.5 | should | Scope matches capacity: features exist because the vision wants them, not because they were possible. | yes/no; trace each major feature to a goal |
| Q1.6-1 | Q1.6 | should | Decisions name the audience and context (device, session length, who plays) when they choose between options. | share of recent decision records that cite it |

### Q2 Player experience

The felt result: what playing is like.

Sub-aspects:

- Q2.1 Competence & mastery: Feeling capable and improving.
- Q2.2 Autonomy, agency & ownership: Meaningful choice; one's own way; actions felt as one's own; room to express oneself.
- Q2.3 Absorption: immersion, flow & presence: Being absorbed; challenge matched to skill with clear goals and feedback; the world taken in.
- Q2.4 Curiosity & discovery: Wanting to see what is next.
- Q2.5 Tension: Challenge and pressure felt as tension; its strength and length.
- Q2.6 Delight: Surprise, charm, laughter.
- Q2.7 Meaning & value: The experience matters to the player beyond enjoyment: purpose, worth, something to keep.
- Q2.8 Release, rest & relaxation: Relief and triumph after tension, and calm, low-demand stretches enjoyed for themselves.
- Q2.9 After-play feeling: How the player feels on putting the game down: satisfied and glad to return, or tired and drained.

**Why it matters.** Every other aspect reaches the player only through this one; a flaw that never changes a feeling is not felt. It is also where polish is judged first: players say "it feels good" or "it feels off" long before they can name a cause.

**What excellent looks like.** Silksong (memory, unverified): mastery through movement the player learns to chain, so skilled play looks like a dance; autonomy through an open map, tools and builds; absorption through the music, hand-drawn layers and quiet benches; curiosity through hidden rooms; tension from hard bosses and release at rest spots; delight in small animated touches. Its weak spot: harshness (long runbacks, heavy damage) made many players anxious, so tension outran release. For competence on a small screen in short sessions, Celeste (a death costs seconds; assists let players tune it); for relaxed delight in short sessions, Alto's Adventure (memory). The measuring tools: the PXI short form after a session (`p1-hol:S03`); the GEQ in-game form for flow, read loosely given the critique of its structure (`p1-hol:S22`, `S23`); watching faces at deaths, bosses and gifts (Lazzaro, `p1-hol:S35`). Meaning, release and calm, and after-play feeling (Q2.7 to Q2.9) were added from HOL's proposals; flow support (former S4.6) and motivation (former S6.6) are scored here.

**Anchors.**
- **1:** Players who try it give up early, or report confusion, annoyance or boredom; or the design gives no grounds to expect competence, curiosity, tension and release, or delight.
- **3:** The ingredients of each felt quality exist and are reasoned in design and code (a skill to grow, places to discover, tension followed by rest, small touches of care). **Without any observed player, the score cannot go above 3**: the felt result is then unknown, whatever the ingredients.
- **5:** Players on phones report high mastery, autonomy, absorption, curiosity and delight on a short validated form; they play past their plan, smile at unplanned things, finish glad, and come back.

**Measurables.** PXI short-form scores per construct (`p1-hol:S03`); sessions observed; quits and where; smiles or laughs per watched session; returns within a week.

**Only a person can judge.** Every Q2 item except Q2.2-1 and Q2.4-2, which can be listed from the design.

**Key sources.** `p1-hol:S03`, `S04`, `S22`, `S23`, `S35`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| Q2.1-1 | Q2.1 | must | Players feel they are getting better in the first hour and the hour after. | PXI mastery item; PENS competence scale; 5-point or 7-point rating |
| Q2.1-2 | Q2.1 | should | Skill is visibly used: a skilled player does something a novice cannot, and it shows. | observe two players of different skill |
| Q2.2-1 | Q2.2 | must | The player makes choices that change what happens (route, tool, order, risk). | yes/no; list the real choices |
| Q2.2-2 | Q2.2 | should | Players report feeling free to play their own way. | PXI autonomy item; PENS autonomy scale |
| Q2.3-1 | Q2.3 | must | Players lose track of time and surroundings during play. | GEQ flow items; Jennett's questionnaire |
| Q2.3-2 | Q2.3 | must | Nothing in play pulls the player out: no unclear controls, glitches, or unexplained screens. | count of breaks seen in a session |
| Q2.4-1 | Q2.4 | should | There is always something just out of sight that the player wants to see next. | PXI curiosity item; observe questions players ask |
| Q2.4-2 | Q2.4 | should | Secrets and new things appear at a steady rate and are not all spent early. | list reveals by minute |
| Q2.5-1 | Q2.5 | must | Challenge produces tension and the result produces relief or triumph; both are felt. | observe faces at a hard moment; GEQ tension item |
| Q2.5-2 | Q2.5 | should | Tension is followed by rest; a player is not kept tense for long stretches. | longest stretch without a rest, in minutes |
| Q2.6-1 | Q2.6 | should | Players smile, laugh or point at something unplanned by them in a session. | count in a watched session |
| Q2.6-2 | Q2.6 | should | Small touches (reactions, animations, words) show care beyond what is needed. | list five; judgment |
| S4.6-1 | Q2.3 | must | Every level has a clear goal and answers the player at once. | goal visible; feedback per action |
| S6.6-2 | Q2.4 | should | The game gives reasons for curiosity (places and secrets to see). | list |
| Q2.7-1 | Q2.7 | nice | Players say the game meant something to them beyond the play (a place they know, a shared laugh, a memory). | interview after a session; PXI meaning item |
| Q2.8-1 | Q2.8 | should | There are low-demand stretches a player enjoys for themselves, and relief follows each hard moment. | list of rests per level; observed relief |
| Q2.9-1 | Q2.9 | should | After a session players feel glad to come back rather than drained. | GEQ post-game items or one question after play |

### Q3 Playtesting & iteration (meta)

The process that finds what players feel: human playtests, data, feedback, polish passes.

Sub-aspects:

- Q3.1 Human playtests on target devices: People playing at speed on the target devices with sound, observed.
- Q3.2 Measured play: telemetry and simulated players: Measured play (deaths, quits, times) where privacy allows, and scripted or simulated players standing in for it.
- Q3.3 Player feedback loop: Ways for players to tell; acting on it.
- Q3.4 Polish passes: Planned passes over feel, sound and look; bug bashes.
- Q3.5 Tools for iteration: Debug tools, level tools, tuning without rebuilding.
- Q3.6 Design record: The written design and its decisions (pillars, one-pagers, decision records, rules as built): whether they stay true, findable and used.

**Why it matters.** Feel cannot be proven by a test. A game never watched in a hand has an unknown gap between what its makers believe and what a player gets. This aspect is not felt by itself, but every felt claim in this model depends on it: that is its weight.

**What excellent looks like.** Games user research: choose the method for the stage, observation and thinking aloud early, heuristics as a cheap check, telemetry at scale (`p1-play:S15`). RITE: fix a found problem that day and test the fix on the next person, with the decision makers watching (`p1-play:S16`). Hiwiller: test early with people other than the designer (`p1-play:S17`). Silksong (press): long testing, and a patch answering feedback within days of release (`p1-play:S20`, `S21`). No account of how Celeste was playtested was found: **the bar for a celebrated platformer's process is missing**. Measured play (Q3.2) includes scripted or simulated players standing in for people (merged from S3.5); the design record (Q3.6, from HOL's proposal) is scored here too.

**Anchors.**
- **1:** No one but the maker has played on a target device, and no player can say anything to the maker; checks are scripted only, however thorough.
- **3:** A few people other than the maker play on target phones with sound, observed, at intervals; there is a channel for feedback; scripted players fill the gaps; a pass ends with a person's judgement.
- **5:** A RITE-style loop: each round's change is played by a new person on a phone with sound, watched, fixed and played again; feedback channels are used and answered; numbers can be tuned without a rebuild; a living design record says what was tried, what people felt and what was decided.

**Measurables.** Observed sessions on target phones (count); testers other than the maker (count and kind); share of rounds judged by a person; feedback channels; time to try a changed number.

**Only a person can judge.** By definition, Q3.1-1 to Q3.1-3 need people; the score itself is a count.

**Key sources.** `p1-play:S15`, `S16`, `S17`, `S20`, `S21`.

#### Checklist

| Item | Sub-aspect | Priority | Question | Measure |
|---|---|---|---|---|
| S3.5-2 | Q3.2 | should | Difficulty was tuned with measurement where people were not available. | scripted-player tables |
| Q3.1-1 | Q3.1 | must | A person has played on a real target phone, at speed, with sound, and been observed. | number of observed sessions |
| Q3.1-2 | Q3.1 | must | People other than the maker have played. | number and kind of testers |
| Q3.1-3 | Q3.1 | should | Each round's change was judged by a person, not only by scripts. | share of rounds with a human check |
| Q3.2-1 | Q3.2 | should | Play is measured (deaths, quits, times) where privacy allows. | telemetry present; privacy choice stated |
| Q3.2-2 | Q3.2 | should | If no telemetry, a stand-in produces comparable numbers. | scripted-player data |
| Q3.3-1 | Q3.3 | should | A player can tell the maker something is wrong. | a channel exists |
| Q3.3-2 | Q3.3 | should | Feedback that arrives is recorded and answered. | a log and the actions taken |
| Q3.4-1 | Q3.4 | should | There are planned passes over feel, sound and look. | passes named with goals |
| Q3.4-2 | Q3.4 | must | A pass ends with a person judging the result, then a retest. | the last judgement by a person |
| Q3.5-1 | Q3.5 | should | Any place in the game can be opened directly for review. | links to a level and position |
| Q3.5-2 | Q3.5 | nice | A number can be changed and tried without a rebuild. | live switches; config |
| Q3.6-1 | Q3.6 | should | The design record (rules as built, decisions) matches the game as it is and is used when deciding. | two rules spot-checked against code; decisions citing it |
