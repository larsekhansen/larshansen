# Order 149: they answer him

Written 30 December 2026 by the lead session, while order 148 was being built. On 29 December Lars said **yes** to the second question of [#448](https://github.com/larsekhansen/larshansen/issues/448): enemies may notice him, and the troll and the plough may each do one new thing in their last round. The question he said yes to had a limit and a place in it: *a small, always warned reaction for each kind, tried first at Langkaia and Akershus*. The answer came through another session, which wrote it on the issue.

It serves **P4** (enemies and bosses, 3 of 4 wanted), **S4** (tempo, novelty) and **P5** (what answers him). It also serves what Lars said the same day, that the town feels "a little empty ... like a simulacra", and that he does not want it "crowded either, or messy or støyete". So **nothing is added to the town here**. What is already in it wakes up.

**What a player will notice:** he runs at the pigeon and it takes off. He walks at it and it stays. The gull hangs still, cries, and comes down where he stood. The guard has seen him, and comes to say so. In its last round the troll pulls up a tree, and the plough does what the plough does to everybody in Oslo.

## What I saw

- Everything that walks or flies goes to and fro, `walk` and `fly` in `src/game/enemies.ts`, and never reads where he is. Only throwers do. Since order 132 ([ADR 0111](../../adr/0111-what-an-enemy-shows-and-what-it-does.md)) they *look* at him, by drawing alone. The head turns and the feet go on as if he were not there.
- At Langkaia that is four pigeons, three gulls and a rat. At Akershus seven guards, two rats, two crows, and four braziers that only burn.
- The troll does the same thing three times, a little faster each time: walks at him, raises the club for a second, slams, stands stuck for three seconds. When it has backed off to the far end it walks the whole clearing back, and nothing happens on the way.
- The plough's three rounds are three ways up onto its roof, so *he* does something new each time. The plough does not: drive, rev for a second, charge.

## 1. The ones that walk and fly

One reaction for each look, and each is **what that creature is like**, not a stronger enemy. These are my suggestions, and the first four are what I would like to see tried. If film shows that one of them is not funny, not readable or not fair, make a better one and say so.

| Look | What it does when it has seen him | What he can use it for |
|---|---|---|
| **Pigeon** | It does not care about somebody who walks. If he comes **running**, or lands beside it, it ducks, and flaps up and away from him and down again three or four tiles on, inside its own ground. | He who walks up to it can stomp it. He who runs has an open road. Every child in Oslo has done this. |
| **Gull** | It stops on its wave and hangs there, wings out, and cries. Then one long dive, down to where he **was** when it cried, and up again to its line. Then it leaves him alone for a good while. | Moving is enough. The dive brings it down to where he can land on it. |
| **Rat** | It sits up, and bolts **away** from him to the far end of its stretch, twice as fast as it walks. There it stays until he has gone by. | It is only in the way of somebody who corners it. |
| **Guard** | It halts, bangs its heels together, and marches **towards** him to the end of its beat. There it stands at attention, right in the way, for as long as he is near. | It has stopped: a mark that stands still, for a jump or a stomp. |

**The crow is left as it is.** A raven may come along through Oslo as his friend later, and a black bird that follows him must not be an enemy first. Do not touch it, at Akershus or elsewhere.

**The rules for all of them:**

- **Warned.** Each has a tell of its own that can be read in its outline at a phone's size, at least 30 steps long ([ADR 0098](../../adr/0098-fair-warning.md)), before anything that could hurt him. The start from order 132 is not that tell (0111 says so); see that the two do not run into each other. A creature that goes *away* may be quicker than that.
- **Seldom and one at a time.** After its reaction it goes back to what it was, and does not do it again for some seconds. Two dives never come at once.
- **It learns nothing.** The same thing done to it gives the same answer every time. No chance is drawn: the run files, the ghosts and the test players all need the game to be the same twice. If a number has to vary, take it from the step count.
- **It stays in its own ground.** No reaction takes it outside its `range`, over an edge or into a wall, but for the gull's dive, and that ends over the ground. What was safe to stand on is still safe: a flag, a bench, a sign, the place he comes back to after a lost life, the place he lands in after a jump he cannot see the end of. Hold that in a test, along both levels.
- **A thing in the level's own data, not a rule for the whole game.** An `EnemyDef` says that this one answers him, and without that word it is today's enemy to the byte. The other fourteen levels get theirs one by one in later rounds, after Lars has played these two. Make it so that turning one on is one word, plus looking at it.
- **What it shows follows what it does.** `alive/notice.ts` goes on as it is, but a pigeon in the air does not turn its head like one on the ground. Every reaction needs its own frames, in the shape order 132 made (`Poses`), in all three selves (glammed, natural, and what flies off). Draw them large first.
- **A sound only where it says something:** the gull's cry, the pigeon's wings, the guard's heels. Made as the others are (code, no files), quiet, never over a thrower's or a boss's own, and no more than one of a kind in two seconds. If the voice it already has will do, use that.
- **With reduced motion** they do the same thing, for it is the rules. Only what is ornament in the drawing is left out.

## 2. The troll's last tree

In its last round only (two hits taken). When it has backed off to the far end, it does not just walk back. It takes hold of a spruce at the edge of the clearing, **pulls it up by the root**, holds it over its head like a parasol against the dawn, looks at him, and throws it. The spruce comes down on its side and **rolls** along the clearing. He jumps it, or stands on the rock or the branches while it passes. Then the troll comes, and the round goes on as today.

- Pulling it up is the tell, a full second at the least, and the whole outline changes: a troll with a tree over its head. Holding it against the light is the joke, and it is also a reminder of what beats it. Its face when it finds shade is worth more than the throw.
- **One tree a round.** If he misses the round and it backs off, it may take one more. Never while he stands where he cannot see it: it waits until he can.
- The trunk is one low thing to jump, slower than he runs and faster than the wave in the ground. It hurts as the wave does, and the shield answers it or not by the same rule as the wave. Say in the record which, and why.
- It ends at the clearing's edge, and it leaves the clearing as it was. There is a hole where the tree stood, for the rest of the visit.
- **It must not become longer to win.** The walk back was dead time; that is where this goes. Order 148 counted it: on the proved way he stands still for 19 of 57 seconds in front of the troll. If the tree gives him something to do in some of them, that is worth as much as the joke.

## 3. The plough leaves a brøytekant

In its last round only. Today it turns in the middle of the street, out of reach, and he waits for the tram. **Whoever has shovelled out a drive in Oslo knows what the plough does next.** As it turns, its blade lifts and tips (the tell, a full second) and it throws the snow it was pushing up in an arc, to come down *in front of him*: a bank, one tile high, across the street.

- The snow hurts only as it falls, and its shadow lies on the street from the moment the blade tips. Where it is to land is settled then, and not after.
- Then it is a bank, and he can stand on it. It is of use: something to jump from, and something the plough has to push through on its next charge, so it goes when the plough comes. One bank at a time.
- **It must not break the tram.** The way that wins today, from the tram's roof onto the cab, is still the way, still possible every time the tram passes, and nobody can be shut in between the bank and the plough. If the bank opens a second way up onto the cab, that is only good, if it takes as much doing.
- No word on a sign, and nothing said. It is funny because it is true.

If one of these two does not work when you have built it and looked at it, say so with film, and do the next best thing that is as true to who it is. Two ideas I left: the troll slams twice, to both sides; the plough scatters grit that he slides on.

## 4. Two small answers, last

Separate commits, and only if there is room:

- **[#204](https://github.com/larsekhansen/larshansen/issues/204).** With "effects only" the page tells an iPhone that its sound is `ambient`, so that the player's own music goes on. With the music on it is `playback`, as today. The setting is in `packages/pixelkit/src/sfx.ts`, `playback()`: an opt-in for the viking page only, and the front page and the maze to the byte as they were. It cannot be heard on the Pi. Hold it with a test of what the page asks for each time the choice changes, and as the page opens.
- **[#508](https://github.com/larsekhansen/larshansen/issues/508), 1 and 2.** What looks like a floor and is none, the riveters' beam in Bjørvika first. Lars still finds it hard to see where he can go, so this is his. Mend it in the drawing (not a level beam) unless a floor there makes the place better.

## Limits

- **How hard it may get** is [ADR 0131](../../adr/0131-how-much-harder-or-easier.md): at most about half a heart a run, more or less, for the careless player at two and at four steps' slip, and never so that somebody who gets through today does not. It holds for each of the four levels, with two sets of 60 seeds. Give the count for each reaction by itself too, so that one that costs much can be taken out alone. Langkaia is the first level anybody plays: **it may not get harder at all**, on either body.
- **The test players must be told, not fooled.** They hop over what is on the ground, and wait for birds that fly by the clock. Look at how `game/bot.ts` and `sloppy.ts` read what is coming, so that what they lose says something about a person. A player that stands still for ever before a guard who stands still for ever is a fault in the game and not in the player: find out whether a person could end there.
- **The proved ways** at the four levels timed again where they must be, and no slower than order 148 left them (the snappy body / the classic one: Langkaia 56.6 / 61.5 s, Akershus 55.4 / 57.4, Nordmarka 57.0 / 60.6, Vålerenga 65.8 / 83.5; nobody loses a heart). All 60 get through wherever all 60 do today.
- **Every other level** identical to the byte in its run files. All 85 places identical in their pictures both ways up, but for those at the four levels, which are looked at. The front page 28 of 28.
- **What he can stand on** is as easy to see as it is now (`render/easy.test.ts`, no new exception). The bank of snow has the edge it says.
- **No fight's camera is worse:** the troll with its tree, the trunk, the plough and its bank are all in the picture that shows him, both ways up at 360 x 780. That is order 95's rule.
- **Weight:** no frame at the four levels dearer than the live build's, timed turn about on this Pi, the two fights' worst moments among them (order 148 measured Langkaia at 22.6 ms upright and 25.0 on its side). First script at most 700 bytes gzipped more (it is 54,041), and never over 58,500. What belongs to the troll and the plough goes in their levels' own files. Nothing takes longer than 12 ms to be seen for the first time ([ADR 0103](../../adr/0103-made-as-it-comes-into-view.md)).
- `packages/maze` untouched. No image, font or audio files; nothing personal in the repository; nobody real.
- **No words.** Nothing here needs a sign or a line. The story is Lars's, and is not begun in this order: no raven, no Loki, no hint of either. The two scenes that stand as still pictures behind `?debug&page=` (order 147, `src/page/`) wait for Lars: do not touch them.

## An address to see it with and without

Under `?debug`, `&unanswered` turns all of part 1, 2 and 3 off, as `&unseen` does for order 132. The lead and Lars need it to compare. It is not a trial ([0123](../../adr/0123-a-trial-behind-an-address.md)): what you build is live.

## Records

One ADR (the next free number is 0134) for what an enemy may *do* when it sees him: warned, seldom, its own ground, the same every time, one word in the level's data. It goes on from 0111 and says what of it still holds. One for the bosses' last rounds, or the same if it is short. DESIGN.md: how a new look gets its reaction. HANDOVER.md, the handbook, lessons. `for-lars.md`: an address each for the pigeon, the gull, a guard, the troll's last round and the plough's last round, tried by standing there 20 seconds in the rules alone (lessons, order 146), and **one** question. Working notes in `apps/viking/tools/review/o149/`: `before.md`, `after.md`, `aspects.md` (what you believe each aspect did; the lead moves the scores).

## If you cannot do all of it

The pigeon, the gull and the guard, very good, then the troll's tree. Then the plough. Then the rat. Part 4 last. Start nothing new when about half of what you can hold is used.

## Hand back

What a player notices, first; what you departed from and why; what you found and did not fix; the numbers before and after, level by level and reaction by reaction; what only a thumb can judge; and which looks and which levels should be next, with what each would take. Films: one of each reaction, one of each fight's last round, at a phone's size, and name the four I should open first. Commit as you go, on the branch you were given: the reactions, the troll, the plough and part 4 as separate commits, so that each can be undone alone. Do not push.
