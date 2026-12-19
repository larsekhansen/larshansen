# 0008. Enemies, hearts, lives and pits

Lars, 2026-11-14: "I want enemies, lives, pitfalls, platforming, etc. Mario. But me in Oslo."
Supersedes the planner's earlier rule that nothing can hurt (in `LEVELS.html` and order 8).

State: holds, adjusted by [0017](0017-game-over-at-a-boss.md) (Game over in a boss's fight goes on
from the bench before it) and [0018](0018-the-blinking-fall-and-the-visit.md) (a fall while he
blinks takes no heart; a visit remembers the cheese and the skilling paid), and amended by
[0081](0081-the-blow-that-lands.md) (what of him a touch must reach) and [0088](0088-a-hand-when-wanted.md) (help, the
player's choice and off unless pressed: five hearts, and a Game over that goes on from the flag; three hearts stay the rule).

## Decision
As built (order 10 rule 4; `game/play.ts`, `game/enemies.ts`):
- Three hearts (waffle hearts). A hit knocks him back and leaves him safe for 1.5 s.
- (Order 99, 0081.) A hit is an enemy's touch, a throw, a boss or the third rail reaching his
  **hurt area**: his 10 x 14 body less 1 px each side and 2 px at the top (8 x 12, his feet's
  row as it was; `HURT` in `game/hurt.ts`). His stomp and his ground are his whole body.
  Vigelandsparken's statues reach his whole body. The second's promise below holds: what must
  reach further reaches him later.
- Bottomless pits and water cost a heart and return him to the last flag or bench.
- Three lives. No hearts costs a life and refills hearts. 100 skilling or a slice of brown
  cheese (one per level, in a secret) gives a life. No lives: Game over, and only that level
  starts again. Runes, bracteates and best counts are never lost.
- Five kinds of enemy as data: walker, spiky, flyer, thrower, jumper. Walkers and flyers are
  beaten by landing on them. Casts are from Oslo: pigeons, gulls, rats, an e-scooter, guards,
  braziers, snowball kids, hedgehogs, salmon, wasps, foxes, magpies, cats.
- An enemy is visible for a second before it can reach him, never on a blind landing, never at
  a flag or bench. (Order 12 added: no thrower can reach a flag, a bench or a sign; no enemy's
  patrol within three tiles of a jump's take-off or landing over water, a pit or a drop; nothing
  spiky on or beside ice. On an upright phone the second holds only with 0019.)

## Consequences
- Lives and skilling carry from level to level during a visit, not across visits.
- Game over is deliberately mild: Lars asked for lives, not for lost progress.
- Throwers aim at where he stands; waiting near one is punished. Flagged as possibly harsh.

## Not chosen
- Losing the level's progress or runes on Game over.
- A health bar or more than three hearts.
- Enemies that cannot be avoided or that appear without warning.
