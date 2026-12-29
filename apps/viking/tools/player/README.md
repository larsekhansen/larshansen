# A player that has never been here

A Claude that plays the game seeing only the screen, for what the scripted player (`src/game/bot.ts`) cannot tell: that one knows the
level and never hesitates. Asked for by Lars on 29 December 2026.

```
bun run.ts  <dist> <out> [--model=sonnet] [--effort=low] [--q=<query>] [--phone=iphone-side] [--port=5200]
bun film.ts <dist> <out> [--q=<the same query>]
```

`<dist>` is a built game (`apps/viking/dist`). `<query>` is the address after `/viking/` and needs `&steps=0`, for instance
`?debug&told&level=radhuset&steps=0`. A session uses the port and the one after it.

## What it is

- `run.ts` starts a `claude -p` of its own in an empty folder: no files, no settings, no memory, one tool. It is told `prompt.md`: the
  buttons, and what the levels before would have taught. The list of what it knows is there, and only there.
- `hands.ts` is the tool, `play`: it holds buttons for so many steps and gives back three pictures of the phone's screen (16 and 8 steps
  ago, and now). The game stands still while it thinks. Its hands are 12 steps late (`--late`), as a person's; without that, a player for
  whom time stops would have perfect reflexes.
- `page.ts` drives a headless Firefox by WebDriver BiDi: real key presses, and pictures with the bar, the pad and the cards in them.
- `film.ts` plays the same keys again and films it at full speed, what it said under it. It says so if the run was not the same.

A session leaves `report.md` (its own words), `looks.jsonl` (each look: what it said and pressed, and the page's `facts`, which it never
sees), `pics/`, `stream.jsonl`, and `film.mp4`.

## How to read it

- **Check what it says against `looks.jsonl`.** It can be wrong about what it saw. A place it misread is still a finding, a small one; a
  heart it says it lost, and did not, is not.
- **One run is one person.** Before a level is changed for it, let two or three more play.
- **It cannot tell** how the controls feel, how the game sounds, how it runs on a phone, or whether it is fun. It thinks with the game
  stopped, so a wait costs it nothing: count a wait in steps, not by whether it complains.
- **It presses keys, not the glass.** So the page believes it is played by keyboard and shows the keys' help line ("Arrow keys to walk…"),
  which nobody playing by touch sees. Both players of 29 December called it odd on a phone; it is the tool's fault, not the game's. The
  words a sign has for touch are not shown either. To mend: press the pad's own buttons with a touch pointer in `page.ts`.
- Haiku 5.5 on low effort does not see well enough (29 December 2026): it lost sight of him from the first minute and read one heart as
  full. Sonnet 5.6 on low effort does.
- It is not a clock and does not disturb itself, but it disturbs one: not beside frame timings.
