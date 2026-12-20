# 0093. Where you were: a run kept through a killed tab or a closed page, brought back at the last flag or bench under the pause card, within the hour, never better than playing on

Decided 2026-12-20 by the order 111 implementer, on the lead's order (`docs/games/orders/111-where-you-were.md`), from the aspect map's
G81 (T3.2: a killed tab or a closed page mid-level loses the level so far; issue #397). **Amends [0012](0012-saved-progress.md)**
(hearts, lives and carried skilling last a visit: now also through a reload within the hour, mid-level) and meets
[0088](0088-a-hand-when-wanted.md) (help is kept with the run; a Game over still ends it). Within [0014](0014-personal-details-discreetly.md)
(nothing leaves the browser), [0061](0061-heard-and-felt.md) and [0065](0065-the-moments.md) (the page's loop and its holds, as they
were), [0067](0067-the-bar-and-the-pause-in-the-games-hand.md) (the pause card, which a run that comes back opens under), [0080](0080-room-and-the-raft.md) (the first script's limit, room made by moving code out) and
[0092](0092-on-the-home-screen.md) (the home screen's app opens the game's own address), which stand. Before and after:
`apps/viking/tools/review/o111/`.

## Context

Since order 110 the game can live on a phone's home screen, and a phone kills an app whenever it wants its memory back. A reload opened
the level's start (`o111/before.md`): every flag, the skilling found, the hearts and the clock gone; an app on the home screen, which
opens the game's own address, came back on the line map. A level is one to three minutes. Silksong puts the player at the last bench
they rested on and loses nothing earned; ADR 0012 kept hearts, lives and carried skilling for a visit only, by the planner's decision.

## Decision

**1. Kept as he plays** (`game/back.ts`, pure; `alive/back.ts`, feel's file's): in `localStorage["viking.run"]`, a key of its own beside
`viking.progress` (whose version mark and reading are untouched: an old save reads as before, and a build without this order never
looks at the new key). A few hundred bytes of JSON with its own version mark (`v: 1`). Written when what a reload would give changes
(a flag, a bench, a heart, a life, a skilling, an enemy beaten, the bracteate, the shield, a boss's turn) and when the page goes
(`visibilitychange` to hidden, `pagehide`). A `?debug` page (every stepped page, every tool) neither reads, writes nor drops it.

**2. What a kept run holds, and what it costs.** The rule: a reload puts him where a lost life would, and takes nothing a lost life
would give.

| Kept | How | Why |
|---|---|---|
| The place | the last flag or bench he reached (`save`), standing, blinking 90 steps as after a lost life; in a boss's fight never before the bench before it (`loseLife`'s rule) | the save point is what the game already promises; nowhere ahead of where he was |
| Hearts | as they were: a reload fills none | a reload that filled hearts would be a bench anywhere |
| Lives | as they were | a reload must not undo a lost life |
| A fall in the air | what landing would give with nothing pressed from where the page stopped (`fallsOut`: his body alone stepped on, with the level's ground then): into water, a pit or something that hurts it costs the heart; the last heart a life; the last life ends the run (nothing kept: a Game over's) | "a reload mid-fall is at worst what landing would have been" |
| The clock | `run.steps` to the step; it waits for his first move, as a level's clock does | the time away is not counted because the clock is steps, not hours (5) |
| Skilling taken, enemies beaten | taken stay taken (so `found`, the card's count, is the run's), beaten stay beaten, as after a lost life | nothing earned lost, nothing to take twice |
| The purse and what paid into it, the cheese | as they were (`Play.paid`; the page's `session` is told) | a coin or the cheese never pays twice, as within a visit |
| The bracteate, the shield | found and taken stay so | earned |
| Help | as the run had it (0088: a level plays help as it was when it began) | its times are kept apart under it |
| A boss | its plain state as a lost life leaves it: `reset` applied (its hits kept, asleep where it began; stone or beaten stays so) | 7 |
| Before the first flag or bench | only what starting the level again keeps (the lives, the purse, what paid, the cheese): he is at the start with the clock at nought and full hearts, as the pause card's Start again puts him | a run with no save point has no place to come back to but the start, and a fresh clock there is the honest one |

Not kept: the world's own clock (carriers, ledges on a beat, cannons, drums, sheep and every enemy's place start as at a level's start,
as Start again has them), the camera, the sounds, a boss's entrance seen (it is shown again, as on any new visit).

**3. Brought back.** A new page's first scene, if it is the kept run's level (a browser tab keeps the level's address), within the hour,
of the same level (its shape: a hash of its map and its enemies), the same body, and every number whole and in reach. The game's own
address (an app on the home screen opens `/viking/`, which with progress opened the map) goes on to the kept level through its address
(`#<level>`), so Back is the map; not over the way in's story on a first visit to the map, and not from the front page's door
(`?from=oslo`, an arrival). Brought back, he stands at the flag under **the pause card**, whose line says where he is ("You are back at
the second flag, where you were." / "Du er tilbake ved det andre flagget, der du var."; the bench's own words at a bench), told to a
screen reader with the card's title. Resume (focused; Enter, Space, a tap anywhere on the card, the game pad's A) goes on.

**4. Ended:** the rune taken, the encore's end, a Game over, the map, any other level, and starting the level again drop it. Going on
after a Game over (a boss's bench, or with help) keeps it again from there.

**5. Best times stay honest: a resumed run carries its clock exactly and counts.** The clock is the run's steps, kept to the step at
every write and as the page goes; the time the page was away is never counted, and the run's time from its kept flag on is counted as
ever, standing still included, once he moves. A reload can never make a run shorter than playing on: he is put at or behind where he
was, with the clock where it stopped. The card at the end says so after the time: "The time away is not counted." / "Tiden borte er
ikke talt med." Not chosen: a resumed run counted for no best time (it would punish a phone call more than the game does a fall).

**6. The hour.** A kept run comes back within an hour (`BACK_MS`) of its last write: longer than a call, a meal or a ride on the T-bane,
shorter than the gap between an evening's visit and the next morning's, which is a new visit with three lives (0012). A clock set back
(a write in the future) is dropped.

**7. The bosses** (each as `reset` leaves it after a lost life): the troll at Nordmarka asleep at its rock with its hits, stone if it
was; the snow plough at Gamle Oslo parked with its hits, beaten if it was; the serpent at Gamlebyen asleep with its hits, sunk if it
was; Loki at the encore asleep at his mark with his hits, gone if he was. Kept in the fight, the run comes back at the bench before it.

**8. The rest.** The maze (`#jernhaugen`, `packages/maze`): a reload there opens the mound as today, and a kept run of the level he went
in from is dropped. The encore: as any level (its one flag, its bench before the stage); Loki's band starts again when he wakes. The
sledge at Korketrekkeren and the inrun at Holmenkollen: a flag on them puts him there as a fall does (the level's rules seat him).
Carriers and the T-bane's rides: they start at a level's start; at his flag he waits for them as after a fall.

**9. The way back to the start:** the pause card's Start again, one press: a tap, a click, R, Tab to it and Enter, or the game pad's
cross and A. As in play, Start again keeps the lives he has. No new menu.

**10. The first script** (58,462 bytes gzipped on origin/main, the order's limit 58,500): one call in `openScene` (`feel.back(play,
pause, session)`); room made by moving `?debug&hearts=` into feel's file (it ran right there, after `newPlay`): 58,451 by the root build and the
app's (GNU gzip; 143,922 to 143,890 raw). The constants a lazy file would take from the first script (lives, five hearts, the blink) are written out in `game/back.ts`
(`OWN`) and held alike by its test, as `keptAs` in `render/finish.ts` is. `game/back.ts` is named to feel's chunk in `vite.config.ts`.

**11. Seen without a phone:** `?debug&back=<n>` (the nth flag) or `&back=bench` (the last bench, a boss's) pretends a kept run on the
address's level, as `&cleared=` pretends progress, with `&time=<seconds>` (its clock), `&hits=<n>` (its boss's), `&hearts=`, `&lives=`; `&go`
shows it as after Resume.

## Consequences

- Nothing of the game changes while nobody reloads: `newPlay`, `stepPlay` and every rule are as they were; the bots never reload; a
  stepped page keeps nothing (`o111/after.md`: the run files, the maze, order 51's walk).
- A reload now costs the way back to the last flag or bench and nothing else, never a heart or a life it would not have cost.
- A reload outside a level (on the map, in the maze) is as before: lives last a visit there, and "From the start" is the pause card's.
- Two tabs of the game at once share one kept run: the last to write wins (rare; dropped, not misplaced, if its level differs).

## Not chosen

- **Keeping the world** (every enemy where it was, carriers' phases, a boss mid-attack): a reload would be a save state, and a level's
  state is not data the page can write whole. A lost life's put-back is the model.
- **A run kept forever, or a day**: a returning visitor starts a new visit (0012).
- **No pause on return**: after a call the game would run before he looks; the card is the way on and the way to the start in one.
- **"From the start" as today's load** (three lives): Start again keeps the lives he has, as it does in play.
- **The progress's version mark raised** to hold the run: the run is a visit's, the progress forever; apart, an old build reads its save
  as ever and a broken run never touches the progress.

## Undo

Take out the call in `openScene` (`feel?.back(...)`) and `back`, `backs` from `render/feel.ts` (with `game/back` out of the chunk rule):
nothing is kept or read; a stored `viking.run` is then ignored. `?debug&hearts=` back into `openScene` if the call goes.
