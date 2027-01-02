# One sitting

Plays the whole game in one save, from an empty browser to the button «Igjen» and on to the first flag the second time, at the address anybody has (no `?debug`). It says what was told and
where, and stops with a picture at the first thing that is not as it should be. Order 159; run it before a release that touches the story, a level's rules, the map or the cards.

```
cd apps/viking && bun run build
bun tools/sitting/sit.ts dist /some/empty/folder
```

About forty minutes on the Pi. It ends with 0, or with 1 and the reason, `stopped.png` and `stopped.json`.

| Word | |
|---|---|
| `--as=reads` | stands still wherever somebody has something to say, and turns each line when it can have been read (the default) |
| `--as=runs` | sits on no bench and stops nowhere; what comes all the same he reads. The commonest of all players |
| `--as=passes` | is out of every talk and page as quickly as the game lets him |
| `--as=old` | has played line 1 before there was a story: its runes, and nothing told. Is given the first page over the map (ADR 0167), and goes the line over again from Langkaia |
| `--lang=nb`, `en` | the browser's language |
| `--feel=snappy`, `classic` | his body |
| `--pics`, `--every=90` | a picture of every thing that is met, and one every so many steps on the way; `pics.jsonl` says when each was |
| `--phone=360x780@3` | the screen. With `@1` it goes twice as fast, and nothing it finds is different |
| `--to=<level>` | stops after that level |
| `--from=<folder>/kept-<level>.json` | goes on from where an earlier sitting came back to the map after that level |
| `--port=5300` | this port and the next. Two sittings beside each other need two |

What it leaves: `met.jsonl` and `told.md` (everything that was met, in order: each line and page, each call, flag, rune and card, with the seconds played till then and the seconds the clock has stood), and the
`kept-*.json`.

The clock of one sitting, or of two beside each other (every beat with the seconds of play since the one before, the longest stretches with nothing, and where two come on top of each other):

```
bun tools/sitting/clock.ts /some/folder [/another]
```

## How it plays

- **The way through each level is the tests' own** (`src/levels/routes/`, played by `autopilot` in `src/game/bot.ts`): it looks at where things are, so it stands a stop on the way. Real key presses, a step at a time.
- **Time is given out by the tool,** a sixtieth of a second a picture. The painters' workers and the files that come are in the machine's own time, as on a phone.
- **Two things are changed in the files as they are handed to the browser** (`EARS` in `page.ts`): where a level begins it is kept hold of, and the raven says where he is. Nothing in the game reads them. If a build no longer
  has those places, the tool says so and does not start.
- It knows what everybody is to have been told (`TOLD` in `sit.ts`). A new scene goes in there.

## What it does not tell

It never hesitates and never falls, it hears nothing, and no finger is on a glass. How long he reads is a guess (`reading` in `hands.ts`): about a second and three steps a letter.

Its key presses are not a finger's: the browser marks them as made by a script, and the map's opening text does not take those, so the tool presses that page's own button instead. And since it plays
with keys, the signs in its pictures name keys («Shift eller X») where a phone in a hand names the buttons on the glass.
