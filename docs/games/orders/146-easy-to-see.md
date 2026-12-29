# Order 146: what he can stand on is easy to see

Written 29 December 2026 by the lead session, the day Lars answered a row of questions. His words, on [#133](https://github.com/larsekhansen/larshansen/issues/133): **"i remember that platforms still arent easy enough to see."** Note the *still*: he asked for it in November too ("all platforms also need a separate palete"), and orders 18 and 26 answered with yellow paint on what he stands on ([ADR 0039](../../adr/0039-colour-says-what-a-thing-is.md), [0044](../../adr/0044-paint-says-where-to-go.md)). It was not enough, and since then sixteen levels have been dressed behind it. He plays on a Galaxy S25, upright.

The aspects are **V4** (what matters is seen first) and **V3**. This round also carries four small answers he gave the same day (part 4).

**What a player will notice:** one glance at a new screen, and he knows where he can go.

## 1. Look, and measure, before anything is drawn

My own look, at two places in twelve levels, phone upright: the yellow ledges are 3 or 4 art pixels thick with nothing under them. In daylight and at night they hold; at dusk, on water and in front of a lit house they are a scratch among other scratches. And much of what he stands on has no mark at all: Bjørvika's roofs and walls, Ekeberg's wall, Gamlebyen's quay, the rafts and logs that are a dashed line on the water. Do not take this for the answer. Find your own:

- **A measure.** For everything he can stand on that comes into view along the proved way and one screen to each side of it: how far its top edge stands out from what is right above it, and how far the thing itself stands out from what is behind it (lightness first, then colour), as drawn, with all that is dressed and lit. By day, dusk, night and snow, as each level is by default, upright on the phone. Out comes a list: level, place, what it is, the two numbers. Say what threshold you use and how you chose it, against places where you see that it works.
- **An eye.** The thirty worst and ten of the best, side by side at the phone's true size and not enlarged: does the list agree with what you see at a glance? Mend the measure until it does.
- **The other way round:** what looks like something to stand on and is not? List those too. A false floor is worse than a faint one.

- **Is it the size?** On his phone the view is 240 art pixels wide ([ADR 0019](../../adr/0019-the-view-on-an-upright-phone.md), [#136](https://github.com/larsekhansen/larshansen/issues/136)); at 216 or 200 everything would be a tenth or a fifth larger, and he would see less of what is coming. Do not change it. Show the thirty worst at 240, 216 and 200, and say how many of them size alone would mend.

`before.md` has both lists. They decide the rest of the round.

## 2. One way to say "you can stand here", everywhere

Choose it from what part 1 shows, and draw it once, in the place where all ledges and tops are drawn. Not level by level. What I believe, for you to test:

- **A body.** A ledge that hangs free gets something under its yellow: a darker underside and an end at each side, so that it is a thing and not a line. The step he lands on does not move by a pixel.
- **An edge on all that has none.** The ground, the roofs, the walls and the quays he walks on get a light top line that is unbroken from end to end, in the level's own light. Yellow stays the colour of what hangs, floats or moves, so that it still says "up here".
- **Quiet right behind it.** Where the backdrop is as light, as dark or as busy as the ledge, the backdrop gives way in the band round it, not the ledge: the haze behind the lane is there for this already (0044). The level keeps its own colours (order 82) and its hour.
- **What gives way or moves is seen to do so before he is on it**, as today. Three players that see only the screen played Rådhuset today: one took the white frame round a bell that is about to vanish for "something to aim for, when it means the opposite". (It is drawn only round a bell he can reach, `bell` in `levels/radhuset.ts`, which makes it look the more like a target.) Mend that sign for all that vanishes: it should look like something that is letting go, a shiver or a crumbling edge, and be still with reduced motion.

**Him, in Slottet and Ekeberg** (from the look of 28 December). In Slottet the children of the parade stand in his lane in his own colours, blue with a pale outline, each with a flag, and he is lost among them: no flag and no pale outline within a body's height over the street, the children flatter and darker, and it is still 17 May to somebody who sees one picture. In Ekeberg the lane, the wood and the ground are the same brown and mauve: one step more between the lane and the wood, and the dusk stays.

## 3. Prove it

- The measure again, all sixteen levels and the encore: nothing he can stand on along the way is under the threshold, and a test holds it so for whoever draws the next backdrop. The test must be quick (under five seconds): from the palettes and the drawing, not from a browser.
- The thirty worst again, before and after, at true size. And six screens nobody has picked: chosen by lot, written down before you look.
- **A stranger's eye.** Give the same twelve pictures, before and after, to a fresh helper that has not read this order, and ask only: "Where can the little man stand? Point." Count what is missed and what is wrongly pointed at. Those numbers go in `after.md`.

## 4. Four small answers

1. **[#129](https://github.com/larsekhansen/larshansen/issues/129): "fix it".** The kid under Holmenkollen's jump throws like the others. `game/faults.test.ts` holds it as a known fault: it goes from there. This is the one place where a run may change; hearts there by at most half a heart a run for the careless player.
2. **[#130](https://github.com/larsekhansen/larshansen/issues/130): wording 2** for Gamle Oslo's first sign, both languages, from `apps/viking/tools/review/o47/after.md`. Letter for letter.
3. **[#142](https://github.com/larsekhansen/larshansen/issues/142): the raven's line goes** where the card after a level in the mound says the same beside it (`o64/walk.md`, item 3). `packages/maze` is shared with the maze's own page: do it as the mound asks for it, so that the maze's own page is the same as today.
4. **[#133](https://github.com/larsekhansen/larshansen/issues/133), second half:** "on one of the levels, the background bobbed up and down very agressively with the player jumping." Order 138 mended just this two days before he wrote. Make sure: every level, upright on a screen like his (360 x 780, pixel ratio 3) and on its side, one full jump at five places, and how far each far layer moves. A table, and a mend if anything is over what 138 allowed.

## Limits

- **He stands, jumps and is hit exactly where he was.** Every run file and ghost identical, but for Holmenkollen's kid.
- The front page's 28 pictures byte for byte. The maze's own page the same.
- No frame dearer than order 145 left it (`o145/after.md`, section 1: 26.3 ms on the mean upright and 26.7 on its side; the slowest twentieth 38.6 and 38.0), timed turn about against the live build, for one evening's numbers are not another's. First script at most 500 bytes gzipped more, and never over 58,500.
- A light line along everything he walks on is a long thing drawn in every frame: let it be a part of the piece it lies on, painted once, and not a stroke or a rectangle of its own (DESIGN, "Large things that cost little").
- What each level's dressing was made for is still there: it is held back round the lane and not taken away.
- `packages/pixelkit` only as an opt-in for this game. No image, font or audio files; nothing personal in the repository.

## Records

An ADR for how a thing says that it can be stood on (it amends 0039 and 0044), and in it the measure and its threshold. DESIGN.md, HANDOVER.md, the handbook: whoever draws a backdrop after this must find the rule. `for-lars.md`: two lines on what to look for, with three links to the places that were worst. Working notes in `apps/viking/tools/review/o146/`: `before.md`, `after.md`, `aspects.md` (what you believe each aspect did; the lead moves the scores).

## Hand back

What a player notices, first; the stranger's numbers; what you departed from and why; what you found and did not fix; what you could not judge from pictures. Commit as you go, on the branch you were given, the four small answers each as its own commit. Do not push.
