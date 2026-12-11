# Frameworks and the crosswalk

## Holes and contradictions

This section reads the crosswalk rebuilt on the final ids (`crosswalk-final/`). A framework "covers" an aspect when at least one of its elements maps there exactly or partly; forced fits do not count. The four pairs flagged as possibly one framework are counted once here (Apple's HIG three times over, Chen's flow essay twice, the Xbox guidelines twice, Steam Deck's review twice), which leaves **146 distinct frameworks: 32 holistic, 114 specific**.

### What the frameworks rest on

Of the 146, **32 were read in their own text this session (primary), 69 through a summary (secondary) and 45 from memory**. The holistic layer is the weakest: of its 32 frameworks, 2 are primary, 14 secondary and 16 memory. HOL's file is still 58 % memory after its verification pass, and the item-level contents of Federoff, Korhonen, Koeffel and the PLAY heuristics, and the names of Schell's lenses, are from memory. The practice books are all memory and the experience models 11 of 16; feel, level, visual, platform and accessibility practice are mostly read. So the specialist sources, where polish lives, are the better sourced, and claims about what holistic frameworks "cover" rest most on memory.

### Where the holistic frameworks agree

The holistic frameworks agree on a core, and it is not where polish lives. Counting distinct holistic frameworks per aspect: P1 Controls (24 of 32), S1 Core mechanics (22), Q2 Player experience (21), S3 Challenge (20), I1 HUD and text (18), Q1 Vision and identity (17), S6 Progression (16), W1 Narrative (14), W2 World (12), S5 Onboarding (11), V1 Art direction (11), P5 Feedback (10), I2 Menus (10), Q3 Playtesting (10). These are the headline constructs of every model and heuristic set, so the agreement survives the memory problem. At the other end: **V5 Depth, parallax and layering has no holistic framework at all**; V6 Animation, W3 Tone and writing and T4 Robustness have one each; V2 Pixel craft, V3 Colour and light and X2 Localisation have two; T1, T2, A3 and X1 have three. Holistic frameworks treat art and sound as one line each ("aesthetics", "sensation", "presentation", "audiovisual appeal") and never as aspects with parts.

### What each family of frameworks sees

The share of each group's frameworks that cover at least one aspect in each family (per cent; n = frameworks in the group):

| Group (n) | P feel | S play | W words | V look | A sound | I interface | T tech | X reach | Q whole |
|---|---|---|---|---|---|---|---|---|---|
| Design theory (12) | 75 | 100 | 67 | 50 | 33 | 67 | 17 | 17 | 83 |
| Practice books (6) | 100 | 83 | 50 | 50 | 33 | 83 | 33 | 0 | 100 |
| Player experience (16) | 62 | 100 | 31 | 25 | 19 | 6 | 12 | 0 | 100 |
| Heuristics & user research (10) | 80 | 60 | 30 | 40 | 30 | 70 | 30 | 30 | 70 |
| Feel practice (19) | 100 | 21 | 5 | 5 | 5 | 0 | 0 | 5 | 0 |
| Level & difficulty (15) | 7 | 100 | 0 | 7 | 7 | 0 | 0 | 0 | 47 |
| Visual (17) | 18 | 0 | 0 | 94 | 0 | 12 | 0 | 0 | 6 |
| Audio (14) | 14 | 0 | 7 | 0 | 100 | 0 | 7 | 7 | 14 |
| Words & world (11) | 0 | 18 | 82 | 0 | 0 | 0 | 9 | 55 | 0 |
| Platform & certification (9) | 33 | 22 | 0 | 0 | 0 | 56 | 100 | 56 | 0 |
| Engineering & QA (10) | 40 | 0 | 0 | 10 | 0 | 0 | 100 | 0 | 0 |
| Accessibility (7) | 43 | 57 | 14 | 43 | 14 | 71 | 29 | 86 | 29 |

**Design theory** (MDA, DDE, Schell, Fullerton, Rules of Play and others) sees rules, structure, story and the whole, and barely sees the machine or the reach (T and X at 17 %). **Practice books** (Adams, Rogers, the design-document templates, review rubrics) are broad but say nothing on access. **Player-experience instruments** (GameFlow, PENS, GEQ, PXI and the immersion and motivation models) see play and the felt result and almost nothing of the interface, the machine or access. **Heuristic sets** are the broadest single group, the only theory-side group that reaches T and X at all, and they were mapped by category, mostly from memory. Each **specialist group** sees its own family and little else. The **accessibility** guidelines are the most cross-cutting specialist group (X, I, S, P and V). **Platform and certification** rules are the only sources with hard numbers for loading, memory and stability, and they see nothing of words, look, sound or the whole.

### Which aspects only practice covers, or nothing

At the level of sub-aspects the pattern sharpens. **105 of the 225 sub-aspects are covered only by specialist practice sources** (no design theory, practice book, experience instrument or heuristic set reaches them): 23 of the 29 sub-aspects of V2 to V6, 14 of the 20 of A1 to A3, nearly all of T1, T2 and P2 to P6, the sub-aspects of S2 that a level designer measures, and most of X1 and X2. In plain terms: **the holistic frameworks name the places where polish shows, but none of them describes polish itself.** The bar for "feels polished in the hand" comes entirely from practice sources, platform rules and one published player controller (Celeste's).

Thirteen seed sub-aspects have **no framework at all**: P4.7 encounter composition, P5.3 movement feedback (dust, footsteps, squash), P6.7 the camera against the on-screen controls, V1.5 originality, A2.5 voices, A3.3 sound sync and latency, I2.2 the hub map or level select, I2.3 the screens between play, I2.6 transitions and loading, T1.7 measurement and budgets, T2.7 privacy, fairness and licensing (only forced fits), T3.5 save versioning, X2.6 formats. Fifteen sub-aspects created in this model from phase 1 proposals also show no element (P1.8, P3.8, S5.7, S7.1, S7.3, V2.7, A2.7, A3.7, I1.7, T1.8, T4.8, X2.7, Q2.8, Q2.9, Q3.6). Most are holes in the mapping, not the literature: the proposals name frameworks that treat them (Celeste's source for spatial forgiveness, Azzi for sub-pixel motion, IEZA for sound as information), but phase 1 mapped those elements to the parent. **S7 Social and shared play** is the reverse case: thirteen elements in twelve frameworks name it (MDA's fellowship, PENS relatedness, GEQ's social module, Lazzaro's people fun, the player-type models), but all were mapped as forced because the seed had no home, so the crosswalk shows only two frameworks covering it. It is the one family the frameworks treat as distinct and the seed lacked.

### Where the frameworks contradict one another

- **Who owns difficulty.** Celeste and Chen give it to the player; dynamic adjustment gives it to the game, quietly; Silksong gives it to no one (`p1-play`). Ruled in S3: for a free phone game, a player-chosen assist.
- **How much to teach.** Cook teaches each skill in turn; Andersen and colleagues find tutorials add little to simple games; Pinelle wants skippable content, GameFlow teaching inside play. Ruled in S5: layout first, words for the touch controls only.
- **The touch movement control.** Apple prefers a stick that appears under the thumb; Baldauf finds direction buttons most precise. Left to testing (P1, P1.8).
- **Impact.** Nijman treats a hit pause as a basic tweak; Sakurai warns that it is hard with moving hit areas; the experiments find embellishment helps only under conditions and can overload.
- **Numbers.** Loudness for phones: -18 against -16 LUFS (ruled as a range in A3). Frame rate: RAIL's per-frame budget, Valve's 30 fps, CrazyGames' silence (ruled in T1: the display's own rate). Text size: Xbox's 18 px at 100 DPI, Steam Deck's 9 to 12 px, Apple's 11 to 17 pt (ruled in I1: Apple's floor for a phone held close). Orientation: WCAG says never lock, a portal says declare (moot here: both are supported).
- **One word for different things.** "Immersion" means at least five things across Brown and Cairns, the SCI model, Jennett, PENS and GameFlow; "aesthetics" is the felt result in MDA and the look and sound in Schell; "challenge" is a design property in some frameworks and a feeling in others.

### Near-duplicates

Among frameworks: the four pairs above; MDA, DDE and the PXI means-end chain are one idea (design leads to behaviour leads to feeling); GameFlow, Csikszentmihalyi, Chen and Koster are one idea (flow); PENS, Hodent's engage-ability, Malone and PXI's autonomy and mastery are self-determination theory under other names; the three immersion models overlap; Federoff, HEP, PLAY and Pinelle share about half of their statements (memory); Bartle, Yee and Quantic Foundry are three generations of one player-type idea. Among aspects, eight seed sub-aspects were merged into others because two owners would have scored the same fact (see Decisions, table 2), and 23 checklist items were dropped as duplicates.

### The holes, named

1. **Depth and parallax (V5)**: no holistic framework, six practice sources, no verified Silksong number. The owner's named love rests on one fetched article, perception research and a local measurement of Open Surge.
2. **The craft layer**: 105 sub-aspects covered only by practice. Holistic frameworks cannot tell a polished game from a merely complete one.
3. **The shell between play**: hub maps, result screens and transitions (I2.2, I2.3, I2.6) have no framework; their bar is judgement.
4. **Sound on a real phone**: sync and latency (A3.3), voices (A2.5) and speaker fit (A3.7) have no framework target; holistic frameworks treat sound as one word.
5. **Measurement and verification**: no framework covers measuring a game against budgets (T1.7), and every experience and user-research framework assumes a person plays on the target device. That assumption is exactly what fails for this game (Q3).
6. **Smaller holes**: encounter composition (P4.7), movement feedback (P5.3), the camera against on-screen controls (P6.7), content naming real people (X2.7, only culturalisation practice), and social play (S7, named by many frameworks but unmapped in the seed).

**Where the memory problem bears on these conclusions.** The coverage of the holistic frameworks (the agreement table, the "only practice" count) rests on element lists that are about half memory. The positive findings are safe: no one doubts that MDA, GameFlow or HEP name rules, challenge and control. The negative findings are less safe: a heuristic set read item by item might contain a line on visual depth or sound mix that the category-level mapping missed. Hole 1 and hole 4 should be read as "no holistic framework found in this study", not as proven absences. The Silksong bars are mostly impressions and memory; no anchor in the rubric depends on a Silksong number.

## The frameworks

| fw_id | name | kind | authors | year | method | verified | file | elements | breadth | aspects |
|---|---|---|---|---|---|---|---|---|---|---|
| HOL-ADAMS | Fundamentals of Game Design (3rd ed.) | holistic | Ernest Adams | 2014 | practice | memory | p1-hol.md | 13 | 12 | P1 P4 P6 S1 S2 S3 W1 W2 I1 I2 Q1 Q3 |
| HOL-CEGE | Core Elements of the Gaming Experience | holistic | Calvillo-Gámez; Cairns; Cox | 2010 | model | memory | p1-hol.md | 8 | 8 | P1 P2 S1 S2 S5 W2 V1 Q2 |
| HOL-CONSALVO | Game analysis: developing a methodological toolkit | holistic | Mia Consalvo; Nathan Dutton | 2006 | analysis method | memory | p1-hol.md | 4 | 6 | P1 P5 S1 V2 I1 Q3 |
| HOL-COSTIKYAN | I Have No Words and I Must Design | holistic | Greg Costikyan | 1994 | essay | memory | p1-hol.md | 5 | 4 | S1 S3 S6 Q2 |
| HOL-DDE | Design, Dynamics, Experience | holistic | Walk; Görlich; Barrett | 2017 | model | secondary | p1-hol.md | 5 | 6 | S1 W1 W2 I1 Q1 Q2 |
| HOL-FEDEROFF | Heuristics and usability guidelines for game development | holistic | Melissa Federoff | 2002 | heuristics | secondary | p1-hol.md | 5 | 12 | P1 P3 P4 S1 S3 S5 S6 W1 I1 I2 T3 Q2 |
| HOL-FERNANDEZ | Introduction to Game Analysis (2nd ed.) | holistic | Clara Fernández-Vara | 2019 | analysis method | memory | p1-hol.md | 8 | 11 | P1 S1 W1 W2 V1 A1 A2 I1 X2 Q1 Q3 |
| HOL-FULLERTON | Game Design Workshop (4th ed.) | holistic | Tracy Fullerton | 2018 | taxonomy + practice | secondary | p1-hol.md | 23 | 15 | P1 P3 P4 S1 S3 S6 W1 W2 V1 A1 I1 T1 Q1 Q2 Q3 |
| HOL-GAMEFLOW | GameFlow | holistic | Penelope Sweetser; Peta Wyeth | 2005 | heuristics | secondary | p1-hol.md | 15 | 15 | P1 P2 P5 S2 S3 S4 S5 S6 V1 V4 A1 I1 T3 Q1 Q2 |
| HOL-GEQ | Game Experience Questionnaire | holistic | IJsselsteijn; de Kort; Poels | 2013 | questionnaire | secondary | p1-hol.md | 11 | 3 | S3 Q2 Q3 |
| HOL-GOP | Game Ontology Project | holistic | Zagal; Mateas; Fernández-Vara; Hochhalter; Lichti | 2005 | taxonomy | secondary | p1-hol.md | 5 | 7 | P1 P3 P4 P6 S1 S6 I1 |
| HOL-HEP | Heuristic Evaluation of Playability | holistic | Desurvire; Caplan; Toth | 2004 | heuristics | primary | p1-hol.md | 11 | 17 | P1 P4 P5 S1 S2 S3 S4 S5 S6 W1 V4 A2 I1 I2 T3 Q1 Q2 |
| HOL-HODENT | The Gamer's Brain | holistic | Celia Hodent | 2017 | practice + model | secondary | p1-hol.md | 12 | 11 | P1 P5 S3 S5 S6 V4 I1 X1 Q1 Q2 Q3 |
| HOL-JARVINEN | Games without Frontiers | holistic | Aki Järvinen | 2008 | taxonomy | memory | p1-hol.md | 9 | 6 | P1 S1 S2 W2 V1 I1 |
| HOL-KOEFFEL | Heuristics for the overall experience of video games and advanced interaction games | holistic | Koeffel et al. | 2010 | heuristics | memory | p1-hol.md | 2 | 2 | P1 Q2 |
| HOL-KORHONEN | Playability heuristics for mobile games | holistic | Korhonen; Koivisto | 2006 | heuristics | secondary | p1-hol.md | 5 | 10 | P1 S3 S4 S6 A3 I1 I2 T2 T3 X1 |
| HOL-KOSTER | A Theory of Fun for Game Design | holistic | Raph Koster | 2004 | essay + model | memory | p1-hol.md | 4 | 4 | S3 S5 S6 Q2 |
| HOL-LAZZARO | The Four Keys to Fun | holistic | Nicole Lazzaro | 2004 | model | secondary | p1-hol.md | 5 | 2 | S3 Q2 |
| HOL-LIBRANDE | One-page designs | holistic | Stone Librande | 2010 | template | memory | p1-hol.md | 4 | 5 | P1 P6 S1 S2 Q1 |
| HOL-MALONE | Toward a theory of intrinsically motivating instruction | holistic | Thomas Malone | 1981 | model | memory | p1-hol.md | 4 | 4 | P1 S3 W2 Q2 |
| HOL-MDA | MDA: a formal approach to game design and game research | holistic | Hunicke; LeBlanc; Zubek | 2004 | model + taxonomy | primary | p1-hol.md | 14 | 12 | P5 S1 S2 S3 W1 W2 V1 A1 A2 Q1 Q2 Q3 |
| HOL-PATTERNS | Patterns in Game Design | holistic | Staffan Björk; Jussi Holopainen | 2005 | taxonomy | memory | p1-hol.md | 9 | 8 | P4 S1 S3 S5 S6 W1 I1 Q2 |
| HOL-PENS | Player Experience of Need Satisfaction | holistic | Ryan; Rigby; Przybylski | 2006 | questionnaire | secondary | p1-hol.md | 8 | 7 | P1 P2 S5 S6 W1 W3 Q2 |
| HOL-PINELLE | Heuristic evaluation for games: usability principles for video game design | holistic | Pinelle; Wong; Stach | 2008 | heuristics | secondary | p1-hol.md | 10 | 13 | P1 P2 P5 P6 S1 S3 S5 W1 V4 A3 I1 I2 X1 |
| HOL-PLAY | PLAY heuristics and Game Approachability Principles | holistic | Desurvire; Wiberg | 2009 | heuristics | secondary | p1-hol.md | 6 | 9 | P1 S1 S3 S4 S5 S6 I1 Q1 Q2 |
| HOL-POLISH | What practitioners mean by polish | holistic | Swink; Jonasson and Purho | 2008; 2012 | practice | memory | p1-hol.md | 5 | 8 | P2 P3 P5 V1 I2 T4 Q1 Q3 |
| HOL-PXI | Player Experience Inventory | holistic | Vanden Abeele et al. | 2020 | questionnaire | secondary | p1-hol.md | 12 | 11 | P1 P2 P5 S1 S3 S6 V1 A1 A2 Q1 Q2 |
| HOL-ROGERS | Level Up! The Guide to Great Video Game Design (2nd ed.) | holistic | Scott Rogers | 2014 | practice | memory | p1-hol.md | 11 | 13 | P1 P3 P4 P6 S1 S2 S3 W1 W2 I1 I2 Q1 Q3 |
| HOL-RUBRIC | Review-site sub-scores (presentation, graphics, sound, gameplay, lasting appeal) | holistic | IGN and GameSpot reviews, as practised in the 2000s | 2000s | scoring rubric | memory | p1-hol.md | 7 | 16 | P1 P3 S1 S3 S4 S6 V1 V2 V3 V6 A1 A2 A3 I2 Q1 Q2 |
| HOL-RULES | Rules of Play | holistic | Katie Salen; Eric Zimmerman | 2003 | schemas | memory | p1-hol.md | 14 | 10 | P1 P5 S1 S6 S7 W1 W2 X2 Q1 Q2 |
| HOL-RYAN | The Anatomy of a Design Document | holistic | Tim Ryan | 1999 | template | memory | p1-hol.md | 8 | 13 | P1 S1 S2 W1 W2 V1 A1 A2 I1 I2 T1 T2 Q1 |
| HOL-SCHELL | The Art of Game Design: A Book of Lenses (3rd ed.) | holistic | Jesse Schell | 2019 | lenses + model | secondary | p1-hol.md | 57 | 24 | P1 P3 P5 P6 S1 S2 S3 S4 S5 S6 W1 W2 V1 V3 A1 A2 I1 I2 T1 T2 T3 Q1 Q2 Q3 |
| FEEL-BALDAUF | Investigating On-Screen Gamepad Designs for Smartphone-Controlled Video Games | specific | Matthias Baldauf; Peter Frohlich; Fabian Adegeye; Stefan Suette | 2015 | lab study | secondary | p1-feel.md | 1 | 1 | P1 |
| FEEL-CELESTE | Celeste player controller source | specific | Maddy Thorson; Noel Berry; team | 2018 | source code | primary | p1-feel.md | 6 | 1 | P3 |
| FEEL-FRAMEDATA | Startup / active / recovery frame data | specific | fighting-game community | 2023 | convention | secondary | p1-feel.md | 3 | 1 | P4 |
| FEEL-HAIGH | Real-Time Cameras | specific | Mark Haigh-Hutchinson | 2009 | reference book | memory | p1-feel.md | 2 | 1 | P6 |
| FEEL-HAPTIC | Vibration API and platform haptics guidance | specific | MDN; Apple | 2024 | reference | primary | p1-feel.md | 2 | 2 | P1 P5 |
| FEEL-HICKS | Juicy Game Design (and Good Game Feel framework) | specific | Kieran Hicks; Kathrin Gerling; Patrick Dickinson; Vero Vanden Abeele | 2019 | experiment + framework | secondary | p1-feel.md | 2 | 2 | P5 V6 |
| FEEL-HIG | Apple Human Interface Guidelines: Game controls | specific | Apple | 2024 | guidelines | primary | p1-feel.md | 7 | 4 | P1 P5 I1 T2 |
| FEEL-HOOBER | How Do Users Really Hold Mobile Devices? | specific | Steven Hoober | 2013 | observation study | secondary | p1-feel.md | 2 | 2 | P1 X1 |
| FEEL-JUICE | Juice it or lose it | specific | Martin Jonasson; Petri Purho | 2012 | practice | secondary | p1-feel.md | 2 | 1 | P5 |
| FEEL-KEREN | Scroll Back: Cameras in Side-Scrollers | specific | Itay Keren | 2015 | taxonomy | primary | p1-feel.md | 7 | 1 | P6 |
| FEEL-LATENCY | Touch latency perception (Jota 2013; Deber 2015) | specific | Ricardo Jota; Albert Ng; Paul Dietz; Daniel Wigdor; Jonathan Deber; Clifton Forlines | 2013 | experiments | secondary | p1-feel.md | 3 | 1 | P2 |
| FEEL-NESKY | 50 Game Camera Mistakes | specific | John Nesky | 2014 | checklist | secondary | p1-feel.md | 1 | 1 | P6 |
| FEEL-PICHLMAIR | Designing Game Feel: A Survey | specific | Martin Pichlmair; Mads Johansen | 2020 | taxonomy | primary | p1-feel.md | 3 | 3 | P2 P3 P5 |
| FEEL-PITTMAN | Math for Game Programmers: Building a Better Jump | specific | Kyle Pittman | 2016 | practice | secondary | p1-feel.md | 3 | 2 | P3 S2 |
| FEEL-PLATTK | Platformer Toolkit | specific | Mark Brown | 2022 | interactive tool | primary | p1-feel.md | 1 | 1 | P3 |
| FEEL-SAKURAI | Creating Games (video series) and hitstop column | specific | Masahiro Sakurai | 2015 | practice | secondary | p1-feel.md | 2 | 2 | P4 P5 |
| FEEL-SHAKE | The Art of Screenshake | specific | Jan Willem Nijman | 2013 | practice | secondary | p1-feel.md | 4 | 3 | P4 P5 P6 |
| FEEL-STOUT | Boss Battle Design and Structure | specific | Mike Stout | 2013 | analysis method | primary | p1-feel.md | 4 | 3 | P4 S2 S5 |
| FEEL-SWINK | Game Feel | specific | Steve Swink | 2008 | model + metrics | secondary | p1-feel.md | 13 | 11 | P1 P2 P3 P5 P6 S1 S2 S3 S5 W1 A2 |
| FEEL-THORSON | Celeste and Forgiveness | specific | Maddy Thorson | 2020 | practice | primary | p1-feel.md | 9 | 3 | P2 P3 S3 |
| HOL-BARTLE | Hearts, clubs, diamonds, spades: players who suit MUDs | specific | Richard Bartle | 1996 | taxonomy | memory | p1-hol.md | 4 | 3 | S2 S6 Q2 |
| HOL-BROWN | A grounded investigation of game immersion | specific | Brown; Cairns | 2004 | model | memory | p1-hol.md | 4 | 4 | P1 S5 T4 Q2 |
| HOL-CHEN | Flow in games (and everything else) | specific | Jenova Chen | 2007 | essay | memory | p1-hol.md | 2 | 2 | S3 Q2 |
| HOL-FLOW | Flow: the psychology of optimal experience | specific | Mihaly Csikszentmihalyi | 1990 | model | memory | p1-hol.md | 7 | 5 | P1 P5 S3 S6 Q2 |
| HOL-JENNETT | Measuring and defining the experience of immersion in games | specific | Jennett et al. | 2008 | questionnaire | memory | p1-hol.md | 5 | 3 | P1 S3 Q2 |
| HOL-QUANTIC | Gamer Motivation Model | specific | Nick Yee; Quantic Foundry | 2015-2019 | survey model | memory | p1-hol.md | 6 | 6 | P4 S3 S6 W1 W2 Q2 |
| HOL-SCI | SCI model of immersion | specific | Ermi; Mäyrä | 2005 | model | memory | p1-hol.md | 3 | 6 | S3 W1 W2 V1 A1 Q2 |
| HOL-YEE | Motivations for play in online games | specific | Nick Yee | 2006 | factor model | memory | p1-hol.md | 3 | 2 | S6 Q2 |
| LOOK-AZZI | Pixel Logic | specific | Michael Azzi | 2019 | practice | secondary | p1-look.md | 8 | 4 | V2 V3 V4 V6 |
| LOOK-BTH | Beyond the HUD | specific | Erik Fagerholt and Magnus Lorentzon | 2009 | taxonomy + guidelines | primary | p1-look.md | 6 | 3 | P5 V1 I1 |
| LOOK-COOPER | Game Anim: five fundamentals of game animation | specific | Jonathan Cooper | 2021 | practice | secondary | p1-look.md | 6 | 5 | P2 V2 V4 V6 Q3 |
| LOOK-CSCRIPT | The colour script | specific | Lou Romano and Pixar practice; Beast Breaker postmortem | 2009 | practice | secondary | p1-look.md | 3 | 2 | V1 V3 |
| LOOK-CV95 | Sources of information about depth, by distance | specific | James Cutting and Peter Vishton | 1995 | model + thresholds | secondary | p1-look.md | 6 | 1 | V5 |
| LOOK-GESTALT | Gestalt grouping principles | specific | Max Wertheimer and others | 1923 | principles | memory | p1-look.md | 3 | 2 | V4 V5 |
| LOOK-GUIDB | Game UI Database | specific | Edd Coates | 2020 | corpus | memory | p1-look.md | 1 | 1 | I1 |
| LOOK-GURNEY | Color and Light | specific | James Gurney | 2010 | practice | secondary | p1-look.md | 4 | 2 | V3 V5 |
| LOOK-HIG | Apple Human Interface Guidelines, Typography | specific | Apple | 2023 | guidelines | memory | p1-look.md | 1 | 1 | I1 |
| LOOK-MEDEIROS | Pixel art tutorials (Celeste's art director) | specific | Pedro Medeiros | 2016 | practice | secondary | p1-look.md | 8 | 4 | V2 V4 V5 V6 |
| LOOK-NORMAN | Signifiers, affordances, feedback | specific | Don Norman | 2013 | principles | memory | p1-look.md | 3 | 5 | P5 V1 V4 V6 I1 |
| LOOK-PARALLAX | 2D parallax in practice (Open Surge background files) | specific | Open Surge project; measured by this repo's study | 2026 | analysis method | secondary | p1-look.md | 5 | 3 | V4 V5 V6 |
| LOOK-SILBER | Pixel Art for Game Developers | specific | Daniel Silber | 2015 | practice | memory | p1-look.md | 2 | 3 | V2 V4 V6 |
| LOOK-SILKSONG | Silksong as a reference (layers, animation) | specific | Team Cherry; fan and press analyses | 2025 | analysis | secondary | p1-look.md | 1 | 3 | V1 V5 V6 |
| LOOK-SLYNYRD | Pixelblog | specific | Raymond Schlitter (Slynyrd) | 2018 | practice | primary | p1-look.md | 4 | 3 | V2 V3 V6 |
| LOOK-STEAMDECK | Steam Deck compatibility review, text legibility | specific | Valve | 2022 | measurable threshold | primary | p1-look.md | 1 | 1 | I1 |
| LOOK-TF2 | Illustrative Rendering in Team Fortress 2 | specific | Jason Mitchell, Moby Francke, Dhabih Eng | 2007 | design principles | primary | p1-look.md | 6 | 4 | V1 V2 V3 V4 |
| LOOK-TJ12 | The twelve principles of animation | specific | Frank Thomas and Ollie Johnston | 1981 | practice | secondary | p1-look.md | 12 | 6 | P5 V1 V2 V3 V4 V6 |
| LOOK-WCAG | WCAG 2.2 success criterion 1.4.3 contrast | specific | W3C | 2023 | measurable thresholds | primary | p1-look.md | 1 | 1 | I1 |
| LOOK-WILLIAMS | The Animators Survival Kit: timing and spacing | specific | Richard Williams | 2001 | practice | memory | p1-look.md | 2 | 1 | V6 |
| LOOK-XAG | Xbox Accessibility Guideline 101 (text display) | specific | Microsoft | 2020 | guidelines | primary | p1-look.md | 5 | 3 | I1 X1 X2 |
| LOOK-YU | Pixel Art Tutorial | specific | Derek Yu | 2010 | practice | primary | p1-look.md | 5 | 3 | V2 V3 V4 |
| PLAY-ADAMS | Game Mechanics: Advanced Game Design | specific | Ernest Adams; Joris Dormans | 2012 | model + simulation | secondary | p1-play.md | 6 | 4 | S1 S2 S3 S6 |
| PLAY-ASSIST | Celeste Assist Mode as a designed answer | specific | Maddy Thorson and the Celeste team (statements) | 2018 | practice | secondary | p1-play.md | 3 | 3 | S2 S3 S6 |
| PLAY-BALANCE | Game Balance | specific | Ian Schreiber; Brenda Romero | 2021 | metrics + spreadsheets | secondary | p1-play.md | 4 | 4 | S1 S3 S6 Q3 |
| PLAY-COOK | The Chemistry of Game Design | specific | Daniel Cook | 2007 | model | secondary | p1-play.md | 4 | 5 | S1 S3 S4 S5 S6 |
| PLAY-DAVIES | Examining Game Pace: How Single-Player Levels Tick | specific | Davies (first name not verified) | 2009 | model | secondary | p1-play.md | 3 | 3 | S2 S3 Q2 |
| PLAY-DDA | Dynamic difficulty adjustment (Hamlet) | specific | Robin Hunicke; Vernell Chapman | 2004-2005 | method | secondary | p1-play.md | 2 | 2 | S3 Q2 |
| PLAY-FLOW | Flow in Games (and Everything Else) | specific | Jenova Chen | 2007 | model | memory | p1-play.md | 3 | 3 | P5 S3 Q2 |
| PLAY-FOURSTEP | Four-step level structure (introduce, develop, twist, conclude) as described around Super Mario 3D Land and 3D World | specific | Koichi Hayashida (as reported); Mark Brown (analysis) | 2012 | practice | secondary | p1-play.md | 5 | 4 | S1 S2 S4 S5 |
| PLAY-GUR | Games User Research | specific | Anders Drachen; Pejman Mirza-Babaei; Lennart Nacke (eds.) | 2018 | practice + methods | secondary | p1-play.md | 5 | 2 | Q1 Q3 |
| PLAY-HIWILLER | Players Making Decisions | specific | Zack Hiwiller | 2015 | model | secondary | p1-play.md | 3 | 4 | S1 S3 Q2 Q3 |
| PLAY-JUUL | The Art of Failure | specific | Jesper Juul | 2013 | analysis (essay with survey) | secondary | p1-play.md | 4 | 4 | S1 S3 S5 Q2 |
| PLAY-MARIO11 | World 1-1 as teaching through level design (Nintendo's "learning through play") | specific | Shigeru Miyamoto (as reported); analysts | 1985 | analysis of one level | secondary | p1-play.md | 3 | 2 | P3 S5 |
| PLAY-RHYTHM | Rhythm-Based Level Generation for 2D Platformers | specific | Gillian Smith; Mike Treanor; Jim Whitehead; Michael Mateas | 2009 | analysis method + generator | secondary | p1-play.md | 3 | 2 | S2 S3 |
| PLAY-RITE | The RITE method (Rapid Iterative Testing and Evaluation) | specific | Michael Medlock; Dennis Wixon; Mark Terrano; Ramon Romero; Bill Fulton | 2002 | practice | secondary | p1-play.md | 2 | 1 | Q3 |
| PLAY-SCW | A Framework for Analysis of 2D Platformer Levels | specific | Gillian Smith; Mee Cha; Jim Whitehead | 2008 | analysis method | secondary | p1-play.md | 4 | 3 | S1 S2 S3 |
| PLAY-SDT | Self-determination theory applied to games (competence, autonomy, relatedness) | specific | Richard Ryan; C. Scott Rigby; Andrew Przybylski | 2006 | questionnaire + model | memory | p1-play.md | 3 | 2 | S7 Q2 |
| PLAY-TAYLOR | Ten Principles for Good Level Design | specific | Dan Taylor | 2013 | heuristics | secondary | p1-play.md | 6 | 4 | S1 S2 Q2 Q3 |
| PLAY-TOTTEN | An Architectural Approach to Level Design (2nd ed.) | specific | Christopher W. Totten | 2019 | taxonomy + practice | secondary | p1-play.md | 5 | 5 | S2 S4 V4 A1 Q3 |
| PLAY-TUTORIALS | The Impact of Tutorials on Games of Varying Complexity | specific | Erik Andersen et al. | 2012 | controlled experiment | secondary | p1-play.md | 3 | 1 | S5 |
| SOUND-ADAPTIVE | Adaptive music practice | specific | Michael Sweet; Winifred Phillips | 2014 | practice | secondary | p1-sound.md | 6 | 2 | A1 A2 |
| SOUND-BRIDGETT | Leading with Sound | specific | Rob Bridgett | 2021 | practice | memory | p1-sound.md | 2 | 2 | A3 Q3 |
| SOUND-CARSON | Environmental storytelling | specific | Don Carson | 2000 | practice | memory | p1-sound.md | 1 | 1 | W2 |
| SOUND-CHANDLER | The Game Localization Handbook | specific | Heather Chandler; Stephanie Deming | 2011 | practice | memory | p1-sound.md | 2 | 2 | T4 X2 |
| SOUND-COLLINS | Game Sound: dynamic audio, diegesis, functions | specific | Karen Collins | 2008 | taxonomy + analysis | secondary | p1-sound.md | 4 | 3 | A1 A2 A3 |
| SOUND-DORMANN | A Review of Humor for Computer Games | specific | Claire Dormann; Robert Biddle | 2009 | literature review | secondary | p1-sound.md | 2 | 2 | S3 W3 |
| SOUND-DORMANNPAT | Design Patterns for Comical Game Characters | specific | Claire Dormann | 2012 | pattern catalogue | secondary | p1-sound.md | 1 | 2 | W1 W3 |
| SOUND-EDWARDS | Culturalization | specific | Kate Edwards | 2012 | practice | secondary | p1-sound.md | 2 | 2 | W3 X2 |
| SOUND-FARNELL | Designing Sound | specific | Andy Farnell | 2010 | practice | memory | p1-sound.md | 2 | 1 | A2 |
| SOUND-HOCKING | Ludonarrative dissonance | specific | Clint Hocking | 2007 | critique lens | secondary | p1-sound.md | 1 | 1 | W1 |
| SOUND-IEZA | IEZA framework | specific | Sander Huiberts; Richard van Tol | 2008 | taxonomy (two axes, four domains) | secondary | p1-sound.md | 5 | 5 | W2 W3 A1 A2 A3 |
| SOUND-IGDALOC | Best Practices for Game Localization | specific | IGDA Localization SIG | 2021 | guidelines | secondary | p1-sound.md | 3 | 1 | X2 |
| SOUND-JENKINS | Game Design as Narrative Architecture | specific | Henry Jenkins | 2004 | taxonomy | primary | p1-sound.md | 4 | 4 | S1 W1 W2 X2 |
| SOUND-JORGENSEN | A Comprehensive Study of Sound in Computer Games | specific | Kristine Jorgensen | 2009 | analysis method | memory | p1-sound.md | 3 | 5 | P5 A1 A2 A3 Q2 |
| SOUND-LOUD | Game loudness recommendations | specific | Sony ASWG; GANG IESD | 2012 | measurables | secondary | p1-sound.md | 4 | 1 | A3 |
| SOUND-MURCH | Foreground, midground, background sound levels | specific | Walter Murch (as cited by the IEZA article) | 2000 | model | secondary | p1-sound.md | 1 | 1 | A3 |
| SOUND-OHAGAN | Game Localization | specific | Minako O'Hagan; Carmen Mangiron | 2013 | analysis + practice | secondary | p1-sound.md | 4 | 2 | W3 X2 |
| SOUND-SFXR | sfxr-style generator parameter model | specific | Tomas Pettersson (sfxr) and ports | 2007 | parameter model | secondary | p1-sound.md | 4 | 1 | A2 |
| SOUND-SKCHIP | Breaking the NES for Shovel Knight | specific | Yacht Club Games (Jake Kaufman wrote the score) | 2014 | practice | primary | p1-sound.md | 3 | 2 | A1 A3 |
| SOUND-SMITHWORCH | What Happened Here? Environmental Storytelling | specific | Harvey Smith; Matthias Worch | 2010 | practice | secondary | p1-sound.md | 2 | 1 | W2 |
| SOUND-STEVENS | Game audio implementation practice | specific | Richard Stevens; Dave Raybould | 2011 | practice + tutorials | memory | p1-sound.md | 5 | 2 | A2 A3 |
| SOUND-SUMMERS | Understanding Video Game Music | specific | Tim Summers | 2016 | analysis method | memory | p1-sound.md | 2 | 2 | A1 X2 |
| SOUND-WEBAUDIO | Web audio platform behaviour | specific | Chrome team; WHATWG; WebKit | 2018 | platform rules | primary | p1-sound.md | 4 | 3 | P1 A3 T2 |
| SOUND-WOLF | Building Imaginary Worlds | specific | Mark J. P. Wolf | 2012 | taxonomy | secondary | p1-sound.md | 3 | 3 | W1 W2 X2 |
| SOUND-ZZFX | ZzFX and ZzFXM tiny synth and tracker | specific | Frank Force; Keith Clark | 2019 | practice | secondary | p1-sound.md | 2 | 2 | A1 A2 |
| TECH-APX | Accessible Player Experiences | specific | AbleGamers | 2018 | pattern language | primary | p1-tech.md | 7 | 6 | P1 S3 V4 I1 T3 X1 |
| TECH-BUTT | Deriving and Evaluating a Detailed Taxonomy of Game Bugs | specific | Butt, Sherin, Khan, Jilani, Iqbal | 2023 | taxonomy | primary | p1-tech.md | 2 | 1 | T4 |
| TECH-CANVAS | MDN: Optimizing canvas | specific | MDN contributors | 2024 | practice | primary | p1-tech.md | 2 | 3 | V2 T1 T2 |
| TECH-CERT | Console certification (Sony TRC, Xbox XR, Nintendo Lotcheck) as far as public | specific | platform holders | n/a | requirements | memory | p1-tech.md | 2 | 4 | I2 T2 T3 T4 |
| TECH-CIPT | Can I Play That? accessibility review practice | specific | Can I Play That? editors | 2018 | review rubric | memory | p1-tech.md | 1 | 1 | X1 |
| TECH-CRAZY | CrazyGames technical requirements | specific | CrazyGames | 2025 | requirements | primary | p1-tech.md | 3 | 3 | P2 T1 T2 |
| TECH-DECK | Steam Deck compatibility review | specific | Valve | 2022 | review criteria | primary | p1-tech.md | 4 | 5 | P1 I1 I2 T1 X1 |
| TECH-FIEDLER | Fix Your Timestep | specific | Glenn Fiedler | 2004 | practice | primary | p1-tech.md | 3 | 3 | P2 P6 T1 |
| TECH-GAG | Game Accessibility Guidelines | specific | Ellis, Westbrook, Thorpe and others (a practitioner group) | 2012 | guidelines | primary | p1-tech.md | 12 | 10 | P1 S3 S5 W3 V4 A3 I1 I2 X1 Q3 |
| TECH-GAMETEST | Game Testing: All in One | specific | Schultz and Bryant | 2016 | practice | memory | p1-tech.md | 2 | 2 | T2 T4 |
| TECH-GPLAY | Google Play core app quality | specific | Google | 2025 | test-backed checklist | primary | p1-tech.md | 6 | 6 | I2 T1 T2 T3 T4 X1 |
| TECH-HIG | Apple Human Interface Guidelines: Designing for games | specific | Apple | 2023 | guidelines | memory | p1-tech.md | 3 | 6 | I1 I2 T1 T2 T3 X1 |
| TECH-INP | Interaction to Next Paint | specific | Google web team | 2024 | metric with thresholds | primary | p1-tech.md | 1 | 2 | P2 T1 |
| TECH-LEWIS | What Went Wrong: A Taxonomy of Video Game Bugs | specific | Lewis, Whitehead, Wardrip-Fruin | 2010 | taxonomy | memory | p1-tech.md | 1 | 1 | T4 |
| TECH-NYSTROM | Game Programming Patterns: Game Loop and Update Method | specific | Robert Nystrom | 2014 | patterns | primary | p1-tech.md | 2 | 3 | P2 T1 T4 |
| TECH-PACING | Frame pacing (Android Frame Pacing library; Croteam GDC 2018 talk) | specific | Google; Croteam | 2018 | practice | memory | p1-tech.md | 1 | 1 | T1 |
| TECH-PHOTO | Photosensitivity guidance (Ofcom, ITU-R BT.1702, Harding-style tests) | specific | Ofcom; ITU | 2013 | measurable thresholds | memory | p1-tech.md | 2 | 2 | V3 X1 |
| TECH-RAIL | RAIL performance model | specific | Google web team | 2015 | time budgets | primary | p1-tech.md | 1 | 2 | P2 T1 |
| TECH-SESSION | Session and save design for mobile games (practitioner sources; APX Save Early, Save Often) | specific | various | n/a | practice | secondary | p1-tech.md | 2 | 2 | S4 T3 |
| TECH-SILK | Silksong's own settings, patches and platform (as the bar) | specific | press summaries | 2025 | observation | secondary | p1-tech.md | 2 | 5 | S3 T1 T2 T4 X1 |
| TECH-TRUELOVE | An empirical study of bug fixes in game update notes | specific | Truelove and others | 2021 | empirical study | memory | p1-tech.md | 1 | 1 | T4 |
| TECH-WCAG | WCAG 2.2 (criteria that bear on a web game) | specific | W3C | 2023 | guidelines | primary | p1-tech.md | 9 | 6 | P1 S3 I1 I2 T2 X1 |
| TECH-WEBPLAT | The mobile web platform: Page Lifecycle, Wake Lock, Fullscreen, manifest, safe areas | specific | W3C and browser vendors | 2024 | platform documentation | secondary | p1-tech.md | 5 | 3 | T1 T2 T3 |
| TECH-XAG | Xbox Accessibility Guidelines | specific | Microsoft Gaming and disability community | 2023 | guidelines | primary | p1-tech.md | 2 | 3 | S3 X1 Q3 |
| TECH-YTP | YouTube Playables certification requirements | specific | Google | 2025 | MUST/SHOULD requirements | primary | p1-tech.md | 4 | 6 | I2 T1 T2 T3 T4 X1 |

## Coverage (generated)

32 holistic and 119 aspect-specific frameworks; 746 elements; 543 checklist items (23 dropped by the model); 486 ledger rows; 42 proposals. A framework "covers" an aspect when one of its elements maps there exactly, or partly (forced fits count 0.25 and do not cover).

## Holes

- No framework covers: none
- No holistic framework covers (only specific ones): V5 Depth, parallax & layering
- Covered by a single framework: none
- Sub-aspects no framework covers (32): P1.8, P1.9, P3.8, P4.7, P5.3, P6.7, S4.7, S5.7, S7.1, S7.3, V1.5, V2.7, A2.5, A2.7, A3.3, A3.7, I1.7, I2.2, I2.3, I2.6, T1.7, T1.8, T2.7, T3.5, T4.8, T4.9, X1.8, X2.6, X2.7, Q2.8, Q2.9, Q3.6

## Per aspect

| Aspect | Holistic | Specific | Holistic frameworks | Checklist (must) | Ledger met/partly/absent/unknown |
|---|---|---|---|---|---|
| P1 Controls & input | 24 | 13 | HOL-ADAMS HOL-CEGE HOL-CONSALVO HOL-FEDEROFF HOL-FERNANDEZ HOL-FULLERTON HOL-GAMEFLOW HOL-GOP HOL-HEP HOL-HODENT HOL-JARVINEN HOL-KOEFFEL HOL-KORHONEN HOL-LIBRANDE HOL-MALONE HOL-PENS HOL-PINELLE HOL-PLAY HOL-PXI HOL-ROGERS HOL-RUBRIC HOL-RULES HOL-RYAN HOL-SCHELL | 24 (11) | 13/5/3/1 |
| P2 Responsiveness & latency | 6 | 10 | HOL-CEGE HOL-GAMEFLOW HOL-PENS HOL-PINELLE HOL-POLISH HOL-PXI | 18 (9) | 10/5/2/1 |
| P3 Movement & physics feel | 7 | 7 | HOL-FEDEROFF HOL-FULLERTON HOL-GOP HOL-POLISH HOL-ROGERS HOL-RUBRIC HOL-SCHELL | 27 (8) | 15/4/4/2 |
| P4 Combat, enemies & bosses | 7 | 5 | HOL-ADAMS HOL-FEDEROFF HOL-FULLERTON HOL-GOP HOL-HEP HOL-PATTERNS HOL-ROGERS | 23 (9) | 14/6/0/2 |
| P5 Feedback & juice | 10 | 14 | HOL-CONSALVO HOL-GAMEFLOW HOL-HEP HOL-HODENT HOL-MDA HOL-PINELLE HOL-POLISH HOL-PXI HOL-RULES HOL-SCHELL | 19 (4) | 9/5/3/2 |
| P6 Camera & framing | 6 | 6 | HOL-ADAMS HOL-GOP HOL-LIBRANDE HOL-PINELLE HOL-ROGERS HOL-SCHELL | 20 (11) | 8/7/3/1 |
| S1 Core mechanics & systems | 22 | 10 | HOL-ADAMS HOL-CEGE HOL-CONSALVO HOL-COSTIKYAN HOL-DDE HOL-FEDEROFF HOL-FERNANDEZ HOL-FULLERTON HOL-GOP HOL-HEP HOL-JARVINEN HOL-LIBRANDE HOL-MDA HOL-PATTERNS HOL-PINELLE HOL-PLAY HOL-PXI HOL-ROGERS HOL-RUBRIC HOL-RULES HOL-RYAN HOL-SCHELL | 12 (3) | 6/5/0/1 |
| S2 Level design & spaces | 10 | 12 | HOL-ADAMS HOL-CEGE HOL-GAMEFLOW HOL-HEP HOL-JARVINEN HOL-LIBRANDE HOL-MDA HOL-ROGERS HOL-RYAN HOL-SCHELL | 18 (8) | 11/5/0/1 |
| S3 Challenge, difficulty & failure | 20 | 24 | HOL-ADAMS HOL-COSTIKYAN HOL-FEDEROFF HOL-FULLERTON HOL-GAMEFLOW HOL-GEQ HOL-HEP HOL-HODENT HOL-KORHONEN HOL-KOSTER HOL-LAZZARO HOL-MALONE HOL-MDA HOL-PATTERNS HOL-PINELLE HOL-PLAY HOL-PXI HOL-ROGERS HOL-RUBRIC HOL-SCHELL | 11 (5) | 4/4/2/0 |
| S4 Pacing, novelty & volume across the game | 6 | 4 | HOL-GAMEFLOW HOL-HEP HOL-KORHONEN HOL-PLAY HOL-RUBRIC HOL-SCHELL | 9 (2) | 5/3/0/0 |
| S5 Onboarding & teaching | 11 | 9 | HOL-CEGE HOL-FEDEROFF HOL-GAMEFLOW HOL-HEP HOL-HODENT HOL-KOSTER HOL-PATTERNS HOL-PENS HOL-PINELLE HOL-PLAY HOL-SCHELL | 13 (5) | 6/5/0/0 |
| S6 Progression, reward & replay | 16 | 8 | HOL-COSTIKYAN HOL-FEDEROFF HOL-FULLERTON HOL-GAMEFLOW HOL-GOP HOL-HEP HOL-HODENT HOL-KORHONEN HOL-KOSTER HOL-PATTERNS HOL-PENS HOL-PLAY HOL-PXI HOL-RUBRIC HOL-RULES HOL-SCHELL | 10 (4) | 7/3/0/0 |
| S7 Social & shared play | 1 | 1 | HOL-RULES | 4 (0) | 0/0/2/0 |
| W1 Narrative & characters | 14 | 7 | HOL-ADAMS HOL-DDE HOL-FEDEROFF HOL-FERNANDEZ HOL-FULLERTON HOL-HEP HOL-MDA HOL-PATTERNS HOL-PENS HOL-PINELLE HOL-ROGERS HOL-RULES HOL-RYAN HOL-SCHELL | 14 (2) | 10/2/2/0 |
| W2 World, setting & sense of place | 12 | 7 | HOL-ADAMS HOL-CEGE HOL-DDE HOL-FERNANDEZ HOL-FULLERTON HOL-JARVINEN HOL-MALONE HOL-MDA HOL-ROGERS HOL-RULES HOL-RYAN HOL-SCHELL | 8 (1) | 4/2/1/1 |
| W3 Tone, humour & writing | 1 | 6 | HOL-PENS | 11 (5) | 5/3/0/3 |
| V1 Art direction & visual identity | 11 | 7 | HOL-CEGE HOL-FERNANDEZ HOL-FULLERTON HOL-GAMEFLOW HOL-JARVINEN HOL-MDA HOL-POLISH HOL-PXI HOL-RUBRIC HOL-RYAN HOL-SCHELL | 9 (4) | 4/4/1/0 |
| V2 Pixel art & rendering craft | 2 | 9 | HOL-CONSALVO HOL-RUBRIC | 14 (8) | 6/5/0/1 |
| V3 Colour, light & atmosphere | 2 | 8 | HOL-RUBRIC HOL-SCHELL | 9 (4) | 2/6/0/1 |
| V4 Readability & visual hierarchy | 4 | 13 | HOL-GAMEFLOW HOL-HEP HOL-HODENT HOL-PINELLE | 9 (5) | 5/2/0/2 |
| V5 Depth, parallax & layering | 0 | 6 |  | 10 (4) | 2/6/0/1 |
| V6 Animation & effects | 1 | 11 | HOL-RUBRIC | 15 (4) | 5/9/0/1 |
| A1 Music & score | 8 | 9 | HOL-FERNANDEZ HOL-FULLERTON HOL-GAMEFLOW HOL-MDA HOL-PXI HOL-RUBRIC HOL-RYAN HOL-SCHELL | 17 (6) | 2/6/7/1 |
| A2 Sound effects, ambience & voice | 7 | 9 | HOL-FERNANDEZ HOL-HEP HOL-MDA HOL-PXI HOL-RUBRIC HOL-RYAN HOL-SCHELL | 17 (3) | 5/5/5/1 |
| A3 Mix & audio implementation | 3 | 10 | HOL-KORHONEN HOL-PINELLE HOL-RUBRIC | 19 (7) | 6/2/8/2 |
| I1 HUD, text & legibility | 18 | 13 | HOL-ADAMS HOL-CONSALVO HOL-DDE HOL-FEDEROFF HOL-FERNANDEZ HOL-FULLERTON HOL-GAMEFLOW HOL-GOP HOL-HEP HOL-HODENT HOL-JARVINEN HOL-KORHONEN HOL-PATTERNS HOL-PINELLE HOL-PLAY HOL-ROGERS HOL-RYAN HOL-SCHELL | 14 (7) | 3/6/1/2 |
| I2 Menus, screens & flow | 10 | 7 | HOL-ADAMS HOL-FEDEROFF HOL-HEP HOL-KORHONEN HOL-PINELLE HOL-POLISH HOL-ROGERS HOL-RUBRIC HOL-RYAN HOL-SCHELL | 17 (8) | 10/6/1/0 |
| T1 Performance, frame pacing & loading | 3 | 13 | HOL-FULLERTON HOL-RYAN HOL-SCHELL | 21 (7) | 5/4/4/7 |
| T2 Platform & device integration | 3 | 12 | HOL-KORHONEN HOL-RYAN HOL-SCHELL | 21 (8) | 7/6/5/2 |
| T3 Save, session & continuity | 5 | 7 | HOL-FEDEROFF HOL-GAMEFLOW HOL-HEP HOL-KORHONEN HOL-SCHELL | 13 (5) | 9/2/2/0 |
| T4 Robustness, bugs & QA | 1 | 11 | HOL-POLISH | 18 (5) | 10/1/6/0 |
| X1 Accessibility & options | 3 | 13 | HOL-HODENT HOL-KORHONEN HOL-PINELLE | 22 (9) | 8/6/4/1 |
| X2 Localisation & culturalisation | 2 | 8 | HOL-FERNANDEZ HOL-RULES | 14 (4) | 5/4/1/1 |
| Q1 Vision, coherence & identity | 17 | 1 | HOL-ADAMS HOL-DDE HOL-FERNANDEZ HOL-FULLERTON HOL-GAMEFLOW HOL-HEP HOL-HODENT HOL-LIBRANDE HOL-MDA HOL-PLAY HOL-POLISH HOL-PXI HOL-ROGERS HOL-RUBRIC HOL-RULES HOL-RYAN HOL-SCHELL | 13 (4) | 0/0/0/0 |
| Q2 Player experience | 21 | 16 | HOL-CEGE HOL-COSTIKYAN HOL-DDE HOL-FEDEROFF HOL-FULLERTON HOL-GAMEFLOW HOL-GEQ HOL-HEP HOL-HODENT HOL-KOEFFEL HOL-KOSTER HOL-LAZZARO HOL-MALONE HOL-MDA HOL-PATTERNS HOL-PENS HOL-PLAY HOL-PXI HOL-RUBRIC HOL-RULES HOL-SCHELL | 17 (6) | 1/1/0/0 |
| Q3 Playtesting & iteration (meta) | 10 | 10 | HOL-ADAMS HOL-CONSALVO HOL-FERNANDEZ HOL-FULLERTON HOL-GEQ HOL-HODENT HOL-MDA HOL-POLISH HOL-ROGERS HOL-SCHELL | 13 (3) | 5/1/6/0 |

## Breadth of each framework (top-level aspects covered)

| Framework | Kind | Elements | Breadth | Aspects |
|---|---|---|---|---|
| HOL-SCHELL The Art of Game Design: A Book of Lenses (3rd ed.) | holistic | 57 | 24 | P1 P3 P5 P6 S1 S2 S3 S4 S5 S6 W1 W2 V1 V3 A1 A2 I1 I2 T1 T2 T3 Q1 Q2 Q3 |
| HOL-HEP Heuristic Evaluation of Playability | holistic | 11 | 17 | P1 P4 P5 S1 S2 S3 S4 S5 S6 W1 V4 A2 I1 I2 T3 Q1 Q2 |
| HOL-RUBRIC Review-site sub-scores (presentation, graphics, sound, gameplay, lasting appeal) | holistic | 7 | 16 | P1 P3 S1 S3 S4 S6 V1 V2 V3 V6 A1 A2 A3 I2 Q1 Q2 |
| HOL-FULLERTON Game Design Workshop (4th ed.) | holistic | 23 | 15 | P1 P3 P4 S1 S3 S6 W1 W2 V1 A1 I1 T1 Q1 Q2 Q3 |
| HOL-GAMEFLOW GameFlow | holistic | 15 | 15 | P1 P2 P5 S2 S3 S4 S5 S6 V1 V4 A1 I1 T3 Q1 Q2 |
| HOL-PINELLE Heuristic evaluation for games: usability principles for video game design | holistic | 10 | 13 | P1 P2 P5 P6 S1 S3 S5 W1 V4 A3 I1 I2 X1 |
| HOL-ROGERS Level Up! The Guide to Great Video Game Design (2nd ed.) | holistic | 11 | 13 | P1 P3 P4 P6 S1 S2 S3 W1 W2 I1 I2 Q1 Q3 |
| HOL-RYAN The Anatomy of a Design Document | holistic | 8 | 13 | P1 S1 S2 W1 W2 V1 A1 A2 I1 I2 T1 T2 Q1 |
| HOL-ADAMS Fundamentals of Game Design (3rd ed.) | holistic | 13 | 12 | P1 P4 P6 S1 S2 S3 W1 W2 I1 I2 Q1 Q3 |
| HOL-FEDEROFF Heuristics and usability guidelines for game development | holistic | 5 | 12 | P1 P3 P4 S1 S3 S5 S6 W1 I1 I2 T3 Q2 |
| HOL-MDA MDA: a formal approach to game design and game research | holistic | 14 | 12 | P5 S1 S2 S3 W1 W2 V1 A1 A2 Q1 Q2 Q3 |
| FEEL-SWINK Game Feel | specific | 13 | 11 | P1 P2 P3 P5 P6 S1 S2 S3 S5 W1 A2 |
| HOL-FERNANDEZ Introduction to Game Analysis (2nd ed.) | holistic | 8 | 11 | P1 S1 W1 W2 V1 A1 A2 I1 X2 Q1 Q3 |
| HOL-HODENT The Gamer's Brain | holistic | 12 | 11 | P1 P5 S3 S5 S6 V4 I1 X1 Q1 Q2 Q3 |
| HOL-PXI Player Experience Inventory | holistic | 12 | 11 | P1 P2 P5 S1 S3 S6 V1 A1 A2 Q1 Q2 |
| HOL-KORHONEN Playability heuristics for mobile games | holistic | 5 | 10 | P1 S3 S4 S6 A3 I1 I2 T2 T3 X1 |
| HOL-RULES Rules of Play | holistic | 14 | 10 | P1 P5 S1 S6 S7 W1 W2 X2 Q1 Q2 |
| TECH-GAG Game Accessibility Guidelines | specific | 12 | 10 | P1 S3 S5 W3 V4 A3 I1 I2 X1 Q3 |
| HOL-PLAY PLAY heuristics and Game Approachability Principles | holistic | 6 | 9 | P1 S1 S3 S4 S5 S6 I1 Q1 Q2 |
| HOL-CEGE Core Elements of the Gaming Experience | holistic | 8 | 8 | P1 P2 S1 S2 S5 W2 V1 Q2 |
| HOL-PATTERNS Patterns in Game Design | holistic | 9 | 8 | P4 S1 S3 S5 S6 W1 I1 Q2 |
| HOL-POLISH What practitioners mean by polish | holistic | 5 | 8 | P2 P3 P5 V1 I2 T4 Q1 Q3 |
| HOL-GOP Game Ontology Project | holistic | 5 | 7 | P1 P3 P4 P6 S1 S6 I1 |
| HOL-PENS Player Experience of Need Satisfaction | holistic | 8 | 7 | P1 P2 S5 S6 W1 W3 Q2 |
| HOL-CONSALVO Game analysis: developing a methodological toolkit | holistic | 4 | 6 | P1 P5 S1 V2 I1 Q3 |
| HOL-DDE Design, Dynamics, Experience | holistic | 5 | 6 | S1 W1 W2 I1 Q1 Q2 |
| HOL-JARVINEN Games without Frontiers | holistic | 9 | 6 | P1 S1 S2 W2 V1 I1 |
| HOL-QUANTIC Gamer Motivation Model | specific | 6 | 6 | P4 S3 S6 W1 W2 Q2 |
| HOL-SCI SCI model of immersion | specific | 3 | 6 | S3 W1 W2 V1 A1 Q2 |
| LOOK-TJ12 The twelve principles of animation | specific | 12 | 6 | P5 V1 V2 V3 V4 V6 |
| TECH-APX Accessible Player Experiences | specific | 7 | 6 | P1 S3 V4 I1 T3 X1 |
| TECH-GPLAY Google Play core app quality | specific | 6 | 6 | I2 T1 T2 T3 T4 X1 |
| TECH-HIG Apple Human Interface Guidelines: Designing for games | specific | 3 | 6 | I1 I2 T1 T2 T3 X1 |
| TECH-WCAG WCAG 2.2 (criteria that bear on a web game) | specific | 9 | 6 | P1 S3 I1 I2 T2 X1 |
| TECH-YTP YouTube Playables certification requirements | specific | 4 | 6 | I2 T1 T2 T3 T4 X1 |
| HOL-FLOW Flow: the psychology of optimal experience | specific | 7 | 5 | P1 P5 S3 S6 Q2 |
| HOL-LIBRANDE One-page designs | holistic | 4 | 5 | P1 P6 S1 S2 Q1 |
| LOOK-COOPER Game Anim: five fundamentals of game animation | specific | 6 | 5 | P2 V2 V4 V6 Q3 |
| LOOK-NORMAN Signifiers, affordances, feedback | specific | 3 | 5 | P5 V1 V4 V6 I1 |
| PLAY-COOK The Chemistry of Game Design | specific | 4 | 5 | S1 S3 S4 S5 S6 |
| PLAY-TOTTEN An Architectural Approach to Level Design (2nd ed.) | specific | 5 | 5 | S2 S4 V4 A1 Q3 |
| SOUND-IEZA IEZA framework | specific | 5 | 5 | W2 W3 A1 A2 A3 |
| SOUND-JORGENSEN A Comprehensive Study of Sound in Computer Games | specific | 3 | 5 | P5 A1 A2 A3 Q2 |
| TECH-DECK Steam Deck compatibility review | specific | 4 | 5 | P1 I1 I2 T1 X1 |
| TECH-SILK Silksong's own settings, patches and platform (as the bar) | specific | 2 | 5 | S3 T1 T2 T4 X1 |
| FEEL-HIG Apple Human Interface Guidelines: Game controls | specific | 7 | 4 | P1 P5 I1 T2 |
| HOL-BROWN A grounded investigation of game immersion | specific | 4 | 4 | P1 S5 T4 Q2 |
| HOL-COSTIKYAN I Have No Words and I Must Design | holistic | 5 | 4 | S1 S3 S6 Q2 |
| HOL-KOSTER A Theory of Fun for Game Design | holistic | 4 | 4 | S3 S5 S6 Q2 |
| HOL-MALONE Toward a theory of intrinsically motivating instruction | holistic | 4 | 4 | P1 S3 W2 Q2 |
| LOOK-AZZI Pixel Logic | specific | 8 | 4 | V2 V3 V4 V6 |
| LOOK-MEDEIROS Pixel art tutorials (Celeste's art director) | specific | 8 | 4 | V2 V4 V5 V6 |
| LOOK-TF2 Illustrative Rendering in Team Fortress 2 | specific | 6 | 4 | V1 V2 V3 V4 |
| PLAY-ADAMS Game Mechanics: Advanced Game Design | specific | 6 | 4 | S1 S2 S3 S6 |
| PLAY-BALANCE Game Balance | specific | 4 | 4 | S1 S3 S6 Q3 |
| PLAY-FOURSTEP Four-step level structure (introduce, develop, twist, conclude) as described around Super Mario 3D Land and 3D World | specific | 5 | 4 | S1 S2 S4 S5 |
| PLAY-HIWILLER Players Making Decisions | specific | 3 | 4 | S1 S3 Q2 Q3 |
| PLAY-JUUL The Art of Failure | specific | 4 | 4 | S1 S3 S5 Q2 |
| PLAY-TAYLOR Ten Principles for Good Level Design | specific | 6 | 4 | S1 S2 Q2 Q3 |
| SOUND-JENKINS Game Design as Narrative Architecture | specific | 4 | 4 | S1 W1 W2 X2 |
| TECH-CERT Console certification (Sony TRC, Xbox XR, Nintendo Lotcheck) as far as public | specific | 2 | 4 | I2 T2 T3 T4 |
| FEEL-PICHLMAIR Designing Game Feel: A Survey | specific | 3 | 3 | P2 P3 P5 |
| FEEL-SHAKE The Art of Screenshake | specific | 4 | 3 | P4 P5 P6 |
| FEEL-STOUT Boss Battle Design and Structure | specific | 4 | 3 | P4 S2 S5 |
| FEEL-THORSON Celeste and Forgiveness | specific | 9 | 3 | P2 P3 S3 |
| HOL-BARTLE Hearts, clubs, diamonds, spades: players who suit MUDs | specific | 4 | 3 | S2 S6 Q2 |
| HOL-GEQ Game Experience Questionnaire | holistic | 11 | 3 | S3 Q2 Q3 |
| HOL-JENNETT Measuring and defining the experience of immersion in games | specific | 5 | 3 | P1 S3 Q2 |
| LOOK-BTH Beyond the HUD | specific | 6 | 3 | P5 V1 I1 |
| LOOK-PARALLAX 2D parallax in practice (Open Surge background files) | specific | 5 | 3 | V4 V5 V6 |
| LOOK-SILBER Pixel Art for Game Developers | specific | 2 | 3 | V2 V4 V6 |
| LOOK-SILKSONG Silksong as a reference (layers, animation) | specific | 1 | 3 | V1 V5 V6 |
| LOOK-SLYNYRD Pixelblog | specific | 4 | 3 | V2 V3 V6 |
| LOOK-XAG Xbox Accessibility Guideline 101 (text display) | specific | 5 | 3 | I1 X1 X2 |
| LOOK-YU Pixel Art Tutorial | specific | 5 | 3 | V2 V3 V4 |
| PLAY-ASSIST Celeste Assist Mode as a designed answer | specific | 3 | 3 | S2 S3 S6 |
| PLAY-DAVIES Examining Game Pace: How Single-Player Levels Tick | specific | 3 | 3 | S2 S3 Q2 |
| PLAY-FLOW Flow in Games (and Everything Else) | specific | 3 | 3 | P5 S3 Q2 |
| PLAY-SCW A Framework for Analysis of 2D Platformer Levels | specific | 4 | 3 | S1 S2 S3 |
| SOUND-COLLINS Game Sound: dynamic audio, diegesis, functions | specific | 4 | 3 | A1 A2 A3 |
| SOUND-WEBAUDIO Web audio platform behaviour | specific | 4 | 3 | P1 A3 T2 |
| SOUND-WOLF Building Imaginary Worlds | specific | 3 | 3 | W1 W2 X2 |
| TECH-CANVAS MDN: Optimizing canvas | specific | 2 | 3 | V2 T1 T2 |
| TECH-CRAZY CrazyGames technical requirements | specific | 3 | 3 | P2 T1 T2 |
| TECH-FIEDLER Fix Your Timestep | specific | 3 | 3 | P2 P6 T1 |
| TECH-NYSTROM Game Programming Patterns: Game Loop and Update Method | specific | 2 | 3 | P2 T1 T4 |
| TECH-WEBPLAT The mobile web platform: Page Lifecycle, Wake Lock, Fullscreen, manifest, safe areas | specific | 5 | 3 | T1 T2 T3 |
| TECH-XAG Xbox Accessibility Guidelines | specific | 2 | 3 | S3 X1 Q3 |
| FEEL-HAPTIC Vibration API and platform haptics guidance | specific | 2 | 2 | P1 P5 |
| FEEL-HICKS Juicy Game Design (and Good Game Feel framework) | specific | 2 | 2 | P5 V6 |
| FEEL-HOOBER How Do Users Really Hold Mobile Devices? | specific | 2 | 2 | P1 X1 |
| FEEL-PITTMAN Math for Game Programmers: Building a Better Jump | specific | 3 | 2 | P3 S2 |
| FEEL-SAKURAI Creating Games (video series) and hitstop column | specific | 2 | 2 | P4 P5 |
| HOL-CHEN Flow in games (and everything else) | specific | 2 | 2 | S3 Q2 |
| HOL-KOEFFEL Heuristics for the overall experience of video games and advanced interaction games | holistic | 2 | 2 | P1 Q2 |
| HOL-LAZZARO The Four Keys to Fun | holistic | 5 | 2 | S3 Q2 |
| HOL-YEE Motivations for play in online games | specific | 3 | 2 | S6 Q2 |
| LOOK-CSCRIPT The colour script | specific | 3 | 2 | V1 V3 |
| LOOK-GESTALT Gestalt grouping principles | specific | 3 | 2 | V4 V5 |
| LOOK-GURNEY Color and Light | specific | 4 | 2 | V3 V5 |
| PLAY-DDA Dynamic difficulty adjustment (Hamlet) | specific | 2 | 2 | S3 Q2 |
| PLAY-GUR Games User Research | specific | 5 | 2 | Q1 Q3 |
| PLAY-MARIO11 World 1-1 as teaching through level design (Nintendo's "learning through play") | specific | 3 | 2 | P3 S5 |
| PLAY-RHYTHM Rhythm-Based Level Generation for 2D Platformers | specific | 3 | 2 | S2 S3 |
| PLAY-SDT Self-determination theory applied to games (competence, autonomy, relatedness) | specific | 3 | 2 | S7 Q2 |
| SOUND-ADAPTIVE Adaptive music practice | specific | 6 | 2 | A1 A2 |
| SOUND-BRIDGETT Leading with Sound | specific | 2 | 2 | A3 Q3 |
| SOUND-CHANDLER The Game Localization Handbook | specific | 2 | 2 | T4 X2 |
| SOUND-DORMANN A Review of Humor for Computer Games | specific | 2 | 2 | S3 W3 |
| SOUND-DORMANNPAT Design Patterns for Comical Game Characters | specific | 1 | 2 | W1 W3 |
| SOUND-EDWARDS Culturalization | specific | 2 | 2 | W3 X2 |
| SOUND-OHAGAN Game Localization | specific | 4 | 2 | W3 X2 |
| SOUND-SKCHIP Breaking the NES for Shovel Knight | specific | 3 | 2 | A1 A3 |
| SOUND-STEVENS Game audio implementation practice | specific | 5 | 2 | A2 A3 |
| SOUND-SUMMERS Understanding Video Game Music | specific | 2 | 2 | A1 X2 |
| SOUND-ZZFX ZzFX and ZzFXM tiny synth and tracker | specific | 2 | 2 | A1 A2 |
| TECH-GAMETEST Game Testing: All in One | specific | 2 | 2 | T2 T4 |
| TECH-INP Interaction to Next Paint | specific | 1 | 2 | P2 T1 |
| TECH-PHOTO Photosensitivity guidance (Ofcom, ITU-R BT.1702, Harding-style tests) | specific | 2 | 2 | V3 X1 |
| TECH-RAIL RAIL performance model | specific | 1 | 2 | P2 T1 |
| TECH-SESSION Session and save design for mobile games (practitioner sources; APX Save Early, Save Often) | specific | 2 | 2 | S4 T3 |
| FEEL-BALDAUF Investigating On-Screen Gamepad Designs for Smartphone-Controlled Video Games | specific | 1 | 1 | P1 |
| FEEL-CELESTE Celeste player controller source | specific | 6 | 1 | P3 |
| FEEL-FRAMEDATA Startup / active / recovery frame data | specific | 3 | 1 | P4 |
| FEEL-HAIGH Real-Time Cameras | specific | 2 | 1 | P6 |
| FEEL-JUICE Juice it or lose it | specific | 2 | 1 | P5 |
| FEEL-KEREN Scroll Back: Cameras in Side-Scrollers | specific | 7 | 1 | P6 |
| FEEL-LATENCY Touch latency perception (Jota 2013; Deber 2015) | specific | 3 | 1 | P2 |
| FEEL-NESKY 50 Game Camera Mistakes | specific | 1 | 1 | P6 |
| FEEL-PLATTK Platformer Toolkit | specific | 1 | 1 | P3 |
| LOOK-CV95 Sources of information about depth, by distance | specific | 6 | 1 | V5 |
| LOOK-GUIDB Game UI Database | specific | 1 | 1 | I1 |
| LOOK-HIG Apple Human Interface Guidelines, Typography | specific | 1 | 1 | I1 |
| LOOK-STEAMDECK Steam Deck compatibility review, text legibility | specific | 1 | 1 | I1 |
| LOOK-WCAG WCAG 2.2 success criterion 1.4.3 contrast | specific | 1 | 1 | I1 |
| LOOK-WILLIAMS The Animators Survival Kit: timing and spacing | specific | 2 | 1 | V6 |
| PLAY-RITE The RITE method (Rapid Iterative Testing and Evaluation) | specific | 2 | 1 | Q3 |
| PLAY-TUTORIALS The Impact of Tutorials on Games of Varying Complexity | specific | 3 | 1 | S5 |
| SOUND-CARSON Environmental storytelling | specific | 1 | 1 | W2 |
| SOUND-FARNELL Designing Sound | specific | 2 | 1 | A2 |
| SOUND-HOCKING Ludonarrative dissonance | specific | 1 | 1 | W1 |
| SOUND-IGDALOC Best Practices for Game Localization | specific | 3 | 1 | X2 |
| SOUND-LOUD Game loudness recommendations | specific | 4 | 1 | A3 |
| SOUND-MURCH Foreground, midground, background sound levels | specific | 1 | 1 | A3 |
| SOUND-SFXR sfxr-style generator parameter model | specific | 4 | 1 | A2 |
| SOUND-SMITHWORCH What Happened Here? Environmental Storytelling | specific | 2 | 1 | W2 |
| TECH-BUTT Deriving and Evaluating a Detailed Taxonomy of Game Bugs | specific | 2 | 1 | T4 |
| TECH-CIPT Can I Play That? accessibility review practice | specific | 1 | 1 | X1 |
| TECH-LEWIS What Went Wrong: A Taxonomy of Video Game Bugs | specific | 1 | 1 | T4 |
| TECH-PACING Frame pacing (Android Frame Pacing library; Croteam GDC 2018 talk) | specific | 1 | 1 | T1 |
| TECH-TRUELOVE An empirical study of bug fixes in game update notes | specific | 1 | 1 | T4 |

## Proposals: 42 (see proposals.tsv); 42 with no element mapping to them

## Citation audit (red team, a sample)

| File | ok | wrong-detail | unsupported | fabricated | unreachable |
|---|---|---|---|---|---|
| p1-feel.md | 2 | 2 | 1 | 0 | 0 |
| p1-hol.md | 3 | 1 | 0 | 0 | 0 |
| p1-look.md | 4 | 0 | 0 | 0 | 0 |
| p1-play.md | 3 | 1 | 0 | 0 | 0 |
| p1-sound.md | 4 | 0 | 0 | 0 | 0 |
| p1-tech.md | 3 | 1 | 0 | 0 | 0 |
| p2-model.md | 8 | 0 | 0 | 0 | 0 |
