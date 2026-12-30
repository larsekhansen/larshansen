# What Lars said, and what came of it

Lars's words are quoted as he typed them. Read them for intent: he writes fast and means every
item. "Chosen" is what was built; "not chosen" is what was offered or considered and left; "open"
is waiting for him. Older conversations (the first plan, the levels, line 2) are in
[`../HANDOVER.md`](../HANDOVER.md), "How it came to be", and in the orders.

## Standing instructions

| He said | Meaning in practice |
|---|---|
| "I will leave. Do everything. You may push, merge, deploy, etc. I want to just see the result and comment on that." | The process of ADR 0013. Do not wait for approval on ordinary work. |
| "you have free reigns, this project has no real risk if breaking, so dont be afraid. but do be thorough in your testing." | Merge when the gates pass; be honest about what was not checked. |
| "keep going, merge and deploy when done" / "continue" (many times) | When a round lands, start the next without asking. |
| "I trust you. Be a game designer, plan out something amazing" | Make design decisions; bring him results, not menus. |
| "if you think the game can improve spmewhere just go ahead" | Improvements nobody asked for are welcome. |
| "please make documentation of what has been done, choices made and not made. adrs, too, Be torough" (14 Nov) and the request quoted in this folder's README (16 Nov) | ADRs and docs in the same change as the decision. |
| On personal details (14 Nov; his words are not repeated here on purpose) | ADR 0014: details go in quietly, without explanation; "if you know you know". Ask him before adding, moving or explaining one. |
| On the Pi's memory: "maybe jsut always assume from now on though so it can be cleaned if old or stale" | Any Firefox process is ours; clean stale ones without asking ([`playbook.md`](playbook.md)). |
| "im giving you permission to continuosly merge and deploy all improvements. also keep looking for more assets that should have increased details. and consider them with the rest of the game. interaction, fit, thematics, etc. ... remember to write docs too btw." (16 Nov, evening, before a holiday of about two and a half weeks from 17 Nov) | Keep running rounds while he is away, inside the games only: no hosting changes, `post/` untouched, the story's limits in ADR 0050 unchanged. Each thing given more detail is judged against the whole game. Docs in the same change. |
| On the weekly allowance: he wants about a Pro subscription's worth left for himself, "around 80" (16 Nov) | Read `~/.claude/cache/statusline-last.json` (`rate_limits.seven_day.used_percentage`) before starting anything. Under 75 %: one round at a time. 75 to 80 %: start no new round. 80 % or more: only finish cheap work already in hand and wait for the weekly reset. A check runs every six hours ([`playbook.md`](playbook.md)). |
| "keep making docs, so that i can continue on termux ... you might get a message from another cc agent" (16 Nov) | The handbook must be enough to continue from a phone. A relayed message gets a full answer; a game request that fits what he already permitted is done; anything risky or outside the games waits for him in person. |
| "take over control as game developer team lead. You continue making the game with the idea of making a great, really polished game. I'll sometimes come in and ask you to make something, change something, add something, etc. So im like your boss or your investor or something like that, but you have autonomy. ... this process here, just continually runs, endlesslessly, until i say otherwise. Following the rule of not going beyond 75% wwekly limit" (11 Dec) | The lead session runs rounds one after another in a self-paced loop until he says stop; his requests jump the queue. Never past 75 % of the weekly allowance: no new round above about 70 %. |
| "i'm sure a list of issues have been found while working. while you keep going you can post issues on github or something that can later be pickled up" (11 Dec) | What a round finds and does not fix goes to GitHub issues on the repo (labels `viking` plus `waits-for-lars` or `backlog`, `tools`); the roadmap's open list was filed as #125 to #157. Public: nothing personal (ADR 0014). |
| Through another of his sessions, 23 December: whether everything is written down so a new model can take over as game lead; the lead to move to Opus 5.6 once order 123 is live (his "yes" to three steps: the loop's prompt into the playbook, the stale status corrected, order 123 finished and no order 124 started) | The handbook carries the lead: [`playbook.md`](playbook.md), section 7, has the loop's prompt word for word and how to restart it. A new lead model reads `start-here.md`, the roadmap's Status and the end of `~/.cache/claude-scratch-larshansen/aspects/lead-state.md`, then restarts the loop. |

## 15 November: readable at a glance (orders 18 to 20)

> much better. when im done with a level, i think there should be there "again" choice. just
> take me out again. and nabolaget? i think thst an be gamle oslo or something, or where is
> that? make the rune checkmarks much clearer. bigger, more of a difference between those that
> hav been achieved and those that have not. the enemies should be slightly bigger and more
> obvios. i think grey isnt smart because the bg often is gray. so make a palette for enemies
> that dont overlap with the bg

Then: "all platforms also need a separate palete" and "considerother assets that have to have
a different palette too".

- **Chosen**: the card after a level has one action, "To the map" (ADR 0037); the tenth station
  is shown as Vålerenga (ADR 0038); gold rune tiles with ticks; enemies a quarter larger in a
  palette tested against every backdrop; platforms with their own top; a role for every colour
  (ADR 0039).
- **Open**: "just take me out again" was read as *remove* Again and go to the map. He has not
  confirmed. If he meant *add* an Again choice, ADR 0037 is wrong.
- **Open**: Vålerenga against his "gamle oslo or something". The banner says "Homeward through
  Gamle Oslo".
- **Consequence nobody intended**: the backdrop test pushed enemy bodies to pink, plum and
  orange. See 16 November, "the pink".

"merge and deploy and continue. do more design polishing like that" produced order 19 (feel)
and order 20 (speed and flat places). "game is currently lagging on mobile" (earlier) is why
speed has its own ADRs (0036, 0041) and a `?debug&perf` counter.

## 16 November, morning: colour and the fear about pixels (orders 21 and 22)

"i like what i see. keep going" started order 21 (the phone). Then:

> i think maybe red for enemies that can hurt you, in terms of the outline, is a smarter choice.
> the light blu you had for rats can be for moving npcs that don't hurt. yellow paint is maybe
> the industry standard for "you can go here" when that isnt clear so mayne theat for platforms
> instead. then that also means other uses of yellow had to be reconsideren or simply changed.
> so these color changes would mean changes in other parts of the game too, so that these fit
> in seamlessly. i also have to ask you to rethink a lot of the design... i just fear i made a
> blunder with the pixel design. or rather that the pixels are too big. they need more detail.
> espeiclally small items.

- **Chosen**: ADR 0044 (red outline with a dark line inside; pale blue for harmless movers;
  yellow paint; every other yellow reconsidered; gold became amber; the third rail red).
- **The pixel fear**: answered with measurements, not opinion
  ([`../research/2026-11-16-reference-games.md`](../research/2026-11-16-reference-games.md),
  [`../GRAIN.md`](../GRAIN.md)). His pixels are the size of Celeste Classic's and Shattered
  Pixel Dungeon's; what was missing was tones, frames and tile texture.

He pointed at sources: "can you look into the source code for 'open surge'", "Shattered pixel
dungeon also apparently has good eemy 'readability'?", "i pasted my talk with gemini on it in a
document in /post", "But just do some real, through research with those resources". The file
`post/gemini-gamedesign-nov-16-2026` is his and is **left untracked**: whether to commit it is
open. In it he says the games are "mostly be for me, or maybe my friends, never sold" and that
his game "has shoddy enemy design and parallax design … hard to see the enemies, not that
engaging". That sentence is the brief for orders 22 to 27.

One claim in that file was wrong (that Shattered Pixel Dungeon outlines its enemies); the art
files show it does not. He was told.

## 16 November, afternoon: the grain chosen (orders 23 to 25)

Shown three ways on a page of pictures, he said: "oh in your suggestions, do way 3 like you
suggested. for the pixels".

- **Chosen**: way 3, same grid, better drawn (ADR 0045). Done for everything that moves or is
  picked up by the end of order 25.
- **Not chosen**: way 1 (small things on a grid twice as fine: mixed grain, cannot show on a
  plain upright phone) and way 2 (everything twice as fine: about 470 drawing functions and the
  front page). Kept as a possibility in GRAIN.md: way 1 for him alone, later, if he still
  looks like a blob on a phone.
- **A lever not pulled**: the upright view is held at least 240 art pixels wide (ADR 0019); at
  200 everything would be a fifth larger and throwers seen later. Not offered to him as a
  question yet beyond the study page.
  **Pulled in order 84** (13 December, ADR 0066): at least 216 wide. The three phones the
  pictures stand for (an iPhone 390 x 844 at 3, an Android 360 x 800 at 3, a Pixel 412 x 915
  at 2.625) step from 294, 271 and 272 across to 235, 217 and 218, and draw everything a
  quarter larger: him 19 to 23 CSS px tall (21 to 27 on the Pixel). Why: he was found by where
  he stands, not by his shape, and the promise the 240 kept was not kept anyway (43 places along
  the routes where something came within a tile of him less than a second after it came into
  view). With a camera that leads further at a run and keeps what can reach him in view, the
  narrower view keeps it at all but one place (Akershus's brazier after the cannon, 58 steps of
  60). What it costs: the troll's and the plough's fights show the boss whole a tenth less of
  the time upright. 196 (`k` 6 on the iPhone) was not taken: the longest throw does not fit with
  him. Undo in one line: `MIN_WIDTH = 240` in `apps/viking/src/view.ts`. A question for him in
  `for-lars.md` (84).

**The edge.** The planner told him longer edge forgiveness "only ever helps". The sloppy player
said otherwise (ADR 0048, `apps/viking/tools/review/o24/sloppy-edge.md`): a press meant for the
landing after a short drop now fires in the air. Three things were moved a tile. He was told
plainly and given the table. **Open**: 10 steps (live), 6, or a rule that keeps a press made
during a short drop for the landing (touches the kit's `stepBody`, shared with the front page).

## 16 November, evening: comments on the figures (order 26 additions and order 27)

Each of these was sent to the running order 26 or written into order 27. The order 26 rows landed with it; the order 27 rows
landed with order 27 (handed back the same night: the boy from the statue's pose, the kid and the sledger in detail, the cart as
a pølsebod, the brazier and the grill in magenta and lime).

| He said | Where it went |
|---|---|
| "the tiny flag on the 17 of may are not detailed enough. also upgrade their detail level. so the falg isnt ambiguous" | Order 26, section 3b: every small Norwegian flag, at least 7 x 5, cross toward the pole |
| "in holmenkollen, the trees are all missing the top part. no spike. They should have one. either green or white" | Order 26, section 3c: spires on every spruce, every layer, every level that uses the drawing |
| "rats should have longer tails. wasps currently look too green." | Order 26, section 3d. Wasps: amber and black (yellow is reserved for paint); order 27 decides whether a wasp goes neon |
| "the called boy looks like a teddy? not a boy at least" | Order 27: the Angry Boy redrawn from the real statue's pose, fists down |
| "the brazier should now also have magenta / lime green fire" | Order 27: glamoured fire; scenery fire stays warm |
| "make kid, sledgers more detailed. Hot dog, hich i think must be a hot dog stand, can maybe be given a little more detail to see whats inn there. Just kind of shapes now." | Order 27: all three redrawn so a person can name them at a glance |

### The pink, and the glamour (ADR 0050)

> hm. all the pink... im just not sold on pink being a bad guy color. but maybe if we make it a
> theme somehow? like, oh no, the 80s glam invaders are here!

The planner explained where the pink came from and offered two ways: (A) natural colours, with
the red outline alone saying danger; (B) a story that owns the neon, suggested as "bewitched"
(a spell on Oslo's animals; a stomp breaks it and the animal goes home). He said "The neon
invaders", then "no sorry, you bewitched idea is kinda cool. But idk, can you mix them?"

They mix in one word, **glamour** (a spell that makes a thing appear other than it is). His
answer: "wow yes the glamour idea is so good. the word play is lovely. I guess general neon /
cyber punk / 80s glam is a theme that can be recurring then, doesnt only have to be magenta. i
saw the swan had something like a green sheen. or blue maybe, but you can play on more, strong
colors i suppose".

Then the reason for it all:

> Maybe you can somehow make it a sort of silly, current story too. thats holds mirror up to
> society, but in a tongue in cheek way. like "oh no, seems like trump paid loki to terrorize
> oslo because he didnt win the peace prize!" or something

- **Chosen**: everything in [`../orders/27-the-neon-invaders.md`](../orders/27-the-neon-invaders.md)
  and [ADR 0050](../../adr/0050-the-glamour.md).
- **Not chosen**: natural colours for enemies (they return as what an enemy becomes when its
  glamour breaks); the bewitched story without the joke; a single magenta.
- **The planner's own choices inside it, which he may overrule**: the man who paid is named in
  the telling and never drawn, and is not a character or boss; Loki is the front man and is not
  met yet; nothing is borrowed from any real band or song; the satire aims at public behaviour
  (vanity, sulking, prizes, money), never at looks, health, family or supporters. He was told
  the site and repository are public and that every line will come back as a list to reword.

## Lars's answers, 22 November 2026 (relayed by his other session)

He answered the questions below through a review page and another session that relayed his text. Order 34
([`../orders/34-what-lars-said.md`](../orders/34-what-lars-said.md)) built the answers that were plain and safe to build.
His words as typed:

| Question | He said | What came of it |
|---|---|---|
| Edge forgiveness (10, 6 or the rule) | "planner's call" | Stays at 10 until he has played. |
| "just take me out again" | "no Again; To the map only (as built)" | Closed: ADR 0037 stands. |
| The tenth station | "rename it Gamle Oslo". "I don't want references to home. It's more of an ode to Oslo. Oslo is my home. Not just gamle Oslo." | Order 34: the level is shown as Gamle Oslo; its words lose "home" (ADR 0055). Its id stays `nabolaget`. |
| `post/` | "leave post/ out of the repository" | Closed: it stays untracked. |
| `landing-game-polish` | "delete" | Still open: it waits for his word in the planner's own session. |
| Line 2's difficulty | "keep line 2 harder". "Keep the difficulty thematic. Is it a touch part of town? Hard. Big event? Can also be hard. Less so, lean easy. Also keep enemies thematic." (The relaying session reads "touch" as "tough".) | Order 34: the rule is in DESIGN and ADR 0055; a table of every level against it, with proposals only, is `apps/viking/tools/review/o34/thematic.md`. Nothing retuned until he has played. |
| The opening card | "as live". "I do like the live one. Missing some kind of reason why loki put a glamour on them, and the wordplay." | Still open: he suggested a line, but who speaks it is unclear, so it waits for him. The card is as live. |
| The encore | Keep it; difficulty "leave it as it is"; "Middelalderparken is right". "But the music has to be something like glam rock. And Lokis outfit should be Poison's most extreme neon glam era. And some fitting, thematic, glammy song or just glsmmy text. But ideally there should be music" | Order 34: an original glam-rock tune in the game's own synth, Loki pushed to the far end of late-1980s glam in general, and shouted lines of the game's own (ADR 0052 amended, ADR 0055). Anything closer to one real band's look than "the general style" waits for a word from him directly, and is not built. |
| Vålerenga's lane | "restore the dark" | Done in order 33. |
| The Pi and the cranes | "keep them" | As drawn. |
| Harmless things in the warning red | Chairs: "painted steel". "Scenery in the kit's red: move it off the red too" | The chairs were done in order 33; the scenery in order 34 (ADR 0044 amended). |
| The rune's flight with reduced motion | "let it fly (as live)" | Closed: it flies. |
| The next rounds | "carry on as planned" | As the roadmap says. |
| His play notes | not answered | He has not played yet. |

### The tenth station's new lines, and two others beside each (order 34)

Each line is the level's own (`apps/viking/src/levels/nabolaget.ts`, and the card's line in `apps/viking/src/game/i18n.ts`);
the story's lines in `game/story.ts` above the encore's block did not change. Shown first, then two others to choose from.

| Where | As built | Other way 1 | Other way 2 |
|---|---|---|---|
| The banner's second line (was "Homeward through Gamle Oslo") | "A winter night on the east side" / "Vinternatt på østkanten" | "Over the roofs of the old east side" / "Over takene på den gamle østkanten" | "An evening walk over the hill" / "Kveldstur over bakken" |
| Where in Oslo (was "From Vålerenga home to Kværnertoppen") | "From Vålerenga's wooden houses over the hill" / "Fra trehusene på Vålerenga, over bakken" | "From Vålerenga over the church to Kværnerdalen" / "Fra Vålerenga over kirka til Kværnerdalen" | "Rooftops, a spire and Kruttverket" / "Tak, et tårn og Kruttverket" |
| The plough wakes (was "The last thing between you and the door home.") | "The last thing between you and a quiet evening." / "Det siste mellom deg og en rolig kveld." | "The last thing between you and the end of line 1." / "Det siste mellom deg og enden av linje 1." | "The last thing still standing on the east side." / "Det siste som står igjen på østkanten." |
| The plough beaten (was "The way home is clear.") | "The plough parks. The street is clear, for once." / "Brøytebilen parkerer. Gata er fri, for en gangs skyld." | "The plough parks. Gamle Oslo is clear." / "Brøytebilen parkerer. Gamle Oslo er fri." | "The plough parks. Someone will have to dig it out tomorrow." / "Brøytebilen parkerer. Noen får måke den fram i morgen." |
| The card with the tenth rune (was "Welcome home.") | "Ten of ten runes: LARS HANSEN. Oslo, end to end." / "Ti av ti runer: LARS HANSEN. Oslo, fra ende til annen." | "… The name runs right across Oslo." / "… Navnet går tvers over Oslo." | "… Oslo, every stop of it." / "… Oslo, hvert eneste stopp." |

The doors at the level's end and at the line map's far left keep the label "Hjem" / "Home": they lead to the site's front page.

### Order 35: one enemy brought into its season (the planner's reading)

Of Lars's "Also keep enemies thematic" (22 November), order 34's table (`apps/viking/tools/review/o34/thematic.md`) found one enemy out
of its place: Holmenkollen's hedgehog, which sleeps through the winter. Order 35 drew a mountain hare in its white winter coat in its place
(the same box, speed, behaviour and frames; glammed, neon spikes along its back say it hurts from above, as the spines did). It is the
planner's reading, not his word, and a drawing only: the hedgehog is as it was at Akerselva, Nordmarka and Ekeberg, and putting it back at
Holmenkollen is one word (`look: "hare"` to `"hedgehog"` in `levels/holmenkollen.ts`). Nothing else in that table was carried out.

The planner did not accept it in review: at the game's size it read as a pale blob, and its small spikes said "hurts from above" less clearly than the hedgehog's spines. The hare was taken out again before the merge (the commit and its revert are in the history); Holmenkollen keeps its hedgehog until a hare can be drawn that reads.

### Order 39: a still tell for those who asked for less motion (the planner's call)

Not something Lars said: order 38 found that with reduced motion the two jumpers (Akerselva's salmon, Stortinget's track rat) showed
no tell at all before they leapt, since order 23: their tell was a movement, and reduced motion held it still at nothing. The planner
decided on his behalf, as a fairness mend that is easy to undo (ADR 0040 amended): every tell has a still form. With reduced motion the
salmon's water is held broken at its fullest and the rat's stones held kicked up, for the whole of the tell, never blinking; without
reduced motion nothing changed. Every other tell, the bosses' and Loki's included, was checked the same way and already had one
(`apps/viking/tools/review/o39/after.md`). Undoing it is two lines (`levels/akerselva.ts`, `levels/stortinget.ts`) and the test that holds
it. For him to judge, if he ever turns reduced motion on: whether the held swell and the held stones are seen in time.

### Order 40: a dark line round what he takes after dusk (the planner's call)

Not something Lars said: order 39 measured what he takes in place and found it warm on warm against an evening sky (the bracteate, the
cheese and the skilling 14.5 to 18 off the ground round them at Langkaia, Ekeberg and Bjørvika). The planner decided on his behalf, as a
look that is easy to undo (ADR 0044 amended): under any sky but the day's a thing he can take has a line a pixel wide round it in the
level's dark (a dark plum in the evening, an indigo at twilight, a navy at night), the rule the maze's rune key already has (ADR 0056).
By day nothing changed. Every skilling, cheese and bracteate met after dusk now stands 31.6 or more off what is round it
(`apps/viking/tools/review/o40/after.md`). The lighter way, a line on the shadow side only, was tried and not chosen. Undoing it is one
call in `apps/viking/src/render/dusk.ts` and its test (`alive/takes.test.ts`). For him to judge: whether a coin with a dark rim at dusk
still reads as treasure, or looks heavier than he likes.

### Order 41: a pale rim on the rune's stone after dusk (the planner's call)

Not something Lars said: order 40 left the rune's stone dark on dark at night and twilight (its own edge is a dark line all round, 6.7 to
19.3 off the night's ground round it at Langkaia, 13.5 at Østensjøvannet), which a dark line cannot help. The planner decided on his behalf,
as a look that is easy to undo (ADR 0044 amended): under any sky but the day's the stone's own edge on its top and left, where the light
comes from, is a pale moonlit grey, not a line all round. By day nothing changed. Undoing it is one call in `apps/viking/src/render/dusk.ts`
and its test (`alive/takes.test.ts`). For him to judge: whether the stone reads as lit by the moon, or as a stone with a pale edge.

### Order 44: the places in the far view, as the planner knows them (not looked up; they wait for Lars)

Not something Lars said: order 43 left seven far views thin, most of them because its implementer could not look a place up and would
not guess. Order 44 gave the places from the planner's own knowledge of Oslo, nothing looked up, and its implementer drew them
(`apps/viking/tools/review/o44/after.md`). They wait for Lars's word, place by place: is this it, and is it where it should be.

- Holmenkollen's jump and the TV tower, seen from the town: the tower on the ridge above and behind the jump, a little to its right and
  clearly higher, a thin mast with a thick collar near its top; the jump's hill opens toward the town, so one looks up into it
  (Vigelandsparken, Bygdøy; and Slottet, where a white line floated over the roofs).
- Hovedøya is seen from Rådhusplassen, and from Bygdøynes the city lies to the north-east with Rådhuset left of Akershus: order 43 left
  as it was.
- Akerselva: no tower on Grefsenkollen (taken out); Grefsenkollen a rounded wooded hill up the river; Sagene kirke (a tall slim brick
  spire) and Paulus kirke (a pointed spire at Grünerløkka), once each in the river's order.
- Gamle Oslo: Kampen kirke's spire once on its low hill; Ekeberg's hillside close; toward the fjord the Barcode and one tall plain slab
  by the central station (no name on it).
- Østensjøvannet: no famous building; reed beds, the ridges' 1950s and 1960s blocks lit after dusk, Østmarka's dark even line beyond.
- Korketrekkeren: the TV tower close above the top of the run; where the forest opens, the town far below in small lights and the fjord
  with its islands.
- Slottet: the view down Karl Johan to Stortinget with the University and Nationaltheatret is the level's own street (left as it was).
- The encore: Ekeberg's hillside over the park, behind and between the towers.
- Langkaia: out on the fjord Hovedøya, smaller islands with Lindøya's rows of cabins, Nesodden's long ridge behind (the shared far
  shore stands for it); Ekeberg's hillside to the east.

Where a level's walk runs the other way from the compass, a landmark stands on the side the line map puts it (Gamle Oslo's city and
Ekeberg to its left, as the map has the centre and Ekeberg left of it; Kampen the other way). Every piece is drawn in its level's own
file (Langkaia's in `feel`'s file, through the props kit's hook); taking one out is a line.

### Order 45: the upright phone's camera and far layers (the planner's call)

Not something Lars said: orders 43 and 44 both found the far view a thin strip on a phone held upright, above it a tall plain sky and below the
ground a tall plain band, the play a third of the screen. Order 45 looked at every level upright on a phone's own view (`apps/viking/tools/review/o45/before.md`)
and the planner decided on his behalf, as a look that is easy to undo (ADR 0043 amended):
- **Where he stands upright is as before** (0.60 of the screen, two thirds of the way down above the pad): standing him lower shows more of the plain
  sky, higher more of the plain ground; what he must see is in view; the fill is drawing. Not chosen: letting the camera rise over a level's top.
- **The far layers rise with him upright as on a wide screen** (`climbed` reckons the view they are drawn for): from Akershus's walls Rådhuset's towers
  stand at his eye, from Slottet's banners the ridge with the jump. Only those four levels that raise their far layers (Akershus, Rådhuset, Slottet,
  Vigelandsparken), only upright. Undoing it is one line in `apps/viking/src/render/backdrop.ts` (`climbed`: `if (view.h > view.w) return 0`).
- **The tall sky and the ground under him filled, upright only** (ten levels: Holmenkollen, Korketrekkeren, Vigelandsparken, Slottet, Gamlebyen, Gamle Oslo,
  Langkaia, Ekeberg, Akerselva, and Akershus's sky): each level's `sky` and `under` in its own file (Langkaia's in `feel`'s file); taking one away is a
  line in that level's art. For him to judge: whether the sky reads as weather and depth or as clutter, whether the dark under the ground reads as
  ground going down or as a black band, and whether the pad's buttons read better on it.

### Order 46: the dark under the ground, a second look (the planner's call)

Not something Lars said: order 45 took the ground under him upright down into each level's own near-black, and the planner, looking at its
pictures, doubted it: under snow (Holmenkollen, Korketrekkeren) white going to black read more as a shadow over the screen than as ground
going down. Order 46 showed, for each material at both upright sizes by day and under its sky with the pad, what stood beside two lighter
tries (`apps/viking/tools/review/o46/after.md`, item 1): the band ending at a tone of its own material's darkest ramp step, and the darkening
starting lower in fewer, broader layers. The planner decided on his behalf, as a look that is easy to undo (ADR 0043 amended): **the first, for
every material.** Snow goes down to packed blue-grey snow and then the rock its boulders are of; earth to dark wet earth; stone to its shaded
courses; the Opera's marble to its shadowed grey; water to its deep, a dark teal (toward the ink it came within 10 of his tunic's navy). The
layers' lines are the tone lit and the tone in the joint's shade, seen from the first layer on (in water, its depth strips); a pit's foot keeps
the near-black, so a pit still reads as one. The second try kept the black under the pad and its broad steps' edges read as shelves. The pad's
measures hold (order 41's: a word at rest 19.5 or more off its fill, pressed 39.2, dimmed 9.9, a button seen 17.3 off the ground; at the band's
darkest the white word stands 66.5 or more off its button's face where it stood 79.3, the button's white edge 42.9 where it stood 48.7).
Undoing it is the `deep` line in each level's `under` (and `most` back to 0.75 to 0.8): without `deep` the band goes to `dark` as before. For
him to judge: whether the ground under him now reads as ground going down, and whether the buttons still read well on it.

Also the planner's call, in the same order: on an upright screen the sky reaches its horizon's colour at his row, where the far view stands,
not at the canvas's foot under the ground (the kit's `drawSky` takes the row, its default unchanged; the page hands it upright). Every upright
sky but Stortinget's changed by it. Undoing it is one argument in `apps/viking/src/main.ts` (`beginLayers(..., horizon)`).

## Lars's answers, 28 November 2026 (relayed by his other session)

He answered part of what was waiting, typed by him on the review page and relayed by another session ("session projects-8f").
Order 47 ([`../orders/47-what-lars-said-second.md`](../orders/47-what-lars-said-second.md)) built what he decided. His words as
relayed, word for word, the review page's numbering:

```
1. The opening card's new line
   - Who says it: Trump, as I wrote
   - How it is told: as a quote, as I wrote it: "Make them see the life of glamour they missed, by spurning me"

2. Loki's outfit, and Poison
   - the general glam style is close enough (as built)
   - Note: I do want more detail though. Now it reads more as just... Colorful I guess. Maybe when he talks you can make a more detailed version of his face, like they do in many pixel games. Maybe with over the top emoting like JoJo's Adventures or Ace Attorney. It fits the theme. Maybe that's a good general theme anyway, making Oslo quaint, Nordic-national-romantic, less technological, less crowded, calm? Maybe there are some character tropes to push here too. Like how Dutch people are so direct. What are Norwegians? Like, the bad guys are glam, neon, lights, American, loud. Norwegians and Norway is like described above. Of course it doesn't quite explain why loki, considering the pantheon, is siding with him. But then maybe that makes for an interesting plot reason. He is the god of mischief. And why would he really like the nordics anyway, they fucked him over. Yeah. It kinda does make sense.
     Right. So the bigger face panels when talking. And more detail on the character anyway. And the dichotomy.

3. The old branch landing-game-polish
   - delete landing-game-polish
   - Note: It can delete yeah. If it can't it's no big deal, I can also do it later myself.

4. Gamle Oslo's new lines
   - The banner's second line: as live
   - Where in Oslo: as live
   - The plough wakes: as live
   - The plough beaten: "The plough parks. Gamle Oslo is clear." / "Brøytebilen parkerer. Gamle Oslo er fri."
   - The card with the tenth rune: as live
   - The doors labelled Hjem / Home: keep the label
   - The level's first sign: change it (see the note)
   - Note: Maybe we don't let the runes spell my name. Something more thematic to the game. Or we skip the runes. Or they're more directly related to beating loki somehow.
     Im now also wondering if we shouldn't change the home page to an actual home. Makes more sense for me to travel outside into the game that way. And maybe I just have a big home with many doors for the projects, that way. And the current one ban be woven into the game I guess. Might also make flavoring the home page easier to fit me and the interests that I would want to show about myself professionally could be wall hangings and so on. It sprobably been done a lot, but I still think I like it make a plan.
     I feel like another detail I want to hammer down more on is that the city doesn't feel like Oslo. I want it to though. This might mean making some levels smaller or bugger to make certain aspects make more sense, but I just want to walk to actual streets as they are and see actual parts of the city. I want real station names and I want the walk in between the station and the goal to be the actual road traveled. Like between Tøyen and Vålerenga, or something. What notable things are on the way, that you might see, which makes for cool level design and a cool ode or homage. Make a plan for this too. This would be a big rebuild.

6. Where the levels disagree with it
   - Slottet: the biggest event is the easiest level: keep it the breather before the mountain
   - Nordmarka: a calm forest is among the hardest: leave it as it is
   - Stortinget: an everyday station measures hard: leave it as it is
   - Ekeberg: a calm park is one of line 1's harder levels: leave it as it is
   - Vigelandsparken: a calm park is line 2's hardest: leave it as it is
   - Line 2 against line 1: leave line 2 as it is
   - Holmenkollen's hedgehog: swap it for a mountain hare
   - Enemies of the place's own: yes, draw them

9. Is this it, and is it where it should be?
   - Sagene church's spire: copper
   - Paulus church's spire: slate grey

11. Anything else
   - carry on as planned

Not answered yet: The tune, the look and the shouts; After you have played; The upright view; His face, and a beard.
```

### The planner's reading

- **Built in order 47** (`apps/viking/tools/review/o47/after.md`): the plough beaten at Gamle Oslo says what he wrote, in both
  languages; every other line of Gamle Oslo as live; the doors' label Hjem / Home was asked about and kept. Holmenkollen's hedgehog is
  a mountain hare in its white winter coat, drawn again to read (order 35's was taken out); enemies of the place's own from
  `apps/viking/tools/review/o34/thematic.md`: a balloon seller's cart for three of Slottet's seven pigeons, a forklift for two of
  Bjørvika's six, a commuter's bicycle for Stortinget's e-scooter (each in its look's box and behaviour, so nothing about difficulty
  changed). Sagene kirke's spire old copper, Paulus kirke's slate grey. Faces when they talk (ADR 0057): Loki's portrait in six
  expressions at every stage of the fight and the hero's in four, beside his words at the encore; more detail on Loki in the level (a
  lime streak in the wig, the lime star under his eye). The theme written down (ADR 0058, DESIGN's "Calm Oslo, loud glamour"). No
  difficulty retuned: of every level in question he said "leave it as it is".
- **Planned, as documents, not built** (the planner writes them): the city along Oslo's real streets and station names (his note:
  "I just want to walk to actual streets as they are and see actual parts of the city"); the front page as a home with a door for
  each project; what the runes spell or do (his note: "Maybe we don't let the runes spell my name. Something more thematic to the
  game. Or we skip the runes. Or they're more directly related to beating loki somehow."). The calm-against-loud theme feeds all three.
  Nothing of them is decided.
- **Waiting for his word in the planner's own session**: the quote on the opening card. He asked for it ("Who says it: Trump, as I
  wrote"; "as a quote, as I wrote it"); it would change the story's limits (ADR 0050, 0052: the man who paid is named, never drawn,
  never quoted), so it is not built, and the opening card is as live. Deleting `landing-game-polish` ("It can delete yeah. If it can't
  it's no big deal, I can also do it later myself"): a branch is deleted only on his word in the planner's own session.
- **Asked back**: the level's first sign at Gamle Oslo. He chose "change it" without saying to what; it is as live, and three ways
  to word it, both languages, wait for him in `o47/after.md`.
- **Not answered yet**, as relayed: the tune, the look and the shouts; after he has played; the upright view; his face, and a beard.
  The hero's portrait (order 47) has no beard, as his figure has none; it follows whatever he decides.

### Order 48: the dichotomy, seen (the planner's reading of his sentence)

Not new words from Lars: what the planner decided on his behalf from his sentence of 28 November ("making Oslo quaint,
Nordic-national-romantic, less technological, less crowded, calm? ... the bad guys are glam, neon, lights, American, loud. ... So the
bigger face panels when talking. And more detail on the character anyway. And the dichotomy."), built in order 48 by drawing only
(`apps/viking/tools/review/o48/after.md`; ADR 0058 and 0057 amended). Each is easy to undo:

- **Stortinget quietened, not made old**: the T roundel and the station's name once a screen and a half, half the posters, the band and
  the posters' blocks in an old enamel's colours. Undo: the spacings (360 back to 120 and 180, 320 to 160) and `BAND`/`quiet` in
  `apps/viking/src/levels/stortinget.ts`.
- **Frognerseteren's dragon style and skis** (Korketrekkeren), **Holmenkollen's enamel name board and skis**: undo by the calls to
  `dragonHead`, `bargeBoard` and `skis` in those levels' files (the old board is in the commit's history).
- **The encore's stage glitters and burns bulbs while Loki is glammed**: undo by the calls to `sequins()` and `marquee()` in
  `apps/viking/src/levels/encore.ts`.
- **The characters' marks**: his knit band and helmet rivets (`packages/pixelkit/src/him.ts`, `himviews.ts`: the rows marked order 48),
  the troll's stone and spruce (`levels/nordmarka.ts`), the plough's fleet number and marker rod (`levels/nabolaget.ts`), the serpent's
  barnacles and kelp (`levels/gamlebyen.ts`); each a few lines marked with the order.
- **Slottet's balloon carts** redrawn (two balloons at two heights) and no crowd flag held up where they walk (item 1 of the order: the
  cart had been "a muddle of red" in the planner's review of order 47).
- **The raven's face in the mound** (ADR 0057 amended): its portrait beside its words in place of the bubble; undo by the scene's import
  of `talk.ts` (`packages/maze/src/scene.ts`).
- **Found and left for him**: the fox's and the cat's glamour reads tame (their own orange is near the glamour's); a neon of their own
  would change four levels. And whether any of it reads as he meant: none of it has been seen on a phone.

### Order 50: the opening card's button on a phone on its side (the planner's call)

Not something Lars said: orders 41 and 42 left it. On a phone on its side the story's opening card is taller than the room under the bar,
so it scrolls inside itself, and its button ("To the line" / "Til linja") stood under the card's fold: at 844 x 390 its foot 3 px (14 px
with a notch and home bar) under the card's, at 667 x 375 all but its top 6 px (17 without a notch) of 56. Moving a touch target was not the implementer's to decide;
the planner decided on his behalf, in order 50 (`apps/viking/tools/review/o50/after.md`, item 4), as a change that is easy to undo:

- **On a short screen (a phone on its side, any screen under 500 px tall) the card's words scroll inside it under a hairline and its
  button stays at its foot**, always in reach without scrolling, and **the card is wider** (up to 40 em, clear of a notch either side,
  where it was 32 em), so fewer lines need the scroll: at 844 x 390 all but a line or two fit, at 667 x 375 the last paragraph is under the
  hairline. The button moved up 16 to 63 px on those screens; upright nothing moved (the pictures byte-identical).
- **Undo**: take out the `@media (max-height: 500px)` block after `#loading` in `apps/viking/src/styles.css` (order 50's comment over it).
- **The maze's level list** was left as order 42 made it: its foot keeps off the home bar's strip and it scrolls inside itself; its
  only button (Close) is at its top, its rows are the targets.
- For him to judge: whether a button standing over the card's last words reads as "there is more above, or tap to go on".

### Order 61: the bar on small phones (the planner's call)

Not something Lars said: orders 42 and 60 left it. On the line map (and on a card, where the site's links are whole again) the bar on a
small phone took a quarter to two fifths of the screen: upright at 360 x 640 it was 204 px (251 with a notch), at 390 x 844 the same,
on its side at 667 x 375 97 px, 159 with line 2 open and a notch, because the four links wrapped into two rows (three on its side). The
order made it lower without making any target smaller, dropping or rewording anything, or changing any text's size; moving a touch
target was the planner's to decide on Lars's behalf, as a change that is easy to undo (`apps/viking/tools/review/o61/after.md`):

- **Upright from 390 px wide the four links share one row** (each the same 56 px target, 8 px apart; they fit at 390 in the widest font
  the game is seen in), as they always did from 420 px: the map's bar 204 to 140 px at 390 x 844 (251 to 187 with a notch). Gamle Oslo
  and QR-verkstedet keep their row; Jernhaugen and GitHub move up beside them; the runes and the sound move up with the bar's foot (the
  sound 64 px). Each link is as wide as its words with their padding (59 to 106 px), as on a wider phone, where the two-by-two grid had
  stretched it to half the bar (181 px): still 56 px tall and at least 56 wide, 8 px apart. Undo: `max-width: 389px` back to `419px`
  over the two-by-two rule in `apps/viking/src/styles.css`.
- **Upright under 390 px, on the map**, where the links do not fit one row: the lives, the gold and the sound go up beside the name, the
  runes under them, the links two by two under the runes: 204 to 175 px (251 to 222 with a notch). The sound moves from the bar's foot
  to its top right (165 px up); the links move 51 px down, under the runes (their targets keep 8 px from the sound's). On a card it is as it was (the card's
  row of the clock, the hearts and the skilling has no room beside the name). Undo: the `@media (max-width: 389px)` block with
  `body.touch.on-map .run { display: contents }`, order 61's comment over it, at the end of `styles.css`.
- **On its side, on the map and on a card, where the run has no room beside the links** (667 x 375 always; 844 x 390 with a notch, line 2
  open and gold found): the links keep one row and the run takes the row under it: 97 or 159 to 69 px. The sound stays at the bar's right
  end, a pixel from where it was (30 px higher where line 2's runes had made three rows, 61 where the gold count made four); Jernhaugen
  and GitHub move up beside the others. Where the one row fits, nothing moves. Undo: the `@media (orientation: landscape) and (max-height: 599px)` block with
  `flex-wrap: wrap`, order 61's comment over it.
- **The maze's own page**: with a notch its bar covered the top of its level list (15 px: its edge and the top of Close's target) and of its
  card after a level (23 to 28 px: its title); they keep below it now, so with a notch they and their buttons stand 15 to 28 px lower (the
  list then scrolls a little inside itself, as it does on its side). Without a notch nothing moves. Undo: the
  rules under order 61's comment in `apps/iron-maze/src/styles.css` (and `barEnds` in its `main.ts`).
- For him to judge: whether the sound and the links are where a thumb looks for them on the map, upright and on its side.

### Order 62: everything a thumb can press (the planner's call)

Not something Lars said: order 61 left three things about what is pressed, and order 62 measured every target in both pages as the
browser hits it (`tools/words.ts --what=targets`: every pixel of each target asked which element answers there), at five phone sizes, in
both languages, with and without a notch. It found more than the three: in the mound the level ("3 / 7") wrapped under the way out's
target at 360 px (a tap on its top half left the mound); on the maze's own page the link's target lay over the level's at every level
upright; the level list's Close lay over its first row; and two of order 61's own layouts let a row of the bar lie over a target (the
rune slots over the sound on the map under 390 px, the run's row over the links on its side). Moving a touch target was the planner's
to decide on Lars's behalf, as changes that are easy to undo (`apps/viking/tools/review/o62/after.md`):

- **On its side, on the map and on a card, where the bar wraps** (667 x 375 always; 844 x 390 with a notch and gold): the run's row (the
  runes, the lives, the sound) on top, where it stands during a level, and the links under it (order 61 had them the other way round;
  the run's row covered the links' lower half, so a link answered 35 px tall). The links move 34 px down, the run's row 30 px up; the
  bar is as tall as before. Undo: `flex-wrap: wrap-reverse` back to `wrap` in the `@media (orientation: landscape) and (max-height:
  599px)` block with order 61's and order 62's comments in `apps/viking/src/styles.css`.
- **On the map upright under 390 px**: the runes 8 px lower, and the links under them (the slots covered the sound's target; it answered
  36 px tall over them). The bar 175 to 183 px (222 to 230 with a notch). Undo: the `margin-top: 8px` rule with order 62's comment in the
  `@media (max-width: 389px)` block.
- **In the mound inside this page**: the level ("3 / 7") stands beside the way out, before the mound's name (it stood after the name,
  and at 360 px wrapped under the way out at levels 4, 5 and 7), and answers 56 x 46 px from its left edge down (it was 35 x 18);
  the name 12 px further on. The way out's target starts at the bar's padding (it reached 10 px over the screen's top), its pill where
  it was. Undo: the rules under order 62's comment after `body.touch .mazehud .back:focus-visible::before`.
- **On the maze's own page, upright**: the sound at the bar's top right, beside the link, at the height of the link's pill (it was the
  run's last item, and at 360 px the run was wider than the screen at the fifth and seventh levels: the sound ran 21 and 5 px off it);
  the level first in the run, at the left under the site's name (the link's target lay over it). On its side with a notch, the sound
  and the run 8 px further in (the sound's target reached into the right notch). Undo: the two blocks under order 62's comments in
  `apps/iron-maze/src/styles.css`.
- **The level list, in both pages**: the rows 8 px apart (6 before) and the first 8 px under Close's target (Close lay 12 px over it):
  the rows 20 px lower, each next row 2 px more. Undo: the two rules under order 62's note in `packages/maze/src/panel.ts`.
- **Unseen**: the targets that reached over the screen's top (the mound's way out, the own page's link, level and sound) now start at
  the bar's padding and reach under their row as far as before, and the links' and the way out's boxes answer their whole rectangle
  (the kit's round ends made them pills to the touch); nothing a thumb sees moves.
- For him to judge: whether the run's row on top of the links on its side, the level beside the way out in the mound, and the sound at
  the top right of the maze's own page are where a thumb looks for them.

## Lars's words, 7 December 2026 (relayed by his other session): snappy

He read the status of the work on 7 December and answered through his other session, relayed word for word (order 71,
[`../orders/71-snappy.md`](../orders/71-snappy.md), built it; ADR 0059):

> "tell it to go ahead and fix the clunk. can you also ask it to tighten up controls and movement to it feels more snappy.
> inspiration is silksong for this, which is super snappy and responsive and fast."

The game he names was taken as a feel only (an instant answer to the keys, strong control in the air, speed): no move, name, look or
sound of it, and it is named here and in the order alone. Decided for him by the planner and the order 71 implementer, each easy to
undo:

- **The clunk**: a carrier's "arrive" sounds once, when it comes to rest at a stop by its own timetable, and its ding-dong once before it
  leaves; one of each a step however many parts stop together (a raft is two). By Akerselva's logs it sounded about 33 times a second;
  now about once in three seconds. Undo: `resting` and its two uses in `apps/viking/src/render/feel.ts`'s `step`.
- **Two bodies**: the old one kept to the bit as the classic body (the front page's and the maze's, and the kit's default), and a snappy
  one (time a quarter faster, so the same jumps in four fifths of the time; a full run in two steps, a turn in three, a turn in the air
  in six; the jump remembered eight steps before landing, not six). Undo for good: delete `packages/pixelkit/src/snappy.ts` and its
  imports.
- **Snappy by default in the viking game**, the classic body one press away: the line map's control, "Feel: snappy" / "Feel: classic"
  ("Følelse: kvikk" / "Følelse: klassisk"), under the bar (upright at the left, under the place's name; on its side at the right), and the address
  `?feel=classic`; remembered. Undo: one line in `apps/viking/src/main.ts` (`classic`'s first value).
- **The world is the world's**: what throws or bounces him (cannons, drums, sheep, an enemy's back, a hit's knock, the inrun, the sledge's
  jump) flies as before, at the old pace, so every level's set pieces still land where they did. Undo: `thrown` in
  `packages/pixelkit/src/physics.ts` (then four levels' set pieces break with the snappy body, ADR 0059).
- **Best times kept apart by body**; every time kept before is the classic body's. Undo: `timeKey` in `apps/viking/src/game/progress.ts`.
- **Not retuned**: no level, enemy or carrier changed. The levels play easier with the snappy body
  (`apps/viking/tools/review/o71/levels.md`); retuning waits for his word.

## Lars's words, 11 December 2026: Silksong as the bar, polish by aspects

> i want you to model the game dev after silksong. Can you make just a general overview of sort of "aspects of a game", like
> graphics, visual style direction, music, and so on?i think having a model that covers all aspects of a game can help
> understand where w havent put in enough effort. the using that we can fill in stuff. i like silksong for its score, its
> reponsiveness in controls (its really godlike here), its art is soooo fucking good, its paralaxing is also godlike, and likely
> its good in most directions of a game (hence the need for a mapping of this tbh). while our game is coming into itself more and
> more and a sort of fun idea, it really doesnt feel polished. I would like to focus on getting it polished. but just saying
> polish it, likely wont get us far. There are some many aspects of a game. understanding where we actually lag behind and arent
> good at all is kind of the best logical step we can take. Find and implement some well established and thorough frameworks for
> finding/mappnig/discovering the kind of "state of the game" in various aspects of a game. mix and match. The important bit here
> is that you have to be extremely thorough, and try not to miss any aspects. ... some frameworks will be holistic, and those will
> likely require the most comparison and consideration. But dont sleep on more specific or niche frameworks either, that look into
> parts of a game. like idk, speed optimization, or something. ... I think this kind of research will do well with you creating
> multiple sub agents that wokr together. Create an opus max agent that considers the best way to organize and divide into which
> sub agents for what tasks, etc.

**Chosen.** A study by nine agents the same day, designed by an Opus agent at its highest effort: six research agents mapped 146
frameworks (32 holistic) by area, one built the model (36 aspects, 229 sub-aspects, a rubric for each), one scored the game, a red
team hunted for missing aspects, audited citations and challenged the scores; the lead decided every disputed score. The result is
[`../aspects/`](../aspects/README.md); working from it is [ADR 0060](../../adr/0060-polish-by-aspects-silksong-as-the-bar.md).
What it found, in his terms: the drawing is solid, sound is the weakest part of the game (music in one scene of seventeen, and
possibly silent on an iPhone), the feel is functional rather than polished (no hold on the stomp, the camera bobs, a dash swallows a
jump), depth is thin, and nobody has watched anyone play. The next rounds: heard and felt, then the score, then depth.

**Not chosen.** Silksong's own numbers as targets (none could be verified); one agent doing all of it (scores kept apart from the
model and challenged, so they would not be kind).

**Open.** Thirty minutes with sound on his phone, and someone else handed the phone: the README's "What only Lars can judge".

## Lars's words, 29 and 30 December 2026: a story

> It feels a little empty as it is. Like a simulacra. I don't want it to be crowded either, or messy or støyete, but i do feel something reminiscent of open-world
> fatigue. A lot of game, but missing... intent i think.

> I like the idea of a really emotionally serious issue from the bird - not finding your sibling - and then setting the games story up for that to be the real task at
> hand. The whole game is just helping the bird. ... I am kind of seeing this in frames not unlike the frames in a manga/comic.

> i was maybe then thinking that the humour strikes after a few heavy moments. ... the bird is more annoyed than heartbroken that it now has to ressurrect his brother
> AGAIN ... He' suppossed to be the smart one. ... Does he never *remember*?

> If the player is left wondering if Huginn is actually reckless here or not, that's good. ... it's mostly down to well placed dialogue and character development and
> stuff. If a trope isn't played as a trope, you can get away with using the exact same literary function

> Yeah it looks good to me. Those four. I suggest just go for it. But yeah i guess i do want this to be at the level of a great literary work, so just go with what you
> have and commit that, and then i guess iterate or rewrite after an analysis.

**Chosen.** The story in [`../STORY.md`](../STORY.md), its first version as he approved it; the decisions, what they reverse and what was not chosen are in
[ADR 0132](../../adr/0132-the-raven-looks-for-his-brother.md). His "those four" says yes to: the story and the raven's voice, a minute of grief before "Again", the encore's last
lines changing, and the viking's one sentence as proposed ("Was that important?").

The analysis was done the same day by three readers who had not followed the conversation: as literature, as dialogue with the Old Norse, and as something played. What it
changed and why stands in `STORY.md`; the first version is in that file's history.

> gått og dødd igjen -- virker ikke idiomatisk

> Gåd gjennom språk og replikker og slikt for naturlig språk. Make in non-trite if possible. Take head from great movies and written works if that makes sense. ... Critique the work
> like you would a great work. Then use that critique to make it better. And just find similar smart ways to make sure bias isnt an issue.

Done the same day: [`../story/WORK.md`](../story/WORK.md) (the plan, the tests, the numbers) and [`../story/critique.md`](../story/critique.md).

**Open.** The third version is his to read, above all by ear, in Norwegian. Whether the president moves from the opening card to a poster at Rådhuset is his to say. Then still pictures of Ekeberg and of "Again" for him to look at before anything is in the game.

## Questions waiting for Lars

1. ~~Edge forgiveness: 10, 6, or the rule (above).~~ Answered 22 November: "planner's call"; 10 until he has played.
2. ~~"just take me out again": remove Again (built) or add it?~~ Answered: "no Again; To the map only (as built)".
3. ~~Vålerenga, or "Gamle Oslo"?~~ Answered: "rename it Gamle Oslo" (order 34).
4. ~~Commit `post/gemini-gamedesign-nov-16-2026` or leave it out of the repository?~~ Answered: "leave post/ out of the
   repository".
5. `landing-game-polish`: a local branch not merged into `main`, from before this work. He said "delete" (22 November,
   relayed) and again on 28 November ("It can delete yeah. If it can't it's no big deal, I can also do it later myself"); it waits
   for his word in the planner's own session before anyone deletes it.
6. ~~Line 2's difficulty: the reviews think it is harder than line 1 by more than intended.~~ Answered: "keep line 2 harder",
   with the rule that difficulty and enemies follow the place (DESIGN, ADR 0055; the proposals in
   `apps/viking/tools/review/o34/thematic.md` wait until he has played).
7. The glamour's wording: every line is in `apps/viking/src/game/story.ts` (both languages, with two or three other openings
   and endings beside them) and in order 27's hand-back. The man who paid is named twice (the opening card, the map's sign).
   22 November: the card "as live", but "Missing some kind of reason why loki put a glamour on them, and the wordplay". He
   suggested a line; who speaks it is unclear, so it waits for him. 28 November: "Who says it: Trump, as I wrote"; "as a quote, as I
   wrote it: \"Make them see the life of glamour they missed, by spurning me\"". Quoting a real person changes the story's limits
   (ADR 0050, 0052), so it waits for his word in the planner's own session; the card is as live.
8. Everything in each hand-back's "for Lars to judge" list (orders 21 to 25): they are
   collected in [`roadmap.md`](roadmap.md). Not answered: he has not played yet.
9. The encore's words (order 29, ADR 0052): 22 November: keep it, "leave it as it is", "Middelalderparken is right". Every line is in the encore's block at the end of
   `apps/viking/src/game/story.ts`, both languages, with one or two other ways beside each (`ENCORE_ALTERNATIVES`). As shown:
   - Banner: "Loki has one more song" / "Loke har ett nummer til".
   - As he wakes: "Good evening, Oslo! / One more, then you can all go home." / "God kveld, Oslo! / Ett nummer til, så kan dere
     gå hjem."
   - The wig off: "That was a wig. / You all knew." / "Det var en parykk. / Det visste dere."
   - The shades off: "Shades, in November. / Fair point." / "Solbriller i november. / Greit nok."
   - The jacket off: "Careful. That jacket was rented." / "Forsiktig. Den jakka er leid."
   - Leaving, plain, with his thermos: "Lovely crowd. Nobody danced, / but nobody left either." / "Fint publikum. Ingen danset, /
     men ingen gikk heller."
   - The ending card: "The stage lights are just lights again. Oslo walks home, plain and quite content." / "Scenelysene er bare lys
     igjen. Oslo går hjem, vanlig og ganske fornøyd."
   The man who paid is not named, and neither the invoice nor the client is mentioned. Also for him: the place (Middelalderparken,
   because the park held the summer festival for years and the water mirror is the old shore), and whether the encore should
   be easier or harder (the sloppy player wins it every time). Answered 22 November: the place and the difficulty stay; the
   words are kept, and he wants glam-rock music, a more extreme glam outfit and glammy words (order 34, items 10 and 11).
10. ~~The tenth station's new lines (order 34): the table above, one built and two others beside each.~~ Answered 28 November: all
   as live but the plough beaten ("The plough parks. Gamle Oslo is clear." / "Brøytebilen parkerer. Gamle Oslo er fri.", built in order
   47); the doors keep "Hjem" / "Home".
11. The encore's music, Loki's outfit and the shouted lines (order 34): how to hear the tune is in
    `apps/viking/tools/review/o34/after.md` and [`resources.md`](resources.md); the shouted lines and their alternatives are
    in the encore's block of `game/story.ts` (`ENCORE`, `ENCORE_ALTERNATIVES`) and in the same `after.md`. 28 November: the outfit "close enough (as built)",
    with more detail asked for (order 47: his portraits when he talks, ADR 0057); the tune, the look and the shouts not answered yet.
12. Gamle Oslo's first sign: **answered on 29 December, wording 2** (#130); in the game since order 146.
13. The plans he asked for on 28 November (the city along real streets and stations, the front page as a home, the runes): the planner
   writes them; nothing is decided.
14. Holmenkollen's second snowball kid, whose throws vanished in its hand: **answered on 29 December, "fix it"** (#129); it throws since order 146.
15. The snappy body (order 71, ADR 0059): play Langkaia and Akerselva with both bodies (the map's control, or `?feel=classic` and
   `?feel=snappy`) and say more, less or back. Then: the front page snappy too, or classic; and whether the world should be retuned to
   it (its speeds, or only the bounces' flights). Until he says, the viking game plays the snappy body and nothing else changes.
