# Ten aspects of Vikingfjorden, reassessed 24 December 2026

Code read at `fb57d62` (branch `calendar`); the uncommitted line map work is ignored. Paths are under `apps/viking/` unless they say otherwise; `CACHE` is `~/.cache/claude-scratch-larshansen/`.

**What this rests on.** Code, docs, stored pictures and stored run records. I ran no build, test, browser or server, and I did not play the game. Nobody has watched a first-time player. Anything about how it *feels* is a guess and is marked low.

**One measure is new here.** I worked out the share of time standing still from the stored sloppy runs (`CACHE/o126/runs-main/`, step error ±2, cleared runs only, the `idle` counter at `tools/review/sloppy.ts:642`: on the ground, no input, not moving). It is a scripted player on a known route. A real first-time player also stops to look, so the true share may be higher, and waits may bother them less.

## Scores

| Aspect | Old | New | Confidence | In one line |
|---|---|---|---|---|
| Q1 Vision, coherence, identity | 2.5 | **3** | medium | Finish is now even; still no written goal for how it should feel, and the opening hides the idea |
| Q2 Player experience | 2.5 | **2.5** | low | Capped at 3 with no observed player; run-then-wait tempo |
| S1 Core mechanics | 3.5 | **3.5** | low | A clear new rule per level, all of them warn; thin economy, few combinations |
| S2 Level design | 3.5 | **3** | medium-low | Strong ideas per level, but 9 of 16 stand still for 30 % or more with the default body |
| S3 Challenge and failure | 3.5 | **3.5** | low | Help and close checkpoints; no intended curve, and level 1 costs more than several later ones |
| S4 Pacing, novelty, volume | 3 | **3** | low | Plenty of novelty; uneven tempo, first boss at level 7 |
| S5 Onboarding | 3.5 | **3.5** | low | Control in about a second; never watched |
| P4 Combat, enemies, bosses | 3.5 | **3** | medium | The fights look and sound better; what you do in them has not changed |
| W1 Narrative | 3 | **3** | medium | Every "but" of the 3-anchor still holds |
| W2 World and sense of place | 3 | **3.5** | medium-low | No longer silent, and it answers him |

Two up, two down, six unchanged.

## Evidence per aspect

### Q1 Vision, coherence and identity: 3 (was 2.5), medium
**For.** Each level has its own light, sky and joke, and they read as one game (`CACHE/o126` sheets, upright and on its side). ADR 0058's "calm Oslo, loud glamour" is a real idea, and the signs keep one dry voice throughout.

**Against.**
- There is no written experience goal. A search of the docs for "experience goal", "pillars", "player should feel" and "audience is" found none; only ADR 0088 line 18 names the audience.
- The theme's loud half is almost absent from play. In the stored iPhone day pictures, strong neon pink covers 0 to 0.2 % of the play area in all 16 levels and 14 to 17 % in the encore. That is one hue range and still pictures, so take it as a rough sign. The pictures looked at agree.

**No longer true.** "Levels have no music, no pause"; the spread of 1 to 3.5 between finished and unfinished parts.

**Holding it back.** (1) No written goal that could refuse work. (2) The first ten seconds show a pretty quay, not the premise.

### Q2 Player experience: 2.5 (was 2.5), low
**For.** The silence is gone, input is quicker, there is help, and a lost life has a staged beat (`src/alive/moments.ts`).

**Against.** Over the 16 levels the scripted player stands still for 29 % of 17.9 minutes with the default body. There is one route and one verb. The owner's last recorded verdict (11 December) was "it really doesnt feel polished"; much has changed since, and there is no newer one.

**Holding it back.** (1) No player observed. (2) Tempo.

### S1 Core mechanics: 3.5 (was 3.5), low
**For.**
- Every level file opens with its own new rule, and all timed rules warn for half a second or more (ADR 0098; I read the record, not a test run).
- A stomp gives the dash back and pays a skilling (`meetEnemies`, `src/game/play.ts`), which is a real small loop.
- Since 11 December the dash and jump keep an early press and a dash can be cut into a jump. That is a true improvement in the rules.

**Against.** Coins do one thing: 100 make a life (`play.ts:38`, `:476`), at about 50 to 79 a level. The shield, dash and feather are seldom asked for together.

**Holding it back.** (1) The economy changes no decision. (2) Nobody has said the loop is fun.

### S2 Level design: 3 (was 3.5), medium-low
**For.** Teach, practise, twist, set piece in every level; under a minute between checkpoints everywhere (`docs/DESIGN.md:138` on).

**Against.** Share of time standing still, sloppy player ±2, current code:

| Level | Classic body | Snappy (default) |
|---|---|---|
| Langkaia | 13 % | 21 % |
| Akershus | 11 | 9 |
| **Rådhuset** | 37 | **42** |
| **Slottet** | 27 | **36** |
| **Holmenkollen** | 20 | **31** |
| **Akerselva** | 38 | **42** |
| **Nordmarka** | 38 | **42** |
| **Stortinget** | 26 | **31** |
| Ekeberg | 23 | 28 |
| Nabolaget | 13 | 16 |
| **Bygdøy** | 37 | **39** |
| Vigelandsparken | 12 | 19 |
| Korketrekkeren | 3 | 3 |
| Østensjøvannet | 2 | 3 |
| **Bjørvika** | 41 | **41** |
| **Gamlebyen** | 35 | **40** |
| All 16 | 25 % of 20.0 min | 29 % of 17.9 min |

- The snappy body raises the share by only about 4 points. **Most of the waiting is in the levels, not in the new body.**
- On the perfect route nothing can reach him for 59 % of Rådhuset (`docs/DESIGN.md:138` on).
- `docs/games/LEVELS.html:402` calls Rådhuset hard for a third level, with "a long climb back" after a fall.

**No longer true.** "Rhythm not measured": it is now, and the numbers are the reason for the lower score. The levels did not get worse; the old 3.5 leaned on the classic body's figures.

**Holding it back.** (1) Waiting on carriers. (2) Quiet stretches with nothing to do.

### S3 Challenge and failure: 3.5 (was 3.5), low
**For.** Help gives five hearts and going on from the flag (ADR 0088); bosses retry at the bench; a clear beat on each lost life.

**Against.** Hearts lost per run, sloppy player ±4, snappy body on its own routes:

| Line 1 | | Line 2 | |
|---|---|---|---|
| Langkaia | 1.42 | Bygdøy | 1.03 |
| Akershus | 1.92 | Vigelandsparken | 1.78 |
| Rådhuset | 1.30 | Korketrekkeren | 0.15 |
| Slottet | 0.87 | Østensjøvannet | 0.85 |
| Holmenkollen | 0.30 | Bjørvika | 1.52 |
| Akerselva | 1.58 | Gamlebyen | 1.12 |
| Nordmarka | 2.78 | | |
| Stortinget | 0.55 | | |
| Ekeberg | 2.73 | | |
| Nabolaget | 1.48 | | |
| **Mean** | **1.49** | **Mean** | **1.08** |

- There is no rising curve. The first three levels cost more than Slottet, Holmenkollen and Stortinget.
- Line 2 is not harder than line 1, though the owner asked to "keep line 2 harder" (`docs/games/handbook/conversations.md:178`). With the classic body it is about even (1.20 and 1.09).
- Akershus, Holmenkollen and Nabolaget have many runs where the script left its route (15, 16 and 27 of 60), so those three figures are weak.
- Help is off by default and offered only at Game over.

**No longer true.** "No assists"; "hurt area is the whole body" (now 8 x 12 inside 10 x 14).

**Holding it back.** (1) No intended curve written down. (2) Never tuned with a person. Both are the owner's to decide.

### S4 Pacing, novelty and volume: 3 (was 3), low
**For.** A new idea in every level, strong changes of place and light, and about 19 minutes of clean route time, which means far more for a new player.

**Against.** The sprint-then-wait tempo above. The first boss is level 7, the second 10, the third 16. Nothing describes how intensity should rise and fall over the whole game.

**Holding it back.** (1) Tempo inside levels. (2) Six levels before the first big fight.

### S5 Onboarding: 3.5 (was 3.5), low
**For.** A first visit goes straight into Langkaia (`src/main.ts:2045-2046`), with control in about 1.2 s by the records. The first enemy is a lone pigeon at about 8 s (`CACHE/o124/pics/final/iphone/langkaia-day-2.png`), on flat ground. Pad buttons are labelled.

**Against.** The game is silent until the first touch. Rules are explained on signs, in small text. In level 1, falls cost the scripted player most hearts (40 of the recorded hits, against 16 for the worst single enemy). Nothing suggests turning the phone, though the picture on its side is much better composed.

**No longer true.** "First visit opens on a text card or the line map."

**Holding it back.** (1) Nobody has watched a first minute. (2) It teaches how to move, not why.

### P4 Combat, enemies and bosses: 3 (was 3.5), medium
**For.** Arenas are framed; bosses have name plates, entrances, music layers, hit reactions and endings (ADR 0065, 0077, 0081). Hurt areas are fairer.

**Against.**
- Walkers and flyers never notice him: `walk` and `fly` (`src/game/enemies.ts:172`, `:189`) do not read his position. Only throwers do (`:252-255`).
- Enemies move at 0.25 to 0.5 px a step (`:77`) against his 2.0.
- Every ordinary wind-up is the same 60 steps (`WINDUP`, `:86`).
- The stomp is the only attack.
- The troll has one attack, repeated three times slightly faster (`src/game/troll.ts:61-63`); the plough likewise (`src/game/plough.ts:66-71`). Only the serpent's warnings shorten (`src/game/serpent.ts:107`).
- Upright, the troll is wholly in view for about 75 % of its fight and the plough for about half (ADR 0077).

**No longer true.** "No spectacle" at bosses. The old half point above 3 seems to have been paid for presentation; I count that under look and sound.

**Holding it back.** (1) Enemies are moving obstacles. (2) A boss's third round asks the same as its first.

### W1 Narrative: 3 (was 3), medium
**For.** A funny, clear premise and an excellent dry voice. The signs are the best writing in the game: "49 bells in the east tower. They play on the hour, and now also when you land on them."

**Against.**
- The story is told on the map *after* level 1 (ADR 0090).
- Loki is a poster until the encore: "Loki is seen no nearer than his poster" (`src/alive/invasion.ts:11`). The encore needs all 16 runes (ADR 0052).
- The hero shows expressions only in the encore's talk panel.

**No longer true.** Story as a cream web dialog.

**Holding it back.** (1) The villain is missing from the game. (2) The stakes are told, not seen. I would raise the target for this aspect: it is what could make the game memorable.

### W2 World and sense of place: 3.5 (was 3), medium-low
**For.** Every place has music, and its bed of sound follows hour and weather (ADR 0099, 0100). Small things answer him: snow off a branch, birds lifting, footprints, flags raised (`src/alive/answers.ts`). Signs carry true local facts.

**Against.** Nobody has heard any of the sound. The owner's one recorded verdict (28 November, `conversations.md:334`) is that the city "doesn't feel like Oslo", and the plan for real streets is undecided. Work since may have helped; only the owner can say.

**No longer true.** "The world is silent"; "time and weather change only the sky".

**Holding it back.** (1) Places are landmarks in a row, not a walk someone local would recognise. (2) Little to find beyond the signs.

## The five changes, ranked

**First, and beside all of them: hand a phone to three to five people who have not seen it, for ten minutes each, and say nothing.** Note where they stop, wait, die and put it down. It is not on the list because a player does not notice it, but it could reorder the list, and it is the only thing that can lift Q2 above 3. It needs the owner.

I ranked by how many first-time players would meet the change, then by how much it alters what they *do or feel*. ADR 0088 says most visitors do not play platformers. I assume many leave within a few minutes; there are no figures.

### 1. Loki in the first half minute, and his glamour visible in level 1
- **The player notices.** Who the enemy is, what Loki has done and why it is funny, before the first jump matters. Today the first screen is a calm quay with a sign cut off at the edge (`langkaia-day-1.png`).
- **What it takes.** Loki in person at the start of Langkaia: struts in, one pose, a wave of neon runs along the quay and changes the birds and the sauna signs, then he is gone. A few seconds, cut short by any press, no words needed. Then a glimpse once or twice a line. The art, poses and voice exist from the encore. One order for Langkaia, one for the glimpses (my guess).
- **What could go wrong.** It delays control, which is a strength now: let him run while it happens. It could weaken the encore: keep Loki distant and unfought. The first load is tight, and the encore's art must not come with it.
- **Whose decision.** ADR 0052's "met once" was the planner's and can be amended with a record. **Any new words, and whether the story comes before Langkaia, are the owner's** (already asked in `for-lars.md`, "The way in", question 4; unanswered).
- **Why above 2.** Everyone who opens the game sees it. The worst waiting starts at level 3.

### 2. Take the waiting out
- **The player notices.** They keep moving. No more sprint, stop, watch a lift.
- **What it takes.** Two parts.
  - *Speed the world up to match the default body* (way 3 in `tools/review/o72/retune.md`, which estimates three to five rounds). By my arithmetic this takes standing still from about 5.2 to 4.0 minutes of the whole game. That is only a quarter of it.
  - *Redesign the longest waits*: a second carrier in the opposite phase, something to do or collect while waiting, a riskier way past. Start with Rådhuset (42 %), because it comes third; then Slottet, Akerselva and Nordmarka.
- **What could go wrong.** It changes difficulty. One-second warnings become 0.8 s (still above the half-second rule). Routes, run files and proofs must be redone, and the "run files byte-identical" gate must be given up on purpose for these orders. Music tied to beats needs checking.
- **Whose decision.** **The owner's: levels' difficulty.** The question whether the world should follow the faster body has been open since order 72.
- **Why above 3.** It is felt in most levels, and livelier enemies in a level that makes you stand still would only fill the wait.

### 3. Enemies that notice him, and bosses that grow
- **The player notices.** The city reacts. A pigeon startles, a scooter speeds up, a gull dips. A boss's last round is a surprise.
- **What it takes.** One small reaction per kind, always warned, in `enemies.ts`; one new move in the last round for the troll and the plough. Perhaps a short comic fight at the end of level 3. One order for ordinary enemies, one per boss (my guess).
- **What could go wrong.** Unfair hits on a small screen; every route proof touched. Try it in Langkaia and Akershus first.
- **Whose decision.** **The owner's, as difficulty.** Startled animals that only change their look are not.
- **Why above 4.** It changes play for everyone on any screen; 4 changes only how well one can see it.

### 4. A bigger hero when the phone is held upright
- **The player notices.** They can see who they are. Upright he is about 23 of 844 CSS px tall, in a thin lane under a large empty sky (`radhuset-3.png`).
- **What it takes.** One zoom step closer, level by level. The narrowest view (`MIN_WIDTH = 216`, `src/view.ts:10`) was set for throwers that reach 12 tiles. Those are only at Bygdøy and Bjørvika (Gamlebyen has 10). Line 1's reach 7 tiles, 112 px; one step closer on an iPhone still shows about 143 px ahead and makes him about 28 px. A small trial: two levels, pictures, then a person.
- **What could go wrong.** Less warning of cannons, carriers and drops, which I did not check level by level. Bosses fit even worse, so leave boss arenas as they are. A cheaper fallback is one quiet hint to turn the phone.
- **Why above 5.** It helps every second of upright play; 5 is a moment at each flag.

### 5. The city turns back as he goes
- **The player notices.** At each flag a ring of daylight runs out, and the street behind goes from neon to plain Oslo. Progress and stakes can be seen.
- **What it takes.** The ring exists for the rune (`lifted`, `src/render/feel.ts:1961`). Run it at flags, and give scenery a glamoured and a plain look. The scenery is the work; start with Langkaia. No change to difficulty.
- **What could go wrong.** Drawing cost on phones, where the owner has reported lag. Neon must not use the colours that mean danger or "now". Without change 1 there is too little glamour on screen for lifting it to mean anything.
- **Why last.** It deepens an idea that change 1 must introduce first.

## Two things for the lead
- **"Arrivals" (candidate order 128) should rank below all five.** It puts a delay before control and adds to the look, already among the strongest aspects.
- **The gate has frozen the play.** Since 11 December, levels, rules, drawing and sound grew by about 31,000 lines. The rules gained a better dash and jump, help and a fairer hurt area; enemy behaviour and boss patterns stayed as they were. "Run files byte-identical" is a good guard for drawing work, but it also refuses changes 2 and 3. Some orders should be allowed to break it, with a stated bound.

## Least sure of
1. Anything felt: fun, fairness, whether the music is good, whether waiting annoys people.
2. The order of changes 1 and 2. If watched players shrug at the opening and complain about lifts, swap them.
3. S1 and S5: a single watched session could move either by a point.
4. S2's drop: it rests on a scripted player's standing time.
5. The closer view in 4, and every size estimate except the one from `retune.md`.
