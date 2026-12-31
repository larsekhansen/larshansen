# Order 150: the raven comes along

Written 31 December 2026 by the lead session. Lars has asked for this three times: "i'm missing a little character ... lacking personality?" ([#135](https://github.com/larsekhansen/larshansen/issues/135)), "yes, let the raven come along through Oslo" and "I'm missing a good story, and a motivating goal ... good characters that motivate the player" ([#503](https://github.com/larsekhansen/larshansen/issues/503)). On 30 December he said yes to the story ([`../STORY.md`](../STORY.md), [ADR 0132](../../adr/0132-the-raven-looks-for-his-brother.md)). It is on main, and two of its scenes stand as still pictures (order 147). **This round puts the story into the game,** at the place where everybody begins.

It serves **W1** (story and characters) and **W3** (tone), the two that weigh most on the map now, and **I1** (what is said, and when). Of the three promises ([0108](../../adr/0108-what-it-should-feel-like.md)) it is the second: *it is Oslo, and you want it back*. It may cost nothing of the first: he does what you meant, at once.

**What a player will notice:** he is not alone any more. A raven waits for him on the quay, tells him in six short lines what has happened, and flies ahead. From then on there is somebody to run after.

One level, **Langkaia**, live. The rest of line 1 follows in the next rounds, so make what they need easy (a perch is a word in the level's data, a talk is a list of lines) and nothing for a level nobody has come to.

## What I saw

- The story's first scene is six lines long and holds the goal of the whole game: **«Vi må hente ham.»** Today a newcomer gets a card about an invoice and then no goal at all.
- Loki's show on the quay ([0106](../../adr/0106-loki-is-seen-early.md)) starts at his first step and lasts a little over five seconds. A player who runs is then somewhere near the pigeon. So the raven's place is after that: the bollard or the bench by the sauna club, before the first flag and the first water.
- **Most people run past a bench.** The talk that carries the goal cannot wait there and hope.
- The faces are drawn already: fourteen for the raven, more for the viking (`src/page/ravens.ts`, `viking.ts`), and the talk in the lane (`src/page/again.ts`) shows how two faces and a balloon stand on a phone. They are in one file of 108 kB with the Ekeberg pictures. A talk must not fetch those.
- Fourteen of the fifteen who read order 147's pictures understood them best where a face changed. The faces do the work, not the words.

## 1. The raven, a figure

Ours, as `src/page/ravens.ts` has him, made small: large for a bird, black with the blue-violet sheen, a heavy grey bill, a pale eye. Never glammed, never hurt, never in the way, never something to stand on or take. Outlined as what is calm (0044).

- **A friend and not a crow.** Crows are enemies in seven levels, and he comes to those too. He must be told from them at a phone's size, before he is close: by size, by outline, by how he sits and looks at him. Put the two side by side at 360 x 780 and look, by day and after dark. Do not change the crow.
- **He is there first.** He sits on something of the place, sees him, and flies ahead when he comes: five to seven perches along the level, where the eye is going anyway, so that he also shows the way without a word. No perch where a player lands, and none that hides an edge, a coin or an enemy.
- **He behaves like a raven, and like this one:** tilts his head, hops sideways, preens, looks at a coin too long, looks away when he is looked at. He ducks when the gull cries, and looks after the pigeon that takes off (order 149: `Enemy.act`). Small things, no two alike after each other, taken from the step count and never by lot. Reduced motion: the poses change, nothing slides.
- **One sound of his own,** made in code as the others are, low and dry. Before he speaks, and seldom otherwise.
- **On the first flag he calls.** He sits on top of it, and it is the player who sets it off, by raising the flag: **«Vindr!»**, in small letters by his bill and as a sound that is a raven's and no word. Then he listens, head on one side, for a second and a half. Nobody answers. He looks at the viking, and flies on. For that second and a half the music and the bed step back a little, if it can be done with what there is (`hush`, the ducking), so that one hears that nobody answers.
- At the rune he sits near, and when it is taken he is gone, toward the next station.

## 2. The first talk

The six lines, to the letter, from [`../story/script.json`](../story/script.json), scene `langkaia`; a test holds them to it, as `page.test.ts` does for the pages. **They are Lars's. No word is added, none is changed.** If one does not fit, the frame is at fault.

> Broren min kom ikke hjem i går. / Hm? / Det hender. / Men nå er Loke i byen. / Broren min elsker sånt. / Vi må hente ham.

**When.** Lars: "Only when standing still". So the raven *wants* to say something, and waits for him to stand still:

- After Loki has gone (or at once, on a visit without the show) he sits where the viking would have sat down: on the bollard, or on the bench by the sauna club. Choose the one that reads best in the picture. He looks at him, and says his sound.
- **The talk opens when the viking has stood still near him for about two thirds of a second**, on ground that does not move, with nothing on its way at him. Find the number: somebody who only takes a breath before a jump must not set it off.
- **Whoever runs past is not stopped.** The raven looks after him, flies ahead, and tries again at the next place where people stop by themselves: the first flag, just before the first water; then the pier; then the longship. Each time he is a little more put out about it, in how he sits and not in words. **At the rune he gets to say it,** for there everybody stands still. So nobody leaves Langkaia without knowing what the game is about.
- Once told, it is told. That is kept by itself (`viking.story`), apart from runes and levels: an old save has its runes and not the story. **Lars has cleared everything, and he is to get it the next time he comes to Langkaia.** Whoever starts over has it again.

**How it goes.** One grammar for every talk in the game, so settle it here; the lane's talk will follow it:

- Jump, a tap, or `up` turns the line. Left or right closes the talk, and he walks in the same step. Nothing is lost by it: the raven begins again at the next place.
- **A press that was meant for the game goes to the game.** In the first fifteen steps after it opens, jump is a jump: he jumps, and the raven waits. Find out if fifteen is enough.
- It never turns by itself. It never holds him. The clock stands, enemies and rides stand, and nobody's time, ghost or run file is touched.
- The pad: left and right are where they were, under his thumb, and close it. Everywhere else on the screen turns it. A gamepad, one hand, keys, upright and on its side, both languages, large letters. A screen reader gets each line with who says it (`show.ts` has the way).

**How it looks.** As the lane: a face on each side, large, the words between them in the balloon with its tail to the one who speaks, the place itself behind and over them so that it is still this quay. By day the frames are lit by the day. Now they are in a game and not on a page, so **they are alive**: a blink, a look away, feathers that rise, a face that changes *within* a line. In «Det hender.» he is a bird who has said it many times. In «Broren min elsker sånt.» there is something warm that he would deny. In «Vi må hente ham.» he looks straight at him. The viking says one word and has his whole face to say the rest with. Reduced motion: the faces change, nothing slides.

Nothing on the screen may name Muninn, Huginn or Odin; and tell me nothing about them in `for-lars.md` either, for he knows.

**Loki's arm** that comes up for the wig in the show is the hand that comes for it on Ekeberg (story, Langkaia). See that it is the same: the white glove, the same sleeve. If it is not, make it so.

## 3. Langkaia says less

Six lines are added to a level where words lie over the first seventeen seconds nearly unbroken. So words must go, and the sum must be **lower than today**, the talk counted in.

- A sign gets a word in its data that says it is quiet: it speaks when he stands at it for half a second, or is carried past standing on something, and not when he runs by. Without the word it is today's sign. In Langkaia that is the Opera, the quay and the longship. **The cold water's sign warns, and speaks as today.**
- A small, still thing over the board says that there is something to read. Draw it, look at it by day and after dark, choose.
- The raven and a sign never speak at once ([0114](../../adr/0114-where-words-stand-while-he-plays.md): one voice at a time; put him in DESIGN's table "Who has the words").
- `render/read.test.ts` asks today that every sign is read whole along the route. It should ask it of those that speak in passing; and of the quiet ones, never on a run and whole when he stands.
- No sign's words are changed. The opening card stands as it is, and so does the map's sign: whether that joke moves to Rådhuset is a question Lars has not answered.

## Not in this round

The opening page with the board, for it takes the place of the card. The raven in other levels. Ekeberg. Any other line of the story. The two scenes under `?debug&page=` must be the same to the pixel afterwards.

## Prove it

- **Newcomers.** `apps/viking/tools/player` lets a Claude that has never seen the game play it from the screen alone. Tell it nothing about the story. Two play Langkaia on today's build and two on yours (Sonnet, low effort, one at a time, never beside a timing). Ask afterwards: *What are you supposed to do in this game? Who is the bird? What do you want to happen next?* Their answers go in `after.md`, whole, also the ones that hurt. Say where in the level each got the talk.
- **One film of the first minute,** upright, as a newcomer plays it: Loki, the raven, the talk, the first flag, nobody answers. Look at it whole before you call it done. Is it crowded? Is it noisy? Then take something away.
- **The share of the steps with words up** in the first sixty seconds and over the level, before and after.
- **He is never held:** a test that presses each key at each of the first sixty steps of a talk, and finds that he did what he should.
- Every run file, ghost and time identical to the byte: the raven and the talk touch nothing in the rules. The other sixteen levels' pictures and the front page's 28 identical.
- **Weight:** what a talk needs in a file of its own, without the pages' pictures; fetched at Langkaia and only when there is something to say, after the first picture; there before he can reach the raven, and if it is not, the raven waits. First script at most 500 bytes gzipped more than order 149 left it, never over 58,500. No frame dearer, timed turn about on this Pi. Nothing takes longer than 12 ms to be seen for the first time ([0103](../../adr/0103-made-as-it-comes-into-view.md)): paint the faces in parts, before they are wanted.
- `packages/maze` untouched. No image, font or audio files. Nothing personal in the repository, nobody real.

## Addresses

For Lars and for me: one that shows Langkaia as a newcomer meets it, whatever is saved in his browser, and saves nothing (Loki's show, then the raven); one that stands right before the talk; and `?debug&alone`, the level without the raven. Stand there twenty seconds in the rules alone before one goes in `for-lars.md` (lessons, order 146).

## Records

An ADR for the raven in the game: who he is, where he may sit and speak and where never, that he waits and does not stop anybody. One for how a talk is turned and closed, the same everywhere. A third for the quiet signs if it needs one. The next free number is 0136. DESIGN.md: how the next level gets its raven, step by step. HANDOVER.md, the handbook, lessons. `for-lars.md`: the addresses and **one** question. Working notes in `apps/viking/tools/review/o150/`: `before.md`, `after.md`, `aspects.md` (what you believe each aspect did; the lead moves the scores).

## If you cannot do all of it

The talk, very good, with a raven who sits still. Then the raven who flies ahead. Then the call from the flag. Then the quiet signs. Start nothing new when about half of what you can hold is used.

## Hand back

What a player notices, first; the newcomers' answers; what you departed from and why; what you found and did not fix; the numbers; what only a person can judge; and for each of the next three stations (Akershus, Rådhuset, Slottet) where he should sit, and what it would take. The film of the first minute, and three stills I should look at. Commit as you go, on the branch you were given: the raven, the talk, the call and the signs apart, so that each can be undone alone. Do not push.
