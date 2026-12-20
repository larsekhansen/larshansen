# Order 107: before

origin/main dd6211f (order 106 merged), measured on its own tree (`~/.cache/claude-scratch-larshansen/o107/main`) by its own
`tools/hear.ts`, 00:20 to 01:40 on 20 December (`bin/hear.sh main before`; the order 106 measures chain's inputs copied with it).
The sloppy runs with their records: seeds 201 to 210 at ±2 and ±4, every level and the encore, the classic body as the tools play it
unless told (order 93's minute was taken the same way), 341 records in `runs/before`.

## A minute of play

As a phone plays it (LUFS, BS.1770 with the phone's curve), the true peak (dBFS) and how much of a minute the limiter took 1 dB or
more (per cent, median of the runs). Order 93's range: -16.8 to -18.0.

| Level | phone LUFS | true peak | limiter 1 dB+ % |
|---|---|---|---|
| langkaia | -17.1 | -1.7 | 0.63 |
| akershus | -17.3 | -1.9 | 1.03 |
| radhuset | -16.8 | -1.4 | 1.09 |
| slottet | -17.2 | -1.7 | 0.56 |
| holmenkollen | -16.8 | -1.8 | 0.79 |
| akerselva | -16.8 | -1.5 | 0.79 |
| nordmarka | -17.3 | -1.5 | 0.74 |
| stortinget | -17.4 | -1.9 | 0.65 |
| ekeberg | -17.4 | -1.9 | 0.70 |
| nabolaget | -17.5 | -1.8 | 0.75 |
| bygdoy | -17.2 | -1.7 | 0.58 |
| vigelandsparken | -17.7 | -1.7 | 0.62 |
| korketrekkeren | -17.6 | -1.8 | 0.69 |
| ostensjovannet | -17.5 | -1.5 | 0.81 |
| bjorvika | -17.2 | -2.0 | 0.31 |
| gamlebyen | -17.8 | -1.5 | 0.46 |
| encore | -18.0 | -1.7 | 2.55 |
| kart | -16.8 | -6.7 | 0.00 |
| nordmarka (fight) | -17.1 | -1.2 | 1.45 |
| nabolaget (fight) | -17.1 | -1.5 | 0.78 |
| gamlebyen (fight) | -16.8 | -1.8 | 0.36 |

## The margins (`--margins`)

LU over the music: the median and the lowest tenth.

| Sound | Where | median | lowest tenth |
|---|---|---|---|
| kit coin 0 | langkaia | 7.4 | 4.5 |
| kit coin 0 | akershus | 7.4 | 4.5 |
| kit coin 0 | radhuset | 7.4 | 4.5 |
| kit coin 0 | slottet | 7.5 | 4.6 |
| kit coin 0 | holmenkollen | 7.1 | 4.7 |
| kit coin 0 | akerselva | 7.3 | 4.7 |
| kit coin 0 | nordmarka | 7.8 | 4.9 |
| kit coin 0 | nordmarka, its boss's layer in | 6.8 | 3.9 |
| kit coin 0 | stortinget | 7.7 | 4.7 |
| kit coin 0 | ekeberg | 7.7 | 4.8 |
| kit coin 0 | nabolaget | 7.1 | 4.7 |
| kit coin 0 | nabolaget, its boss's layer in | 7.0 | 4.5 |
| kit coin 0 | bygdoy | 7.1 | 1.6 |
| kit coin 0 | vigelandsparken | 7.6 | 1.8 |
| kit coin 0 | korketrekkeren | 7.8 | 1.3 |
| kit coin 0 | ostensjovannet | 7.7 | 1.8 |
| kit coin 0 | bjorvika | 7.1 | 1.6 |
| kit coin 0 | gamlebyen | 7.6 | 1.7 |
| kit coin 0 | gamlebyen, its boss's layer in | 4.7 | -0.9 |
| kit coin 0 | encore | 24.5 | 21.2 |
| kit coin 0 | kart | 6.0 | 3.3 |
| page growl | nordmarka, the troll's fight | 6.0 | 3.8 |
| page rev | nabolaget, the plough's fight | 5.0 | 3.1 |
| page rear | gamlebyen, the serpent's fight | 8.4 | 3.1 |
| page hiss | gamlebyen, the serpent's fight (order 80's case) | 7.9 | 3.5 |
| page hiss | ostensjovannet, where the swans hiss | 10.5 | 5.4 |
| page stomp | langkaia | 5.4 | 4.0 |
| page stomp | bygdoy | 6.5 | 2.1 |

`--check`: every worst case under -1 dBFS (the loudest -1.1 dB: the encore's tune with its loudest effects over it, over the lake).

## The sounds

68 single sounds (the kit's and the page's; 93 after, the 25 new ones of this order) and 12 states of the encore's tune. The before
tree's `--table` stopped (it reads the last commit with `git`, and the tree is an archive); the count is the after table's less the new.
How many sounds a minute of the sloppy runs ask for (every kind; none of this order's voices yet):

| Level | runs | minutes | sounds a minute |
|---|---|---|---|
| akerselva | 20 | 27.2 | 239 |
| akershus | 20 | 17.3 | 264 |
| bjorvika | 20 | 35.3 | 200 |
| bygdoy | 20 | 30.4 | 217 |
| ekeberg | 20 | 23.1 | 233 |
| encore | 20 | 9.1 | 619 |
| gamlebyen | 20 | 38.8 | 195 |
| holmenkollen | 20 | 17.3 | 232 |
| korketrekkeren | 20 | 17.3 | 131 |
| langkaia | 20 | 30.0 | 262 |
| nabolaget | 20 | 42.7 | 177 |
| nordmarka | 20 | 24.8 | 195 |
| ostensjovannet | 20 | 19.1 | 299 |
| radhuset | 20 | 38.2 | 247 |
| slottet | 20 | 22.4 | 207 |
| stortinget | 20 | 25.5 | 246 |
| vigelandsparken | 20 | 26.2 | 329 |
