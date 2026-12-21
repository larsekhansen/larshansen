# Order 116, item 0: what is still missing

Measured on origin/main (`97deaf5`, order 115 merged) on 21 December 2026, before any change. Nobody on the Pi can hear: every sound
number is a render of the real code (`tools/hear.ts` and its pretended Web Audio), as orders 78, 80 and 93 did.

How each was measured:
- **The volumes:** the settings card (`render/settings.ts`), the kit's synth (`packages/pixelkit/src/sfx.ts`) and `game/settings.ts` read.
- **The cap:** `bun tools/hear.ts --minute <runs> levels=langkaia,vigelandsparken` on twenty runs each of the sloppy player (seeds 201 to
  210 at ±2 and ±4), a minute each, played frame by frame as the page plays them. Vigelandsparken was order 93's busiest.
- **The fade:** the kit's own code in hear's pretended Web Audio (`o116/bin/fadelag.ts` in the scratch folder): a layer comes up from
  nothing at a level's start (the score's fade, 0.3 s), and 0.05 s later a card asks it under (the clear card's 0.25). The same for the
  bus: a pause let go, and held again 0.05 s after.
- **The four quiet sounds and the three low ones:** `bun tools/hear.ts --table` (today's table of every sound) and `o116/bin/fam.ts`
  (each sound's LAF as the table reads it, and as a phone's speaker plays it, order 93's curve: a high-pass at 250 Hz; each family's
  middle, the median of the sounds a page asks for, both ways; each sound's share of energy over 250 Hz). Seed 1, as the table's rows.

| Issue, part | Measure today | Verdict |
|---|---|---|
| #219, a music volume and an effects volume | None. The settings card has the three choices (all, effects only, off) and no volume; the kit has no volume but the page's level. | Still holds |
| #219, a cap on voices | At most 24 sources at once not counting a taken source's last 10 ms (28 counting them) in Vigelandsparken, 20 in Langkaia: order 93's cap (24, 18 for the bus) steals by rank. | Already mended (order 93, ADR 0075) |
| #222, a fade waits for the one in progress | A layer asked under 0.05 s after it starts coming up turns down 0.250 s late, and is at its level 0.550 s after it was asked (a fade is 0.3 s). The bus the same: held again 0.05 s after a pause was let go, it turns down 0.250 s late and is silent 0.550 s after. | Still holds |
| #211, the step (kit) | LAF -42.0 dB(A), 17.2 dB under the middle of "he does" (-24.8); as a phone's speaker plays it 17.3 under (-24.8) | Still holds |
| #211, the landing (kit: his helmet as he arrives) | -38.8, 14.0 under; as the speaker plays it 14.2 under | Still holds |
| #211, the landing (page: from a fall) | -38.8, 14.0 under; 14.2 under | Still holds |
| #211, a ledge's rattle (world) | -45.6, 18.7 under the middle of "world" (-26.8); 18.6 under (-27.2) | Still holds |
| #210, the door (kit) | 96.7 % of its energy under 250 Hz (3.3 % over); as the speaker plays it 3.4 dB quieter than its LAF | Still holds (99 % at order 78; order 93's low cut took a little of the boom) |
| #210, the gate (kit) | 93.6 % under 250 Hz (6.4 % over); 2.2 dB quieter on the speaker | Still holds |
| #210, the thud (page: a hard landing) | 95.0 % under 250 Hz (5.0 % over); 2.3 dB quieter on the speaker | Still holds |

The fader (#222) serves only the bus: `fader` is called by the bus's own gain and by each layer's, and only a synth asked for `music`
has a bus. `createSfx` is called by the viking page (`SFX_OPTS`, with `music`), the front page (`{ mutedUntilChosen: true }`) and the
maze's own page (`{}`): the front page and the maze have no fader.

A minute of play at the defaults, as a phone plays it (the same runs; the "before" of item 1's measure):

| Level | Integrated, as a phone plays it | True peak | Most sources at once (counting a taken one's fade) |
|---|---|---|---|
| Langkaia (line 1) | -17.1 LUFS (median of 20; -20.1 as rendered) | -1.6 dBFS | 20 (20) |
| Vigelandsparken (line 2) | -17.7 LUFS (-20.7) | -1.5 dBFS | 24 (28) |

The kit's other low sounds after order 78's click, for item 3's target (share of energy over 250 Hz): the cannon 28.8 %, the stone
10.9 %, the curse 63.8 % (their median the cannon's).
