# Vikingfjorden, an independent look, 28 December 2026

Read at `origin/main` 8c4905d8. Nothing in the repo or on GitHub was changed.

## The unwelcome thing first

**The game has been getting prettier for a week, and not better to play.** W2's entry in `state.md` says "held" ten times from order 129 to 143, and each time notes that Lars has not been asked again. Almost all of that work was scenery, because scenery needs nobody's yes. The questions that would change how it plays (#448 since 25 December, #471) have no answer. They lie among **93 open `waits-for-lars` issues**, 59 of them "Feel / Try / Look at…", beside a `for-lars.md` of 14,800 words. I would not answer that either. The queue is now the largest obstacle to the game.

The dressing-up is good, and it is finished. Stop adding.

## What I looked at, and what I did not

- **Looked at:** all 16 sheets in `o144/look/whole-iphone/` (about 487 pictures) before reading anything, then enlarged strips; the aspect map; ADR 0107, 0108, 0109, 0111, 0114; the handbook; #448, #470, #471, #499; the rules, enemies, bosses, signs, pad, progress and map in code.
- **Not seen:** the game moving. `whole-iphone-side/` did not exist when I finished, so I say nothing about a phone on its side. The pictures show no pad and no bar.
- **Not heard, not felt:** P5, S3 and P3 are read from code and numbers. My scores there are worth little.
- The pictures are of a scripted player who never hesitates. A person stands still more than it does.
- **Load:** a few short picture scripts at `nice 19` (the longest 8 s of CPU). No browser, build, test or server.
- **My own measures are crude:** a white text plate counted per picture (boss lines included), and the mean brightness edge in the band he runs in.

## Scores

| | Mine | Lead | Confidence | For | Against |
|---|---|---|---|---|---|
| Q1 | 3.5 | 3.5 | medium | ADR 0108 is a real goal, with an order of precedence | "In one hand" is not true: I found only two-thumb pads. Lars has not answered it |
| Q2 | 2.5 | 2.5 | low | Nothing broken in 487 pictures | No newcomer has been watched. It cannot go higher |
| **S1** | **3** | 3.5 | medium | Clear loop, sixteen places, good set pieces | Coins only buy lives. In nine levels the test player stands still 30 % of the time or more. Enemies can be ignored |
| S2 | 3 | 3 | medium | A tidy curve on paper | Line 2 costs the careless test player fewer hearts than line 1 (0.36 against 0.62). Lars asked for the opposite |
| S3 | 3.5 | 3.5 | low | Snappy body, coyote time, buffer, corner help | #471 |
| S4 | 3 | 3 | medium | Bells, troll, plough and sledge are ideas | Ekeberg and Østensjøvannet repeat one hop |
| **S5** | **3** | 3.5 | medium | Words stand clear of the lane and are read to the end | It teaches by text. A plate is up in about a third of all pictures. Nobody has been watched learning |
| P3 | 3 | 3 | low | Numbers are right on still ground | A jump from a moving thing loses its speed |
| P4 | 3 | 3 | medium | They look at him now, and are fairly announced | They do nothing about it. The serpent is one answer three times. Near 2.5 |
| P5 | 3.5 | 3.5 | low | Much care in the code | Not felt |
| V1 | 4 | 4 | high | The gown on the chimneys, Loki's head in the sky, the ski jump in a hat: nobody else has these | – |
| V4 | 3 | 3 | medium | The lane is clear in 14 or 15 levels | Slottet alone is 2 to 2.5 |
| **V5** | **3.5** | 4 | low | Rich layers | Upright, the depth is a thin band between sky and dark ground. I saw it only still |
| W2 | 3.5 | 3.5 | medium | Gamle Oslo, Akerselva, Gamlebyen | Lars's one verdict ("doesn't feel like Oslo") is a month old and stands |
| W3 | 3 | 3 | medium | The best signs are dry and true | One shape of joke 58 times, and three of level 1's four are about the website or the old game |

**Too high: S1, S5, V5.** S1's anchor for 3 still describes the game. V1 is the one 4 I would defend to a stranger.

## The dressing-up of all sixteen

**One rule, not yet one idea.** Loki puts his things on the town, a flag takes them off, something quiet stays. That holds in every level and gives the flag a meaning. But it is told the same way at every flag, asks nothing of the player and changes nothing he does. By the sixth level one has understood it.

- **A thread of its own:** Gamle Oslo (best in the game), Akerselva, Vigelandsparken, Korketrekkeren, Bjørvika, Gamlebyen, and partly Nordmarka.
- **Costumes, a joke at a time:** the rest.
- **Too full:** Slottet, in the lane itself. Bjørvika is the fullest, but above the lane, so it works.
- **Is the lane still clearest?** Yes, nearly everywhere. Slottet's band has an edge measure of 35; the other fifteen lie between 12 and 21.

**The three weakest:**
1. **Slottet.** He is grey-haired in blue among people in the same tones with pale outlines and flags. I lost him at steps 180, 420, 900 and 1260. The level is flat, asks little and stops rather than ends.
2. **Ekeberg.** Muddy, low contrast. The heart-eyed trees can hardly be read. One-block platforms, no climax, an end along a railing.
3. **Østensjøvannet.** Two rows of rafts with the same height and gap, everything the same mauve. The grebes at the end are lovely.

Rådhuset is a good level with too much waiting, which is another fault.

## What is still not polished

**In the first three minutes, a Silksong player notices:**
- Words over the run, nearly unbroken for about 17 seconds, and the first ones are about a front page they may never have seen.
- A flat walk with run and jump, and enemies they need not care about.
- A small hero: about 28 px on the glass, 4 % of the height.
- In level 2 everything is a fifth smaller and slower on the glass (the view goes from 196 to 235 art px). It changes eleven times over the sixteen levels.

**In the first twenty:**
- **The ferry at Rådhuset leaves without them.** 391 of 599 straight-up jumps on it end in the fjord. They will think the game is wrong, and they will be right.
- Standing: 42 % of Rådhuset.
- Nothing new in the hands until the ski pole after level 5.
- Every flag the same beat, and coins that mean nothing.
- The map does not say what is left. The header counts gold; no station shows whose bracteate is missing.

## The five changes, ranked

**1. Keep him moving: a jump keeps the ride's speed, and the waits are cut.**
- *Notices:* jumps land where the thumb meant, and the bells stop being a bus stop. This is ADR 0108's first promise, broken.
- *Takes:* `ride` in `packages/pixelkit/src/physics.ts` moves him but leaves him no speed. Build it with shorter waits at **Rådhuset only, behind an address**, as two switches, live game unchanged.
- *Wrong:* long jumps get longer, so every level with something to ride must be proved again. The kit is shared with the front page and the maze.
- *Decides:* **Lars** (#448 question 1, #471). Trying two links takes him a minute, reading takes ten. Close or fold the "Feel" issues so that this is the one thing asked.

**2. Talk less while he runs.** Take away; no word changes.
- *Notices:* the first minute is a game and not a caption. The signs become something one stops for.
- *Takes:* the nine signs marked `warns` speak in passing as today. The other 49 speak only when he stands or is carried past. One rule in `render/read.ts`, its tests, and an amendment to ADR 0114. The smaller half: a sign heard on an earlier run stays quiet.
- *Wrong:* the best writing in the game is read by fewer. The board and its tail must show there is something to read. Some of the 49 may teach more than their mark says (the timber, the dash): go through them first.
- *Decides:* the lead. What level 1's signs *say* is Lars's.

**3. A reason to run it again.** No difficulty, words or story.
- *Notices:* the map shows which stations still hide their gold, and in a level a pale self runs one's best run, with plus or minus seconds at each flag.
- *Takes:* first the map: a small gold disc or its empty outline by each cleared station (`stationBack` in `levels/kartArt.ts`; `progress.bracteates` has it already). That is a small order, and I would do it first of all. Then the ghost: the maze has one (ADR 0007).
- *Wrong:* a ghost in the lane makes V4 worse. Off on a first run, faint, never over an enemy, kept apart by body and by help. The stations' boards are crowded.
- *Decides:* the lead.

**4. Him first, in the lane.** Take away.
- *Notices:* they never look for themselves.
- *Takes:* in Slottet, no flag or pale outline within a body's height of the street where he runs, and parade children in a darker, flatter tone than his. In Ekeberg, one step more contrast between lane and wood. After dark, one glow colour for all that hurts: now each enemy glows in its own neon, and I saw green, orange and magenta, green even round a hurting duck. The red rim is constant and right.
- *Wrong:* Slottet loses some of its 17 May; keep the crowd at the kerb and overhead. The glow amends an earlier decision (order 27), so do it last.
- *Decides:* the lead. Partly looks, but it is about knowing where one is.

**5. A last fight that turns.**
- *Notices:* today the game's last act is about 44 seconds at the left edge doing the same three things three times. 22 of the pictures are nearly the same.
- *Takes:* one new thing in the last round, or two rounds instead of three. The plough's one charge is answered in three ways, a new one each round; use that as the model.
- *Wrong:* it is the last gate to the ending. Harder is worse than duller. A new attack needs its own fair warning (ADR 0098).
- *Decides:* **Lars**. #448 question 2 names the troll and the plough but not the serpent; it should. Behind an address too.

Changes 2, 3 and 4 need no answer from anybody. **Beside all five:** hand a phone to one person who has never seen it, and say nothing. It would tell more than this report, and it needs Lars.

**Stop:** new dressing, new jokes at flags, and new "Feel" issues for each order.

## What I am least sure of

- **Change 2.** I saw stills, where a white plate is loud. In motion, up in the sky, it may bother far less.
- **The waits.** Riding a bell over the fjord with that score may be the best rest in the game. I cannot hear it.
- **The switching scale.** I wanted it in the five and took it out: ADR 0109 measured why eight levels are wide, and fair warning is worth more. But Nordmarka, Gamle Oslo and Gamlebyen are wide for a boss only. Whether they could be close until the bench before it, I do not know.
- **Ekeberg and Østensjøvannet.** Mist and dusk suffer most in stills.
- **S1 at 3.** Someone who has laughed at the gown on the chimneys may not care that the coins are worthless.
