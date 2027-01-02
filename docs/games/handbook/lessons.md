# Lessons

What went wrong or nearly did, and what to do differently. Earlier lessons are in
[`../HANDOVER.md`](../HANDOVER.md), "How the work was run".

## What the planner got wrong

- **"It can only help."** The planner told Lars a longer edge forgiveness "only ever helps",
  from reasoning, before measuring. The sloppy player found 31 runs in 1,920 that did worse
  (ADR 0048). *Do not promise an effect on play that has not been measured; say "should" and
  say how it will be checked.*
- **A colour test with a side effect nobody chose.** Order 18's rule that enemy bodies stand
  off every backdrop made every enemy pink, plum or orange, and for four rounds the planner
  treated "no brown passes the test" as a fact of nature. Lars saw it at once. *When a test
  forces an odd result, question the test and tell the person; an odd result that persists is
  a design decision being made by accident.* (It became the glamour, ADR 0050, which is
  better than what either started with.)
- **A page of the finished designs came late.** The planner published the study of three ways
  but no gallery of what was then built. When one was made, Lars found five things in an hour
  (rat tails, green wasps, the teddy boy, the shapeless kid and cart, the pink). *After any
  round that redraws things, publish the sheets. He comments on what he can see.*
- **Trusting a second-hand claim.** Lars's pasted advice said Shattered Pixel Dungeon outlines
  its enemies. It does not. The planner checked the art files before building on it. *Keep
  doing that: open the source.*
- **Guessing from process names.** A "WebExtensions" process made the planner suggest Lars had
  Firefox open. He does not use it. *Look at the parent process before saying whose it is.*
- **Reading "just take me out again"** as "remove Again". Still unconfirmed. *When a sentence
  can mean opposite things, build the cheaper one and ask in the same message, once.*

## What went wrong in the machinery

- **A scene that is stepped by hand says nothing about how often it is drawn** (order 160, found on the live site by the lead). When a card is up the page draws fifteen pictures a second (ADR 0072), and the feather was taken while the card counted as up: right in every strip, in the clocks and in the sitting, and choppy on every phone. Everything that looked at it stepped the game itself and never asked the page's own loop. *Whatever moves while a card, a page or the map is up: play it once through the page's own loop, with its frames counted.*
- **Show how it went, and not that he was there** (order 160). Footprints were made twice as large and still nobody said a word of them at a run. A hole in the snow in the shape of a bird, under the jump, and four of four told the whole of it, prints and all: he tried, and crashed. *A trace is the end of a story. Draw the end, and the beginning is found by itself.*
- **A better drawing can say less** (order 160). The nesting box with one round hole and one feather was the plainest of the three, and both readers saw a card with a black mark on it. With too much of him hanging out of the door they saw him. *What is to be recognised is who, not what: keep the part that looks like him.*
- **Ask what it is for, when it is only seen** (order 160). Four of four saw the raven on his mast during the plough, and all said "watching". Asked which way he looked and what he thought of it, two of two said that his mind was elsewhere. *A question without a hint says whether it is seen. Whether it is understood takes a second one, and it is to be told which of them was answered.*
- **What stands high is not there when the phone lies down** (order 160). The raven on the roof at the end of Gamle Oslo was right upright, and on its side the whole roof was over the picture's edge. It was found after the clocks and the suite, because the notes had to say what had not been looked at. And the limit first written for it, a view under 240 high, missed phones that are 241 to 251: ask whether the view lies down (`view.h > view.w`), as the rest of the game does. *Look at every new thing on its side before measuring, not after.*
- **Play the save, not the address** (order 159). Every scene had been looked at, at an address that puts one right before it. Played in one save, as it comes: whoever had the game before the story got none of it, whoever ran got to the killing without knowing who was killed, and whoever came back another day and pressed «Igjen» had no raven at all. None of it can be seen from an address. *Before a release that touches the story: `tools/sitting/sit.ts`, and not only as the one who reads.*
- **Ask a fourth what the three are wrong about** (order 159). Three critics who read well still believed the words more than the pictures. The fourth, with their answers and the same pictures, found a bow to two empty chairs, a call in five levels none of them had mentioned, and praise given because praise was asked for. *It costs one more question and is worth more than a fourth opinion.*
- **Give back, but do not move him** (order 159). Whoever had played ten levels was given the story's first page and set down in the first level, where the story begins. Two readers said it was as if the game had forgotten what had been won. Now he stands beside it, and goes in himself. *An offer leaves him where he can say no.*
- **Something at the edge of the picture needs a mark that says so** (order 159). A word moved in to the edge was noticed, and then given to the viking, who happened to be under it. *Three pixels that point outwards were needed, and not a bigger word.*
- **Let somebody play it, and not only look at it** (order 158). Four readers were shown five pictures of the answer at the flag, and four of four found it funny. The first who played it wrote "no answer; knowing why, that's a bit sad". They had run on, as most do, and the letters were drawn only while the raven was in the picture. *A moment that is the point of a round is played by one who does not stop for it.*
- **Let whoever goes be the one who does things** (order 158). Nobody can know on the first picture of two birds which of them will be gone, and readers guessed wrong. It was not mended with a mark on him. He is the one who moves the piece, who is lit, who speaks; the other looks. Then it is he one sees go. *A reader of a still cannot be asked what comes next. Ask after the whole row who it was.*
- **The first page must know nothing of the game** (order 158). It is to be there before the game is, so nothing in it may be something the game also needs, or it waits for the game's own files. It took its colours and its birds from the other pages, and no more. *List what it fetches, and when, from an empty browser; not its size, its order.*
- **A page under a page hears what the upper one says** (order 158). To get a phone to let sound through, a page sends a key event of its own. The card under it took that for an answer and opened the map. *When two things listen for keys at the same time, go through what each of them sends, and not only what the player does.*
- **Two tools on neighbouring ports are one tool** (order 158). The browser takes the port after the page's own, and two films started ten seconds apart on 5330 and 5331 wrecked each other, and left a browser behind. *Ten apart, and end your browser when your tool falls over.*
- **A tail beside the thumb is the player's own voice** (order 157). Somebody under the stage answers the raven. The balloon's tail ran down to the lower edge, beside the button that had just said *Call*, and six readers of six heard the player in it. The tail was moved and it was still the player. It took a place somebody could be in: a hole in the floor, and the board that lay over it. Then six of six heard somebody down there. *When a voice has no face, draw where it comes from before you move its tail.*
- **Show the picture before** (order 157). Readers who were shown an answer and not the call could not tell who answered whom, and two rounds of them were spent on that. *When you ask what a picture means, give them the one the player has just had.*
- **A longer silence is not a deeper one** (order 157). At six, seven, eight and ten seconds the readers gave it up at the same place, between the sixth and the ninth. What moved that place was that something happened in the first half. *Fill the first half of a silence before you shorten or lengthen it.*
- **Put a newcomer down near what you ask about** (order 157). The first one began Ekeberg a thousand pixels from its page and died on the way, and would have met the end without having seen what it answers. *Count the looks it takes to get there, and start at the flag before.*
- **See what an ordinary level fetches** (order 157). The page at the end has files of its own, and the first script had not grown by a byte. But its painters had been put in a file that every level with a talk reads, and that file brought another along: 15 kB for everybody, for a page most have not come to. No test counts it. *After a new file, open an ordinary level on main and on your branch, and compare the lists of what came.*
- **Look at the pictures between the pictures** (order 156, the review). Between two looks straight at one the raven showed his side for six steps, a tenth of a second, in the round's most important picture, and in Langkaia's first talk for six rounds. Every look had been looked at, and the in-between ones only in films made into sheets of one picture a second. It was found by chance, because a sheet's step and the track's step happened to be the same. *What lies between two drawings is a drawing. Let a test ask all of them the same question.*
- **A dead key can be the tool's** (order 156). Two newcomers pressed Enter on a card and nothing came of it. It was written down as the game's fault, and half of it was not: in a headless browser whose window has no focus a button does nothing for Enter, and it does nothing on an empty page either. The arrows were the game's fault. *Try it on a page with nothing else on it before you mend the game.*
- **A life lost is a sentence, not a place** (order 156). Two newcomers of two lost lives by the rafts, and it looked like a hard crossing. Their own words, heart by heart: two for impatience, five for a jump too short or too long, and one, the last, because a bundle that sinks lay against the raft and looked like its end. Only the last was unfair, and it needed a pencil and no rule. *Read what they thought they stood on.*
- **A blank button has to have said something first** (order 156). Both newcomers met the silence by the ship before they had seen a talk. One tapped at it, the other wrote "I'm starting to wonder if it's stuck". Two talks later both had seen *Next* stand on that button, and read its absence right: "no Next button yet. I'll give the raven a few seconds." *Nothing is a word only to whoever has heard the others.* (At the review it got three dots all the same: the one who had not seen *Next* yet has nothing to miss.)
- **Measure the pause by itself** (order 156). For two rounds a picture was known to cost 5 to 15 ms more for some seconds after a talk, and the canvases, the worker and the music were suspected. A level with no talk in it, where the viking only stood still as long, cost the same. When something is dear after something else, run the something else without what you suspect, before you take the suspects one by one.
- **Look at it on its side before you call it done** (order 156). Gamlebyen's first line was read by everybody upright, and sideways it went in behind the level's name after 0.8 seconds for whoever runs. The film had lain there for hours. A film nobody has looked at has shown nothing.
- **A silence still has to answer** (order 155, the review). Nothing was to happen for two seconds and a half, and no press was to shorten it. So a press got nothing at all, and two of three wrote that they were stuck. The silence was not too long: it had nobody in it who had noticed them. Now the raven looks at whoever presses, and back. *What may not be hurried can still show that it has heard.*
- **Ask before you mend** (order 155). Six readers were asked who says the word at Ekeberg before a line was drawn. All six gave it to the raven, and none to the wind, which was what the last round had thought was the trouble. The thin letters had never been the fault: there was no one they belonged to. A tail that goes out of the picture said it at once, to six of six. *Find out what they believe, and not only that they have not understood.*
- **The eye says whom he speaks to, and the balloon can lie about it** (order 155). In the first picture of the raven and the feather his bill was by it and his eye looked past it, and the balloon lay over the feather. Three of three: he speaks to the viking. *In a picture with two things in it, ask what the eye is on.*
- **Two films in one folder are one film** (order 155). The steps in the names were the same for both, and three readers were shown the wrong one and asked about the right one. Their answers were odd enough to be looked into. They need not have been. *A film gets an empty folder; look at the sheet before anybody else does.*
- **What stands on something somebody else has drawn stands on today's drawing** (order 155). In Vigelandsparken the raven sat on a statue's wig. The flag took the wig away and put the statue right, and he hung nine pixels up in nothing, or stood in its chest. The number was right for one of the two. *Look at a place before and after everything that changes it: the flag, the rune, the night.*
- **Where one must wait is not where one stands still** (order 155). The talk in Vigelandsparken was put by the broken span, since whoever plays has to stop there for the slab. So the map said. The newcomer had the Angry Boy behind them, and stood there with a shield up. Sixty columns on they sat down on a bench and wrote: "Waiting to see if the raven joins me." *Ask where somebody is at ease, not where they are held up.*
- **Five visits who nearly stopped** (order 155). By the ship, where all of the round was to happen, they said hello to the raven and went on. He waited for 40 steps and they stood for 20 to 40. Made shorter, they hung over the deck's edge; then the hops took too long; then the picture came nine steps before a press that was already on its way, and was shut by it. No film showed any of it, for whoever films knows that one is to stand. Their presses were in `looks.jsonl`, and could be played over in the rules and in the browser. *Before you say that they ran past, play their presses over, and ask each condition.*
- **Nobody has seen anything in the first two fifths of a second** (order 155). A press that comes then is not an answer to what has just come up.
- **Go and stand where the newcomer stood** (order 154, the review). Both had waited by a sign that showed its dots and said nothing. That was a small thing, and the lead went to look at it only because the level was live. Beside it was a larger one that neither had named: the whole picture dropped ninety pixels and came up again, in the second before the most important word in the game. Every film of the scene had been of one who runs. *A complaint is a place. Stand there for ten seconds and look at all of the picture, not at the thing complained of.*
- **Undo it before you say how it is undone** (order 154). The whole lane goes out with one word in `TALKS`, and that was written in two records before anybody had taken the word away. The level was right without it. Three tests were not, and the live site's build runs the tests: the one line would have stopped the deploy it was meant to save. *Take the line out, build, and run the tests that know of it.*
- **What lies on top lets go a moment before it is gone** (order 154). The page over the level fades for a third of a second, and takes no touch while it does, so that he can walk at once. A thumb that tapped once too often tapped the street, and he walked to where it fell. It was so on Ekeberg too, and every try there had been made with keys. *Try the last press of a row twice, with the finger.*
- **A reader looks; a player glances** (order 154). The feather in the lane's large picture was mended till three of three readers said feather. The newcomer, who saw it on the way to something else, wrote "walking with his sword". It was straight, pointed and bright along one edge. Bent, broad and blunt it is a feather to both. *Ask what somebody calls it who was not asked about it.*
- **The proved way is proved for every other time** (order 154, and 153 before it). The tools' route through Gamle Oslo waits for a fox, and the first time there is none: it stands by the gravestone for ever. On Ekeberg it was a magpie. *What a level is the one time is walked by hand, or by a route of its own. A count made with the other one stops halfway and says nothing of it.*
- **Look for the word before you take it** (order 154). `?debug&feather` was to show the feather in his belt. It had been the second jump since order 2. Nothing failed: whoever asked for the one got both.
- **Count what an ordinary visit fetches, and not only the new one** (order 154). The page over the level had come to lie behind the file with the inks, which every talk reads, so the fire in Nordmarka fetched it too. Four kilobytes, and no test that minds. *List the files by name on the new build and the old one, at a place that has nothing to do with the round.*
- **Let the newcomers hear the question before you ask them about the answer** (order 153, the review). Neither of two understood that the word in the sky was an answer. Both had begun at the fire in Nordmarka, and what the brother is to answer is said at Slottet, four levels earlier. *Begin where the thing is set up, not where it is convenient; what somebody did not understand is otherwise the test's doing.*
- **A test must first see happen what it is about** (order 153). A test that whoever dashes out on Ekeberg is called in time was green at once, and in the count it printed there was not one dash: the field was called something else, and he had not been given the ski pole. With the dash in it, it failed. *Before a test says that it goes well, let it say that it happened: `expect(dashed).toBeGreaterThan(20)`.*
- **Go every way he can go, not only run and stand** (order 153). The order named the runner and the stander, both were filmed, and both were right. Whoever dashed came to the chair before Loki had gone, and was neither called nor answered: the whole scene was one picture for them. A count of how long the chair is seen, made for another reason, showed it. *Run, hop, dash, dash and hop, stop: eight ways in one loop take a second in the rules.*
- **Somebody who has seen the story reads a thing by the story** (order 153). The first newcomer, who had just seen the raven die, took the feather on the boards for his body, and liked that it still lay there. It was as long as he is, and had his light round it. Drawn small, it was "a small dark thing" to three who saw only the deck, and a feather to two of three who had seen the ravens first. *Show a thing to somebody who comes from where the player comes from.*
- **Film the phone, not the canvas** (order 153). The right word was drawn high in the sky and looked well in every film. In the page the bar lay over half of it.
- **An address one can stand at is one where he is still standing** (order 153). Twenty seconds in the rules cost no heart at x=3180, and that was the check. The wind had carried him off the wall and down on the other side. *Ask where he is afterwards, too.*
- **What strangers complain of again and again is a fault till it is shown not to be** (order 152, the review). Newcomers wrote in three rounds that the helmet with the lives filled the screen after a level. It was noted each time as "seen in stepped pages only". It was in the game: the page's steps begin again with every scene, and what remembers *when* something happened in the last one is then in the future. *Look at their picture first; five minutes with it gave the line of code.*
- **Put the question where the answer is read** (order 152, the review). The wrong word stood by the loudspeaker, up in the picture, and the reply under the street between two faces. Two newcomers and two readers did not put them together (one of them guessed it). As the first line of the same talk the next reader did, and with a horn drawn beside it the one after had all of it.
- **Play a newcomer's own presses again** (order 152). One came through the station and wrote that nothing had answered there. Their holds and steps are in `looks.jsonl`; put back into the page (`game().tick()`, the same keys), with the raven asked what he does at each step, they showed in three minutes what no film along the route had: the word came as they rode off on the train and was gone again before their next picture, the ledge where one waits was six pixels too far from him, and at the rune he had flown off before he could say it. A test had said that he would say it there. It had not taken a single step after the rune. *When a newcomer misses something, find out what it did while they missed it, and whether they had a picture of it at all.* They look every ninety steps or so, and hear nothing: what stands for 78 steps can fall between two pictures, and did for both newcomers. Such a thing must be tried in another way.
- **He who turns back must be seen to turn** (order 152). At the station the raven stops in the air and goes back to the flag. Two who were shown it in stills and told nothing took it that he flew on, after a rat; two more saw him come back and thought something had been done, since the flag's tick hung beside him. Now he turns round in the air before he goes, his head is down when he sits, and the tick waits. *What reverses needs a picture of the turning itself, and nothing beside it that says "well done".*
- **A trap-finder without the level's own tools finds the rest of the level** (order 152). The draft of `ways.ts` had a guide without the ski pole, on another route than the run files'. It stopped halfway in six levels, and everything beyond was told as holes nobody gets out of. *First ask how far the guide comes. Only then believe what it says about places.*
- **A record is written from the log** (order 152). A draft of ADR 0141 said that the silence by the fire had been looked at with one, two and four seconds. Only one length was ever built; the rest had been meant and then remembered as done. *Before a number or a "we tried" goes into a record, find the run it came from. What was not run is written as not run.*
- **At eleven pixels a thing is what usually lies there** (order 151). A bottle cap on a chair's seat was drawn seven ways and shown to eleven readers who had not been told. As large as his hat it was a hat, round it was a cushion, shaded an orb, and with a star on it a prize they would jump for. Nobody said bottle cap. *What cannot be recognised by itself is not mended by drawing it larger. Let it be small, let it be the same every time, and let the story say what it is.*
- **What happens once must happen in the picture** (order 151). The raven shook his head at a stomped crow, once a level, as ordered; in the first film he did it a hand's breadth outside the screen, and that was that. All the tests were green, for the rules know no screen. *Whatever is spent when it is shown asks first whether it is seen.*
- **Read the record before you make a rule better** (order 151). A sign spoke to somebody a banner carried past, that looked like a fault, and it was mended in an hour. ADR 0138 says in so many words that it shall. *When something old stands in the way, look for who wrote it down before you take it away.*
- **A bird with nothing under him is flying** (order 151). A newcomer had the raven and the mark in the wall before him in five pictures and wrote "a raven flapping by the wall". There was a stone under him, in the wall's own colour, under the wall's own light, and nobody saw it. Three of his other places had nothing at all: the numbers said a hood, a merlon, and were some pixels off. With a stone that can be seen the next reader said "perched, watching the mark". *Look at every place somebody stands, six times as large, before you ask why nobody understands what he does there.*
- **Drop somebody without a plan into every hole** (order 151, the review). Under Karl Johan there was a chamber whose only ledge had the street right over it. Every proved run goes past it, and so did every test; it was there for as long as the level. Two in three who fell in and jumped about were there yet after twenty seconds, and one newcomer thought that Jump had stopped working. *The proved way says that one can get through. It does not say that one can get out.*
- **Open the address again on the last day** (order 151). At Slottet the address set him on a drum, he flew over the flag, and the raven sat beside him and said nothing. The first time I had looked at the picture and not at what was missing in it. *Ask the game what it is doing at every address you give Lars, step by step, and not only whether it looks right.*
- **An implementer emptied the lead's scratchpad** (order 150). It had put two files of its own in the session's scratchpad under `/tmp`, took the folder for its own, and cleared all of it at the end, with the listing and the deleting in one command. Hundreds of the lead's notes and scripts from many rounds were gone, for `/tmp` is memory. What was typed can be found again in the lead's transcript; what was made cannot. *A helper's scratchpad is the lead's. Take away what you made, by its name, and look at the list before the delete and not beside it. What the lead wants to keep goes under `~/.cache`.*
- **A moment is judged on a film that begins where the player begins** (order 150). The raven listens for a second and a half after his call, and nothing else may move in it. A film that began by the flag showed exactly that. In the first film from the level's first step a pink boa swam through the sky the whole time: it hangs on that lamp only when Loki has been there, and he had not in the short film. *Shoot the short one to work by, and the long one before you say it is done.*
- **Ask the newcomer afterwards, in the same head** (order 150). Told beforehand that they would be asked who the bird is, all four would have looked for a bird. `claude -p --session-id <id>` for the play and `--resume <id>` for the questions; its folder under `~/.claude/projects` is taken away afterwards. *The two on the old build asked which bird was meant, and that was the answer.*
- **A tool that is left waiting looks like a slow player** (order 150). The first newcomer walked in at the door of Runesmia, which leads out of the game, and sat there two minutes a press. *Tell the player which doors end the session, or take them away.*
- **What closes a talk is an answer** (order 150). Left with a step to the right, the raven began again from the first line two thirds of a second later, in the same place, to somebody who had just walked away from him. No test asked, for each half was right. *Try the thing twice in a row, as somebody would who does not want it.*
- **Numbers that are the same to the last digit may mean that nobody was there** (order 149). The careless player lost exactly as many hearts to the plough with its new bank as without. That was not fairness: it waits up on the terrace, where no bank ever comes. *When a new danger costs nothing at all, count how often it was met before you write that it is fair, and send somebody down into the street.*
- **The place is dearer than the creature** (order 149). All seven guards at Akershus with the same new habit cost half a heart a run at two steps' slip, and most of it was one guard under a climb, where whoever misses it lands (7 hits became 42). The three that stand elsewhere cost next to nothing. *Give a habit to one enemy in one place, look at who lands there, and then to the next.*
- **Two small things at once are one large** (order 149). The gull cried while the rat was at his feet, and that pair took 44 hits in 120 runs; alone each took a few. The rule became the gull's: not while something else is near him.
- **A file's name decides what it is fetched with** (order 149). A file of the troll's called `nordmarkaSpruce.ts` matched no rule in `vite.config.ts`, fell into the first script, and made a ring of files that waited for one another: the page never got ready, and every test was green. *After adding a file under `levels/`, build, look at the first script's size and open the page.*
- **White is not white at night** (order 149). The snow on the plough's blade was drawn in the snow's own colours and came out as wet concrete under the night's tint. What is to be pale after dusk has to give light itself (`light(…, "soft", …)`).
- **The finest drawing of a word may say another word** (order 147). NEI was drawn with the sky's bands running in rings round each letter. It was the best picture of the page, and three readers of three read "VEI" or "WEI", for the rings drew a V down every stem. Nobody who knows the text can see that. *Show a drawn word alone, to somebody who does not know it, and ask only: what does it say?*
- **A serious picture can be funny by accident** (order 147). The dead bird lay on his back with his feet in the air, as dead birds do in comics, and one reader called it "sad and funny at once". The first six readers were only asked where they smiled, and nobody smiled after the hand. Asked straight out what *seemed to want to be funny*, six of six named the bow. *Where nothing may be funny, ask that, and ask it the first time.*
- **Readers on this machine are not strangers** (order 147). A fresh agent is given this repository's instructions, and several guessed at Norse ravens by name before they had seen a word. What they misread can still be trusted; what they understood, less.
- **A picture that lies on nothing has holes** (order 147). A row between two things that no painter took was left empty on two screens of four, and no eye had seen it. *Count the pixels nobody painted, on more screens than the one you draw for.*
- **A test that goes by the clock fails when the machine is busy** (order 146's review). The review ran the suite in one process beside three browsers for the first time, and two tests failed that had nothing to do with the round: one had a limit of 60 seconds and took 76, one gave the game a millisecond of real time a frame to paint in. Looking further, nine tests had no limit of their own, so
  they had the five seconds the deploy gives, and one of them had taken 6.3. A test that takes over two seconds gets a limit of its own; a test of something that goes by `performance.now` gets a clock of its own.
- **An address is a place where somebody stands still** (order 146's review). A link that says "look one second" stood him where something throws, and he lost two hearts of three while whoever opened it was looking. Before an address goes to Lars, let him stand there for twenty seconds in the rules alone (`newPlay`, `placeBody`, `stepPlay` with no key held) and count the hits.
- **A test that asks the drawing where to look finds nothing when the drawing is gone** (order 146): the test that he can see what he stands on took its list of tops from the function that draws the edge. With the edge planted away the list was empty, and it passed. *Take the list from the map, count
  what was looked at and hold the count, and plant the fault before you trust the test.*
- **What is laid late takes away what was drawn early** (order 146): the new edge was measured in the pieces it was painted in and stood out by 60. In the page the falling light and the night's tint lay over it, and half was gone. *Measure in the finished picture, by every hour.*
- **Darker is not deeper** (order 146): Slottet's pit was taken for a street, so it was made darker, and two of two strangers still stood on it. It had a straight line at the street's height. *A shape says "floor", not a shade.*
- **A script that loses its step goes on to the next** (order 146): a script was running the suites and then the clocks. Its running step was stopped by its pid, and the clocks began on their own and ran for half an hour beside everything else, and served another build on the port a picture was taken from. *Stop the script first and
  then what it started, and look at what is left. And ask the page which build it is (`curl … | grep index-`) each time: it was that question that found it. And a script that must be alone takes a lock: the same evening it was started twice, five seconds apart.*
- **Taking an outline off takes its kept picture off too** (order 146): `outlined` paints a thing once and copies it after. Slottet's children lost their outline and were painted in fifty rectangles each, every frame, for up to two milliseconds. *A figure without an outline is drawn with `stamp`.*
- **To find what a frame costs, switch it off while the page runs** (order 146): the clocks over whole levels said "half a millisecond dearer" and could not say where, for two runs of one build differ by as much. A throwaway build with a switch for each new thing, he standing still, the switches turned from frame to frame, tells
  0.05 ms apart in two minutes. *The first guess, the slopes' arithmetic, was a hundredth of a millisecond. Measure before you mend.*
- **The measure is a tool, not a judge** (order 146): it was refined after the drawing was made, because it gave the dark line of the edge nothing. That is a temptation, so both ways of counting are written down, and the eye was asked on new places before the new numbers were read.
- **A bench is not the game** (order 145): three cuts were proved on a bench with the same canvases and the same sizes, and none of them was worth anything in the game. A veil that cost a third as much there cost as much as before, for there was always something at both ends of the view. A sky that was six times cheaper saved 0.3 ms of 27. And only the box that was drawn on was wiped, and the frame got *dearer*, by 1.4 ms on the canvas of the words alone. The bench had said it would be cheaper. The bench's canvases had never been shown; a canvas on the screen is held as it was shown, and a wipe of a part of it must copy it all first, where a wipe of the whole just throws it away. (That is the likeliest reason, not one read in the browser's source.) *A bench that lacks what the real thing has measures something else. Time the game before the cut is counted.*
- **What is dear may be what nobody complained of** (order 145): the order asked what the dressing cost, and the answer was almost nothing in all. The dear things were older: a haze over empty canvas, a thousand pieces drawn beside the view, 136 children on parade along the whole of Slottet. *Measure the whole frame by drawer before you look at what is new in it.*
- **A tool that counts must not change what it counts** (order 145): the tool that names what is made in a frame reads every `Map.set`. Taught to look inside a shelf's entries, it put the inside back in place of the entry, and the game painted 150 canvases in every frame. It looked like a leak in the game. *When a measure is suddenly forty times worse, suspect the last thing you touched, also when that is the measure.*
- **Time it the other way up too** (order 145): a cut that paid upright took back more than half of what it gave on its side, where the view is nearly twice as wide and the hills are drawn all across it. The mean of the whole frame hid it; the frame by drawer showed one drawer dearer in fifteen levels of seventeen. *A cut has a price: look for the drawer that got dearer, not only for the sum that fell.*
- **A stand-in has only what somebody asked of it** (order 145): the pictures were the same, 58 of 58, and ten tests fell, because the tests' canvas gives no gradient where a second canvas asks for one. *The suite before the long measures, not after.*
- **A thing's clock may be the only thing that has to change** (order 144): the rides in Rådhuset were to wait for him, and the first thought was a state for each of them, with its own drawing, its own warning and its own sound. But everything in the game asks where a thing is by its step and its `offset`. A ride whose `offset` goes down by one each step stands still, and everybody who asks gets a true answer. *Before you make a rule beside the rules, look for the number they all read.*
- **A route timed for waiting is late when nobody waits** (order 144): in the first version of the trial the careless player lost nearly twice as many hearts, and it looked as if the rides that wait were dangerous. They were not. The old route walks to the very edge of each bell, because there was a second to do it in, and the careless one now fell off that edge. *When a measure gets worse after a change of time, ask first whether the measuring stick is timed for the old one.*
- **Frozen is not kept** (order 144): "a jump keeps the ferry's speed" was at first the speed at take-off. Then the ferry stops at the quay while he is in the air, and he flies on without her. He has to go *with* what he left for as long as he is over it.
- **A drawing that stands in for another must not ask for it by name** (order 144): the trial's rides called `RADHUSET.art.carrier`, and the page lays the trial over the level, so the picture called itself until the stack was full. All tests were green, for no test laid it over as the page does. One does now.
- **An order may ask for what is done** (order 144): the test that failed near a whole minute had been given its clock in order 124. *Run the test before mending it.*
- **A test that passes alone may fail in company** (order 143's review): the slinger's test read which pose he was in from the drawing's name, and passed nine times in the builder's runs. A pose is made once and keeps the name of whoever drew it first, and in the review another test file had gone through every enemy's drawings before it, under other names. The deploy runs all the files in one process, and could have stopped there, with nothing wrong in the game. *What is kept between files (`poseFrame`, `made`, `posed`) belongs to all of them: ask for what every name has in common, and run a new test once after the files it shares things with, with `./` before each path so that the order is yours.*
- **Thirty small copies are dearer than one large one** (order 143): the fair cost a frame 1.5 ms, and no single thing in it was dear. It was fifteen pieces of a gate, twenty-one balls of candyfloss, a sky in three layers, laid anew every frame though nothing in them had moved. Laid together once and copied it was half, and forty-eight pictures of the route were the same to the pixel. *What stands still is one picture. Leave each part out in turn and time the rest: that shows where the time goes sooner than counting pixels.*
- **A measure that got better may be a picture that got worse** (order 143): an edge with a lit ride behind it was hard to see, and a narrow dark seam beside each such edge brought the count of poor edges far under main's. One of the edges is a wall that rises behind him, and before it had risen the seam stood there alone, two black posts in the air. No number said so. *After a mend that a number asked for, look at the place itself, also a second before and after.*
- **A switch that does nothing says nothing** (order 143): I took eighteen pictures "with reduced motion" with `&still`, which is no switch at all, and was about to approve them. In them the big wheel had turned. It is `&reduced`. *Before you believe a picture taken with a switch, find one thing in it that must be different from the picture without.*
- **A lamp under a tint is a grey dot** (order 143): the layers behind are painted by day and tinted for the night, so everything Loki lit was dark. *What is to shine by night is laid on after the tint, and then it has to shade its own unlit parts, for the hour the player has chosen and not only for the one you look at.*
- **A drawing may not take a warning back** (order 143): the archers draw their bow by the clock, also at one they cannot shoot at. The first thought was to let the bow rest then. But he can step back out of the blind spot while it is drawn, and the arrow comes. *The joke belongs in the steps where the rules do nothing.*
- **A thing in the way is moved, not taken away** (order 142's review): the lead took a tower block off the stage because it hid half of a pair of sunglasses, and looked at the picture only. It was the one block at its depth just there, and the count of a level's depths (`alive/speeds.test.ts`) fell. That cost a whole review run. *After any change to a layer, also a small one, run the tests that count over the layers before the long run.*
- **Draw what it becomes first** (order 142): the boot, the hand and the shades were each drawn after the lorry, the digger and the drums they turn into, and laid over them. The other way round one gets a fine boot and a lorry nobody believes in. *A thing that turns into another has the other's shape from the start; lay the two over one another before either is finished.*
- **Stripes that move are a flicker** (order 142): nothing in the statue blinked, and a robe that fell, a crown that lost its spikes and a head that was let down were all over the limit on a desktop. Each pleat, rod and leaf that passes a pixel turns it on and off. Slower made it worse, for then more of them passed in the second. *Bring the tones nearer each other and let it fall quicker; a jolt as it lands is the first thing to take out.*
- **What hangs in the air belongs to a floor** (order 142): the near layer climbs a little with him, so every part stood nineteen pixels over the floor it was drawn for, and the hand for the next floor hung in the sky over the quay. *In a level that climbs, look at each thing also from the floor below.*
- **A list of the ten worst is not the list** (order 142): `tools/motion.ts` prints ten of each kind, and the statue's own falls filled them all. In the whole list (`--out=`), laid against main's, stood what was wrong: four men who came out of nothing, and a hand that shook. *Compare the `--out` files of the two builds, and look up every line that is new.*
- **Two roundings that step in different frames tremble** (order 142): the camera and the climb are each rounded, so a thing reckoned from both went a pixel to and fro as the camera came to rest, and two where the sum was made larger. *Reckon from `camYf` and the climb unrounded, and round once, last.*
- **A box said by hand is too large and too small** (order 142): each part said how much room its layer's pass should cover for it. Most of the time it was twice or three times what stood there, and the tips of the crown and two cables were outside it and were cut, which nobody had seen in the pictures. *Let the drawing note what it covers; and when a picture should be the same to the pixel, compare it and look at every one that is not.*
- **The light that was there lies on your thing too** (order 142): the evening's warm wash ended in a straight row under his feet, and on the pale sky it could hardly be seen. The wreath round the sun is dark green, and it was cut in two. *When something dark is set out in the open, look at it at full size for a straight line, and ask which of the old lights drew it.*
- **Half a pixel flickers like a siren** (order 141): the swan boat, which hardly moves, was suddenly the worst thing in the flash test, forty times what it had been. It had been moved a little to the side, and its place had come out as a half. *What stands on a layer that glides stands on a whole pixel of its own.*
- **What comes to help looks like what comes to hurt** (order 141): birds that take Loki's things off were the whole idea, in the one level where birds bite. Before the first was drawn there was a list of what this lake warns with: a glint, a ring, a tremble, a white neck, something that comes toward him. None of it is in the ballet. *Write down a level's own words for danger before you
  dress it up.*
- **A bird that is suddenly there did nothing** (order 141): on the sheet, a picture every ten steps, the flock lifted the sunrise and all was well. The list of what pops up in a single step had two geese and seven birds on it, in the middle of the sky. They had to be on their way before the ring was there. *Who does something must be seen to come; look at the step they first appear in.*
- **The stage was full of trees** (order 141): he bowed for the last time behind a house, and the two grebes rose behind a fence. The level had filled itself with near things in earlier rounds, each of them good. *When something is to be looked at for long, first ask what stands before it, and take that away.*
- **Look for the second cause before you repaint** (order 141): at Midtstuen the snow met the slope in a straight line. The snow's own colour was blended, and the line stayed; the dark over it had two colours too, one for ground that goes down to the map's foot and one for a slope drawn by its level. *Switch off the light and the dark, and see which of them draws the line.*
- **What will not go lighter is dimmed by somebody else** (order 140): the longship's gunwale was painted three tones paler, and the next picture was the same as the last. The hall's dusk is laid over all that hangs on its walls, and the hull hangs there. Reading ten pixels of the picture, before and after, told it in a minute. *When a mend does not show, find out what is
  drawn after it before you paint it once more.*
- **The number was about the colour, and the fault was the shape** (order 140): the list said that Nabolaget's chimney was hard to see. It was: it was also half as wide as the place he can land on, and it stopped four pixels over its own roof. *Look at each place on a list large, with the box of what bears him beside it. A list says where, seldom what.*
- **A wheel is as wide as what sticks out of it** (order 140): the ball turned as fast as its bare snow would, with a hot tub on it, and the tub went by fourteen times a second on a large screen. It rolls as wide as its things now, slower, and one sees what it has. *What turns is asked of the flash test before it is polished.*
- **The camera shakes in the measure too** (order 140): the first count of how the ball flickers was mostly the half pixel between a camera that glides and a drawing on whole pixels, which everything in the game has. *Hold a thing still and let it do the one thing you ask about.*
- **The proved route never lets go of the stick** (order 140): on its walk every picture of the ball was whole. The sledge stops by itself, and whoever lets go there saw a quarter of the last joke outside the picture. It was found by opening the address written for Lars, with nobody at the keys. *Open the addresses before the long measures, and stand still in them.*
- **The clock says how much, never where** (order 140): the round cost 1.0 to 1.3 ms a frame, over its limit. The first mend went where the time was thought to go, and the clock did not move. Then a build in which each part can be switched off while it runs, on against off at the same step, with one that switches off nothing to show the clock's own error: half of it
  was a hill nobody had thought of, a rectangle for every two columns. *Switch the parts off one by one before you mend. And what a canvas is told costs more than what it holds.*
- **What flies hides what it uncovers** (order 139): at each flag in Vigelandsparken the hair flew off and the people under it were to be seen in half a second. In the first film they could not be seen at all: the hair flew straight up, or fell, over their
  own faces, for as long as a runner had them in view. *Film what comes off by the runner's own camera, and ask when the last pixel of it is clear of what it was on. If that is later than the tenth step, throw it another way.*
- **A gift behind him is no gift** (order 139): three of the park's nine gifts stood beside their flag, and were gone from an upright screen twenty steps later. The one at the second flag was moved two hundred pixels on, past the drums, where the ring comes to it as he leaps the gap. It went from the weakest to the best. *Put what a flag gives
  back where he will be a second later, not where he is.*
- **What is good once is a hedge twelve times** (order 139): each group on the Monolith's plateau was funny with its hair on. All twelve at once were a band of his pink as high as the two who throw from their pillars. *Before you repeat a thing, look at the row, with what is dangerous in the same picture.*
- **A check split into parts is not the same check** (order 145's deploy, 29 December): the lead's review ran the viking suite in fifteen groups to save time, all 1,444 passed, and the deploy stopped on the first go at one of them. The words' test walks through everything the page's modules hand out, and in one process an earlier file had left kept drawings on a shelf, one of which is painted when it is first looked at. Nothing was wrong in the game, and nothing was published. *The groups are for speed while building; before a merge the whole suite runs once in one process, as the deploy runs it. And a test that walks through everything must not look inside what is painted (`Shelf`).*
- **Tests share one process, and what one leaves behind the next one finds** (order 139): `dressed.test.ts` passed alone and failed after another file had left the viking standing in the park. The next hour the park's own new test left the view 4,400 px wide, and Langkaia's quay failed, a level nobody had touched. *A new test file puts back what it sets (`view`, what a level remembers) in `afterAll`. Run the whole suite once before the long measures, not after; and when a test fails in a level you have not touched, look first at your own.*
- **A thing behind him may look like a wall before him** (order 139): a plinth of the plateau's own stone stood on a step he runs down, and in a still picture it was one step more. The numbers liked it. It is a table on two legs now, and one sees through it. *Ask of every large thing behind the lane: would I jump?*
- **A checker's window is not the player's eye** (order 139): one coin on the bridge fell half a unit under the limit, and three mends did not lift it. The pixels round it were the same in both pictures. The tool looks farther out than that, up to where a statue had been. *When a mend does not bite, lay the two pictures beside one another, large, before the next.*
- **A picture can only show what is wrong when nothing moves** (order 138): on a phone held upright the hills, the sun and whole towns jumped when he did, for sixty orders, in eleven levels. Every round took pictures, hundreds of them, and the
  tool that takes them puts the camera on him at once, also in mid jump: it hid the fault every time. *What moves is measured as it moves: play the whole game frame by frame with the page's own camera, and list what does what it should not
  (`tools/motion.ts`).*
- **A thing put right may show the next one** (order 138): when the hills no longer hopped, one could see that they shivered. When they no longer shivered, that the moon hopped. *After each mend, run the whole list again, not only the line one mended.*
- **The camera was not the one that jerked** (order 138): its ease is as smooth as an ease is. It was told to go somewhere that jumped: a level's floor by columns, a threat that was there from one step to the next. *Look at what a smooth thing is given,
  before making it smoother.*
- **A test can make the others slow** (order 138): the new one took fifteen seconds, and the suite seventy-five more. It drew every level and kept what a page keeps, and every file after it in the same thread took up to twice its time. *Time the
  whole suite, file by file against main's (`--reporter=junit`), and give a test that draws much a worker of its own.*
- **A half-second's softness must be asked of the promises** (order 138): the first easing of the view had a crow at Vigelandsparken seen two steps too late for the promise that what can reach him is seen a second before. The frame walk said so in a minute.
  *Ease away from a threat, or toward it at once and slowly after; and let the walk decide the number.*
- **A lamp in the dark is asked pixel by pixel, not by eye** (order 137): thirty night-lights in a level whose whole idea is that he sees only what his own lamp shows. A test lays every pixel of them, mist too, against everything he looks for, and says
  which lamp lies on which coin. The same test at Bygdøy found the corner of a picture frame over a rope of the Oseberg ship, that nobody had seen in a picture. *What must never touch gets a test that lays the one on the other, and it first counts that
  there is something there: its first run had found an empty ship.*
- **Lay a sketch on the game's own picture** (order 137): seven pieces were drawn, laid on photographs of the level and judged at eight moments each in seconds, before the first build. Three of them moved, and one was drawn anew. *Look before you build;
  the browser is for what moves.*
- **A test puts back what it changes** (order 137): two new tests left the view five thousand pixels wide, and a test of Loki's ring, that ran after them, failed in the whole suite and passed alone. *Green alone is not green: the whole suite, before the
  last measures and not after them.*
- **Look at what comes after the flag, not only at the flag** (order 137): behind the prow the shield's card came over the portrait before it had moved, and when it lifted he was out of the hall. All tests were green, and the pictures at the flag were
  good. *For each thing that is told, follow the run until it is over, card and all.*
- **What stands still in a picture may leap in the game** (order 137): the moon over the forest jumped a hundred pixels each time he did, and had for weeks. Every picture of it was taken with his feet on the ground. *Take one of each new sky in mid jump.*
- **Lines of colour are not light** (order 136): the first northern lights were drawn as strands in six tones, and they were noodles. Added up as light, given a glow, and only then cut into tones, the same strands were a sky.
  *Draw what the thing is made of, and make pixels of it last.*
- **What hangs behind everything changes what everything is seen against** (order 136): a far ridge set lower to free his grin came to stand behind the coins over the roofs, and bushes put in to hide trunks that hung in the air were
  as dark as the coins before them. Neither was seen in a picture; the walk along the route said it. *Measure with and without, thing by thing, and ask which crossed the line, not how the mean moved.*
- **Ask for the hour nobody thinks of** (order 136): by day the head is not hung, and the roofs were pink from it all the same. *A light needs its lamp: ask the thing that shines, not the level.*
- **A count of nought may be a counter that sees nothing** (order 135): the tool that looked for white plates took clouds and snow for words in four levels. Its filter was made tighter, and then it found no words at all and reported that
  nothing was covered, which was the answer everybody hoped for. *Print how much was seen beside how much was wrong, and let the page say where its things are (`__game.words()`).*
- **What he needs next is more than what is near him** (order 135): words that kept off him, enemies and coins still hid the ledge he was falling towards. The rule had to know a jump's reach and a fall's. *Ask where he will be in a second,
  not where he is.*
- **To wait and see is not calmer** (order 135): letting the words wait half a second before moving gave fewer moves and more blinking. *Count the times a thing changes, not only the one kind of change that looks bad.*
- **A picture in an order can break the order's own rule** (order 134): "he jumps, one rings" on a chairlift that leaves the ground at another speed than his. Four in ten of those jumps end in the gully, and the same order said it must
  never lure him into harm. Nobody saw it until 599 jumps were played. *Before drawing something he is to jump at, play the jump from there at every moment, and ask the lead the same day if the rule and the picture do not agree.*
- **A rule in tiles can leave no room at all** (order 134): two tiles from every coin sounded modest, and there are coins all along every ride but one. *Lay a distance rule over the map before writing it into an order.*
- **"Under the effects" has to be measured as short sounds are heard** (order 134): by the ear of the one who made them the first bells were lovely, and by the loudest twentieth of a second they were five to eight decibels over a coin. *Set a
  new sound beside the coin and the stomp with `shortLoudness` before listening to it with music.*
- **A string is a thing** (order 134): the bells kept their distance from the coins, and it was the cord they hung from, and the knot at a ledge's corner, that made a coin and a ledge harder to see. *Measure the whole of what is hung up.*

- **An idea is cheaper than a set of props** (order 133): six pieces for Akerselva came out of one sentence (the mills made cloth, so he has them make a gown), and each told the next what it had to be. The levels before
  took a new joke for every flag. *Before the pictures of a level's pieces, write its one sentence. If the sentence would do for another level, it is not found yet.*
- **The dark line round a thing is what flashes** (order 133): the bolt, the falling cuts of cloth and the corset were all over ADR 0098's limit, and softer cloth alone did not mend it. Without the dark line, and with stripes a
  tenth in luminance from what they lie on, they are at a third of it. *What moves is drawn without its outline.*
- **What you hang up hides what he reads, also where it is plain again** (order 133): the chimneys' brick, long after the gown was gone, took eight looks at a ledge or a coin under 25. *Measure the contrast of what stays, not
  only of what is his.*
- **A camera that is drawn seldom is not where the player's is** (order 133): the contrast measure stepped the game 24 steps for each picture, and the camera eases a little for each *picture*, so it trailed far behind him. It
  blamed pieces he never sees at that place, and missed a ledge he does. *A measure of what he sees draws every second step, and only looks every 24th.*
- **A letter in a drawing can mean more than its colour** (order 132): the new heads had a white eye, and by day they were better than the old ones. After dark they were blind: `e` is not only a pale colour, it is the
  pixel that shines, and the commonest neon in a drawing is what it glows in. No test failed. A strip from Gamlebyen at night showed it. *Before drawing a thing again, search for what else reads its letters, and look at it after dark.*
- **Look at the joke from where he stands** (order 132): the first starts were all drawn facing ahead, and at the first meeting he was often behind. The pigeon was startled by nobody. *List what is really
  shown along the routes (what, when, which side) before polishing any drawing.*
- **A head of five pixels does not turn** (order 132): the pigeon's own head, turned, was the same blob. It had to be a third larger, its shades off, and laid over its back, before it could be read at a phone's size.
  *Change the outline first; the eye is the second thing seen.*
- **A thing behind a sunlit wall is bleached with it** (order 131): Loki came out pale on the palace, for the light lies on the wall after everything on its layer is drawn. Turning his colours up
  would have been wrong by night. He is drawn after the light instead (`late`). *When a colour comes out wrong, find what is drawn after it before touching the colour.*
- **A joke has a stopwatch** (order 131): at a run a piece is out of the picture 60 to 90 steps after the flag, and several of the first drawings told theirs after that. *Take the strip from a runner's camera first,
  write down the step it leaves the picture, and put the point of the joke at half of that.*
- **A rule nobody measures is not held** (order 131): "no flashing" stood in orders 129 and 131, and no test looked at the pieces. Measured late, the dome, the dancers and the hat were over it at desktop size, and
  the hat on a phone; and so were two of order 129's, live for a round. The first cure went for the stitches and the scarf, and it was the shades. *Measure a rule when the first piece is drawn, and map where it breaks before curing it.*
- **The same words are two lines on one phone and three on another** (order 131): the washing line first hung just over the sign's two lines at 196 art px, and on a 360-wide Android there are three. It went up over the roofs.
  *Place against the narrowest phone and the longer language, not the picture in front of you.*
- **A far piece has no ground under it when the lane falls away** (order 131): posts on the near layer stood in the air over Holmenkollen's gully when seen from the flag before theirs. The spruces there do the
  same, and nobody minds a spruce. *Look at a piece from the flag before it as well.*
- **A walk measures what it was told to** (order 130): every number said he saw as far ahead as today, and the first look at the finished sheet showed Loki's board cut off at Langkaia's start. The walk left the
  start out, and a far layer moves less than the lane. *Look at the pictures the order names before the long run of checks, not after it, and give what you find a test (`opens` in `game/framewalk.ts`).*
- **A still picture is not what a player sees at a run** (order 130): `&auto&steps=<n>` puts the camera on him at once, and it stood 16 px or more too far ahead. The first strips had him outside the picture, on the live
  build too, while the walk said he was well inside. *Take a strip from a camera that has followed him (`g.tick()` and `g.draw(1, 1000 / 60)` for 200 steps before the first picture:
  `~/.cache/claude-scratch-larshansen/o130/bin/live.js`). When a picture and a measure disagree, one of them has found something: here a fault a player can meet.*
- **The phone in the order is not the phone in the hand** (order 130): the three phones are measured with the whole screen, and a browser's bars take a fifth of it (390 x 664 of 390 x 844). The closer view was
  as fair as today on the three and hid landings in five of eight levels on the shorter screens. *Walk what depends on the view's height on a screen with the bars up too (`OTHERS` in `game/closer.test.ts`).*
- **"Later than today" needs "and had he seen it?"** (order 130): four ledges came into view as he jumped for them, which looked like a reason to leave three levels out. He had passed each a moment before: over a
  second in view, under half a second out of it. *Count what he has seen, not only the last unbroken stretch.*
- **Never put a canvas's alpha back by dividing** (order 129): `globalAlpha *= f` and then `/= f` can come out a hair over 1, and a canvas ignores a value over 1, so it stayed at
  the last faint one. On a slow phone the whole street was then drawn half clear after a stomp, since order 90 began to keep the far layers, and no picture had caught it. *Keep the old value and put that back.*
- **A piece that looks like a ghost may be telling on something else** (order 129): the shades at Akershus were see-through in one picture of seven. Resetting the canvas at the piece hid it there and
  showed it in the street. *Run the same steps on origin/main before mending round it.*
- **A light that passes belongs under what he must read** (order 129): the ring from a flag was drawn over everything, as the rune's is, and for a few steps a ledge's edge fell from 42 to 27.5. Drawn after
  the ground and before what stands on it, it cost nothing and looked better. *Ask of each passing effect what it is drawn over.*
- **Two of your own servers on one port** (order 129): the front page's gate gave 24 of 28 because a picture script of the same session answered on 5186. *Look at a differing picture before believing or
  dismissing it; keep 5186 for the gate while it runs.*
- **A clock noisier than its limit** (order 129): the limit was 1.0 ms a frame, and main against itself, minutes apart, gave 16.6 and 17.9: a page load lands in a fast or a slow mode. On one lucky round a change
  was believed to have saved a whole millisecond, was committed as that, and was taken out again: it had saved 0.1. *Measure within one page: the same frame drawn with the thing and without, in turn, the
  quickest of four each (`ab.js`, `~/.cache/claude-scratch-larshansen/o129/bin/`), and run the same build against itself before believing a difference.*
- **A script cut off by its time limit leaves its browser** (order 129): one stood there for an hour and a quarter, through the clocks. *After a time limit strikes, look for what it left, and stop it by its PID.*
- **A far layer has its own camera** (order 129): on an upright phone the far layers are drawn as if from another height, so a level that lifts them itself must be asked with that
  camera, not the street's (`drawWorn` in `alive/dressed.ts`). *Look at a piece on a level that climbs, not only on the flat first one.*
- **A test that plays nothing passes** (order 128): "he is never fooled" ran while the run's state was "running", which it is not before the first step,
  so it played no step and found no fault. It showed because the numbers were printed. *A test over a run says how far it came and how much it measured.*
- **The fastest player is the one who has been here before** (order 128): the rule held for a newcomer with room to spare, and failed for someone with
  the ski pole's dash on a slow line. *Ask what a returning player carries.*
- **A clock pushed ahead can hang the page** (order 128): a measuring script that gave the page frames a thousand seconds ahead froze it at the next
  change of level, on origin/main as on the branch (four times of four; without that, none of four). *Before blaming a change, run the same probe on main, and as a visitor.*

- **A test with `new Date(0)` is a test on New Year's night** (order 127): the light's test drew every place at the epoch, which is 01:00 on 1 January in
  Oslo. It was harmless until the map kept the calendar, and then it saw rockets nobody had asked it for. *Give a test a named day.*
- **A colour laid on something see-through is not on the colour the list says** (order 127): the winter's fjord is the summer's under a cover of dark blue, and
  the paint recorder leaves covers out. Held on the summer's blue, the rockets looked wrong at colours they never meet, and four that were
  too near a role on the real, darker water were hidden among them. *Mix the water first, then hold the light on it.*
- **A new file for something loaded late must be named in the build's chunks** (order 127): `kartDays.ts` was in no group of `vite.config.ts`, so it
  landed in the first script with a circle of imports: 5.6 kB more, and a blank page. *Look at the first script's size after the first build.*
- **Night takes the snow with it** (order 127): the hour's tint darkens what is drawn, so white roofs came out as grey as the walls. *Snow is laid once more over the
  tint, at a share of itself.*
- **What is drawn with a kept layer goes when the layer is kept** (order 127): on a weak phone the fjord is drawn anew one frame in fifteen, and the
  rockets in the sky stood after the line that says so. They would have blinked four times a second, on the one night made to be gentle to the eyes; every
  still picture showed them. *What moves in a layer drawn each frame is drawn each frame; a test holds the sky the same with the far layers kept.*
- **After a mend, take every kept baseline again, not only those you think it touched** (order 126): the lead made the run files of two levels anew after a mend and wrote that no
  other level was touched. A third was, and the next round's builder found it as two files that differed. *Run them all once; the ones that differ are the answer.*
- **A player nobody draws finds no fault of drawing** (order 125): the random players and the routes had thrown a shot with no place hundreds of times, and every run passed, because nothing they do draws it and a shot that is nowhere hits nobody. *Ask of every run that each number in the play is a number, and try a rule at the exact values the game runs at: his full speed was the shot's own.*
- **A mean hides the one frame that is felt** (order 125): the frame time was measured at 85 places, each drawn fifty times, and none of it
  showed that Fram's hall held the picture for a quarter of a second. *Measure the first time too, along the way he goes, and name the worst frame.*
- **The browser's own profiler works without a screen** (order 125): `MOZ_PROFILER_STARTUP=1` and `MOZ_PROFILER_SHUTDOWN=<file>` give a headless
  Firefox's profile by function on an unminified build; the page must close its own window (a killed one writes nothing), and the welcome tab must be off.
- **A headless window is never as narrow as a phone** (order 125): without `--screenshot` Firefox gives 500 CSS pixels at least, and the first
  table was of a screen nobody has. *Put the page in a frame of the phone's size, and write the size beside the numbers.*
- **Hash every canvas along a whole route, not a few pictures** (order 125): "the same pixels" was wrong three times (a cloud drawn with more room than
  it fills, a strip of water cut between two rows, a kept canvas a row too tall), each in a sky or a far shore nobody would have looked at.

- **A lit hole reads as ground** (order 126): Kruttverket's windows lay beautifully over the pit in front of it. *Cut light on the ground to the
  ground's own tops (`onto`), and look at every place where a pool meets an edge.*
- **A dark place's first fault is that its dark is flat** (order 126): Nordmarka's was one even cover with holes in it. Cut in the shape of the
  trees, as dark as before where he walks, it became a forest. *Give the dark its shape before adding a lamp to it.*
- **A script that appends mixes two builds** (order 126): the contrast numbers looked worse after a mend because the file still held the
  rows from before it. *Delete the output first, or write the build's name in each row.*
- **Measure the first sight before the last picture, not after** (order 126): the forest was finished, looked at and timed standing still, and
  held a frame for a tenth of a second fifty times along its route. The mean of a still place hides it, and the test that counts what is
  made counts rectangles, not questions. *Run `tools/first.ts` over a place the day its light is first drawn. In a painter, work out once
  what goes by the column (`byColumn`): a sheet is painted along its rows.*
- **A canvas takes a negative width as the box the other way round** (order 126, found by the lead by reading): `clearRect(a, y, b - a, h)` with b
  under a cleared eight columns nobody meant. *Guard a box worked out from two edges, and let the test's canvas count the turned ones.*
- **What walks every level may not walk the two that are not on the list** (order 126): the light's tests went over `BUILT`, which leaves out the
  encore and the line map; both laid colours nobody had checked. *Ask of a test which places it does not see.*
- **Ask how much of a colour a place can take before drawing with it** (order 124): the first light at four places looked right and broke a role
  (firelight on stone is the copper he takes; a moonlit fjord is the calm outline). A ten-line script that lays a colour on each of a
  place's fields in steps and names the first role that comes near answered in a second; choosing paler or yellower kept the look.
- **A test that draws and writes down what is laid finds bugs that eyes pass** (order 124): the pictures of Holmenkollen had lost its
  near spruces (drawn at the wrong row, off the screen) and nobody had missed them; the speeds test, counting pixels a layer shows, said a speed had gone.
- **On a canvas, the area is the price, and the blend mode chooses the area** (order 124): `source-in` and `copy` reach the whole canvas for
  a ten-pixel piece; reading a canvas that is drawn on next costs a hidden copy of it. 7.7 ms a frame became 2 by `source-atop` with the strength
  on the copy, by painting edges into the kept pieces, and by showing kept pictures in turn for what glitters.
- **A frame time needs places nobody touched, and its ports and turns changed about** (order 124): three lit places read +3 to +5 ms after a small
  change. Untouched places in the same list read +0.8 too, and zero when the two builds changed ports: that part was the setup. What was left was real
  (a sheet of light laid over a view's width of empty air) and went away when it was laid on the crowns alone. *Time the build before the change, the build
  after and `main` in one hour, turned about, with untouched places among them, and load each place twice: the first load clears up after the one before.*
- **Green alone and red in the suite may be the suite that is right** (order 124): the light's test passed by itself and failed among the
  others, where an earlier test's frames had left a tram standing. The tram's windows did lay more than the place said. *Before clearing
  what leaks into a test, read what it found; then put it there on purpose.*
- **A picture's size is not its ratio** (order 123): `tools/shots.ts --dpr=2 --size=…` gave pictures 390 wide and looked ignored; the
  ratio is the page's (it lays out and draws as at 2), and Firefox's `--screenshot` writes the screen in CSS pixels whatever the ratio,
  `--phone=iphone` too. The tool says so now. Crop the canvas or upscale to see device pixels.
- **A count from the wrong branch of a model** (order 123): order 121's triage read the bar model's 183 px for a level's card upright at
  360; that branch is the map's under the way in's story. The census (`tools/words.ts --what=bars --only=card-first`) read 204.3 again in
  six seconds. Measure the page before trusting a model's line for a case.
- **The Bun run and the page's run part** (order 123): Nabolaget's scripted route in Bun staggers the plough at steps 3791, 4115 and 4585;
  the page's `?debug&auto&steps=N` showed no stagger at the first two and did at the third. Picture a range of steps, then pick.
- **A for-lars section is code** (order 123): two addresses added at the end failed `tools/links.test.ts` in the chain's suites (one
  101 columns wide, one naming `touch`, which the page does not read). Run `bun test tools/links.test.ts` before committing for-lars.
- **Bun fetches what it cannot resolve** (order 123): a scratch script outside the workspace importing `@larshansen/pixelkit/…` made
  Bun ask npm for the package (a 404). Run scratch scripts with `bun --no-install` and import the kit by its path.

- **`pgrep -f` with a path killed the shell again** (order 122): `kill $(pgrep -f 'o122/bin/pics.sh')` matched the Bash call's own
  command line (it held the same path) and ended it (exit 144), as on 13 December. List with `ps -eo pid,args | grep`, read the PIDs,
  then `kill` them by number in a second call.
- **Two names for one address lose pictures** (order 122): Nordmarka's middle and third heavy place share an address, and order 121's
  `shoot.ts` renamed the one file twice; the second rename threw and every later place went unnamed. It copies now, then removes the
  shots' own names.
- **The first place of a list is slow** (order 122): `?debug&perf` at the first of the 85 places (Langkaia's start) ran 41 ms, sixth of
  ten 32 ms; a cold browser. Read a list's first number with care, or open a throwaway place first.
- **Time a frame by its parts before cutting** (order 122): a lap at each drawer (a scratch patch) showed Nordmarka's night at 50 of 72 ms
  and the kit's passes at 5.6 ms of every frame; the ideas on the issues (#248) were each under a millisecond.

- **A test's loop bounded by the clock it moves never ends** (order 121): `for (let t = bus.now + 1; t < bus.now + 30; …) ((bus.now = t), …)`
  read `bus.now` again each turn, so the bound ran ahead of `t` and the score's test hung until killed. Take the bound before the loop.
- **Count a helper's rows against the items** (order 121): four read-only helpers triaged the backlog's 188 items in parallel, each
  with the file and line; one table came back a row short (#201 left out). Count the rows against each issue's items before using them.
- **An order's count can be out of date by the day it runs** (order 121): it named 37 open `backlog` issues; 44 were open. List them
  with `gh issue list --label backlog --state open` first.

- **The app's tsc does not see its tools** (order 120): `apps/viking/tsconfig.json` includes `src` alone, so a broken `if … else` in
  `tools/hear.ts` passed `bunx tsc --noEmit -p .` and showed only when the tool ran. After editing a tool, run it (or the root check,
  which review.sh reads) before starting a long measure on it.
- **Tests that find layers by the order they were made** (order 120): the score's tests named the music `made[1]` and the bed `made[2]`;
  making a level's piece two stems moved every later layer by one, and ten tests had to be renumbered by hand. Find a layer by what it
  plays (a note's voice, its floors) where a test does not mean the order.
- **A panner in the middle is 3 dB down on each side** (order 119): a StereoPannerNode is equal-power, so a mono sound through it at
  pan 0 reaches each side at 0.71, where the same sound unpanned reaches both at 1. Panning every world sound without making that up
  (√2, the kit's `PANNED`) would have made them all 3 dB quieter than the music they rank over. Check the middle, not only the sides.
- **A recorded run replays what was called, not what the code now calls** (order 119): `hear.ts --runs` keeps each sound's call; the
  pans are in the call, so a minute of order 116's runs on the panned code plays everything in the middle. Record the runs again to
  measure a change in how a sound is called, and keep the old ones to show the rest of the mix stood still.
- **The first script's wall is moved, not leaned on** (order 119): every order since 113 found a few hundred bytes to cut. Langkaia
  coming in its own file, as every other level, gave 5,351 at once, and the first frame already waited for a file fetched beside it.
  Look for what is in the first script only because it came first.
- **A gap on the aspect map can be out of date before its round comes** (order 118): G100 said idle screens drew at the display's full
  rate; order 90 had made them rest (15 a second, the pause 1) a week before. Measure the claim first, and say so when it is already
  right, rather than building it again.
- **A drawing test can miss what the page outlines** (order 118): in the suite `outlined` draws a figure without its outline, so a
  warning that is only the outline's colour (the warning red blinking) is invisible to `reduced.walk.ts`'s recordings. Give such a warning
  a second sign the recorder sees (stars going out, smoke), and hold the outline's colour by its own function (`warns`, `ploughWarns`).
- **A flash measured over a whole level counts what is never seen together** (order 118): summing every ledge's blinking first made
  Rådhuset fail at desktop size (2,132 art pixels); WCAG's limit is per ten-degree field, and inside any one field it was 164. Measure
  the window the rule names.
- **A font size raised is measured in both fonts** (order 118): 11 px to 12 on the site's links passed the whole suite, which measures
  the bar in the game's letters; in the system font (`?type=system`, the Pixel's plain links, or the letters' file not coming) the fourth
  link took a row of its own at 390 wide. `TYPE=system bun test src/game/frame.test.ts` found it, and a picture showed it.

- **A level's ground may be ramps, not tiles** (order 117): Korketrekkeren's run is ramps over air, so the upright band's `things` (called
  for each tile under a run of the ground's letters) never ran there, and a first try drew nothing; the map printed column by column
  showed it. Before drawing "under the ground", print a column of the map where you look.
- **An address can silently ignore `x=`** (order 117): `?debug&level=korketrekkeren&x=…` shows the station at the run's top whatever x
  is, so two of order 114's "places" were the same start. Picture the run's middle by `auto&steps=` and look before naming a place.
- **The kit's moon hides behind a lifted far view** (order 117): upright the far layers rise with him (order 45) but the kit's sky does
  not, so anything the kit places by the world's horizon (the moon, the aurora's band) can sit behind them. Compare a night upright
  with the same night at desktop size. And test the fix where the old thing still shows: the first rule (lift where the moon would
  not clear the ridge piece's top) drew two moons at Østensjøvannet's twilight, where the crest at the moon stood lower than the
  piece's top; only order 51's walk, compared frame by frame, found it.

- **A tool that finds a node by its shape breaks when the graph changes** (order 116): `hear/audio.ts`'s `busChain` took the master's
  input that was a filter of one input for the bus; with the effects' own volume in front of their low cut the low cut had one input,
  and the twenty-minute test found no layers on "the bus"; `voices()` (the table's edges and clicks) took the effects' whole sum for
  one voice in the same way, which no test caught: only a table compared row by row did. When a synth gains a node, run
  `tools/hear.test.ts` and the table before the measures, and compare every column, not just the loudness.
- **The page's synth varies by `Math.random`** (order 116): two renders of `SFX_OPTS` with the same seed differ in every varied sound
  (the coin by -4 dB). To compare a sound before and after, render with hear's `PAGE` (the variation off), as the table does.
- **A grid item that spans the columns sizes them** (order 116): the settings card's access line, spanning three `auto` columns, gave
  its whole line's width to the last two and squeezed the first below its words at 667 x 375. `width: 0; min-width: 100%` on a spanning
  text keeps it out of the columns' sizing.

- **The kit's camera never arrives** (order 115): it eases after its focus by a time constant (130 ms), so a camera asked to be back on him
  by a given step is still a few pixels short then (the plough's entrance upright: 24 steps left, him 5 CSS px from the edge). To be
  there at a set time, give it a path that ends there and put the focus where this frame's ease lands the camera on the path
  (`settleX` in `alive/arena.ts`, reading the camera from `view.camXf`).
- **A positioned element later in the page takes the presses over an earlier one's target** (order 115): the rune slots
  (`position: relative`) answered the bottom 10 to 18 % of the site's links' 56 px targets over every card upright since order 62. Ask
  `elementFromPoint` at every CSS pixel of a target (order 115's `bin/probe.ts` with `measure.js`), not only its middle.
- **In zsh a glob that matches nothing is an error** (order 115): `rm -f dir/*.jsonl` with none there stopped an `&&` chain. Use
  `find dir -name '*.jsonl' -delete`, or `;` before what must run anyway.

- **A sculpted piece is a prop, and props are held to the flat props' distance** (order 114): the bridge's bronze figures drawn by
  `figure` (rectangles) were never measured, but the same lit bronze drawn as a prop came 9.48 from what he takes (the flat props'
  10), and `alive/props.test.ts` failed. Moving a drawing into the props kit brings it under the props' colour rule: give its lit tone
  a turn away from the nearest role (here toward the patina) and run that test first.
- **The far hills a level names may be hidden where you look** (order 114): Slottet's and Vigelandsparken's shared far hills showed
  only where the trees stand back (the plateau) or past the buildings; upright, the large pale hills are the tall sky's own ridge
  (order 81), not the far layer's. Find a place where the layer shows before judging a change to it.
- **Never tail a suite's log** (order 114): one test prints a line of several thousand characters. Grep for the pass and fail lines.

- **No headless window on the Pi has the focus** (order 113): a focus moved by a script is real (`tools/links.ts` read the right
  `document.activeElement`), but neither `tools/shots.ts` nor links.ts's tab draws `:focus` or `:focus-visible`, so every picture of a
  card "with the focus on a button" showed no ring, in order 106's and 112's rounds too. A debug-only mark (`data-padfocus`, drawn as the
  ring) shows it; read `activeElement` to check the focus itself.
- **A test's fake `MutationObserver` kept only the last observer** (order 113): `render/feel.test.ts`'s interface test stored the newest
  callback, and a second watcher on `#finish` (the pad's pause) took the place of the interface's sounds. A fake of something the page
  may use twice keeps every caller.
- **The game's letters are wider at a ratio of 2 than at 3** (order 113): a glyph pixel is 2 CSS px at ratios 1 and 2, 1.9 at 2.625 and
  1.67 at 3 (`pageCellOf`), so "Bevegelse: som enheten" is 200 CSS px on an iPhone SE and 167 on a ratio-3 Android of nearly the same
  size. Three equal columns fitted 640 x 360 at 3 and clipped at 667 x 375 at 2. Picture each ratio a layout is for.
- **A wait on a marker an earlier run left returns at once** (order 113): `until grep -q SUITEDONE` matched the first suite's line. Count
  the markers, or give each run a file of its own.

- **The suite reads the files as it goes** (order 112): editing `src/` while the viking suite ran gave three failures that were neither
  the old code's nor the new's (a module half written: "Export named 'langNow' not found"; a word list caught mid-change). Run the suite
  on a tree that stands still; write docs, not code, while it runs.
- **A word list keyed by `nb` and `en` inside a word list is read as a language pair** (order 112): a row's choices written
  `{ device, nb, en }` failed `words.test.ts` and the letters' census. Keep a list of choices as an array in a fixed order.
- **A `<dialog>` with the cards' class shows when closed** (order 112): `.card { display: flex }` overrides the browser's
  `dialog:not([open]) { display: none }`; say it again for the dialog. A modal dialog's `inset-block: 0` from the browser stretches an
  absolutely placed card to the screen's foot unless `bottom` is set back to `auto`.
- **A dialog belongs in `<body>`, not the stage** (order 112): the stage's click walks him (`wirePointer`), and a click in a dialog
  bubbles through the DOM, not the picture.
- **`serve.sh` takes an absolute path** (order 112): it changes into `apps/viking` before `vite preview --outDir`, so a relative build
  path served 404s, and every picture of a batch was the browser's error page. Look at the first picture before the batch is done.

- **A module only a lazy file imports can still land in the first script** (order 111): `game/back.ts`, imported by feel's file
  alone, went into the entry chunk (58,462 to 59,914 bytes) until it was named to feel's chunk in `vite.config.ts`'s rule. Name every
  new module under `src/game/` that a lazy file brings, and measure after each build.
- **Each name a lazy file takes from the first script costs it bytes, and the measure is noisy** (order 111): four of `play.ts`'s
  constants written out in the lazy file (held alike by a test) saved about 30 bytes; a build that changed nothing in the first script's
  code moved it 11 bytes, from the renamed exports. Judge a move by a run of builds, not one digit.
- **A debug word may be taken** (order 111): `&clock=` was the snappy body's `clock` rule's switch (`&clock=0`, `debug.ts`'s `ON`); the
  kept run's clock is `&time=`. Read `VIKING_OPTIONS` in `tools/links.ts` before naming one.
- **A scene changed from inside `openScene` is changed back by `start()`** (order 111): it writes the first scene's hash with
  `history.replaceState` after `openScene` returns. Going on from the game's own address to a kept level sets the hash in a timeout,
  after `start()`, and not while the way in's story is up (it stays over whatever opens next).

- **The build's own code cannot import the kit by its name** (order 110): Vite bundles its config's own imports, but leaves a workspace
  package's (`@larshansen/pixelkit/...`) to Node, which reads no TypeScript (`ERR_UNKNOWN_FILE_EXTENSION`). Code a Vite plugin runs
  imports the kit by path (`apps/viking/src/home/icon.ts`).
- **A missing file on the live site is not a 404** (order 110): nginx's `try_files ... /index.html` answers it with the front page's HTML
  and 200. Anything that fetches a file it expects (a service worker filling its cache) checks the type, not only `ok`.
- **A way back must pass the deploy's own tests** (order 110): the deploy runs the suite, so a test that holds the service worker as kept
  would stop the commit that takes it away. Such tests skip when the switch (`AWAY` in `home/away.ts`) is on.
- **A stepped page never runs the loop's drawing** (order 110): `?debug&steps=N` draws by `still()`, so anything hung on the loop's
  frame (`lit.drew`, which asks for the service worker) never happens there, and a live page in headless Firefox draws no frame at all.
  `&quality=4&live=2` runs two frames through the loop once light's file is in.
- **Headless Firefox's `--screenshot` cannot load a page a service worker controls** (order 110): it hangs, with the real worker and with
  a two-line one; nor can it picture a page that does not load (the browser's error page never fires its load). A real tab over
  Marionette (`o110/bin/mn.ts`) loads both, and can read the worker's state from the page.
- **Two Bun servers took the same port without a word** (order 110): a stale server from an earlier try still listened on 5186, the new
  one started beside it, and the kernel shared the requests between them: an offline check showed another build's page. Give a test
  server `reusePort: false`, and list the port's listeners before trusting a log.

- **An order can picture the first visit as it is not** (order 108): the order and the aspect map's S5.1 both said a first visit opens on
  the line map under the opening card. With nothing stored the page opens in Langkaia (`start()` in `main.ts`); the card waited for the
  first arrival on the map. `?debug&untold#kart` pictures the card, not a first visit: picture `?from=oslo` with a fresh profile (every
  `tools/shots.ts` picture is one) before measuring "the first ten seconds".
- **A lazy chunk's new import from the first script can cost the first script** (order 108): rollup gives the entry chunk a new export
  for every binding a lazy chunk newly imports from it, a few bytes each, with 8 bytes of room. The way in imports only what feel's file
  already did, or modules of its own chunk, and the line map's skylines by `import()` from their own chunk; measure after each build.
- **A stepped page draws once, after all its steps** (order 108): a style set in a step from where he was drawn last (the view's ease)
  was never set, since nothing had been drawn. Set what a frame shows as the frame is drawn, from the clock.

- **An order can picture the game as it is not** (order 107): it asked for talk blips "while the words appear" with "a press that shows
  the whole line", and for the hero's and the bosses' blips. Here every line comes whole, every boss line is the narrator's ("The boulder
  stands up. It is a troll."), the hero has no line of his own, and the raven speaks in `packages/maze`. Read the lines and how they
  show before building on the order's picture: make what is asked where it can be heard (the listening page) and say plainly what has
  nowhere to sound yet.
- **A synth without a filter on a tone can still make a vowel** (order 107): the harmonics of a low fundamental that fall in a voice's
  formants, as sines sliding together, give a vowel with nothing under 250 Hz, and the kit needed no new part.

- **Room in the first script is found in code only feel's file can run** (order 106): help's rules cost 360 bytes against 54 of room.
  The sounds of a step, a boss's Game over line and the encore's end were in the first script though the synth, the bosses and the
  encore all come with feel's file, so moving them changed nothing a player sees or hears. Before shrinking a feature, ask what in the
  first script can only ever run after feel's file has come (`sfx.play` is a no-op without it), and measure each move: one build a move.
- **A test's fake page shapes what feel's file may touch** (order 106): `cardPad` read `document` before the gamepad, and six
  reduced-motion tests, whose page is a stub without `getElementById`, failed. Ask the cheapest question first (is there a gamepad?)
  and touch the page only after.

- **"No room" can be the guard's, not the test's** (order 105): order 88 found no room to turn brick, marble, wood and stone's light,
  and every lighter tone was refused too, by `kept`'s floor of `FAR`, the farthest any level's ground stood from a role. The colour tests
  measure each level against its own ground before order 26, which is nearer. A value step held within the material's own tones
  (`held`) passed every colour test unloosened. *When a guard refuses everything, read which number refuses it and whether the test it
  stands for asks that much.*
- **A step that finished in no time measured nothing** (order 104, found by the lead): the builder's measures chain was copied from
  order 103's, but not the places lists its perf step reads (`work/places-390x844.tsv`, `places-844x390.tsv`). All four perf runs
  ended in the same second, each log one ENOENT, and the summary printed "most growth +0.0 %" over zero places. The lead reran it.
  *Copy a chain's inputs with it; make each step check its input exists; when a step logs "done" within a second of starting, read
  its log before reading its number.*
- **A measure that agrees with everything measures nothing** (order 104): the order's plainness bar (one colour on 62 of an 8 x 8
  cell's 64 pixels) found every level but one already under 40 % while the eye read Ekeberg's earth as one flat colour: a 1-px speckle
  breaks nearly every cell. A second bar (56 of 64, "plain at a glance") ranked the levels as the eye did. *When a measure passes what a
  person called a fault, add the measure that fails it before changing the drawing, and say which one moved.*
- **A ramp's order is not its lightness** (order 104): darkening the deep earth by "one step down the ramp" made Nordmarka's forest floor
  lighter with depth, its second tone (the path's dark) being lighter than its face. Look at one crop per level before trusting a rule
  that assumes the darkest tone comes first; `steps` in `alive/ground.ts` orders a ramp by L*.
- **Taking things away costs the depth** (order 104): placing nothing behind a deck over water took Gamlebyen from 9 speeds across most
  of its route to 5; the suite run after the item's commit caught it within the hour. Cutting the pieces under the deck's planks kept
  them all.
- **A walk checks the moments it is shown** (order 102): the frame walk looks for holes in the far layers only at the camera's highest,
  lowest and furthest from rest. Mending the mirrored pad's lift moved the mirrored walk's furthest rise from a level's start to the
  middle of Korketrekkeren, and a hole there that no walk had looked at appeared. A fix that changes where the camera goes can show an
  old fault; read a new failure's place before blaming the fix.
- **Labels at a floor size need their room measured first** (order 102): the four links in the letters at the least size every word
  keeps were 34 px wider than in the system font's 11 px, and upright the bar took a fifth row. Measure the words at the floor (`width`
  in `render/letters.ts`) against the row before choosing how to draw them.
- **"It is the clouds" is a claim to test, not a reason** (order 102): the builder found every frame of order 51's walk changed and
  put it down to the sky drifting between sessions. The lead took origin/main's walk again: byte-identical to the day before's. Taken
  back to back with the branch's, all 72 differed: the site's name in its letters had made the bar over the opening card 3 px taller,
  and a level is framed from that bar. A margin tuned to the font matched it to a third of a pixel and the level's plate still moved;
  the name keeping its old box under its letters made the walk byte-exact. *Before calling a difference noise, take the base twice;
  and to keep a box's height, keep the box, do not imitate it.*
- **A proof with the new knob at 0 is not the suite with it set** (order 101): the suite ran 988 to 0 on the commit that added the
  phase, every phase 0, and not again until the lead's measures, where the levels' real phases broke four tests: a census drawing a
  flyer at clock steps its phase moved onto one frame twice, a gust already warning at step 0, the quiet count's few moments missing
  the quicker trains, and a name the warning walk no longer needed. All four were the tests' moments, not the game, and took half an
  hour to read; on a builder's last tokens they would have held the merge. Run the viking suite after each level's commit, not only
  on the proof.
- **The first script's last 51 bytes** (order 101): the kit's per-leg speeds cost 250 gzipped bytes in the first script, every
  carrier going through them. Behind a hook on the path (`Path.own`) with the arithmetic in a file of its own in feel's chunk
  (`pixelkit/legs.ts`), and an enemy's phase written without a new export, the cost was 45. A new kit feature that only lazy levels
  use belongs behind a hook from the start.
- **A builder is made to hand back before its measures finish.** Orders 97 and 98's builders were each stopped near
  350,000 tokens of their own context, while the measures (about two hours: run files, front page, links, suites) were still
  running; the lead ran or read the rest. Start the measures chain the moment the code is final, keep tool output short, and
  expect the lead to finish what is left; the hand-back must say which measures did not run.
- **Two implementers at once** drove the Pi's load to 15 to 30; the viking suite went from
  three minutes to over five and the deploy's tests timed out (a hook's 240 s limit, now 600).
  One at a time unless the gain is worth it.
- **`/tmp` is RAM.** Pictures, cloned repositories and browser profiles filled 2.3 GB of it,
  with swap nearly full, before anyone looked. Working files go on disk
  (`~/.cache/claude-scratch-larshansen/`).
- **Headless Firefox hangs** now and then instead of exiting, holding 700 MB. Three were found
  hours old. Check after every batch and every round.
- **A safety check blocks `rm -rf $VAR`**, and also commands it cannot parse (zsh's
  `${(@f)$(…)}`). Use literal paths, fresh directory names, or put the command in a script
  file and run that.
- **The shell's working directory drifts** after a `cd` inside a command, and once ended up
  inside a subagent's worktree. Start commands with an absolute `cd`.
- **`/usr/bin/time` does not exist** on this Pi; a check script silently ran no tests because
  of it. Read a check's output before believing it finished.
- **Wait loops that never end**: `until grep … && ! pgrep -f "bun run build"` matched another
  session's process forever. Wait on a marker the script itself writes (`echo FINISHED`).
- **The first script's budget** (60 kB) was hit by two orders merging: 59.47 + 0.9 = 60.34.
  Each order now moves something out as it adds. It was 58.86 after order 25.
- **Hand-back pictures that miss their subject** (a crop of sky where the shield should be, a
  "troll asleep" without the troll). Ask for crops found by the subject's outline, and open
  them.
- **A finished subagent's worktree stays locked.** `git worktree unlock`, then remove.
- **The first script measured in a worktree** (order 27: "about 2 kB larger" than the main checkout). Order 28 spent half an hour on it:
  a worktree of `origin/main` under `~/.cache`, with node_modules linked from the main checkout or freshly installed (`bun install
  --frozen-lockfile`), builds byte-identical (the same file name and hash, 59.51 kB): the path and the install are not it. What does
  change the number: **vite run under Bun** (`bun --bun vite build`, or any shell where `node` is not what runs vite). Its budget plugin then
  measures with Bun's zlib, 60.35 kB for the same script (0.84 kB more), and the build fails; its output also differs trivially
  (`Error(` for `new Error(`, other chunk hashes). GNU `gzip -c` gives 59.52, Node's zlib 59.51. The 2 kB itself was not reproduced. *Read
  the size from `bun run build` in `apps/viking` (vite under Node), and say how it was measured; if a number differs, check which zlib.*

- **A boss route that bounced for ever** (order 29): the first scripted run against Loki landed on his head as he reeled, bounced
  (a dud), came down on it again, and never touched the floor; the ring under him then kept the height he last stood at. A person
  steers off; a route does not. *When a boss has a bounce state, play the route and look at his feet's height over time; and decide
  what landing on a figure that hurts does* (on Loki: a hurt, as spikes; only his pose is a stomp).
- **A test that imported the review's tools** (order 29) pulled `tools/review/sloppy.ts` into the app's type-check, which failed the
  build on an unused variable there. The test imports them by a path in a variable now. *Tools outside `src` stay outside `tsc`.*

- **`tsc` from the root is not the app's `tsc`** (order 30). The root has no TypeScript of its own, so `bunx tsc -p apps/viking` from
  the root fetches the newest from npm (7.0.2, the native port, whose DOM types allow `hidden` to be `"until-found"`), while inside
  `apps/viking` `bunx tsc` is the workspace's 5.9.3. That is why the root reported `main.ts:540` and the app was clean. Both are clean
  now (the help line's saved `hidden` is typed as the DOM types it). *Run `tsc` inside each package (as `review.sh` does); a number
  or an error from the root may be another compiler.*
- **`mapfile` is bash's** (order 30): in this zsh, `mapfile -t U < file` silently leaves `U` empty and `"${U[@]}"` passes one empty
  address. Put such loops in a `#!/bin/bash` script, as `frontgate.sh` is.
- **A test that watches pixels cannot tell a flash from motion** (order 30): drawing a whole level with its clock running found
  trams crossing the view's edge and a salmon's tail. What held was reading the source for every clock-driven blink (each held
  with reduced motion or named as an idle with why), and drawing one thing at a time (a boss with its age held, a ledge through
  its warning). *Watch the thing, not the screen.*

- **A recorder that also fingerprints shared state** (order 31): the reduced-motion test draws each path once unrecorded (so what is made
  once is made) and then records it at several steps of the clock, the lights it registers included. The unrecorded draw's lights were
  left in the list, so the first recording had them twice and every path in every level looked as if it changed. *Clear shared state
  after any draw that is not recorded; when a new test finds everything, suspect the test first.*
- **A picture taken before the level's file came** (order 31): one of 72 pictures of Stortinget differed from its pair in every pixel; it
  was the page's empty background, the level not yet fetched. *Look at a differing pair before believing it; retake it.*
- **zsh does not split words** (order 31): `for l in "a b" "c d"; do set -- $l; …` gives `$1` the whole pair in zsh. Put such loops in a
  `#!/bin/bash` script or `bash -c`, as with `mapfile`.
- **A source search for idioms can be written around** (order 30's, replaced in order 31): Ekeberg's fjord glints drifted with reduced
  motion because their clock was read inside a sum (`(i * 53 + Math.floor(v.t / 30)) % w`), which the search's pattern did not match.
  Drawing every path with the clock running and the world held found it at once. *Hold behaviour by doing it, not by reading for it.*

- **A hook given to one of two users** (found in order 32): order 15 moved the night out of `main.ts` behind `Art.night` and gave the
  hook to Nordmarka, the level it was moved for; Vålerenga also had a `dark`, and for a week nothing drew its lane's dark, the Pi in
  its window or the paper cranes (order 32 drew the Pi and the cranes again; the lane's dark, at 1,580 rectangles a frame, waits on a
  decision). The pictures were byte-identical where they were compared (Nordmarka's). *When code moves behind a
  hook, list every caller of the old path (`grep` the condition it ran on: here `def.dark`) and give each the hook.*
- **Light added is not light taken away** (order 32): a census that counted every see-through fill over a light as dimming it named
  Østensjøvannet's sunrise, which is drawn `lighter` (it adds). *Read the composite, not only the alpha.*
- **The harness's keys hold one action a step** (`r`, `j`, `n`...): a jump with a direction held cannot be scripted, so a stomp on
  Loki was found from a speaker stack (a short hop, then right), by a search in a script first. *Search a key script outside the
  page, then check it in the page: the page's input differs (one timing that missed the wave in the script was hit in the page).*

- **A light is drawn whether it is on the screen or not** (order 32): the kit draws every registered light after dusk, and a pool is a
  rectangle a column, so six bridge lanterns' pools cost 156 rectangles a frame wherever he stood. *Register what is costly only while
  it is in view (the props kit's `pool`); measure by night as well as by day.*
- **A cache that starts over in the middle of a recording** (order 32): the reduced-motion watch fingerprints a copy by which canvas it
  copies; the outlined shapes' cache holds 800 and starts over when full, so in the whole suite (after other tests had filled it) the
  Angry Boy's leap was "drawn two ways at one place" though it was not, and alone the file passed. *A test that fingerprints cached
  pieces clears the cache first (`forgetShapes`); when a test fails only in company, suspect shared state before the code.*

- **A copy of a see-through piece is not the fill it copies** (order 33): in headless Firefox (Skia) a rectangle filled with `rgba(...)`
  and the same colour drawn into a canvas and copied (`drawImage`) differ by a level or two on opaque ground and more on see-through
  ground: solid fills and bitmaps take different paths. A `Path2D` of whole-pixel rectangles filled once, under even-odd clips, is byte
  for byte the same as the rectangles; so is a copy laid destination-over. *Keep a see-through drawing as paths, not pieces, if its
  pictures must stay byte-identical; test the premise in the browser first (a small page photographed by `tools/shots.ts`).*
- **A counter counts what it counts** (order 33): `?debug&perf` counts `fillRect`, colours and copies, not path fills or clips; the lane's
  kept dark showed +0 rectangles. *When a change moves work out of what is counted, count the new work too (fills, the rectangles in
  their paths, clips) and time it.*
- **A watch over a combined drawing can be blind** (order 33): the reduced-motion watch of what the page draws after dusk found nothing,
  with reduced motion or without, because the skilling turns on its own clock and made every recording new; with them left to the part
  that holds them alone it found the track rat's named leap and a hook turning at its landing (the watch had moved the world with the
  clock). *Plant a blink and see the watch find it before trusting a clean result; hold the world as the other parts do.*
- **A module two chunks share lands in the first script** (order 33): the page took two numbers from the maze's feather module, and the
  maze's drawing in it stayed in the first script because the maze's chunk imported it from there. *Read the first script's module
  list (a build with a stats plugin), not only its size.*

- **An order's description of a thing can be wrong** (order 34): it named "Frognerseteren's walls" as near the warning red, from order 33's
  table; the walls are tarred logs, and the red was a hire sledge leaning on the shed (`frognerseteren < back`, the test's own words). *Read
  which function the test names before recolouring what the order names.*
- **A one-frame picture cannot show what needs the frames before it** (order 34): the encore's music learns when Loki woke by watching every
  frame; under `?debug&steps=…` the page steps the rules and draws once, so the music has never seen him wake and no shouted line shows.
  The timing was held by tests (`game/tune.test.ts`, the scripted fight step by step) and the bubble photographed with `&say=shout1`. *Say
  which a picture can show and which a test holds.*
- **A scheduler that learns of a moment late misses its first beat** (order 34): it schedules a quarter of a second ahead, so a phrase that
  begins the step the stage goes plain had its first note already behind it. The plain notes begin a beat later. *Start what follows an
  event at least the lookahead after it; the wake's intro works because nothing is scheduled while he waits.*
- **A drawing that hides behind another is not seen at four times** (found in order 34): Loki's shades were laid at his hairline in order
  29 and hidden under the wig while he was glammed; the sheet at four times showed his brow and eye and nobody noticed. *Look at one frame of
  a figure at eight or twelve times, part by part.*
- **Words relayed by another session** (order 34): Lars's answers came through his other session and a review page; the order quoted
  them, with the relaying session's reading of a typo beside them, and kept back the three that needed him in person. *Build what is plain
  and safe; keep what is not for his direct word, and say which.*

- **A proxy round a test's recorder is asked on every call** (order 35): the stand-in contexts the tests draw into were `new Proxy(base, …)`,
  so every `fillRect` and every `fillStyle =` went through a trap, and the area recorder parsed and printed a colour's hex on every fill.
  Drawing every level for the fields took 25 s; with the recorder's methods its own (anything else falls to a prototype that is a proxy:
  `ANY_METHOD` in `render/fields.ts`) and a colour worked out once, 7.6 s, the same areas to the last digit. That alone took the suite from
  363 s to 280. *Measure a test before trimming what it holds; look at what every call costs.*
- **Sixteen workers on four cores** (order 35): the reach searches are CPU-bound, about 400 core-seconds; started all at once, sixteen
  threads shared four cores and the suite waited for the last. A pool of four, the costliest first, Gamlebyen's nine searches each a job,
  a worker taking job after job, saved some twenty seconds; the floor is the CPU (Akershus's search alone is 52 s, nearly all of it the
  kit's physics). *Count the core-seconds before scheduling; no order of jobs beats their sum over the cores.*
- **The three slowest test files** after order 35 (each file's seconds in the suite's JUnit report, the mean of three runs alone): `levels/levels.test.ts` 106.6 s (the reach searches: CPU-bound on four cores), `render/reduced.test.ts` 70.9 s (every level drawn and recorded at many steps of the clock), `render/palette.test.ts` 20.3 s (every level walked for its fields).
  Before it, `levels.test.ts` 125.9 s, `render/reduced.test.ts` 99.1 s, `render/palette.test.ts` 38.4 s. Look there first.
- **A test that reads what another made passes alone** (found in order 35): `alive/props.test.ts`'s "no prop is neon" read the inks the
  first test's walk had gathered; asked alone (`-t`), it found none and passed. A planted neon prop showed it. *Each test draws what it
  reads (a walk made once, by whichever asks first).*
- **A planted fault the test cannot reach proves nothing** (order 35): a blink planted in the kit's `drawCarrier` passed the reduced-motion
  test's watch of the kit's carriers, because no level draws its carriers with the kit any more; a light dimmed earlier in its own pass
  is no dimming at all (a pass's lights are drawn at its end). *Plant the fault where the test looks, and when it passes, find out why
  before planting another.*
- **A fixed wait is a guess** (order 35): the blank pictures of orders 32 and 34 were taken before the page had drawn (`--wait=5000` was
  sometimes too short for the encore's files on this Pi), not by the harness. Now the page says when its picture is drawn and the picture is
  taken then; a blank one is named. *Wait for the thing, not for a time; and look for empty pictures by machine, not by eye.*

- **A navigation while the page loads replaces its history entry** (order 36): a stepped page that walked him through Nordmarka's mound
  door at load changed its address to `#jernhaugen` before the load event, which the HTML standard makes a replacement, not a new entry;
  the maze's way out (Back, `history.back()`) then had nowhere to go and the picture stayed in the mound. No player is at a door while the
  page loads, so the page is right; the harness walks in after load (`?debug&walkin`). *A stepped picture can only show what happens after
  load if it waits for the load; when a path goes through history, check `history.length`.*
- **A picture at step 0 of a scene that fades in is black** (order 36): the maze's first pictures at `steps=0` were named BLANK by
  `tools/shots.ts`; the level fades in over 24 steps. *Take a scene's opening a second in.*
- **One drawing of him, not two** (order 36): the maze could draw the viking game's own sheet once his frames and their machinery were
  moved into the kit and the viking build told to keep them in `feel`'s file (`vite.config.ts`); moving them changed nothing in the first
  script. *When two packages need one drawing, give it to the package both import, and say in the bundler where it goes.*
- **A file a debug module shares with the page's chunk splits the chunk** (order 36): the maze's harness imported the ghost's recorder
  and the records' keys from modules the maze's scene also imports, and the viking build split them into small files of their own, a
  fetch more for every visitor; handed in from the scene's module (and the keys as strings), nothing split. *Read the chunks' list
  after adding a lazy module that imports from another.*

- **A stepped picture snaps its camera** (order 37): the camera's jump on a notched phone (85 px in a frame) did not show in consecutive
  stepped pictures at all, before or after the fix, because a stepped page places its camera where it means to be; the jump is the easing
  camera's x lagging behind a turn. `?debug&live=<frames>` runs frames as the page runs them (the kit's loop takes the frame's time as given:
  start it at nought, then a sixtieth of a second a call) and lists the camera's moves. *What exists only from frame to frame needs frames;
  find the cause in a test (the frame test's walk) before photographing it.*
- **A module the bundler is not told about lands in the first script** (order 37, again): the kit's `himviews.ts` (only the maze draws it) and
  `safe.ts` (only `?debug` sets it) both went into the viking page's first script, 0.7 and 0.17 kB, because its `manualChunks` sends every
  module it does not name to `index`. *After adding a kit module, build and read the first script's size; say in `vite.config.ts` where it goes.*
- **A test's planted fault may miss a canvas** (order 37): the maze's scene draws its world's pass onto a scratch canvas and then its bursts
  and its doorway's glow onto the street's own; the first watch recorded only the pass, and two planted faults (a burst with reduced motion,
  a blinking glow) passed it. *Record every canvas a frame draws on; plant a fault on each.*
- **The first frame of a curse is drawn a step behind** (order 37): the page draws each frame between the step before and the step after
  (`alpha`), so the frame of the step the curse takes him on shows him where he was a step before. A watch that wants the world held must
  start a frame later.
- **A steady diagonal from a contradicting drawing** (order 37): with stickiness between two angles, a drawing that disagrees with the
  way he sets off (his face as he walks up a diagonal) has to be resolved once, and an early, noisy estimate of the way resolved it wrongly
  now and then; waiting for a steadier estimate only then fixed it. *Measure a sticky rule on every angle with noise before choosing its
  numbers (a sweep took a minute).*

- **A kept box squashes a drawing made for a grown one** (order 38): the gull, the crow and the scooter were drawn for the box a quarter
  larger and drawn into the box seven levels keep, so `parts` moved every row in proportion and merged some: the gull's raised wing lost a
  row, the scooter's wheels went under its deck. On the sheet at four times the gull was a lens; in place at phone size it was worse.
  *A look met in kept boxes is drawn for that box (`fit`) or from its box's top (`above`); look at it in the level that keeps the box.*
- **A sheet can draw what the page never does** (order 38): the census recorded a jumper's ripple and the track rat's ballast, which the
  page draws plain inside the outline, and the figures tool outlined them with the rest, so the sheet showed "three dots" and "two rings" in
  the warning red that no player sees. *Before judging a figure by its sheet, check the sheet draws it as the page does; when a tool
  misleads, mend the tool (`noPage.plain`).*
- **A beat can be measured** (order 38): "the wings do not read" became "two frames of the pigeon's beat are 5 pixels apart at their best
  overlay", which found the wasp too and is now a test. *Overlay two frames the way that makes them most alike before counting: a bob of a
  pixel otherwise counts as a whole silhouette's difference.*
- **A script outside the repository that imports a workspace package by name** (`@larshansen/pixelkit/...`) made Bun look for it on the
  npm registry (a 404; nothing was sent but the package's name). *From a scratch folder, import the repository's files by their path and run
  `bun --no-install`.*

- **A tell that is only a movement is nothing with reduced motion** (order 39, found by order 38): the salmon's water and the track rat's
  ballast were drawn under `!view.reduced` since order 23, so the players who asked for less motion saw no warning at all; every test held
  that nothing blinked, and nothing did. *For every warning ask what it is with reduced motion, and hold that it is something (a still mark
  there for the whole of the tell), not only that it does not blink.*
- **Finding a figure in a picture by its colours** (order 39): the street's backdrop is washed toward the air, a lean and a sheen recolour an
  invader, the dark recolours everything, so an exact match finds little and a loose one finds a one-toned piece on any wall of its tone.
  What worked: for what the page outlines, the outline by its exact colour by day, only the cluster that joins the one nearest the middle (a
  thrower's own outline beside its shot was counted at first and halved the measure), the same pixels under the other sky; for the rest, a
  match within 24 a channel with every colour of the piece found; and a pixel beyond a prop's edge that belongs to another piece (a railing's
  next span, a lamp's head over its post) is no edge. *Look at the found place in a crop before believing a number; a 0 was a bad match
  every time.*
- **A new test that outlines under a stand-in document leaves its outlines noted** (order 39): the next test to draw over a level's dark found
  them and made their glow with no document, three failures in a file that passed alone (order 32's lesson about shared state, again).
  *A test that puts up a stand-in document forgets what it drew before taking it down (`freshRings`, `forgetShapes`), and restores the paint
  target and the view; run the whole suite before believing a new test.*
- **A piece laid over another can hide an eye** (order 39): the bishop's guard's levelled halberd crossed his face on the frames his body
  dropped a row. *Ask the census for every frame's eye pixel after redrawing a figure.*
- **The worst by a measure is not always the worst to a player** (order 39): carriers and benches measured lowest at their edges, but they are
  told by their role's mark (the paint, the cyan corners); a level pinned to day is never seen at night. *Rank by the sky it is met under, and
  say what the measure does not count.*

- **A picture pair measures a tell only where nothing else moves through its window** (order 40): the track rat's tell measured 4.8 off
  what was behind it because a train left the station behind it between the two pictures, and along a route he walks through the window
  himself. What is exact is two builds' pictures at the same step (the world is the same, so every pixel that differs is the change), or the
  drawing alone recorded in a test. *Stage a tell where its world is still, or compare builds, and look at the pair before believing it.*
- **`?debug&look` on an upright phone puts the point two thirds down, and clamps at the level's edges** (order 40): a crop "round the middle" missed
  the subject. `?debug&where=<wx>,<wy>` writes where the point is into the picture's two bottom-left pixels: read it, do not guess.
- **By day nothing changed, so it need not be photographed three times** (order 40): `tools/shots.ts` starts a browser a picture (3 to 4 s on
  the Pi); 648 pictures were cut to 372 by taking each place by day once. *Count the pictures before a batch, and take what cannot differ once.*
- **A line round a shape is round its shape, not round everything drawn with it** (order 40): the skilling's glint, a star that crosses it six
  steps in a hundred and fifty, sticks out of its frame; the line goes round the frame and the glint is drawn over it. The test found the
  difference. *Say in the test what the shape is.*
- **A tell that is state, not clock, needs the state before it to be drawn "a step before"** (order 40): a pad about to sink and a wall about to
  close are on because of where he stands; drawing at `t - 1` with today's state shows the tell still. The test keeps a copy of the level's own
  ground (`structuredClone`) and where he was, a step before it came on.

- **Firefox's `--screenshot` with a relative folder writes nothing** (order 41): a copy of `hand.ts` run with a relative output folder measured
  every page and saved no picture, each reported FAILED. *Give the tools absolute paths.*
- **A stepped picture can show two things at once that never meet in play** (order 41): `?debug&card` puts the card up over the level's
  first frame, so the plate with the place's name lies under it and the pad stays drawn beside it (the page hides the pad a frame later, when
  a card is up). The look-first table counted neither as an overlap. *Before calling two elements a clash, ask whether play ever shows them
  together.*
- **`?debug&fetch=hang#akershus` with no progress opens the map** (order 41): Akershus is not open, so the page goes to the map and no board
  shows. Pretend the station before it cleared (`&cleared=langkaia`).
- **A word's contrast measured in a picture is noisy** (order 41): letters are smoothed into their field, so the pixels of a white word on a
  translucent button are mostly in between, and a pressed button that had gone white over snow still "measured" 9 from what showed through
  it. Where the colours are known (the stylesheet's, the kit's plate), work the contrast out over every ground the levels paint, and use the
  pictures to see.
- **A small layout rule in the first script costs more than its lines** (order 41): the boards' rows cost 172 bytes there; asked of the map's
  lazy look (which already brings its words) they cost 52. *Ask whether a rule belongs to a lazy file the page already waits for.*
- **A test that reads a stylesheet's rules** must take its comments out first (order 41): a comment before a selector list became part of the
  first selector, and the rule was not found.

- **A stepped picture on a touch screen is framed before the pad is up** (found in order 42): the pad stays "off" until the page's first frame
  says it is up, and a stepped page frames its camera once, before that frame; so the camera of every stepped picture on a touch screen
  has made no room for the pad. A browser's resize observation lays the page out again at once (with the pad up); headless Firefox delivers
  none. Order 41's picture of the map on its side showed Ekeberg's lowered board touching the move pad, where the camera of the second frame
  in a real browser stands 22 px higher. *On a touch screen, lay the stepped page out again before measuring (`__game.layout()`, as order 42's
  scratch copy of `hand.ts` does), and model the camera in a test as the page frames it (`frame` with the pad's room).*
- **A style sheet kept in a script ships its comments** (order 42): the maze's cards' CSS is a string in `panel.ts`, and its comments went to
  every visitor of both pages. Moved into the script's own comments, the maze page's first script went from 32.12 to 31.86 kB.
- **What the first script carries for others can be read off it** (order 42): built without minifying, every top-level binding the first
  script declares and its own code never uses, only exports, is there for a lazy file (`who-uses.py` in order 42's scratch folder). A whole
  module of such bindings can move by the bundler's rule (the swatches of one level were there because the rule sends what it is not told
  about to the first script); a binding beside others the first script uses needs its module split (`runecells.ts`, the kit's
  `launcherart.ts`). *Read the module list and who imports what, not only the size.*
- **A safety net nobody stands on** (order 42): the page drew the kit's plain carrier and plain ledge on a beat where a level had no drawing of
  its own, and no level was without one. *Ask which levels a fallback is for; if none, take it out and hold that none needs it.*
- **A function only `?debug` calls, reached through a module every page imports** (order 42): the kit's `launch` imported the harness's
  stepping, so the harness was in every visitor's first script though only `?debug&steps` reads it. The harness now carries its runner, and
  the page fetches the harness with its `?debug` code.

- **Turning the pad off also takes its room from the camera** (order 42): put "off" under the opening card, the map dropped while the card was up
  and eased back about 20 px as it went; hidden by the style sheet instead (`body:has(.card.story) .pad`), the pad is gone and the camera keeps its
  place. *Ask what else reads a switch before using it for a new case.*

- **A far view can be hidden by the level's own nearer layers** (order 43): Vigelandsparken's limes and maples (its mid and near layers) covered its far
  layer at every place but the gate on a phone on its side, and Bygdøy's woods its city; the first landmark drawn there was invisible in every
  picture with the play. *Look at a far layer with the play in front, at 844 x 390 where most of it shows, before drawing more into it; open the
  nearer layer where the place opens, or raise the far one where the view climbs.*
- **A thing in a far layer is placed by the world x it is seen from** (order 43): `layerOrigin` is taken from the view's middle, so what a far layer
  draws at world x is in the middle of the screen when the camera's middle is there, by day and with reduced motion alike. Placed by a layer pixel
  beyond the level's width it is never seen with reduced motion. And a thing that comes round every N world pixels comes round every N x 0.12
  pixels of the screen in the far layer.
- **A farther row of a split layer stands a quarter on** (order 43): order 23's split rows draw every other tree at `wx / 0.75` (`spedX`), so a gap
  cut by `wx` left the farther row standing in it. *Test a rule about where a thing stands on where it is drawn.*
- **The far view alone, by a scratch build** (order 43): two switches in a scratch copy of `main.ts` (the sky and the far passes only; the sky only)
  showed each far view without the play, and the far view is the pixels where the two differ (`o43/before.md`). Nothing of it is in the repository.

- **A far piece at a level's start is somewhere else on each phone** (order 44): the camera is held at the level's left edge there, so the view's
  middle is 120 art pixels in upright and 211 on its side, and a piece at world x stands 91 x (1 - the layer's speed) pixels further right on its
  side than upright; and on its side the page's bar covers the canvas's top 40 art pixels. Korketrekkeren's TV tower was behind the restaurant
  upright, behind a sign's bubble or the bar on its side, until it was placed for both. *Place a start's landmark for both sizes and look at both.*
- **A lit row of windows is a stripe of the paint** (order 44): Østensjøvannet's blocks first lit whole rows of windows after dusk, and across the
  lake they read as yellow ledges. *Light single panes with dark between them.*
- **An even line where a jagged one was hides what lay in the dips** (order 44): the sunrise's warmest bands at Østensjøvannet showed in the dips
  between the old jagged hills; Østmarka's even line covered them and the glow was gone. They lie along the line now. *Before and after, look at
  what was seen through what you replace.*
- **Pale far things vanish against an evening sky** (order 44): the haze washes toward the sky's own air, so a pale concrete tower in an evening
  level was the sky's colour. Against a low sun it is a dark silhouette. *Draw what stands against the light dark.*
- **A level's middle layer can lie wholly under the view** (order 44): Gamle Oslo's houses of Kampen are drawn below the roofs he walks on, so a
  church among them showed its spire's tip at most; in the farthest layer, nearer than its hills, it is seen. *Look where each layer is on the
  screen before choosing one for a landmark.*
- **bash 5.2 reads `&` in `${var/pattern/replacement}` as the match** (order 44): `${U[@]/\?debug/?debug&faronly}` gave `?debug?debugfaronly`.
  Escape it (`\&`).
- **A background command that keeps a pipe open never ends** (order 44): a build script piped into `grep` started its preview servers with
  `cd ... && nohup ... &`, and the backgrounded subshell held the pipe, so the command never returned. Start servers with `setsid`, all three
  streams redirected.
- **A flat band is a field** (order 44): Korketrekkeren's farthest water, drawn as two flat bands to save copies, filled more than a 250th of what
  the level paints, so the palette test held it as a field, and a paler tone than the plane's came 10.0 off the calm outline; the warning and lights
  tests, which were run, did not look. *After drawing anything broad, run the palette test too, or the whole suite.*
- **The map's far layers have no haze** (order 44): the same far shore the levels share is rawer on the map, and its ochre houses came 9.5 off a
  coin's copper there, where the levels' washed ones did not. *A shared drawing is held where each user shows it.*

- **A "390 x 844" picture at a pixel ratio of 1 is not a phone** (order 45): `tools/shots.ts --size=390x844` gives the page a view of 391 x 845 art
  pixels; a phone at a ratio of 3 shows 293 x 634 (the kit's `viewFor`: the 240-pixel minimum width sets 4 device pixels an art pixel), 271 x 481 at
  360 x 640. Orders 43 and 44 judged the upright far view on the larger view. *Look at an upright frame as a phone shows it: `tools/glance/hand.ts`
  (a pixel ratio of 3, a coarse pointer, the page laid out again), not `shots.ts`.*
- **A comment that says a case is handled can be wrong about what the handling moves** (order 45): `climbed` returned nothing upright because the far
  layers there "are already moved round him", but `farPass` moves only what a layer places by the screen; what it places in the world (every landmark
  of orders 43 and 44) stays at its world height, so from Akershus's walls Rådhuset's towers never showed upright. *Read what a shift moves (here: the
  view's `camY` moved one way and the transform the other) before trusting it covers a case.*
- **The canvases can be read** (order 45): every depth's canvas is at art pixels, and the wrapper page of `hand.ts` is the game's origin, so it can
  read the sky's, each far layer's and the street's alpha row by row: how much of a row the street covers, how much far view shows, how plain a
  row is, exactly, in one load, where order 43 needed a far-only and a sky-only scratch build and three pictures. And `__game.still()` after moving
  `__game.body` sweeps a whole level in one browser (1,525 places in a few minutes).
- **Layers for nothing** (order 45): a gradient's stops can carry thin lines (a stop either side of a pixel), so the ground's layers under him are
  one fill a column group, not a rectangle a layer.
- **A test of pixels upright wants its own small canvas** (order 45): the warning test's walk is 320 x 200; an upright frame is 293 x 634 and its
  bands are what the passes leave. `render/upright.test.ts` composites the sky, the shifted and washed far layers and the street in typed arrays
  (fills, see-through fills, the brush's gradients, `source-atop` for the haze and the tint) and draws each pass once a place, washing it per sky
  (no far layer draws differently under another sky). Time it on a quiet Pi: under the batch of pictures it took twice as long.
- **A test as fast as its process lets it be** (order 45): `render/upright.test.ts` drew its frames in 7 s alone and in 18.7 s in the suite, right after
  `render/reduced.test.ts` (each file's time from `bun test --reporter=junit`; run as a pair, the two showed it at once). Not the heap (a full GC first
  changed nothing), not a stand-in document left behind: the same functions (the kit's `R`, the tiles' drawing, the bot) had been through every kind of
  stand-in canvas there and ran two and a half times slower after. In workers of their own (`render/upright.worker.ts`) the frames take 5.8 s in the suite
  too. *When a test is slow only in company, time it in pairs with the files before it, and put costly drawing in a worker.*
- **`pkill -f` with a pattern in your own command line kills your own shell** (order 45, again, as the playbook says): `pkill -f "bin/final.sh"` in a
  command that also named `bin/final.sh` ended the command itself; the batch's child went on and had to be found by its process number. *Kill by PID.*

- **A lighter dark hides its own lines** (order 46): order 45's layers under the ground were steps of the dark's alpha, which showed over a near-black;
  over ground of nearly their own colour (dark wet earth over earth) they vanished, and the plain runs under him grew from 8 to 16 % of the screen. In
  the material's own tones each line is its own colour (the tone lit, the tone in the joint's shade). *When a band's colour comes nearer what is
  under it, measure the plain runs again.*
- **Water toward the ink passes his tunic** (order 46): the harbour's blue mixed toward the game's ink goes through a navy 6.5 off his tunic; the
  upright test's colour check found 324 such colours at once. Toward a dark teal it keeps 11 or more off. *A dark made by mixing toward the ink
  passes every blue on the way.*
- **A test's walk sees only the size it walks** (order 46): `render/warning.test.ts` walks every level at 320 x 200, so far-layer drawing made only
  for an upright screen (Ekeberg's fjord below the viewpoint) is held by no test; its colours were washed and tinted by hand as that test does
  (`o46/bin/farcheck.ts`), and two came within 10 of a role. *Ask which test sees a new drawing; if none, check it the same way by hand and say so.*
- **A far layer drawn for a view of the usual height leaves what it draws short upright** (found in order 46): Gamlebyen's dawn is drawn in its far
  layer, so upright it ended at that layer's window and the night stood over it with an edge, on origin/main too, since order 45 drew the window
  round him. *Upright, look at every state of a level's sky (dawn, a storm), not only its start.*
- **Three tries as three builds of one switch** (order 46): a scratch constant in the brush picked the try, set with `sed` and built three times into
  three folders served on three ports, so one address list gave the three side by side; the switch was taken out before the first commit.
- **A picture already taken is a picture** (order 46): order 45's final upright pictures were made from the code origin/main has; six taken again
  from origin/main's build were byte-identical, so its 320 served as the before, which saved half an hour of a busy Pi.

- **A run file can carry a drawing's name** (order 47): the sloppy player writes what hurt him as `kind:look@column`, so a look renamed for a
  new drawing (a hedgehog drawn as a hare) changes the run files wherever that enemy ever hurts. A figure of its place's own is drawn as
  another look (`EnemyDef.drawAs`) and keeps the look's name. *Read what a check's output records before calling a change "drawing only".*
- **A layout worked out every frame jumps with the camera** (order 47): the talk panel went from under the stage's floor to under the bar the
  frame he jumped onto a speaker. It keeps the room it found for a line while the line is up, and stands at the far side of that room from the
  play. *Ask what moves under a screen-space layout, and hold it still where it can be.*
- **A line's age is the line's own** (order 47): the panel first counted a line's age from the frame the page first saw a panel, and under
  the harness the music had already shown the same shout, so a line said a second ago came up as if new (slid out, its flash at full). *Keep a
  thing's clock where the thing is.*
- **Optional chaining costs the first script more than it looks** (order 47): the build writes `a?.b` as `(t=a)==null?void 0:t.b`; the page's
  talk wiring first cost 304 bytes gzipped, 174 once its bookkeeping moved into the level's hook. *Put logic in the lazy file that already
  knows the case; leave the page one call.*
- **Two expressions can be one** (order 47): the hero's calm and set faces were 21 pixels apart at 56 x 56, near enough to read as the same
  face at a phone's size; a test now holds every pair of a speaker's expressions 40 or more apart. *Count what tells two drawings apart.*

- **A sheen paints a figure's top edge** (order 48): Slottet's balloons in laser orange and acid green each got a neon hat (the sheen lights
  the top of every body colour it knows), and the cart read as a face (two round blobs side by side over a bar). In the pink and the lime,
  which the sheen leaves alone, each balloon kept its own glint; at two heights, no face. *Before choosing a figure's colours, know which
  the page will recolour (`LIT` in `alive/glamour.ts`, the level's lean in `LEANS`).*
- **A level's lean turns a colour into another** (order 48): a hot pink balloon is magenta at Slottet (its lean maps the first neon), and
  magenta is held to a quarter of a figure; the palette test found 33 %. *Look at a figure in its level's lean, not in the frames' own inks.*
- **Warm wood as a prop comes near a coin** (order 48): Frognerseteren's carving in the logs' own brown was 3.8 from a coin's copper and the
  hickory skis 5.4; as a prop each is held to 10. Weathered grey-brown carving and birch skis pass. *Run the props test after drawing any
  wood.*
- **A lazily fetched drawing and a stepped picture** (order 48): the maze's raven's portraits come in a file of their own, fetched as the
  scene loads; the harness steps and draws at once, sometimes before it came. The harness now draws again once it has, before it says the
  picture is drawn. *When a drawing moves to a lazy file, ask what draws before it arrives (the harness, a test) and make it wait.*
- **What a first script carries for a lazy file** (order 48): the maze page's first script grew 0.46 kB with the raven's panel's tags and
  placing in the scene; moved into the panel's own file (the scene hands it the line's key and where he is), 0.22 kB. *Give the lazy file
  the logic and the first script one call (order 47's lesson, again).*
- **A figure in the kit is in every picture** (order 48): his knit band and helmet rivets (`packages/pixelkit/src/him.ts`) changed every
  picture of every level and of the maze; the front page keeps its own person and stayed 28 of 28. *Say so before comparing pictures: "every
  picture differs where he stands" is a kind of difference, and the levels changed beside it need their own check (here: the difference's
  box at his place, nowhere else).*
- **Measure the glamour, not only look at it** (order 48): the share of a look's pixels that differ between its glammed and its natural self,
  on the census the natural test already walks, found what reading pictures had not: the fox (25 %) and the cat (15 %) are orange of their
  own, near the glamour's orange, so their glamour reads tame. *A number per figure finds the tame ones; then decide by name.*

- **A pedestal is not the figure** (order 49): order 48's share of a look's pixels that differ counted everything the look draws, and the
  ring-throwers draw their stone pedestal with them, plain (no outline on the page), the same granite in both selves: 604 of 705 pixels.
  "14 %, granite by the park's idea" was the pedestal; the figure differed 97 %. *Measure what the page outlines; the census marks what
  is drawn plain (`plain`), as the silhouettes' test already used.*
- **A look taller than its box has already spent the stomp rule's two pixels** (order 49): the fox is drawn 12 high on a box 10 high,
  so its ears stand two pixels over the box's top, the most the palette test allows; a wig rising two rows over the ears was four over.
  *Before adding anything over a figure's head, check its box in the levels it is met in (`sizeOf`, `keepBoxes`).*
- **A carrier is drawn whether it is on the screen or not** (order 49): neon added to the sauna rafts' cabins cost six rectangles a raft
  at every place of the level (+36 by day, +72 at night), where the billboard on the screen cost one copy. *Cull by the view in anything a
  carrier draws, and copy it as one piece; measure every place, not only where the new thing is.*
- **A glow follows the commonest neon, frame by frame** (order 49): the wasp's wings lit lime with a magenta edge made lime the commonest
  neon of its raised frame and magenta of the other three, so after dark its glow changed colour with its beat, with reduced motion too
  (`hueOf` in `alive/glamour.ts` works on each frame's shape). On origin/main the gulls' and crows' glows already do. *A mark large enough
  to change a look's colours changes its glow: work out every frame's glow (`o49/bin/glowhue.ts`) and look after dark.*
- **A colour a lean leaves alone** (order 49): the level's two neons (`N`, `n`) are mapped by each level's lean (hot pink is electric blue
  at Holmenkollen, orange at Ekeberg), so a mark that must read the same everywhere (Loki's own wig, his streak) is drawn in a neon no lean
  maps (magenta, lime, the plum's light). *Know which letters the lean turns before choosing a mark's colour.*
- **A test file that fails only after others** (found in order 49, mended in order 50): `render/night.test.ts` failed its three tests when
  run in one process after `palette.test.ts` (the other three files named were bystanders), and passed alone and in the full suite. The
  palette walk drew every enemy through `outlined` on a stand-in document, and each outline was noted for the frame's glow after dark and its
  shape kept; its `afterAll` took the stand-in away and left the outlines noted, so the lane's dark (whose glow over the dark walks the noted
  outlines) made their glow with no document. In the full suite another file's frame had forgotten them first. `thrown.test.ts` and
  `reduced.test.ts` had met it before and each mended itself. *What a file notes on a stand-in goes with the stand-in (`freshRings`,
  `forgetShapes`), and a file puts back the document, the view and the targets as it found them; reproduce with `bun test <a> <b>` in that
  order before suspecting the code.*
- **A glow worked out frame by frame changes with the frame** (order 50): an invader's glow was the commonest of the glamour's colours in
  each frame's shape, so a wing beat (the gulls' plum, its light, the crest's and the sheen's neons each the commonest in turn), a fish coming
  up out of the water, a flame, a chasing row of stage lights changed the glow's colour on every frame, with reduced motion too. *A look's
  glow is the look's: where its frames disagree, it asks for one (`glowing`, a look's `glow`), and a test holds every state of every look.*
- **A walk that does not set the frames' clock** (order 50): the palette test's walk along every route drew each flyer in one frame of its
  beat all the way, as the frames' clock (`clock.t`, which the page sets each frame in `shadows`) stayed where the last file left it. *A walk
  that draws as the page does sets what the page sets; the palette rules held on every frame once it did.*
- **Keyed by place, two pieces at one place look like one that changes** (order 50): a lights census keyed by who drew a light and where
  saw a lightning bolt's two overlapping strokes, and far windows of two layers, as one light changing size; and a light on something that
  moves (a printer's head, a mooring bobbing on the water) as a light that blinks. *Compare what is lit at a place step by step, and tell a
  thing passing from a thing blinking before calling either a fault.*
- **A long run piped into `tail` keeps only its tail** (order 50): a fifteen-minute tool run moved to the background with `| tail -40`
  kept forty lines of a hundred and seventeen findings. *Write a long run's output to a file and read the file.*
- **A card that scrolls can hide its own button** (order 50): order 42 kept the opening card off the home bar by letting it scroll, which put
  its one button under its fold on a phone on its side. *A card's button stays at its foot (sticky) when its words must scroll.*
- **A thin carving reads as an animal at a phone's size** (order 50): Frognerseteren's dragon heads, a neck one or two pixels wide and a
  small head, read as a bird on a pole. *Draw a prop's silhouette for its size on the phone: a thick neck, a large head, an open mouth.*

- **A child's background over its parent's border** (order 51): moving the opening card's bottom padding into its button row (so the row
  could stick to the card's foot) and giving the row the card's cream changed one row of pixels on every card that fits: the card's bottom
  edge falls on a half pixel, and the row's cream was painted over the border's antialiased half. One pixel of the padding left on the card
  kept the row off the border, and the pictures byte-identical. *Moving padding between boxes is not free where an edge is fractional:
  compare the pictures, not only the layout's numbers.*
- **A kept piece is kept by its key** (order 51): the props kit's dragon head was kept as "r" or "l" only, so a second level carving it in
  its own timber would have been handed whichever level drew first. It is kept by its carving's tones now. *When a prop takes a material,
  put the material in its key.*
- **A drawing mirrored mirrors its lettering** (found in order 51): the plough's fleet number, stencilled through the same mirrored spans as
  its body since order 48, read backwards whenever it faced left (parked, and on every way back). *Draw words and numbers in screen order,
  whichever way the thing faces.*
- **What the page lays over a thing decides its top** (order 51): a carrier's back is painted and a one-way ledge's slab lies over each of
  Ekeberg's sculptures, so the moose's head had to stand forward of the paint (a first draft put a yellow stripe across its face) and every
  sculpture's top under its slab. *Before drawing under a ledge or on a carrier, draw what the page will lay over it.*
- **Pieces painted from a closure share whatever their key shares** (order 51): Østensjøvannet's three nest rocks were kept as `c % 3`, which
  is 0 for all three, so whichever rock was copied first gave the other two its outline; nobody could see it until copying them only on the
  screen changed which came first, and two pictures moved. *Key a piece by everything its painting reads.*
- **A new import in a lazy file is paid in the first script** (order 51): importing the kit's `seen` into three levels gave each a new
  dependency, which the first script's preload map lists: 6 bytes more raw, 107 more by GNU gzip (the hashed names compress badly). The same
  two-line test kept in each file cost 9. *After adding an import to a level, read the first script's size again.*
- **Two dark marks read as eyes** (order 51): a chest crease with a gap in its middle made each of the fountain's giants a face on a body.
  *Look at a figure at phone size for faces that are not there.*
- **A shape can be wrong for thirty orders** (found in order 51): Akershus castle's roofs were drawn widening toward their tops (a band of
  slate upside down) since the level was built, and nobody marked it, because every look since asked about tones and detail. *Ask whether a
  set piece's outline is the thing's before asking how it is shaded.*

- **A building that was never a prop has no old props to stand against** (order 52): the props test holds a level's props no nearer any role
  than its flat props were, or than 10, and Slottet's palace, drawn in rectangles since the level was built, came in at 5 from a coin's glint
  (its cream always was). Its old colours went into the test's table, as the nest rocks' had: the bound is the old drawing, not a new
  allowance. *When scenery becomes a prop, give the test its old colours before reading its failures.*
- **A picture taken before the build is not the change** (order 52): a batch of the shots in place was taken from the branch's preview before
  the shots' edit was built, and showed nothing new; comparing it with origin/main's found no difference where one was meant. *Build, then
  shoot; and compare the pair before looking at it.*
- **One dark pixel in a small round thing is an eye** (order 52, after order 51's two marks): a crack drawn as one near-black pixel in the
  middle of the slinger's stone made it an eyeball inside its outline. *In anything under ten pixels, a dark mark goes to an edge or not at all.*
- **A crop at the wrong scale hides what is there** (order 52): a train's door looked unlit in a crop of a sheet made at half size; the full
  picture at sixteen times showed its panes lit. *Crop from the picture itself, at the scale it was taken, before believing a fault.*
- **A light registered over a box lights the box, not the drawing** (order 52): the brown cheese registers a soft light over its 12 x 7
  after dark; drawn as a block with a notch cut from its top, the light showed in the notch's empty corners as grey pixels beside it.
  *When a drawing stops filling its box, look at it after dusk and register its light over what is drawn.*
- **A thing hidden column by column can still be one piece** (order 52): the trains were left in rectangles for three rounds because a
  platform, a tunnel or the slot hides them a column at a time; a clip of the rectangles that show, the piece copied once under it, does the
  same (Ekeberg's tram had shown the way). *Ask whether a clip can do what a loop of columns does.*

- **A palette name only the first script used is a new export when a lazy file uses it** (order 53): Bygdøy's steel shoes in `METAL.pipeShine`
  (Langkaia's, in the first script) and the rose garden's box in `PLANTS.hedgeEdge` made the first script export one more name: 56,026 to
  56,046 bytes by GNU gzip. Mixed in the lazy file from names it already imports, 56,024. *Before using a palette name in a level, ask whether
  a lazy file already uses it (`git grep`), or mix the colour from one that is.*
- **Roofs upside down, again** (found in order 53, after Akershus castle's in order 51): Vaterland's three houses and Bjølsen's mill house were
  drawn with their widest row at the top since Akerselva was built, an inverted triangle on each. *Draw a roof from its ridge down, widest at
  its eaves; look at a building's outline before its shading.*
- **Outside a browser a kept strip draws its whole drawing** (order 53): `keptStrips` with no document calls the drawing once for every strip
  (seven for Fram's hall), and for every view a test walks. Bygdøy's halls drawn in finer columns made the viking suite about 15 s slower
  (Bygdøy's `levelPaint` 2.0 to 5.0 s); the walls became pieces of their own under the ships' strips (`wallPiece`), the pictures
  byte-identical, and a prop's runs are joined down its rows where there is no page (`rectsOf`). *Time the suite against origin/main before the
  last pictures, and per file (`bun test ./file`) to find what grew.*
- **A light behind a nearer building shines through it after dark** (order 53): a light is drawn at the end of its pass, over whatever was
  drawn after it in the pass. Stortinget's right pavilion stood behind the town house by Spikersuppa; it ends where the house begins now.
  *A building's lights only where it is seen, and a building only where nothing nearer stands in front of its windows.*
- **An old colour added to the props test's table loosens its bound** (order 53): adding Slottet's public buildings' old flat colours let a
  prop come within 7.3 of the paint's teal (the statues' old copper), where the new drawing kept 10.9. They were taken out again. *Add old
  colours only where a new prop needs the old bound; otherwise keep the stricter.*
- **A wavy line repeated in rows is a pattern, not a drift** (order 53): Korketrekkeren's gully first had a lit crust every eleven rows shifted
  by a sine, which read as chevron wallpaper; broken crusts every fifteen rows read as snow. *Break a repeated mark by a hash of its place.*

- **A drawing's memory belongs to the play's step, not to the frame** (order 54): a stepped picture steps the rules N times and draws once, so
  an answer that remembered in its drawing (when the birds lifted, how far a stem leaned) saw him arrive at that one frame, whatever the
  N steps before had done; and a test that draws without stepping would see it otherwise again. What answers him is worked out every step by
  feel's step from the play (`stepAnswers`), and the drawing is a function of that and the clock. *Keep what a drawing remembers where the
  rules' steps reach it.*
- **What happens behind him is hidden by him** (order 54): the rose beds' petals fell straight down behind his body as he passed and no
  picture showed one. They flutter down behind him the way he came and lie on the path a few seconds now. *Look at an answer in the frames
  after he has passed, not only as he passes.*
- **A ring on water among the water's own foam is foam** (order 54): two dashes spreading along the surface were lost among the surface's
  own sparkle; a crest a pixel over the surface while the ring is young set them apart on Nordmarka's dark bog, but on Rådhuset's harbour,
  by the ferry lying at the quay and among the fjord's own glints, they still did not read and were taken out. *Draw what answers him a
  step apart from what is there by itself, and take it out where it cannot be.*
- **A colour rule for small things asks which sky they are met under** (order 54): held under every tint, the snow off Holmenkollen's
  spruces came 9.6 from a coin's glint at night, in a level pinned to the day; and grey birds came near his helmet only because every grey
  does. The answers are held off every role by day and off the warning red, the paint and what he takes under the level's own sky; the
  place's own colours (its snow, its bog) are exempt from his and the calm pale, never from those three. A planted red jackdaw had passed a
  first version that exempted everything the level paints (Akershus paints the warning red). *Exempt what the place paints only from the
  soft roles, and plant the worst colour to see the test fail.*
- **Where a level warns with a thing, the same thing cannot answer him there** (order 54): dust is Gamlebyen's closing wall's warning, the
  water stirring its sinking stone's and the serpent's ring of foam its rising, so Gamlebyen got no dust and no rings; Korketrekkeren's powder
  keeps two tiles from its low branches. *Read a level's tells before giving it an answer.*
- **A suite run while the source is edited loads what is half written** (order 54): a trial suite in the background met a module importing a
  name another file had not yet been given, and its result meant nothing. *Run the suite on a tree that holds still (a commit, or a copy).*
- **Life and answers can be counted by column** (order 54): `o54/bin/census.ts` draws every level's paths along its route into a recorder
  that keeps a fingerprint per tile column, the clock running (what lives) and him moved (what answers, the answers stepped as play steps
  them), and names the functions that drew differently from the stack. The longest stretch with nothing at the street came out of it.

- **Seen at four times is not seen** (order 55): order 54 judged its answers in strips at four times, where the prints, the petals and the
  bog's rings showed; at 1:1 in a band of the screen round him, as a phone shows them, the prints were the snow's texture and the petals and
  rings were not there at all. *Judge a small thing at 1:1 in place, then at four times to see why.*
- **A bird placed where the level's own things are** (order 55): Ekeberg's sculptures carry the slabs he lands on and every slab its
  coins, so a blackbird on a slab stood beside a coin; Akershus's new jackdaws sat at a standing guard's feet, a gull under a glammed gull.
  A small script listing the map round each bird and every enemy near it (`o55/bin/near.ts`) found them all at once. *Before placing a
  small living thing, list what stands round it.*
- **A parting behind him is hidden by him** (order 55, after order 54's petals): reeds that leaned away within eight pixels of his middle
  leaned behind his body and nobody saw them part; taller than he is, they part over thirteen. *Make what answers him reach past him.*
- **A colour the level already paints can fail an answer's rule** (order 55): Slottet's crowd's flag stick is 6 from a coin's dark gold,
  passed as part of the crowd, but a flag lifted by the answer is the answer's and was held to 10. It has a darker stick of its own.
  *When an answer draws an existing piece, run its colour test before reasoning that the piece is old.*
- **The first script's level can answer from feel's file through a hook the page already calls** (order 55): feel's `invasion(level, t)` is
  called after every level's backdrop, so Langkaia's gulls are registered and drawn there and its own file is untouched. A tool that draws a
  level's paths itself (the census) must call the same hook, or it does not see them.

- **A file that draws through stand-in canvases on the suite's thread slows every file after it** (order 56): the light census
  (`lights.test.ts`) drew every scene as a browser draws it, through its stand-in canvases, and the reduced-motion test after it took about
  10 s more of its 46; forgetting every piece, sheet, stamp and shape the census had made changed nothing, and the same census in a worker
  first left nothing behind. Found by groups of files run before the slow one (`bun test <files> <slow>`, a JUnit report each), then a
  copy of the slow test with a preload of the suspect (`bun test --preload`), and the suspect in a worker. *Put a test that draws every
  scene through stand-in canvases in a worker of its own (as `upright.test.ts` and now `lights.test.ts`); time a slow test after each
  file before it, not only alone.*
- **A rule placed by hand drifts** (order 56): order 55 checked its birds with a scratch script and still left its own new jackdaws a
  pixel from a coin and a gull eight pixels from the glammed pigeon that starts beside its bollard. A test of every resting place found ten
  birds and thirty crowd flags at once. *Make a placing rule a test the first time it is written down.*
- **A rule kept is not a thing seen** (order 56): Akershus's jackdaws moved to the only merlons a tile from the coins stood behind the
  cannon at the wall's end, and a sparrow moved clear of the bench stood over a bollard; the test passed both. *After moving a thing for a
  rule, look at it in place.*
- **White on white is no rim** (order 56): the prints' lip in the snow's own white vanished on the crust's white top rows; lower in the
  crust it shows a little. *A light edge needs a darker ground beside it.*
- **A thing whose answer is its face needs its face seen** (order 56): a newspaper's page lying flat in a side view is a line two pixels
  high; only tumbling does it show a page, and then for a second. *Ask what a thing looks like from the side before building it.*

- **A colour is chosen for the pass it is drawn in** (order 57): the mound's still layer goes through the night's tint, so its colours are
  daylight colours that the tint lands where they should (the floor's orange lands on a brown); the kit's near-black chosen for the hill
  landed on navy, which read as water round the tunnels for 21 orders. What the scene draws over the pass is untinted and stands paler.
  *Draw a tinted layer's colours through the tint before judging them (`o57/bin/still.ts` does), and know which side of the pass a thing
  is drawn on.*
- **A texture must stay under the tell it carries** (order 57): rotten boards on the crumbling floor were a better "rotten" than a slab,
  but their dark gaps hid the cracks that say how near it is to falling. *Put the tell first in contrast; the material's marks under it.*
- **A thing drawn in the wall's material reads as wall** (order 57): a sliding wall's sleeping top drawn as the lining's stone sunk in its
  slot read, at a phone's size, as a wall across the corridor, where he may walk. *What he can walk on keeps the look of what he walks on.*
- **A brush made for levels may read the map wrong** (order 57): order 45's brush under the ground took the map's foot, open over the fjord
  (drawn as its far layer, not as water tiles), for a pit and darkened the whole fjord upright. *Hand a shared brush only what it was made
  for (`dipOnly`).*
- **Measure an edge as it reads** (order 57): a card's outermost pixel against the ground outside said the new ink edge was worse over the
  dark; the card is read by whichever of its first pixels stands furthest from the ground, and that was as before over the dark and twice
  as far over the light. *Measure the few pixels a thing is read by, not one.*
- **Inset shadows draw a frame that moves nothing** (order 57): a pseudo-element outside a card that scrolls is clipped and scrolls with
  its words; inset box shadows are painted inside the card's own border box, under its words, and stay put. *For chrome that must not
  move a target, draw inside the box.*

- **The longest plain run misses a plain sky** (order 58): the upright test's measure, the longest run of plain rows, was under a fifth of
  the screen in every level, yet most day skies were plain blue from the bar to the far clouds, broken only by one streak. Counting every
  plain row over his head (0.30 to 0.40 of the screen in the day skies) found them. *Measure the share as well as the longest run.*
- **What the kit repeats past the map's foot can read as another thing** (order 58): `drawBelow` carries a map's bottom row on down a tall
  screen; under Østensjøvannet's two-tile lake that row was its bed, so a third of the screen under the water was the bed's dim blue tile
  over and over, and read as deep water. *Upright, ask what the map's last row is in every column before trusting what lies below it.*
- **A measure of detail cannot tell the right material** (order 58): the repeated bed tile had stones and weed in every tile and measured
  less plain than mud; mud in the island's own bands (a band in every tile's height) came near it and reads as what it is. *When a measure
  and the reading disagree, follow the reading, say so, and bring the measure as near as the material allows.*
- **Draw a fuller fall behind, not in front** (order 58): flakes drawn over everything could hide a thrown thing or a ledge; drawn in the
  street's backdrop pass they fill the sky and the far view and can hide nothing he meets. *Put what thickens the air behind the lane.*
- **An alpha under a tint is drawn twice dim** (order 58): far flakes at 60 % in the street's pass were nearly lost under the night's tint,
  which darkens what it covers by its own alpha; opaque, the tint alone darkens them, as it does what is far. *Let the pass's tint do the
  dimming.*
- **A thing hung in the air reads wrong upright** (order 58): Akershus's hoist's beam stood over the moat with nothing under it for thirty
  orders; on its side the beam and the water are seldom in view together, upright they always are. *Upright, look at what holds a thing up.*
- **A seed a level keeps shared skies apart** (order 58): every day level drew the same streaks, far clouds and kit's clouds in the same
  places; the near clouds take their shapes and places from a seed of the level's own. *When a brush is shared, give each user a seed.*

- **A thrower that never throws along its route is no proof of anything** (order 59): along Holmenkollen's and Gamle Oslo's routes the kids
  never threw because each route meets its kid between two beats; for a player standing in reach they throw. Only following the snowball
  for one step found that the kid under the jump throws nothing at all. *Census the route, stand him in reach by hand, and follow what
  is thrown for a step; three questions, three answers.*
- **"Lower than the slope" is true under the slope too** (order 59): the shots' hit test asked whether a shot was below a slope's line at
  its x, not whether it came down onto it, so under the inrun every throw was a hit at once, for 49 orders. *A test against a line
  needs the side it is crossed from.*
- **A fault found while Lars has not played is written down as it is** (order 59): a test states today's behaviour, marked as a fault kept
  until he says, the one-line mend beside it, and the question goes to him; the run files stay as they are. *Mend on his word, not before.*
- **An address for a person is code, and is checked like code** (order 59): of 64 first guesses at places, 8 did not come up: `x=` alone
  drops him on the first thing to stand on from the top (a roof, or a cellar under the street when `y` is too low); over water or a gap
  it leaves him at the start; a live page moves him on a sledge, in a gust or on a moose that walks out of view; a map address without
  `#kart` opens the first level in a browser with no progress. `tools/links.ts` found each, and only looking at its pictures found the
  rest (the moose off the screen, him inside the ground). *Open every address you give, as the phone will, and look at what it shows.*
- **A live page can be stepped by hand where nothing fires a frame** (order 59): `window.__game.frame(t)` two hundred times, a sixtieth of
  a second apart, is what a phone does in three seconds (the place's name gone, what lives having moved); a stepped address
  (`steps`) is a still picture and right only for a moment that must be held.
- **A tool that reads a session's scratch folder dies with the session** (order 59): `review.sh` and `frontgate.sh` had one session's
  `/tmp` path in them for 40 orders. *Take a folder as an argument with a default on disk, and say in a sentence what is missing.*

- **A rule that places by one side, with a clamp that keeps it on the screen, lands where the rule meant to avoid** (order 60): since
  order 13 a boss's words stood beside its head on the side away from him, and the kit slid any bubble back onto the screen; at the
  screen's edge the slide put the plough's three lines over him and under the pad at every size, for 47 orders. *When a clamp can move a
  thing, check what it moves it onto.*
- **A short phone on its side has one plate of room over his head** (order 60): the pad lifts him to about a third of the way down so the
  ground ahead is clear of its buttons (ADR 0043), and at 667 x 375 a sign's two lines reached under the bar at every level. *Size words
  for the smallest screen the pad leaves, not the screen.*
- **A browser profile that runs every level keeps the progress it makes** (order 60): the census ran the levels' routes one after another
  in one profile, so by line 2 the runes were lit and the bar was wider; the sound button went into the notch only then. A player who comes
  back has that bar. *Look at the screens a returning player has, not only a first visit's.*
- **A stepped picture on a touch screen has no room for the pad** (order 60): the camera frames once before the pad is up, and a phone lays
  the page out again when it comes; `tools/links.ts` photographed stepped addresses without that, so a fault the census measured (with
  `__game.layout()`) did not show in its picture. *Lay a stepped page out again before photographing it as a phone shows it.*
- **The Pi's font is the widest the game is seen in** (order 60): `system-ui` at 600 is DejaVu Sans Bold here, wider than San Francisco
  or Roboto; a line measured here runs off where it would not on a phone. Measure for the widest and break by the phone's own measure.
- **A relative path is relative to whoever writes it** (order 60): Firefox's `--screenshot` with a relative path wrote nothing, and a
  script that changed directory first put its folders inside the repository. *Hand tools absolute paths.*

- **A number a test assumes goes stale without failing** (order 61): the frame test held every word under a bar it took to be 80 px tall
  upright; the browser lays a first visit's bar out at 85 (ten slots of 34 px, and the run's row break, an empty line, gives two gaps
  of 6). Nothing failed because nothing measured it. *Where a test stands for the page's layout, take the number from what lays it out
  (a model of the stylesheet, checked against the browser), and hold it.*
- **A model checked against the browser finds states the census did not try** (order 61): the bar's model, given a returning player's
  two-digit lives and the gold count, said the map's one row on its side has no room at 844 x 390 with a notch, line 2 open and gold
  found; the census had measured that size only without gold. *Run a model at the worst counts, not only the measured ones.*
- **Let a row wrap where it must, not at a width** (order 61): a media query under 760 px mended the map's bar at 667 x 375 and missed
  844 x 390 with a notch; letting the bar wrap on its side changes nothing where its one row fits, and puts the run under the links
  wherever it does not, notch or font or count. *Where the cause is room, let the layout decide, not a breakpoint.*
- **A grid stretches its targets** (order 61): two by two, the map's links were each half the bar wide (181 px at 390); in a row each is
  its words' width (59 to 106 px), still 56 tall. "At least its present size" can be read as either; say which reading was taken.

- **A target is where the browser answers, not its box** (order 62): asking `elementFromPoint` at every pixel of each target found what
  measuring boxes had not in 41 orders: a row laid out after a target lies over its reach (order 61's own wrap put the run's row over
  the links on its side, so a link answered 35 px tall; the rune slots under the map's sound did the same), a 56 px target with the
  kit's round ends answers as a pill, and a target that wraps under another's reach loses half of itself to it (the mound's level under
  its way out). *Measure what a tap reaches, and how tall it is across the middle, not the bounding box.*
- **A census's measure needs its noise taken out before it is believed** (order 62): the first run called every disc "covered" (its
  corners fall through), every pill's end, a box's last fractional pixel and a scrolling list's rows past its fold; each was a rule of
  the measure, not of the page. The "before" census was run again when the measure changed, so before and after are one measure.
  *When the measure changes, measure the old state again.*
- **Move a box down off the screen's top by its top alone** (order 62): first shifting the way out's and the link's whole 56 px boxes
  down kept them 56 tall but let them reach 10 px further over the row under them, and brought the maze's level 2 px from the list's
  Close; cutting only the part over the top (46 and 50 px, still over 44) reaches as far as before. *Mend the fault, and nothing that
  was not one.*
- **A word centred in its box moves when the box does** (order 62): the pill (a `::before` from the box's top) stayed put when the box
  was shortened, the word in it went 3 to 5 px down; padding under it put it back, byte for byte. *Look at a crop at four times before
  calling a box change invisible.*

- **What is drawn over the view's whole height lies on a taller screen** (order 63): Korketrekkeren's dusk under the trees and
  Østensjøvannet's mist were see-through columns from the view's top to its foot, written for a wide screen whose view is short; upright
  they were curtains from the top of the sky down through the ground under the map, their edges seams through both, for 18 orders after
  the upright view came (order 45). A census of plain rows cannot see them (a tint adds no detail). *Draw an overlay over what it covers
  (the trees, the water), with a soft edge where it stops, never over "the view".*
- **A layer's thing takes the ground of the column where the layer shows it** (order 63): Akerselva's farther bank trees (at 0.3 of the
  camera since order 23, at a third further on) took the terrace of their nominal column, a quarter of the level behind where they stood
  on screen, so from the middle terrace on they stood a terrace or two up with nothing under them. *Place a parallax thing by its own
  position in its layer, and look at it where the ground under it changes (a fall, a slope) on the tallest screen.*
- **Something drawn behind a front layer can be lost behind what that layer holds up** (order 63): Slottet's pigeons on the palace square
  were placed by order 55 and checked by order 56's rule against what he takes and fears, but they are drawn behind the crowd, whose
  held flags stood over two of the three. *After placing a thing behind a front layer, look at it in place with that layer drawn.*
- **A stepped address cannot show what needs the camera while it steps** (order 63): `?debug&level=holmenkollen&x=480&steps=0&on=windup`
  stages the kid's wind-up, and `tools/links.ts` called it right, but the "!" never shows in it: feel raises the mark only for a thrower
  on the screen, and a stepped page frames its camera after its steps. The live address shows it each time the kid winds up. *Look at
  the picture of every address for the thing its question names, not only at the checker's verdict.*
- **One walk through all of it finds what each order's own check could not** (order 63): twelve orders had each looked at its own work
  in place; walking every level's route once, both sizes, found five places where two orders' work met badly, the worst of them older
  than all twelve and shown only by the upright view. *Every few orders, walk the whole game once as a player meets it.*

- **Hiding a thing where it would be wrong makes it pop where the wrong begins** (order 64): order 63 drew no Akerselva bank tree
  over a street a terrace lower than its own (it would stand on nothing), and so, up a fall, a tree on the screen went between one frame
  and the next as the fall's edge passed under it, and some went, came and went again within half a pixel of the camera. Stills cannot
  show it; seven trees upright and ten on its side did it along the route. *Decide a thing's place from everywhere it will be while it is
  on the screen, not from this frame, and look at it in consecutive frames as a phone draws them (`o64/bin/phonestrip.ts`: stepped while
  he walks, and live while the camera eases).*
- **HTML over a canvas hides only part of what the canvas draws under it** (order 64): the maze's cards and level list are the page's,
  over the scene; the raven's panel, placed clear of him and of the bar, was drawn under them, its portrait and the ends of its words
  peeping out round a card's edges. Each order had measured the cards and the panel apart. *When a page lays something over a canvas,
  give the canvas's own placing what the page lays over it.*
- **A canvas's edge is not the screen's** (order 64): the view is a whole number of art pixels, one more than fills the screen, so the
  sharp canvas reaches up to an art pixel past its right and bottom, and its top is under the bar. A curse's frame "round the whole view"
  showed only its left side for 28 orders. *Draw what belongs at the screen's edges at the stage's own size, and look at the edges.*

- **A board sized by its words is twice as wide on a phone** (order 65): a sign's board is its words' width in art pixels and 8, and on a
  phone the words are 11 CSS pixels at about a third more CSS pixels to an art pixel, where a desktop draws them at 17 at four: the same
  board is about twice as wide in the level on a phone. Birds placed beside boards by eye in desktop pictures (orders 55, 56) sat behind
  them on a phone: Ekeberg's blackbird wholly. *Measure what is sized by its words at the phone's own scale, in the widest font.*
- **A test slow in company may be no one part of what came before and no heap it left** (order 65): the frame test's walk took twice as
  long after the reduced-motion test as alone; after each of that test's parts alone it took no longer, and after a probe that kept a
  heap as large as the test leaves it took no longer either. What the two share (the play, the bot, the camera's rule) had been through
  all of it. In a worker the walk is as fast as alone. *Time a slow test after each part of the one before it and after a probe of its
  heap; when neither does it, give it a worker.*
- **A stepped page's first frame decides what a phone's never would** (order 65): the talk panel kept the very place it found, and a
  stepped page draws once with its camera framed before the pad's room, then again with it: the first frame's short room left the
  portraits at 48 where a phone shows 56. Keeping the room and letting the portraits be as large as fit there, as order 47 did, until a
  place is chosen for a reason (him), took it out. *Keep what a frame decides only where it decided it for a reason.*
- **A model is believed once it gives the census's own numbers back** (order 65): the bar's model, taught the rune slots that lie over
  the links and the sound, gave order 62's census its 35 px for order 61's wrap on its side and its 36 px for the runes before order 62
  lowered them, but 46 for the sound at 360 x 640 where the census had 44: the sound is hit as a disc, and counting its chord gave 44.3.
  *Check a model against the measure it stands for at the faults that measure found, not only where all is well.*

- **A quiet count that leaves out what moves of play calls a busy place quiet** (order 66): orders 54 to 56's census counted what lives
  on the street and what answers him, and the roadmap carried Østensjøvannet's island as its quiet stretch, 37 columns; counted with the
  enemies the route meets there (three nesting gulls diving from their rocks, a coot) it is not quiet, and nothing on the screen is quiet
  for long anywhere. *Count what a player sees move, not only what the scenery does.*
- **Four workers can be slower than two** (order 66): the quiet count drew every level in about 6 s on one thread, 5.3 s in four
  workers (each loads the whole game, and they share the memory; three times the CPU of one thread) and 4.1 s in two. *Time the pool's
  size; do not assume four cores make four times.*
- **Ask a drawing whether it read where he is** (order 66): the view's `him` as a getter that notes being read told the count which paths
  can answer him at all, so only those are drawn again with him moved; with that and a snowing level not drawn, the drawing took 3.3 s
  where it took 4.9. *Let the code say what it depends on.*
- **Far water rises with the camera; the street does not** (order 66): Akershus's harbour between the piers is the far fjord's plane, its
  line tied to the camera's climb, and eiders placed on the street at the piers' caps came within six pixels of the far shore at the
  cannon shot's highest. A strip of the whole shot found it; twelve pixels lower they stay on the water. *A thing on a far layer's water
  is placed for the camera's whole range, looked at through the move that ranges it.*
- **A bird a sledge comes at is overtaken** (order 66): a flock flies off at about a pixel a step and gathers speed; the sledge does two.
  Set off at the flock's usual 48 pixels the dipper would have flown into him; at 112 it is up and ahead and he passes under it.

- **A texture drawn on every row draws in the sky over a ragged top** (found in order 67): St. Clement's ruin's joints and paler blocks
  were drawn for every row from its highest point down, so over its broken top they stood in the sky as a dashed lattice, for 51 orders;
  every look since read it as a fence or a scaffold behind the ruin. *Draw a material's marks inside the outline, and look at the sky
  round a ragged thing.*
- **Round discs along a rail read as coins** (order 67): the Oseberg ship's shields, first redrawn round with a boss in their old yellow and
  cream, read at a phone's size as a row of skillings along its gunwale, the thing he walks; a round red sun on the raft's sail beside the
  coins over the water did the same. *Ask of any small round thing whether a player could take it for something to take.*
- **A mark drawn across a narrow thing's width is a rung** (order 67): the stems' carving, light marks across a post five pixels wide,
  read as a ladder up the stem. *Carve along a narrow thing, not across it.*
- **A drawing moved into the kit verbatim keeps its pictures** (order 67): Vaterland's houses became the kit's `woodenHouse` with the
  level's materials passed in; Akerselva's pictures stayed byte-identical, and Ekeberg's houses got the same drawing. *Move first, then
  reuse; compare the old level's pictures before drawing anything new with it.*

- **`sculpt` lights a shape by its outline, so inside a solid shape it draws nothing** (order 68): the Monolith's bodies drawn as one
  silhouette came out as a flat column with a lit edge; each body laid into a map of which body every pixel is, back to front, and lit where
  the pixel above or to its left is not its own body, gave each its own rim. *Light many things by their own edges, not by the whole's.*
- **The silhouette's `limb` is thick across, not down** (order 68): a level limb `wide` pixels wide is one pixel tall, and the Monolith's
  first figures under the ledges were lines with a knob. *For a thing lying down, stroke it with a square brush.*
- **A test's drawing in a worker meets the game as the worker loads it** (order 68): the palette test's walk, moved into a worker, found
  "the gull has no eyes": without feel's file (which the test file and the suite's thread had loaded) Langkaia's invaders drew plain. *A
  worker imports what the thread it replaces had loaded; compare the moved test's printed tables with the old one's on the same drawing.*
- **A worker started for every test loads the game every time** (order 68): the reduced-motion test with four new workers a test took
  34.8 s alone; a pool kept for the file's tests and closed after them, 23.5 s (on the thread, 42.6). With the palette and warning tests
  moved the same way the whole suite took 29 s less alone (215 s against 244 on the means). *Keep the workers a file needs.*
- **A stack read for who drew a fill sees the file it is in** (order 68): the warning test names who drew a near-red fill from the stack,
  skipping its own file because `warning.test.ts` has a dot in its name; its walk moved to `warning.walk.ts`, a dotted name, so its tables
  name the same drawers. *When code that reads the stack moves, check what it reads.*
- **An outline can be wrong where nobody looks** (found in order 68, after order 51's roofs): the Monolith's rounded tip had stood two rows
  over its column since the level was built, under the place's name on its first screen. *Look at the top of a tall thing with the plate
  gone (a stepped picture a few seconds in).*

- **A hole in the map with nothing drawn behind it shows the sky** (found in order 69): Slottet's chamber under the street, down the
  manhole and out by the grate, had no back since the level was built, so at a phone's size it was a pale hole of sky under Karl Johan;
  every walk since had passed it on its way. *List the pockets of air under solid ground (`o69/bin/pockets.ts`) and ask what stands
  behind each.*
- **A window of one dark tone reads as a hole** (order 69): Rådhuset's tower windows, dark slate glass in a dark frame, were windows at four
  times and holes at a phone's size. *By day glass takes a little of the sky: a paler pane, a glint.*
- **Courses of one depth with a joint in each read as a wall** (order 69): Ekeberg's quarry, cut in even beds with a joint in every one,
  read as masonry on its side. *Rock is beds of uneven depth that wander and pinch out, and a few long joints.*
- **A glint can be brighter than its material may be** (order 69): the props test holds a material's darkest to lightest under the
  figures' contrast (38.7); a near-white glint in the glass's ramp took it to 58.8. *Put a glint in the band's lightest tone.*
- **Three streams of Firefox, a perf run and the sloppy player at once** (order 69): load 11 to 14 on the Pi, about five pictures a minute
  a stream, so a walk of about 1,750 pictures took some two hours. *Size a walk by that, and start the runs and perf when a stream ends.*
- **A sound can be measured with no ears** (order 70): every sound is the kit's synth, so a pretended AudioContext that records what the
  real code asks for, rendered by the specification's arithmetic, gives every number a meter would (`tools/hear.ts`). *Prove such a
  renderer on what is known exactly (a sine's peak and RMS, a ramp at half time, two voices adding, a lowpass at its frequency) before
  believing its table, and let it throw on anything it does not model rather than render it wrong.*
- **A sound asked for when a rounded position stands still sounds every other step** (found in order 70): `feel`'s "arrive", a clunk for
  a carrier coming to a stop, compares a carrier's drawn place (whole pixels) with the step before; a raft or a log moving 0.4 to 0.6 px
  a step stands still in it every second or third step, so near Akerselva's logs the clunk was asked for about 33 times a second for up to
  48 s, four at once in step at Langkaia. Nobody could hear it, and its test counted hooks, not slow carriers. *Count what a rule fires
  along the runs before trusting its idea; a whole-pixel position is not a stop.*
- **Two floats for one instant** (order 70): a note scheduled at `0 + 3 * 0.1` (0.30000000000000004 s) and its sample at `13230 / 44100`
  (just under 0.3) disagreed by a part in 10^16, so the renderer started the oscillator a sample before its gain's first event and
  that sample played at the gain's default of 1. *Decide a source's first sample by the same arithmetic as a sample's time.*
- **Headless Firefox plays no sound, but it renders Web Audio offline** (order 70): an `OfflineAudioContext` put in place of the
  synth's AudioContext renders the real synth's sounds in a second or two and the page can post the samples to a local server; it
  checked the tool's renderer (63 of 67 sounds within 0.5 dB). It also showed a browser's own way: Firefox seems to take a filter's
  frequency once per 128-sample block, so a burst starting between blocks begins through the filter's default. *A browser can still
  be a witness for numbers it cannot play.*
- **Noise of one visit** (order 70): the synth fills its half second of noise once a visit from `Math.random`, and every burst plays it
  from its start, so a 40 ms footstep's peak differs by up to 9 dB from one visit to the next. *Measure a noise sound on several seeds and
  give the spread.*
- **A body that is faster against a world that is not breaks the world's set pieces first** (order 71): with his gravity a quarter
  steeper squared and nothing else changed, a cannon's throw fell short, a sheep's bounce did not clear its pond, the inrun's flight missed
  the rune hanging in it, the sledge's jump fell into Korketrekkeren's gap. What the world throws must fly by the world's numbers: the
  smallest mend was to let a thrown flight fall as the old body fell. *When the body changes, run every set piece's route before anything
  else (`o71/bin/routes.ts`), and the reach search for what must stay out of reach (a stronger hand in the air took Nabolaget's bracteate
  within reach by a bounce in the warm air).*
- **A first script's last bytes are found in what only one screen needs** (order 71): the body's choice, its times and the map's control
  came to 700 bytes; the snappy table moved to the file the first scene already waits for, the control to the map's own look, and the
  number came back to 391. gzip does not shrink when code does, byte for byte (a shorter line once made it 9 bytes longer): *measure every
  change with the build, not by eye.*
- **Lending a test a page** (order 71): `input.ts` listens on `window` and `document`; a test that defines them for good makes every
  later test file in the same run think it has a page. *Define them only while the code listens or hears, and take them back.*
- **A chunk is made of modules, not functions** (order 72): footsteps by his stride written as a function in the kit's `scene.ts` and
  imported only by feel's file still landed in the first script, with an export more, because `scene.ts` is the first script's module
  (56,643 bytes, then 56,744 when the hand's module went with it); written in `render/feel.ts` they cost it nothing. *To move code out of
  the first script, put it in a module the first script does not import.*
- **A scripted route that clears is not yet a plan that fits** (order 72): with the snappy body ten of order 71's sixteen classic routes
  cleared every ask, yet the sloppy player went off five of them two to five times as often as with the classic body: the perfect run
  came down a step higher than a few steps' error often puts him (on the far edge of a step, a crate, a ledge), and the sloppy player,
  finding itself lower than the route ever went, stops ("offroute"). *Plan a route to come down where the timing's error lands too: on the
  lowest of the places it can (`o72/levels.md`); and read the sloppy table's other ends before its hearts.*
- **A pose picked from the facing alone lies in a turn** (order 73): his facing turns on the key's step while his speed still goes the
  old way for 1 to 15 steps, so a run picked by his place ran its legs backwards and an idle came up where the speed crossed nought.
  *Pick a pose from the motion (his own speed against his facing), and draw a skid from the side he slides toward: mirrored in a turn.*
- **A tap is not a stop** (order 73): the scripted players walk to a mark by pressing a key every other step, so a skid on any slowing
  flickered skid, run, skid a step at a time, and a lean picked by speed came and went. *Show a pose of a moment only after the motion it
  answers has lasted (a stop from four steps at a run), and keep a body's look for the whole of a state (the snappy body leans whenever it
  runs).*
- **Count what the player did apart from what the drawing did** (order 73): "poses under three steps" doubled at first, nearly all a
  landing or a skid cut by the route's own next jump, which reads as a crouch before it. *A census of short poses must say what cut each.*
- **A pose that leaves his box must ask what is there** (order 74): order 73's fall streams the cape two pixels out of his box, and
  dropping down a shaft by a wall it was drawn in the wall for seven steps; a shadow cast under his middle fell on the ground below him
  while he stood at a ledge's edge (205 steps of Slottet's snappy route, which waits at one). Neither shows in a strip on a made-up level with
  no walls. *Draw what reaches out of the box only where the world leaves room (`outOfWalls`), cast what stands on something on what it
  stands on, and look for both along every route with the map's tiles (`o74/bin/walk74.ts`).*
- **Count before looking** (order 74): a step-by-step census of every route with each body (his frame, every sound, his pixels against
  the tiles, his shadow's ground, the camera at the phone's sizes, what answers him) named every fault of the walk in a minute, each with
  its step; the strips then showed each at the step named. Hundreds of strips looked at by eye first would have missed a two-step shadow
  and a doubled ding-dong. *A sound asked once a thing doubles where two things are in step (Bjørvika's hooks; order 71 had made a raft's
  parts one): ask a voice once a step.*

- **A limit on a number is not a mend of its cause** (order 75): the camera's first eased frame at Holmenkollen went 26 CSS px because
  the level's floor (what the camera may show below him) drops for a one-tile gap and rises again a tile on, so the camera dips about a
  hundred pixels and comes back; capping the ease at 24 a frame made the number hold and left the dip. *Find the cause first, say which
  you mended, and draw the frames as a chart before and after (`o75/bin/camchart.py`): a chart shows a dip a maximum hides.*
- **Memory kept by the drawing is not seen by a stepped picture** (order 75): a sign's words kept up after he passes are remembered
  where the page draws (`render`), which a stepped page calls once, after all its steps; `?debug&steps=N` never shows them. *Picture
  what the page remembers from frame to frame with `&live=<frames>` (each frame drawn) or a strip with `every=1`, and count it in a
  census that asks the page's own function every step.*

- **What every figure shares is drawn once, where every figure goes** (order 76): marking 46 enemies' motion one by one found their
  cycles, idles and tells holding and the same three faults in all of them (a turn in a step, a stomp's two steps a pale ghost with no
  outline, a thrown thing gone the step it hits him). Mended in the three places every look passes through (`parts`, `drawBreak`, the
  page's shots), each kind still its own (a bird's feathers, a machine's dent, a face-on look left as it was). *Mark the kinds, then ask
  what the marks share before redrawing any one of them.*
- **A strip in the world's coordinates hides a frame lost to a shift** (order 76): a flyer's frames keyed by its place changed every
  step by a sub-pixel rounding, so its cycle looked like a new frame a step. *Key a frame by its drawing relative to its own feet, and
  say which steps a row's cells are.*
- **A rule that takes a thing away takes its drawing with it** (order 76): the rules splice a thrown thing on the step it hits him, so the
  picture of the hit, held four steps, never showed what hit him. *When a rule removes something on an event, ask what the picture of
  that event shows, and keep the drawing a step or two where the rule does not need it (`struck` in `render/dusk.ts`).*

- **The Pi ran out of memory and restarted** (order 77, 11 December, at 13:34): a scratch script that drew a boss's whole fight kept every
  step's pixel rectangles (thousands a step, for thousands of steps), and two copies of it ran at once (a stray `&` inside a command
  already sent to the background, then a second start). This Pi has no memory cgroup and only zram for swap, so nothing was killed: the
  whole machine thrashed until its hardware watchdog reset it, and everything in `/tmp` was lost. The first try at this order had died the
  same way on 9 December at midnight. *One heavy job at a time (a build, the suite, a strip script, a browser batch), never two copies of
  one and never a `&` inside a background command; a scratch script that draws step by step keeps only the steps it will show (a ring of
  the last few and the windows asked for), stops at a hard cap of steps and takes one thing per process; watch `free -m` before and
  during, and stop a bun past about 2 GB.* Since then `~/.local/bin/pi-guard` kills the largest bun, vite or headless Firefox when less
  than 900 MB is free; a run that dies with no error (exit 137, "Killed") was likely it: its log is `~/.local/state/pi-guard/blackbox.log`
  (the lines with KILLED name what it killed).
- **A boss's drawing in parts is not one picture** (order 77): the serpent's tail was drawn before its neck, so standing at its neck he
  was struck by a tail hidden behind it, and its beaten head was gone in a step while its words said it sinks. The step it hurt him and
  the step it went, looked at whole, found the two; every step of its fight hashed as the pixels end up (not as they are drawn) showed
  that the mends changed nothing else. *Look at the step a thing hurts him
  and the step it goes, drawn whole, and read the words said on that step beside the picture.*
- **Stage a moment as a person would play it** (order 77): order 76 dropped him onto the salmon over its pool, where he cannot stand; the
  real moment, a jump from the log that drifts over it, was found by trying the moment and the keys with the rules (no drawing) and then
  drawn, and the same keys taken in place by the page's own `keys` and `on=manual`. *A strip from a place he cannot be shows a moment
  nobody will see.*
- **A loudness aim is not a gain** (order 78): the order asked for a session near -16 LUFS; the page's sounds measured -48 to -52 LUFS
  over a minute, and the gap is mostly the silence between events, which no gain fills: raising the level until the loudest moments only
  touch the limiter (24 dB) left the minute at -24 to -29. Measured first by BS.1770 on the real synth's record (`hear.ts --minute`),
  then the level chosen by the worst case after a model of the browser's own limiter, not by the aim. *Measure the gap before closing
  it, and say which part of it a change can reach; the rest is a bed of sound, not a louder master.*
- **A hold in the loop meets everything driven by the level's clock** (order 78): the encore's band schedules its notes ahead by the
  steps, so stopping the steps for a hit-stop would have put the beat out (or the beat would leave Loki); the hold is off while the
  band plays. Drawing with the step's own blend during the hold would have shown him sliding back and forth between two steps, and the
  first frame after it a step back: the picture is the held step's, whole, until the game steps again. *Before stopping time anywhere,
  list what else counts it (music, carriers, blends, the camera's ease) and say what each does in the stop.*
- **Room is measured before a button is promised** (order 78): a pause button in the touch bar was asked for; the bar's model said the
  row during a level has 31 px left at 360 wide and 17 (none with line 2) at 667 on its side with a notch, where a tool takes 56 and its
  gap. *Read the bar's model (`render/barmodel.ts`, its rows' `wide` and `room`) before adding to the bar, and hand the question back
  when there is no room.*
- **Music written blind is held by what can be counted** (order 79): nobody on the Pi can hear a note, so the score was written to be
  safe by rule (one mode, a stepwise melody, consonant harmony over an open fifth, no two voices in one register, phrases of two and
  four bars, a loop that ends on a chord leading home with nothing across its seam) and each rule became a test (`score.test.ts`). The
  tests found real faults before anyone could have heard them: a pluck's C ringing into the melody's D a tone above it (twice), and
  leaps of a minor seventh and then a minor sixth into the B section. *Where the ear is missing, write the rules down as tests first;
  then only taste is left for the person.*
- **Two aims that share a number cannot both be met by moving it** (order 79): the minute's loudness (-18 to -16 LUFS as a phone plays
  it) and the effects clearly over the music both turn on the music's level; with the effects where ADR 0061 put them, one comes at
  the other's cost (`o79/sounds.md` has the curve). *Measure both against the one number, choose, and hand the rest back as a
  decision (a duck, or louder effects), not as a missed target.*
- **A short sound and a long one are compared while the short one sounds** (order 79): a stomp reads -34 LUFS over 400 ms beside music
  at -25, though it is plainly heard over it; its peak is a sample, the music's a chord. The fair comparison is the effect's loudest
  50 ms against the music's 50 ms blocks (`shortLoudness` in `hear/measure.ts`). *Choose the window by the shorter sound.*
- **A duck pumps by how often, not by how deep** (order 80): the first duck ducked every sound over a volume, and Langkaia's minute had
  the music down 35 % of the time in 63 dips a minute (every landing, coin and jump); the same -6 dB on the key sounds only (a stomp, a
  hit, the bosses) was down 2 % of the time in 5 dips. But in a boss fight every sound is a key sound: 16 to 22 dips a minute there.
  The loudness the order asked for needed about 3 dB more duck under the coin (20 to 40 a minute). *Count the dips a minute and the longest train before choosing a depth; the music's level is then what the rare dips
  allow, and the rest of a loudness target is handed back.*
- **What is scheduled ahead cannot be taken back** (order 80): the player gives the audio clock half a second of notes at a time, so a
  layer told to stop "on the next beat" still played the notes already given past it. The fall goes on the first beat not yet given
  (up to half a second and a beat after the blow, under the beaten sting). *When a change must land on the music's grid, count from
  what is already scheduled, not from now; or keep each layer's look-ahead short.*
- **A bar line looks busier than it sounds** (order 80): every note's source stopped 20 ms after its sound ended, so at each bar line
  the last bar's notes were alive under the next bar's. A cap on sources at once refused the troll's and the plough's downbeats for
  those 20 ms. Counting 30 ms after the start hid them from the cap but not from the phone (the fights measured 26 again); stopping a
  bus note where its sound ends removed them. *Make what is alive match what sounds, then count it.*
- **An offline model of a live call keeps the past** (order 80): `cancelScheduledValues` in a browser cannot undo what has already
  played, but a renderer that draws after every call would rewrite it; the model keeps a cancelled ramp's history up to the moment of
  the call. *When modelling a real-time API offline, ask what the call can no longer change by the time it is made.*
- **A gap test counts what the change opened, not what the picture has** (order 81): the first test of vertical parallax counted
  holes in the drawn layers and failed every level, because the levels' far views already had sky between their hills and towers; a
  second counted holes that grew and failed on edges that merely moved. What held was asking, of each run of uncovered pixels with the
  share drawn, whether any pixel of it was open without the share; only runs wholly new, shut off from the sky and wider than 32
  pixels count. And it was checked to catch a real gap (Vigelandsparken's plateau at 109 by 83 with the share uncapped) before it was
  trusted. *Compare a drawing with itself without the change, and prove the test fails before believing it passes.*
- **Where the street is depends on what you take for the street** (order 81): averaging the lowest top he could stand on over 160
  pixels let the crates and the fortress's steps beside Akershus's quay lift it, and the mid-ground's bank rose as a green slope where
  the street ran flat; over Østensjøvannet's
  lake the first line had no top at all and fell to the map's foot (a gap 29 rows high). The lowest top within 80 pixels, water's
  surface included, then averaged, held at every camera. *Take a smoothed minimum for a floor, not a mean.*
  And the street is not always in the map: Korketrekkeren's run is a stair of ledges the level adds, so the line stayed at the top of
  the run all the way down and the mid-ground's bank stood there as a wall over the far view; no test saw it, since nothing opened a
  gap (a picture did). Holmenkollen's pit was found the same way: the line did not read its ramps, and over a pit with nothing at
  its foot the bank stood as a grey wall where the far view had shown. *Ask what the level stands on, not only what the map holds;
  look at every level's picture.*
- **Self-copies are not free** (order 81): copying a layer's canvas onto itself under a clip, four layers a frame, cost an upright
  frame about 6 ms on the Pi (its frame time 40 to 50); bounded to the rows where it can show (between the street's line and the
  mid-ground's bank) it cost nothing measurable, and drawn back in strips instead it cost more. The draw counts did not show it
  (one image a layer): the frame time did. *Time a change that copies large areas, by turning it off, before believing the counts.*
- **A check in the frame walk runs forty times a step** (order 81): the band's check, at every screen every third step, cost more
  than the walk itself and put the suite 16 s over origin/main's. Timed with each check turned off in turn, the cost was in what is
  cheap once and dear forty times: every coin of the level tried against every piece, the map's tiles scanned afresh, the carriers
  placed again for each screen. Worked out once a map or once a step, and only for what is on the screen, the band's answers came
  the same at about a seventh of the cost. *Time a walk's check on its own before adding it to every screen.*
- **A rule that cannot fail is not a rule** (order 82): the first rule for him in the colour test ("his blue or his white, whichever
  stands further, 20 off") passed, and a planted colour beside him passed it too: his navy and his white are about 60 apart, so no
  colour comes near both. A second ("half his pixels 10 off any one colour") could not fail either: a search of the colour grid found
  none that takes more than 34 % of him. *Plant a colour that should fail before trusting a new rule; if none can, drop the rule and
  say so.*
- **The eye sees a sky's middle, not its data** (order 82): Akershus's first own sky had its own horizon, its own sun and its own
  clouds, and the colour strip still put it 2.1 from Langkaia's plain day (the visible sky is mostly the gradient's upper half, and
  that was the same blue). A wide band of morning gold in the upper third made it 13 apart. *Judge a sky by the strip and the picture,
  not by how many of its fields differ.*
- **A new horizon moves every far colour** (order 82): the haze washes the far layers toward the sky's horizon, so warming Akershus's
  horizon brought a far roof's brown within 9.6 of a coin's copper, and a sunset's orange horizon brought Bjørvika's sky within 7 of
  the enemies' orange. The palette tests found both before a picture did. *Run the palette tests after every new sky, not at the end.*
- **Near seeds give near numbers** (order 82): the kit's `seeded` is a Lehmer generator, whose first number is the seed times a
  constant, so seeds a few apart (a look's seed times 31 plus 7 a cloud) gave every cloud of a look almost the same place, and on the
  tall upright sky, where a look has more of them, they stood in one column at the screen's edge. Four clouds on a screen on its side
  had hidden it (the camera's speed for each pulled them apart). Hashing the seed first spread them. *Hash a seed built from an index;
  look at a picture with more of a thing than the first design had.*
- **A stepped picture cannot show a hold** (order 83): the stepped harness steps the rules and puts the camera where it should be at
  once, so in every picture before order 83 a lost life looked like a clean put-back. Stepping the page by its own loop and drawing a
  frame a sixtieth of a second (`?debug&film`) showed what a player sees: four frames of the empty place he was hit, then a pan away
  from it. *Picture anything about time (a hold, an ease, a cut) with the page's own loop, frame by frame.*
- **A hold that can be refused must say so** (order 83): while the encore's band plays the loop sets every stop to nothing. A lost
  life's beat begun there would never have been counted down: he would have stayed drawn where he was hit and the Game over card,
  waiting for the beat, would never have come. Found by reading the loop's line, before any picture; now the loop tells feel's file
  (`unheld`) and a test holds it. *Where a request can be refused, give the refusal a way back to what asked.*
- **A picture at a pixel ratio of 1 is not a phone** (order 84): every upright picture since order 12 was taken at 390 x 844 with one
  device pixel to a CSS pixel, where the kit's whole-number scale shows 391 art pixels across. A phone at 3 showed 294. Every contact
  sheet, order 51's walk and every judgement of "him on a phone" since were of a third more of the level and a smaller him than any
  player saw. `tools/shots.ts --phone=iphone` takes the picture as the phone does. *Take a device's picture at its own pixel ratio, and
  write down which device each picture stands for.*
- **A promise in an ADR is not held until it is walked** (order 84): ADR 0008 said every enemy is seen a second before it can reach him,
  and 0019 kept the view 240 wide for it. Walked along every route on three phones it failed 43 times at 240, the least 39 steps: the
  kit's camera lagged its own lead away at a run. A narrower view with that camera failed 117 times; with a lead that grows with his
  speed and the threats kept in view, 2. *Turn a promise into a walk that can fail (and check that it does fail without the fix) before
  arguing about the number that keeps it.*
- **A check that greps is not a check** (order 84): a commit was made after `bun test ... | grep -c pass && git commit`, and the
  frame test had one failure in the output. The grep found passes, so the commit went ahead; the next commit mended it. *Commit on a
  test's own exit code, not on a word found in its output.*
- **A model of a stylesheet must read units as the browser does** (order 85): the cards' model read `36em` at the page's 16 px, 576
  px; a card's em is its own 14 px, so the browser gave it 504, and the pause's card wrapped its four buttons on a phone on its side
  where the model said they fit. Seen only in a picture. *When a model and a picture disagree, find which unit or rule the model
  reads differently, and mend the model before the stylesheet.*
- **A row full to the pixel holds nothing more** (order 85): at 667 x 375 with a notch both sides and sixteen runes the bar's one
  row had 573 px of 573; the larger hearts took 34 more. The bar's model said so at once, where a picture would only have shown it on
  the one phone that has that notch. *Before making anything in a full row larger, ask the model what room each size has, and give
  the smallest screen its own size.*
- **Look at the bar's far end at the widths between** (order 85): at 1280 x 800 with the best time and gold the sound button stood
  about 5 px past the screen's edge before this order (cut by the window's edge, a button's cut edge looks like the window's own).
  Pictures at 1280, 1360, 1400 and 1500 of the bar's right end, side by side, found it. *Crop to the edge where things
  overflow, at each width where a rule changes.*
- **A staged state may skip the frame that would change the page around it** (order 85): `?debug&card` put a level's card up and
  drew no frame after it, so under the staged card the bar stayed as in play (on a phone no links, and not the row a player sees
  there). The level's-end pictures and the census's three `card-*` bars showed the bar in play; the row that had no room at 360 px
  over a real card (the sound alone on a row of its own, 30 px more) showed only in the broken step's picture, which is staged with a
  frame, and in the level's banner standing 30 px lower at a level's first step. `&card` now draws the frame. *Say which parts of a
  staged picture are the staging's before reading them as the game's, and stage with the frame the game would draw.*
- **A script that hides a failed build shows you the last good one** (order 86): the scratch rebuild ran the build under a memory
  guard that always exited 0 and copied `dist` whatever happened; a build that failed its typecheck left the previous `dist` in place,
  and pictures of "the loud test" (mist drawn magenta to find where it fell) were pictures of the build before it. Seen only because
  the loud colour was missing and the feel chunk's hash had not changed. *A build step's exit code must stop what comes after it;
  check that a test build carries its change (a hash, a string) before reading its pictures.*
- **Paint what you cannot find in a colour you cannot miss** (order 86): mist at a third of an alpha over the far hills was invisible
  in the first pictures; drawn magenta it showed at once that it lay behind the lane's own backdrop, where nothing could show it. *When
  an effect does not show, draw it loud before tuning its colour: first where, then how much.*
- **A small seed's first number is near nought** (order 86, #253): the kit's `seeded` multiplies by 16807 modulo 2^31 - 1, so for any
  seed under 1278 the first number is under a hundredth: every streak's left end the same, every ridge's largest wave at the same
  phase, every mid-ground ship's hull the first of its three colours. Hashing the parts first (`alive/seeds.ts`) spreads them. *Look
  at what the first draw of a generator does with your seeds before trusting it, not only at how near seeds compare.*
- **A measure written for one picture may count the next change wrongly** (order 86): order 85's plain-sky count took the sky to end
  at the first ten rows of land; on an upright view where the far view is dark and uneven it found none until the foot, so the new
  dark bank at the foot counted as empty sky (Østensjøvannet "worse" by 8 points). Capped at the far view's height it read 23 % to
  8 %. *When a change moves a measure the wrong way, look at which rows it counted before believing it.*
- **A forgiving zone round one control is only where no other control is** (order 87): the move pad's 24 px catch, drawn round it,
  was mostly under the slot upright (the slot stands 10 px over the pad's left half), so on that half a near miss above was the slot's,
  as it must be. The test's first landing, 20 px over the pad's left end, went down on the slot. *Say where a forgiveness actually
  reaches once the neighbours have theirs, and test a landing in each place it reaches and one where it does not.*
- **A page that shares the kit's stylesheet inherits its rules for the same names** (order 87): the front page's `.pad svg` (a
  stroke, 26 x 26) and `.pad .enter` (hidden) from the kit's `chrome.css` reached the viking page's pixel drawing, which came out
  stroked and the slot unseen. *Before restyling a viking element that shares a class name with the front page, read the kit's rules
  for it and override each one.*
- **An older order's test may hold the old look by its exact rule** (order 87): order 41's colour test in `palette.test.ts` read the
  pad's pressed rule for `inset 0 0 0 3px #fff`; restyled, it failed only in the full suite, after `pad.test.ts` had passed. *Before
  restyling, grep every test for the selector (`\.pad`), not only the element's own test file.*
- **Look at the darkest level before choosing an edge** (order 87): the pad's plates were first lit in the bar's lit blue; at
  Nordmarka by night the ink edge and the blue line were both lost and a plate showed only where pressed. The cream at 30 % draws it
  there and is no louder by day. *Choose an overlay's edge against the darkest and the brightest ground the game has, not the one at
  hand.*
- **A chunk that imports a level's own file brings the level's file to it, and back** (order 88): `alive/craft.ts` worked out the
  park's limes and the mills' brick from their swatches, which the build puts in Vigelandsparken's and Akerselva's files; feel's file
  then imported those, they import feel's, and in the browser no level came ("Cancelled"), while every test passed under bun. *After a
  change to what feel's file imports, build and load one level before trusting the tests; a level's own swatches stay in its file.*
- **A painter's argument may never be given on the path that draws it** (order 88): the earth painter had a depth under its top (0 to
  3) for darker clods deeper down, but the shared earth tile never passed it, so every tile was depth 0 and the "deeper" rows came out
  as a band at the foot of every tile, in rows. *Before tuning what a parameter does, check that the real draw path sets it.*
- **Turn a ramp by rule, then keep it off the roles by measure** (order 88): turning every material's shade cooler and light warmer by
  hand brought tones within the order-26 ratchet of a coin's copper, his blue or an enemy's pink in a dozen places; a guard that blends
  each tone back toward its given colour until the ratchet holds (`kept`) turned what could turn and left what could not.

- **A forgiveness that lifts him must be bounded by where he has been** (order 89): the ledge help and the dash's lift, each a few px,
  were each tested on its own case and passed; a sweep of every run-up and every dash step found a jump and a dash at its top ending on
  a ledge three tiles up, which no jump reaches, and the scripted Stortinget route was put on a ledge its jump had peaked under. Bound
  by his feet's highest since he left the ground (`Body.peak`), neither can take him anywhere a jump could not. *Test a rule that moves
  him against the levels' own limits (three tiles up, a hazard), by sweeping, not only against the case it was made for.*
- **The fixed step is not scale-free** (order 89): multiplying a throw's speeds by K and its gravity by K² keeps the arc in continuous
  time, but the game's step (speed added, then position) spreads a step's gravity differently, and the cannon landed 3 px short. A term
  of (K - 1) G / 2K off the launch speed made the rise exact. And the keys' lean on a throw, a number added to his speed each step, is
  an acceleration: left at its size, a cannon leaned against came down 21 px further; K² times it, where it did. *Check an "unchanged
  in space" claim by overlaying the arcs sampled by distance, with the keys held as well as without.*
- **A bot's constants are tuned to an arc's length** (order 89): the bot's stomp holds the jump 30 steps; the hang made the snappy jump
  32 steps, so a stomp late in it bounced as a jump let go, and a camera test failed far from any rule. *When an arc's time changes, look
  for numbers of steps in the bots and the routes before suspecting the camera.*
- **A sloppy rate's fall can be the draws** (order 89): Holmenkollen at ±4 fell from 50 to 44 of 60, the lost runs at the deck before
  the inrun, where no rule acts; each key's lag is a random draw, and a change upstream shifts which run draws the long one. On 120 more
  seeds (301 to 420) the branch finished 101 against 94. Akershus fell for a cause, the hang meeting a crow, and its route was mended.
  *Before mending a route for a fall, play more seeds on both sides; mend only what still falls.*
- **A field added to an object after it is made can cost a third of a loop** (order 89): the snappy body's `peak` was first written at
  its first step, and the reach search, which makes a body for every move it tries, ran 45 % slower on all sixteen levels in one
  process (355 s to 515 s), but only 11 % on one level alone: the more levels a process had searched, the more shapes of body the
  engine had met at each property read. Made in `createBody` with the rest (`peak: undefined`), and the ledge check's closure taken out
  of a function called at every falling step, the same sixteen took 378 s against origin/main's 358 (+6 %); the suite had grown 26 to
  30 s, over the order's 15. *Time a change on the whole search in one process, not one level; make an object with every field it will have.*
- **A timer of exactly a frame's multiple lands one frame late** (order 90): the idle map's rest asked for its next frame after a
  fifteenth of a second; the screen frame after the timer was as often the fifth at 60 Hz as the fourth, so the map drew 12 a second,
  and five steps a frame, the most the loop takes, lost game time when a frame's rounding went over. A wait of a fifteenth less half a
  frame (`LOW` in `game/rest.ts`) lands on the fourth: 15 a second, four steps a frame, no time lost. *A wait meant to land on a screen
  frame aims half a frame early; count the frames and the steps on a pretended screen, not the wait.*
- **A wake must not step the time it woke from** (order 90): a loop at rest that is woken by a press would take, at its next frame, the
  steps of the time it rested (up to four on the map), with the key already down: he would move as if pressed before he was. The kit's
  `wake()` drops the time rested; the frames the rest's own timer brings keep it. *When a loop skips frames, ask which skipped time is
  the game's and which is the player's.*
- **One rectangle under many columns is not the columns** (order 90): Holmenkollen's far water was drawn down every column after that
  column's hills; drawn once, under them all, it looked the same and saved 230 fills a frame, and the suite passed. Order 51's walk
  found three frames a row of pixels apart: a hill's foot, rounded on its own, reaches a row past the water's top, and the water had
  covered it. Drawn after all the hills, the water covers it again. *When columns are joined into one fill, keep the order down each
  column; and a change meant to keep every pixel is checked by the pictures, not by a test of what it draws.*

- **A word set larger moves things elsewhere** (order 91): the game's own letters made a bubble's capitals 11.67 CSS px where they had
  been 8.75, and a sign's board wider. The suite found what the pictures did not: on a small phone on its side the serpent's three lines
  stood under a button (a plate a row shorter mended it) and three birds rested under a board's edge (named). *A change to how large
  words are is a change to every fit that measures them: run the whole suite and read every failure before judging the pictures.*
- **A mask image loads; an inline SVG draws** (order 91): the page's words in the letters were first a CSS mask of an SVG data URL, and
  the broken card's title and button were blank in its picture: the mask's image had not been decoded when the picture was taken. The
  clock, changing ten times a second, would have blinked. Drawn as an inline SVG in the element, a word is there with the layout. *A
  picture that must be there the frame its text changes is DOM, not a URL to load.*
- **The pictures are CSS pixels** (order 91): `tools/shots.ts` takes a phone at 3 as 390 x 844, a device pixel a third of a picture's
  pixel, so a glyph pixel of 5 device pixels is 1.67 picture pixels, softened. They show size at arm's length, not crispness; whole
  device pixels are held by the code (`paint` at whole cells, `blit` at rounded device pixels) and its tests. And a level's picture
  under `?debug&level=X&x=N` needs `&steps=` too, or the harness never says it has drawn and the picture is of the empty page.
- **A redirect after a `cd` in a subshell writes where it went** (order 91): `(cd apps/viking && bun test > suite.txt)` left the log in
  the repo. *Give a log's path in full.*
- **A file edited while the suite runs is half read** (order 92): the shield's tests were added and the kit's body changed while the
  suite ran in the background; four new tests failed in that run and passed alone and in the next whole run (the suite had loaded the
  kit before the change and the tests after it). *Do not change what the suite reads while it runs: work in the scratch folder, or wait.*
- **Small rules grow the first script** (order 92): six small rules put 856 bytes on the first script (59,871 against the order's
  59,400). Moving the drawing rule into feel's file, the press clock into light's, the switches' reading into debug's file (which only
  `?debug` fetches), and one list for two uses, brought it to 59,376. *Build and read the first script after each item, not at the end;
  a rule only a running level needs belongs in feel's file, a measure in light's, a `?debug` switch in debug's.*
- **A test's stand-in event may be no event** (order 92): light's test sends its wake events with no event object; a listener that read
  `e.repeat` threw there, and the wake after it never ran. *A listener in a file a test drives with stand-ins reads its event carefully.*
- **A limiter's ceiling does not move with the level** (order 93): 4 dB louder, one worst case (the encore's tune with a jump, a hit
  and a cannon at once) came through at 0.9004 (-0.9 dBFS), and lifting 3.7, 3.4 or 3 dB instead read 0.8974, 0.8922 and 0.8922: past
  the limiter's ceiling the peak is its overshoot, not the input. Only the threshold moved it (-6.5 dB: -1.1). *When a peak does not
  answer the level, look at what holds it.*
- **A measure that reads exactly zero is broken** (order 93): with the carve in the bus, the tool's finder took the bus's filter for a
  sound's own and found no bus; the music's swing read 0.0 LU in every level of a probe. *A number that cannot be (no music swinging
  at all) is the tool's fault until shown otherwise; check the finders when the graph gains a node.* It happened twice: the duck's
  dips then read 0 in every level of the first after run, the duck found by a second finder the carve had broken too.
- **Broadband loudness hides masking by band** (order 93): line 2's coin read -1.3 LU over the music at its lowest tenth and 13 to
  16 dB over it in its own third-octave: the music's loudest 50 ms there are its frame drum's hits, under 250 Hz, which no phone's
  speaker plays. *Read a margin three ways (broadband, as the speaker plays both, in the sound's own band) before turning the mix to
  move one.*
- **A model that plays two streams one after the other cannot see them meet** (order 93): `hear.ts --minute` played the score over the
  whole minute and then the run's sounds; the kit's new cap keeps its books on the clock, so by the second pass the music had ended
  and the cap neither counted nor took it: a busy moment read 28 at once where the page holds 24. Played frame by frame, as the page's
  loop does, it reads 24. *When a rule depends on two things at once, the model must play them in the page's order.*
- **Experiments patched by pattern break when the checkout moves** (order 93): `mix.py` wrote a mix into copies of the branch by
  replacing lines; a kit option added in the checkout changed a line it looked for, and a copy made after it would have run unmixed
  but for its assert. *Every patch asserts it matched once.*
- **A frame from a sum jumps where the sum crosses an edge** (order 94): the run's frame from the ground walked since he set off
  (order 73's way) was right at a steady run, but the step he lets go (0.6 px) carried the sum over a frame's edge now and then, and the
  foot jumped 1.4 px; the belts read 8.0 for the same reason. Counted step by step (the ground of each step rounded to whole frames) it
  holds. *A cycle that must lock to the ground counts by the step, not by the total.*
- **A no-flash test guards an alignment, not a clock** (order 94): the breath moved from the level's clock to a count of steps standing,
  and `reduced.test.ts` found him coming back to a picture 40 times: the blink had been placed on the clock at the breath's turn, so the
  two never made stand, blink, stand. Gating both on the count and keeping both on the clock passed. *Before moving one idle to another
  clock, ask what was timed against it.*
- **A hand two pixels off the head is a stray dot** (order 94): the take-off's raised hands, drawn beside the head, read at phone size
  as specks and cost three outline rectangles over the 12 allowed. Joined to the shoulders (the far one up the back of the head) they
  read as arms and fit. *Look at 19 CSS px before counting rectangles; a pixel that does not touch the figure costs its own rim.*
- **Ask first whether the target fits the picture at all** (order 95): the order asked the troll and the plough wholly in view in 90 %
  of their fights upright. A count of the steps where him and the boss fit one view with him in his room said 75.5 % and 52 % on the
  iPhone before any framing was tried: the camera could not get there, and every framing tried moved the shares by a point. *Measure
  the ceiling before the attempt; report the gap between the ceiling and the target as the finding.*
- **Clamp to where the camera will be, not where it aims** (order 95): the framing held him at his room's edge, and the camera's ease
  (130 ms, about eight steps of his speed) trailed him past it into the view's side. Moving the aim by the trail from his raw speed
  swung the camera on every start; by his eased speed, he reached the edge; the larger of the two toward each side held both. *A
  clamp on an eased target must allow for the ease's lag, and the lag is a filter, not a constant.*
- **A step's motion counts what carries him** (order 95): dropping the lean's "his full run toward what he faces" made Slottet's hot
  dog come at him unseen while he stood on a moving cart (his own speed nought). His place this step less last step's, carriers and all,
  mended it. *Where a rule asks how he moves, ask the world's place, not the body's own speed.*
- **Recount the target's number on today's picture before chasing it** (order 96): the order asked Gamlebyen's night down from 58 %
  plain and Østensjøvannet's from 39 %. Those were order 82's counts on screenshots at a pixel ratio of 1, before order 84 made the art
  pixel 5; on today's view the test's own count said 25 % for both at night, and only Gamlebyen by day was over the 30 % asked. A second, stricter
  count (order 81's eye rule) put beside it found where the sky was still empty, and that is what the work followed. *Two counts that
  disagree tell you what each one cannot see; say which one the number in the order came from.*
- **Find where the plain rows lie before adding to the sky** (order 96): marked row by row, the empty rows were not in the high sky the
  order pictured but in one band in every level, between the far ridge's foot and the far view, where the ridge, the air and the haze
  were one colour. Low cloud laid along that line did more than all the high cloud together. *Mark the empty rows on the picture first;
  fill where they are, not where the eye expects.*
- **A pale colour can land on a role** (order 96): the high thin cloud's body by day, the sky's streak mixed with the top's blue, came
  8.1 from the calm outline's pale periwinkle, and the colour test caught it in every day sky. Mixing toward the low air instead kept
  it a sky colour (11.7 off). *A tint between white and the sky's blue is near the calm outline; test a new sky colour against the roles
  before looking at it.*
- **Put a feature's page code in its chunk from the first line** (order 97): the help line's device, the mirrored pad's switch and the
  side's bar were first written in `main.ts`, the deck's check in `play.ts`; the first script came to 60.04 kB and the build refused
  it. Moved into the files that already knew the most (the light file already told a press's kind; the pad's file lays the pad out;
  the kit's `assist` carries the snappy body's code), the whole order cost the first script 252 bytes, 11 under its limit. *Ask which lazy file
  already knows what the feature needs before writing it in the page.*
- **Do not edit what the suite reads while it runs** (order 97): several tests read `main.ts` as text; edited while the full suite
  ran, two failed on a line half written. The fault was the timing, not the code, but the run proved nothing about the commit. *Run the
  suite on a still tree, or read its failures against what changed under it.*
- **A tool's limit may be the session's** (order 97): `links.ts` was "over its 20-minute limit", but the tool has none; the 20 minutes
  were a scratch script's `timeout 1200`. *Before raising a limit, find whose it is.*

- **A module only a lazy file imports may still be in the first script** (order 98): `game/hand.ts` was written for feel's file and
  imported by it alone, but `vite.config.ts` names feel's modules one by one and a module it does not name lands in the first script;
  it stood there all along (386 bytes). And Vite wrapped every `import()` in a preload helper of 1,016 bytes that, with
  `modulePreload: false`, had nothing to do. *Read the build's map (each module's chunk and importers), not only its size.*
- **A stepped picture on a touch screen shows the camera before the pad is up** (order 98, as order 42 found): the map's Walk control
  looked clear of the boards in every picture, while the model of the page's camera (`kart.test.ts`) put the stations' boards under
  it at 844 x 390 with a notch. `still()` frames the camera, then draws the frame that turns the pad on, so the pad's room is never in a
  stepped picture. *For where things stand on a phone, trust the model of the camera, or lay the page out again before the picture.*
- **A smaller hurt area can make a threat harmless** (order 99): Vigelandsparken's statues turn to stone the step their body meets his
  (`watched`), so with his hurt area inside his body (2 px at first, then 1) their touch never came; the suite's statue tests found it. They hurt at his
  whole body again (`LevelRules.whole`). *Before shrinking what can be hit, find every rule that reads his body as its trigger.*
- **An old drawing test holds the old drawing** (order 99): order 77's test that the serpent's first sinking frame is its reeling pose
  failed when the sinking grew; the new sequence starts with that pose, and the old test runs with the switch off (`blow=0`). *Give a
  new drawing a switch to the old one from the first line: old tests keep their meaning and Lars gets a pair to compare.*
- **A "not yet" number must sit on the right side of every comparison** (order 99): the plough's steps into its end were Infinity
  until it was beaten, read as "nothing of its end yet"; every `end < stage` then said its end had passed, and its stripe, stage lights,
  headlights and beacons were off through its whole fight. The tests held the blow and the end, not the fight around them; the Bun
  strips showed it. *When a drawing grows new stages, compare every other phase byte for byte with origin/main's (order 99's
  `samephase.ts` in its scratch folder does it in a second).*
- **A shorter ride moves everything after it** (order 100): cutting Stortinget's, Ekeberg's and Slottet's rides to 3 s brought him to
  every walker, gull and squirrel after them sooner, in another phase of its beat. The routes then met hurts that needed new waits, and
  the sloppy player's hearts a run moved by 15 to 160 % (Slottet's gull and pigeon after the pond, Stortinget's umbrella and bicycle
  after the tunnel), past the bound Lars set then (it is wider since order 148, ADR 0131); all three were put back. A route wait that restores the old phase does not restore the
  difficulty: it synchronises every sloppy run there. *Before changing a level's timing, list the timed things after the change and how
  their phase will be kept; measure one level's sloppy runs (about four minutes for three sets) before building the next.*

- **Order 103: a layer behind the street's backdrop is seen only in its gaps.** The layer between was drawn at 0.8, behind the
  street's canvas, so that nothing new could cover him. At Stortinget the station's tiled wall and at Slottet the facades cover the
  whole band behind the lane, and the speeds test (which counts only pixels nothing nearer covers) found the new layer seldom seen
  there; the order's nine speeds across most of the route were not reached at Akershus and Stortinget. *Before adding a depth layer,
  count where the nearer layers leave it room (the speeds test does that in ten seconds), and plan the level's own place for it.*
- **Order 109: a picture of a page left at its debug address can be another page.** The feather's first pictures at `level=kart#kart`
  were the maze's front (the map is not a level id; `#kart` alone is the map), black and wordless, and looked like a failed shot. *Look
  at every first picture of a new address before shooting the set; the hash alone names the map.*
- **Order 109: a 58,500-byte first script with 8 bytes of room is paid for by moving, not trimming.** Two calls the gifts needed cost
  38 bytes; moving the rune flight's places into feel's lazy file (it already drew the flight) gave back 74. *When the first script is
  full, look for a computation the page does only to hand to a lazy file, and move it there whole.*
- **Order 109: a bubble is not heard.** To make room, the say as the shield is given was taken out on the belief that his bubble,
  which shows the same words, also told a screen reader; it does not (only `say` writes `#announce`; bubbles are drawn). It was put
  back before the first commit. *Before removing a `say`, find what else writes `#announce` for that event: grep, do not assume.*

## What worked and should be kept

- **A cut as a pure shift** (order 101, ADR 0083): order 100's shorter rides moved the sloppy player's difficulty both ways because
  they changed the carriers' rounds and counts as well as the ride, so different runs left the ride at times that were not one shift
  of the old ones. Keeping each carrier's round, the carrier each run gets on (the old wait's choice) and the speed he gets off at, then
  giving all that follows the saved steps as its phase, put every follower back in its phase on both bodies' routes. Check it with
  the perfect route's meetings before and after (`tools/review/meet.ts`), before running the sloppy player. Then count the sloppy
  runs that are the same run, sooner: the perfect route is not enough. Three first tries passed the meetings and failed there: a
  march that ended a tile from where a rider at the banner's front steps off (Slottet +43 %); a local quick from the moment it left
  platform 1, where a sloppy run that landed on it was carried off at the new speed; a stand made shorter, which sent a late run
  onto the next local. Quicken only where nobody can get on or off, and leave the stands alone.
- **A census before a rule** (order 32): drawing every scene as the page does and noting every light with who registered it and what
  is drawn over it turned "are the lights consistent?" into a table of 150 rows in a minute, found the two real faults (a dusk over the
  lamps, pools under the cobbles) at once, and became the test.

- **Drawing as in a browser, in a test** (order 31): with a stand-in `document` whose canvases draw nothing, `kept`, `stamp` and
  `outlined` take their browser path, so a kept piece is drawn once and copied, and the test records a copy by which piece it copies.
  Akershus's stonework took 116 s to record drawn pixel by pixel; as copies it takes seconds, and it is what the page does.

- **A feature gated by a test of the old picture** (order 29): the encore's stop is built only with every rune; with any rune missing
  `kartDef` returns exactly the old map (a test for each of the sixteen), and the map's pictures from the two builds are compared byte
  for byte. "Nothing shows before" became a fact, not a promise.
- **Lines guarded by a hash** (order 29): the story's existing lines must not change, so the encore's words are a block appended to the
  file and a test holds everything above the block to its sha256 on `origin/main`.

- **A colour rule tried before it is set** (order 28): "no prop nearer a role than its old drawing" sounded right and forbade any lit tone on
  grey metal (every lighter grey comes nearer his helmet). Measuring first turned it into "no nearer than its level's flat props, or than
  10", which still caught real things (a lit ochre near his skin, the kiosk door's panel near a coin's copper) and let iron have a lit edge.

- **Quoting Lars exactly** in orders, ADRs and messages to implementers.
- **"Look first"** as section 1 of every order: a table of the present state before any change.
- **Byte-identical gates**: the front page's 28 pictures; sloppy run files on named seeds, for every level an order does not mean
  to change (one it does may move by about half a heart a run since order 148, ADR 0131). They
  turn "nothing else changed" from a claim into a fact.
- **The palette test** (`render/palette.test.ts`): colour rules as numbers, with the nearest
  pair named when it fails. It is why four rounds of repainting broke nothing.
- **Asking each implementer for "what only a person can judge"**: an honest list of what the
  Pi cannot check.
- **A study before a big choice** (the grain): three ways built far enough to photograph, with
  costs, on a page Lars could look at. He chose in one sentence.
- **Research with numbers**: measuring three reference games and our own the same way turned
  "the pixels are too big" into "the pixels are fine; tones, frames and texture are missing".
- **Offering a recommendation, not a menu.** Lars answers a clear "I'd do B, because" faster
  than a list of options, and overrules it happily when he disagrees.
- **Taking his joke seriously.** "80s glam invaders" was a throwaway; treating it as a real
  proposal, and finding the word that joined it to the other idea, got the best reaction of
  the whole project.
- **Telling him what did not go as said**, at the top of the message, before he finds it.

## For the next planner, about Lars

- He plays on a phone and looks at pictures. Give him addresses and pages, not paths.
- He writes in bursts of one line. Each line is a work item; none is idle chat. Answer the
  line, say where it went (this round or next), keep going.
- He changes his mind mid-thought ("The neon invaders" … "no sorry, you bewitched idea is
  kinda cool"). Do not build on the first half until the second arrives; when it does, look
  for the version that keeps both.
- He trusts and delegates ("I trust you. Be a game designer"). The price of that trust is
  saying plainly what is unverified and what you got wrong.
- He cares about the Pi: memory, stale processes, tidiness.
- He wants documentation thorough enough that this conversation is not needed again.
