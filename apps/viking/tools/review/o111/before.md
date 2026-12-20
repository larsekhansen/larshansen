# Order 111: before

origin/main 19e21c7 (order 110 merged), its own build (`~/.cache/claude-scratch-larshansen/o111/main-dist`, first script 58,462 bytes
by GNU gzip), served at `/viking/` on 5186 and pictured upright (390 x 844) by `tools/shots.ts` (`o111/bin/before.sh`). Each picture
is a fresh Firefox profile: nothing in its storage, as a page whose storage the game never wrote to.

## What a reload is, for the page

A closed page and a killed tab are the same thing to the game: the next visit is a new load of the page, and nothing of the level in
play is anywhere but in the old page's memory. Three ways it happens on a phone:

- **The tab or app swiped away, or the phone killing it for memory** (a call, a photo, a while in another app): a new load of the
  address the page last had. A browser tab keeps its address (`/viking/#slottet`: `start()` writes the scene's id into the hash); an
  app on the home screen (order 110) opens its `start_url`, the game's own address, `/viking/`, with no hash.
- **The page closed and opened again from a bookmark or the history**: the same, with the address chosen.
- **Hidden and not killed** (the home button and straight back): no reload. `visibilitychange` puts the pause card up (order 78) and
  the page is as it was. This is not G81, and it is unchanged.

What the stored progress keeps (ADR 0012): the levels cleared, best times, bracteates, the most skilling and the clean marks. A
bracteate is kept the moment it is found (`findBracteate` in `react`), the rest when the rune is taken. Hearts, lives, the purse (the
skilling carried towards a life), what paid into it, the cheese, the flags, the clock and the place are not kept: they last a visit.

## A reload, level by level

The pictures are pairs: on the left a page as he was (placed with `?debug&cleared=all&x=…&hearts=2`, two hearts, past the second
flag or in the arena), on the right what a reload of that address opens (`?debug&cleared=all#<level>`). Files:
`~/.cache/claude-scratch-larshansen/o111/pics/before/` (`sheet-a.png`, `sheet-b.png`, `sheet-c.png` side by side at half size).

| Level (kind) | As he was | What the reload opens |
|---|---|---|
| Langkaia (line 1's first; five flags, a bench before the first) | past the second flag (x 1408), two hearts | the start by the T-bane's stop, the place's plate, 0:00.0, three hearts, 3 lives, 0 of 79 skilling |
| Akerselva (a long one: six flags) | past the second flag (1408), two hearts, the river | the start at the T-bane, 0:00.0, three hearts, 0 of 57 |
| Nordmarka (the troll's arena) | at the arena's bench (3136), two hearts, the troll asleep or with its hits | the start in the clearing's dark, 0:00.0, three hearts, 0 of 52, the troll whole and asleep |
| Holmenkollen (the ice and the inrun) | past the second flag (1552), two hearts, one skilling | the start at the station, 0:00.0, three hearts, 0 of 62 |
| Østensjøvannet (line 2, eight flags) | past the second flag (944), two hearts | the start at the T-bane, 0:00.0, three hearts, 0 of 49 |
| The encore (Loki; one flag and one bench, in front of the stage) | at the bench before the stage (176), two hearts | the start, 0:00.0, three hearts, Loki whole and asleep |

Every case is the same: **a reload opens the level's start**, with the clock at nought, three hearts, the lives a visit starts with
(three), no skilling, no flag raised, every enemy and the boss whole. Right after a lost heart it is the same again: three hearts, at
the start. In the arena the same: the start of the level, the whole way to the boss again. What is lost is the level so far (one to
three minutes of play), its flags, the skilling he found and the hearts and lives he had; the lives he had are given back as three,
which playing on would not do.

**The card at the end** of the level after a reload is a fresh run's: its time counted from the start of the run after the reload
(the time before it is gone), its skilling that run's, its clean mark that run's. A best time stays honest, because it is a whole run
from the start; it is only longer to get.

**The game's own address** (`/viking/`, an app on the home screen, `sheet-c.png`): with progress, the line map at the furthest open
station, and on a fresh profile the way in's story first (`render/wayin.ts`); with none, Langkaia's start. Mid-level on a phone's home
screen, a killed app comes back on the line map, not even in the level.

**The bench before the first flag** (Langkaia's at 888): sat on, it is his save point; a reload forgets it with the rest.

## What the code says it would take

- `start()` in `main.ts` decides the first scene from the address alone (the hash, `?from=`, the progress), and nothing is read about a
  level in play.
- `newPlay` in `game/play.ts` makes every level from its map: the start, three hearts (five with help), the lives the visit carries
  (`session`, three on a new load).
- Everything that decides where he comes back after a fall or a lost life is in the play (`save`, `checkpoints.reached`, `raisedAt`,
  `lastGround`); a boss keeps the hits it has taken across a lost life (`reset` in `troll.ts`, `plough.ts`, `serpent.ts`, `loki.ts`), so
  "the boss as a lost life leaves it" is its state with `reset` applied.
- The maze (`#jernhaugen`, `packages/maze`) is a scene of its own; a reload there opens the map at the mound (`start()`), as now.
