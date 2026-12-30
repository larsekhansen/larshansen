# Order 147: the page on Ekeberg, and "Again"

Written 30 December 2026 by the lead session. Lars said yes to the story the same day: "Yeah it looks good to me. Those four. I suggest just go for it. But yeah i guess i do want this to be at the level of a great literary work, so just go with what you have and commit that, and then i guess iterate or rewrite after an analysis." It has been rewritten twice since, the last time after critics had been at it, and he has not read that version yet. The story is [`docs/games/STORY.md`](../STORY.md), the decision [ADR 0132](../../adr/0132-the-raven-looks-for-his-brother.md), the criticism [`docs/games/story/critique.md`](../story/critique.md). Read all three whole before anything else.

This round draws **two scenes as still pictures**, and nothing of them goes into the game yet:

1. **The page on Ekeberg:** the raven finds his brother, and Loki kills him.
2. **"Again":** the talk in the dark lane behind Vålerenga kirke, a minute later.

They are the hardest two things in the whole story, and they stand or fall together. If the first does not hurt, the second is only a joke. If the second does not land, the first is only cruel. Some ten rounds are built on these two, so they are tried first and alone.

The aspects are **W1** (story and characters), **W3** (tone and writing) and **V2** (the craft of the drawing). W1 and W3 have target 3 and weight 1 in the map, the lowest there is; the lead raises both with this round, for they are what Lars misses. Lars, 29 December: "it's pretty human to want to see the faces of the characters in order to get a feel for them. More detailed and emoting is better i think. ... I want more of that kind of soul." And he sees it "in frames not unlike the frames in a manga/comic".

## What Lars will do with it

Open an address on his phone, held upright, and turn the page with his thumb. Then the next address, and tap through the talk. Then he says whether it hits. That is all this round is for, so it must look **finished** and not like a sketch: what he judges is whether he feels it, and nothing else may be in the way.

- `?debug&page=ekeberg` and `?debug&page=again`, live on the site, met by nobody who has not been given the address. Fetched as files of their own. A trial by [ADR 0123](../../adr/0123-a-trial-behind-an-address.md): it saves nothing, touches no level, and its drawing is what the next rounds put into the game.
- A tap, or any key that jumps, goes on. Back goes back. It says neither "tap here" nor "end". When it is over, the first frame is there again.
- No sound. The music and the wind that stop belong to the round that puts it into the level. Say in the hand-back what you heard in your head, frame by frame.

## The words

**Every line is in `docs/games/story/script.json`** (`ekeberg-flag`, `ekeberg`, `gamleoslo`), in Norwegian and in English, and it is Lars's. Not one is changed, added or left out. Put them in one file of their own in the app, and let a test say when it and `script.json` no longer agree, so that a line he changes is one edit in each and never forgotten in one. If a line does not fit its frame, the frame is wrong. If a line is wrong, say so in the hand-back.

## 1. Who they are

Before a single frame: **the two ravens and their faces**, on one sheet, large and at the size they will be seen.

- **They are brothers, and nobody may ever mix them up,** also as a shape alone, small, in the dark. Ours is the one who has spoken in the mound since the first maze (`packages/maze/src/talk.ts`: black with a blue-violet sheen, a heavy grey bill, a pale eye, shaggy at the throat). He is broad, sits low, and looks at one with one eye. The other is quicker: leaner, up on his toes, a feather or two that will not lie down, a head that is always about to tip to something else. Do not make one good-looking and the other plain.
- **A raven's face is an eye, a brow of feathers, a bill and a throat.** That is little to work with, and it has to carry grief. Look first at how real ravens show themselves: the feathers over the eyes, the throat's hackles, the head drawn in or pushed forward, the white lid that goes over the eye, how the bill hangs open. No eyebrows, no teeth, no tears, no human mouth.
- **Ours needs at least:** dry, worried, at rest against his brother, bitter (frame 3), shut (the scream), empty, and annoyed in the way one is with somebody one loves. **The brother:** glad and too proud to say so, the head tipped at something new, and his eyes over a beak full of wig. And lying still.
- **Loki** has his faces already (`render/faces.ts`, [ADR 0057](../../adr/0057-faces-when-they-talk.md)): the same man, larger. Stage 1 there is his own thin hair with the shades on, which is how he stands in frame 4. He has the white gloves he has at the railing. The likeness rules of [0050](../../adr/0050-the-glamour.md) and [0052](../../adr/0052-the-encore.md) stand word for word: nobody real.
- **The viking** stands in the first frame with his back to us, and says nothing the whole page. He takes one step, too late. The story has it in the fifth frame, which the hand fills; if there is no room for even his boot there, it is seen in the sixth, and if it crowds the two beaks there, leave it out. Nobody need see his face.

## 2. The page

Eight frames, and STORY.md says of each what must be seen. **Before frame 1 stands one still that is not part of the page:** the last flag, Loki gone, the raven calling «Vindr.», and from far out in the wind, from nobody we can see, «Váfuðr.» How many screens they become, how large each is, and what is left dark between them is yours, and it is the work:

- **Size is time.** A frame that fills the screen stops the reader, and narrow ones make him hurry. The scream has the whole page, and nothing else may come near it. It must not be seen before it is reached.
- **One picture is seen twice.** Beak to beak in the first frame, and beak to beak in the sixth, the same two in the same place, and only one of them does it. If somebody turns back to compare, they should wish they had not.
- **The wind is drawn.** Loki's poster flaps in the second frame and hangs straight down in the sixth. That is how one sees that it has stopped.
- **The wig is the one joke, and it goes out like a light.** It is allowed to be funny: he has stolen it, he is pleased, and he looks at his brother and not at Loki. «Fø'gh mhe'.» must look like somebody who talks with his mouth full, never like a misprint: the letters loose and hairy in the balloon, or something better. Then the hand.
- **The hand** is in its white glove and fills the frame. The picture must not show **whom it is for, whether it strikes or only grabs for the hair, or whether the brother sees it.** That is the hardest drawing in the round, and the whole story rests on it. Everybody who has played has seen the same arm feel about for the same hair at Langkaia, and laughed.
- **What is not drawn is the strongest thing we have.** No blood, no wound, no blow, and no feather that falls. He lies on the planks and does not move.
- **NEI** stands across the whole sky, in Ekeberg's own bands, and the sky pulls at it. **No line leads from it to the raven.** He has his wings over his ears and his beak shut. It is Loki's pose from a minute ago (`SCREAMS` and `FACE` in `show/railing.ts`) turned inside out: whoever has seen the one must know it again in the other. Then, small, «Bróðir minn.»
- **The last frame is the cruellest, and nobody says it.** He has his wig on again, a little crooked, and bows with the dead bird in his arm like a bouquet, and stays there, waiting. Two empty chairs. Nobody claps.
- **It is Ekeberg,** and it is the level's own evening: Munch's bands, the railing out over the drop, the old lamp, the lights of the town below. Nothing of the painting itself is copied but what the level already has. There are no trees on that deck.
- **The dark round the frames is part of it.** A frame may break its border once. Choose when.
- **He reads with one thumb, in ten seconds or in a minute.** Frames may come one at a time on a screen that fills, or a screen at a time. Try both on your own films.
- **Whether the brother meant it is never settled:** an idiot, a whim, for his brother's sake, or he never saw it. Show frames four and five to somebody who has read all four answers, and ask which it was. If they agree with each other, draw it again.

Finer than the level if it serves the faces: whole device pixels, the light and the colour ramps of the game, its near-black for a line. It must be the same world, seen closer.

**The feather is not on the page.** It is first seen in play, by the chair, when the page has closed. Draw one more still for that: the end of the deck, the chair, the feather, him with his back to it all. It belongs to the round that builds Ekeberg, but Lars should see where it ends.

**On its side** the same page is laid out anew for 780 x 360. It is not the upright one made smaller.

## 3. "Again"

The lane behind the church, columns 80 to 94 of Gamle Oslo (its gravestones stand at 87 and 93): after dark, snow in the air, the church windows lit. The raven sits on one of the gravestones, the viking stands in mid-step, and the feather is in his belt.

- **The talk panel of 0057,** the raven's face on one side and the viking's on the other, and larger than today's 56 pixels if there is room. One picture for each line, and a press turns one of them, as it will in the game. **One picture has no words:** the raven looks at the feather, hops down, and pushes it in tighter under his belt. It is the only tender thing he does in the whole scene, so he does it as if it were in the way.
- **The faces carry the turn.** The first «Igjen.» is said with the face from Ekeberg, and nobody should know yet whether to laugh. The annoyance comes with the third line and grows. At «... Nei. Det er jeg som husker.» it is gone, and at «Nå har Loke ham.» one sees that he is afraid. The last line is brisk, for that is how he says that he cares. The viking says "Hm?" and has a face for each of the others: he has just seen what we have seen.
- **The silence before it.** The scene opens on the lane with nobody speaking, and then the voice. Half of those who have read it say that the talk makes the scream a little false, no words have helped, and time is what is left to try. So make its length one number, and give Lars three: one, two and four seconds, two if nothing is said. **He judges by feel, so he is not told which is which:** the addresses say `&quiet=a`, `b` and `c`, not in rising order, `for-lars.md` says only A, B and C, and the key stands in `after.md`. A press in the silence is remembered and turns the first line when it is over; it does not cut it short.
- **Norwegian first:** that is where the voice has to work. Then English, in the same faces.

## 4. The letters

The game's own letters have no **ð** (`render/letters.ts`; á, ó and Æ are there). Draw it, small and capital, as carved and as plain as the rest, and look at it in the words it is for: *Váfuðr*, *Bróðir minn*, and later *Hviðuðr*. **NEI** and **«Fø'gh mhe'.»** are drawn as part of their pictures, by hand, and not set in letters.

## 5. Does it hit?

You cannot tell, and neither can I: we have both read the text. So ask somebody who has not.

- **Readers who know nothing.** A fresh Claude (Sonnet, low effort) is shown the pictures one at a time, as they come on the phone, and told nothing but "this is from a game". Three for the page, and then the talk for the same three. `tools/player` shows how such a run is made. Ask afterwards, and not before: what happened? Who are they to each other? Whom was the hand for, and what did it want? Did the one who died see it? When did you smile, and was the smile still there when the hand came? What did the bird say with his mouth full? In the talk: was it funny, was it all right that it was, and did it make what came before smaller? (On the hand they should not agree.)
- **First without words.** Show one reader the page with every word taken out. If the story does not come back, it is the drawing that is wrong and not the text.
- **Twice, not once.** Draw, ask, mend what they misread, ask three new ones. Their answers go in `after.md` whole, also the ones that hurt.
- They are not Lars, and a machine that says it is moved proves nothing. What they are good for is what they *misunderstood*.

## Limits

- **Nothing else is touched.** No level, rule, route, run file, ghost, sound or word that a player meets. All the listed places (`work/all85.tsv`) the same to the byte both ways up, the front page 28 of 28. Langkaia's arm stays as it is, bare and in its amber sleeve.
- **First script** at most 200 bytes gzipped more than it is (54,037), and never over 58,500. The pages and the ravens are files of their own, fetched only by their address.
- **A page is painted once and copied** ([0036](../../adr/0036-drawn-once-and-copied.md)), and no picture takes longer than a tenth of a second to come on this Pi.
- **With reduced motion** nothing slides, shakes or flashes. Nor does it otherwise, if you can do without: these are still pictures. Falling snow and a lamp that flickers may live. Never more than three flashes a second.
- **A screen reader** gets each frame in a sentence (the `see` texts and the notes in `script.json` are a good start), and each line with who says it. It must not tell what the picture is forbidden to show.
- `packages/maze` is not changed. If its raven cannot be fetched without the maze, draw him again.
- No image, font or audio files ([0002](../../adr/0002-code-drawn-pixels-no-asset-files.md)). Nothing personal in the repository. The names Huginn, Muninn and Odin appear nowhere a player can read them, the address and the screen reader's text among them.

## Records

One ADR (next free number 0133): how a page is told (frames, what may never be shown, how it is turned), and who the two ravens are to look at. DESIGN.md: the ravens' sheet, and how a new page is made. HANDOVER.md, the handbook. `for-lars.md`: the addresses, first on the page, and one question: *does it hit?* Working notes in `apps/viking/tools/review/o147/`: `before.md` (short), `after.md`, `aspects.md`. No pictures in the repository.

## If you cannot do all of it

The page upright, in Norwegian, so good that you would show it to somebody without explaining. Then "Again" upright. Then English. Then both on their side. The letters come with the first line that needs them.

## Hand back

The addresses, and a sheet of every frame and every face at the phone's size, with the paths. What the readers said before and after you mended. What you drew and threw away, and why. Which frame is the weakest, and what it would take. What the round that puts this into Ekeberg has to know: where the chairs stand on the deck, what of the level's own is in the picture and what is not, and where he stands when he gets the game back ("For whoever builds it" in STORY.md has what is known). What only Lars can judge. Commit as you go, on the branch you were given: the letters, the ravens, the page, the talk and the records as separate commits. Do not push.
