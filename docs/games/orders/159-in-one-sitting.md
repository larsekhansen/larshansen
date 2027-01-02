# Order 159: in one sitting

Written 2 January 2027 by the lead session. Since order 158 the whole story is in the game: the first page, seventeen levels, the last show, the way home, and *Again*. It was built in ten rounds by as many hands, each of whom saw their own part. **Nobody has had it from one end to the other.** It stands in the list of what was not tried in every one of those rounds.

Lars said on 30 December: *"i do want this to be at the level of a great literary work, so just go with what you have and commit that, and then i guess iterate or rewrite after an analysis."* What he had is committed. This is the analysis, of the thing itself and not of the script, and the first mending after it.

It serves **W1** and **W3** (is it one story, and is it told by one voice), **S4** (what is the rhythm of the whole), **Q3** (somebody has been through it) and **T4** (does one save carry it from an empty browser to the end). Of the three promises ([0108](../../adr/0108-what-it-should-feel-like.md)) it is all three.

**What a player will notice:** that it hangs together. Perhaps nothing else, and that would be a good round.

Read `STORY.md` whole first, and then `story/WORK.md` and `story/critique.md`: how the script was criticised, and the tests it was put to. Then the sections on the newcomers and on what was found and not mended in the `after.md` of orders 150 to 158, and issue #503. Do not read the ADRs of each scene before you have been through the game yourself: you are to see it once as somebody who does not know why.

## 1. One save, from an empty browser to «Igjen»

A player that plays through the whole game at the plain address, without `?debug`, in one save: the first page, every level in the order of the line, every talk turned, both bosses and the serpent, the last show, the way home, *Again*, and Langkaia the second time up to the first flag. The recorded runs are the same to the byte since long before the story, and the clock stands while somebody speaks, so the runs should carry. Where they do not, that is the first finding.

- **It is a tool, and it is kept:** one command, in `apps/viking/tools/`, that the lead can run before a release. It says what was told and where, and stops with a picture at the first thing that is not as it should be.
- **Three saves more,** each from where it differs: whoever passes every talk; whoever sits on no bench and stops nowhere; whoever has played line 1 before there was a story. What do they get, and is it a story? The middle one is the commonest of all players. Say plainly what is left for them.
- **The clock of it:** a table of every beat of the story with the seconds of play between it and the one before, for somebody who plays well and for the careless one. One line a beat. Where are the long stretches with nothing of him, and where do two come on top of each other?

## 2. Read as one work

Make of it what a reader can have: for every level a handful of pictures upright as they are on Lars's phone, every talk whole, every trace (the dent, the chairs, the footprints, the caps) as one passes it, with the seconds between. In the order they come. Norwegian for two, English for one.

**Three critics, each by themselves, who have had nothing else from you.** Not "what do you think of it" but what one asks of a great work:

1. **As a story.** What is it about, under what happens? What does each of the three want, and who changes? Where did you stop believing in it? Which scene could go without anybody missing it? Which one is missing? Was anything said that had already been seen?
2. **As a voice, by ear, in Norwegian.** Which lines could only he have said, and which could anybody? Which do you hear as translated? Where is somebody funny because the writer wanted a joke there? Read them aloud in order, all of them: there are not many.
3. **As somebody who plays.** When did you want to go on, and when did you want to be let go? Did the levels have anything to do with it? What did you take for a part of the story that was none, and the other way about?

Then a fourth, who gets the three answers and the pictures and is asked to say **what the three are wrong about.**

Ask for the one thing each would change if they could change one. Their answers whole in `after.md`.

## 3. Mend the five that matter most

Out of 1 and 2, the five things that do most for the whole. Say which, and why those, before you build. Rather two that one notices than five that one does not. What may be done:

- **Where a thing stands, when it comes, how long it waits, what one sees,** what is in a level on the way between two talks. Something taken away is as good as something added, and mostly better.
- **A line that is not true in the game as it was built** may be put right: it speaks of something that is not there, or says what the picture has said.
- **A line that could be better** is not changed. It goes in a table for Lars, in his language: as it is, what two critics or more stumbled over, and two proposals. He has not read the third version yet, and the words are his.
- The long quiet after *Call*, the order of the levels, who knows what when: as they are. Write down what the critics say of them.

**If the analysis says that the whole holds and the levels between do not,** that is a finding, and the most useful one: then say which levels, and what the next three rounds should be. Do not begin on them.

## Not in this round

New scenes, new pages, new characters. The second telling past Langkaia. The president's text. Difficulty. The names, which are never said. How it is meant about the brother, which is never settled.

## Prove it

- **The tool goes through,** twice, once with each body, in both languages once. All the saves above.
- **Before and after for each of the five,** shown to two readers who have had what comes before it and are not told what was changed.
- **One critic more at the end,** new, who has the whole of it as it is after the mending, with the same questions as the first three. Set the two beside each other.
- All run files the same to the byte but where one of the five had to move one: then say which and why. Front page's 28 pictures identical. First script at most 200 bytes gzipped more, never over 58,500. Clocks level in the levels that were touched.
- `packages/maze` untouched, `packages/pixelkit` only as a viking-only opt-in. No image, font or audio files. Nothing personal, nobody real, no wording that says of any house whose it is.

## Records

ADRs from 0163 for what is decided anew. The analysis itself as `docs/games/story/whole.md`: short, in plain words, what holds and what does not, so that Lars can read it in five minutes, and under it the table of lines. It gives the story away, and says so at the top. HANDOVER.md, the handbook, lessons. `for-lars.md`: **one** question. Working notes in `apps/viking/tools/review/o159/`: `before.md`, `after.md`, `aspects.md`.

## If you cannot do all of it

The tool and the clock first, then the critics and `whole.md`. A true picture of the whole and nothing mended is a good round. Five mendings without it are not. Start nothing new when about half of what you can hold is used.

## Hand back

What holds and what does not, first, in ten lines. Then the five, and what a player notices of each; what the critics agreed on and what they quarrelled over; the lines for Lars; what broke on the way through one save; the clock's longest stretch and its shortest; what you departed from and why; what you found and did not mend; the numbers, what is not met first; what only a person can judge. Commit as you go, one cut a commit, so that each can be undone alone.
