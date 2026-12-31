# 0142. No hole he cannot get out of

Decided 2026-12-31 by the order 152 implementer, on the lead's order (`docs/games/orders/152-the-fire.md`), after the chamber at Slottet (order 151).

## Context

Every level is proved by a run that comes to the rune, and by sloppy ones that try to. No such run goes where one falls in by mistake, so no test had asked how one gets out. At Slottet two in three did not, for as long as the level had been there.

## Decision

- **A place he can come to is one he can leave:** at least half of those who have no plan are away from it within twenty seconds. Nobody has to find a trick to get out of a mistake.
- `src/levels/ways.ts` asks it of every surface in a level. Plain tries first, with the run files' own guide saying where the way is; and only where those seldom come off, two dozen who run and jump about.
- **The suite asks a level again when its map is another** (`levels/out.test.ts`). The seventeen maps have a number each there. To ask all of them takes nearly four minutes on the Pi; to see that nothing is new takes three seconds.
- **A trap is mended by what is there already:** a ledge a tile longer, a grate over a gap. Not a new way through, and nothing that shuts anybody out (0131).

## Consequences

- The well at Akershus: its ledge is a tile longer each way, and a skilling moved a tile to make room. Six in ten are out where it was four. Six of its 360 run files differ, by a tenth of a second, all of them runs that fall into the well.
- What only a lift or a boat takes him out of would be told as a trap. There is none such today.

## Considered and not chosen

- **Only the plain tries.** They tell a wall two tiles high for a trap, and it is none.
- **Only those with no plan, from everywhere.** About an hour by reckoning (not run), and no answer to why.
- **A step inside the well's shaft.** Nine in ten were out then; but it stood in the way of those who want down to the cheese.
