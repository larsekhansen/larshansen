# Start here

State as of 1 December 2026: order 59 (ready for Lars) built on branch `ready-for-lars`, waiting for review; order 58 merged (PR #106). Check `git log` and [`roadmap.md`](roadmap.md)
before trusting any of it. **When Lars is back, give him [`for-lars.md`](for-lars.md)**: one page with everything he is asked, an address under each question
(order 59). From a terminal on a phone: [`from-a-phone.md`](from-a-phone.md).

## What this is

Lars's personal monorepo, self-hosted on a Raspberry Pi 5 (8 GB) at his home, public on GitHub
(`larsekhansen/larshansen`). Three games share one pixel kit:

- **The front page** (`apps/landing`, larshansen.dev): a small platform scene whose doors lead
  to his other apps. It is finished and guarded: 28 reference pictures must stay byte-identical.
- **Vikingfjorden** (`apps/viking`, larshansen.dev/viking/): the game nearly all work goes
  into. A viking takes the T-bane through Oslo: sixteen levels on two lines, ten runes then six
  (VIKING), three bosses, and with every rune an encore where Loki is met (with a tune of its own since order 34). Reached by the secret door at the top of the Opera on
  the front page.
- **Jernhaugen** (`packages/maze`, `apps/iron-maze`, maze.larshansen.dev): a maze, also playable
  inside the viking game; drawn in the viking game's grain since order 36 (ADR 0056).

Lars plays on his phone. He comments on the live site in short, fast, misspelt messages, and
means them. He does not read code.

## How it is run

Lars set the process (ADR 0013) and has repeated it many times: "keep going, merge and deploy
when done". One planning session (you) plans, writes a work order, hands it to an Opus
subagent, reviews what comes back, merges and deploys, and tells Lars what changed in plain
words. He looks at the live result and comments. He has given standing leave to push, merge
and deploy; "this project has no real risk if breaking, so dont be afraid. but do be thorough
in your testing." [`playbook.md`](playbook.md) has the steps.

## The state of the game

| Round | PR | What it did |
|---|---|---|
| Orders 1 to 17 | up to #63 | Kit, sixteen levels, three bosses, the maze, fairness, line 2 (see HANDOVER) |
| 18 seen at a glance | #64 | Enemy and platform palettes, roles of colour (ADR 0039), card goes to the map, Vålerenga |
| 19 felt at a glance | #65 | Effects, hit-stop, sounds for every event (ADR 0040) |
| 20 places at their best | #66 | Speed (ADR 0041), flat places filled (ADR 0042) |
| 21 in the hand | #67 | Phone layout, translucent touch pad, camera above the pad (ADR 0043) |
| 22 paint and grain | #68 | Red outline hurts, pale blue harmless, yellow paint to stand on, haze (ADR 0044); the pixel study |
| 23 alive | #69 | Frames, shadows, depth, alert mark, edge forgiveness 6 to 10 (ADRs 0045 to 0048) |
| 24 line 1 redrawn | #70 | Way 3 for all of line 1, its bosses, the small things; laps, flicker, things in front |
| 25 line 2 redrawn | #71 | Way 3 for line 2 and the sea serpent |
| 26 the ground | #73 | Textured ground and props (ADR 0049); small flags; spruce spires; rat tails; amber wasps |
| 27 the neon invaders | #74 | The glamour (ADR 0050): neon is a spell on Oslo, a stomp breaks it; marks and a natural self on every figure; the story; the boy, kid, sledger and cart redrawn |
| 28 the last flat things | #76 | Props of their place (ADR 0051): lamp posts, railings, plank walls, doors, rafts, the boat, the ferry; the line map drawn as a level; a neon trail behind what the invaders throw; the ground's own band |
| 29 the encore | #77 | Loki met once (ADR 0052): with every rune, a stage on the water in Middelalderparken past the longship; he borrows the three bosses' moves and tells, poses between them, loses his hair, shades and jacket to three stomps and walks off plain with a thermos; no rune, no total, gates nothing |
| 30 small debts | #78 | What 27 to 29 left: plain drawings without `feel`'s file (ADR 0053); the encore's stop glows after dark, Loki's club at the troll's size, the encore fetched ahead; reduced motion photographed and held by a test (seven things still ran); a debug card at a level's end and the card as wide as its lines on a phone; shared kinds looked at in every level; `tsc` from the root |
| 32 lights after dark | #80 | Every light asked after dusk (ADR 0054): lit things are their own colour over the dark, pools on the lane, nothing else glows, held by a census; Korketrekkeren's trail, Gamlebyen's pools, the encore's stage, neon signs, the T sign, the map's windows; Vålerenga's Pi and paper cranes back (missing since order 15; its lane's dark left for a decision); logs and chairs redrawn; a dark pixel between outline and glow in the dark; reduced motion watches moving things and feel's drawing |
| 33 the lane behind the church | #81 | Vålerenga's lane dark again (missing since order 15), kept as paths at the same pixels; harmless things off the warning red (ADR 0044 amended: chairs, ferries, trains, a balloon, a shirt recoloured); the first script 59.60 to 57.94 kB (the synth and the page's drawing after dusk into `feel`'s file, ADR 0053 amended); that drawing held with reduced motion |
| 34 what Lars said | #82 | Lars's answers of 22 November: the tenth station is Gamle Oslo, its words an ode to Oslo with no "home" (ADR 0055); scenery and ground off the warning red (ADR 0044 amended); the encore's original glam-rock tune in the game's own synth, following the fight, Loki at the far end of late-80s glam in general, four shouted lines; the rule that difficulty and enemies follow the place, with proposals only |
| 35 housekeeping and the figures | #83 | The viking suite under 300 s on the Pi with nothing it held lost; a sheet of every figure the game draws with `figures.json` naming each in both languages (`apps/viking/tools/figures.ts`); the encore's shouts under the harness; blank harness pictures found and named; perf at every place in one browser; Bjørvika's crane lights held by name; Holmenkollen's hedgehog a mountain hare |
| 36 the maze catches up | #84 | The maze in the game's grain (ADR 0056): him from the fjord's own sheet with a torch, the mound redrawn as its own iron-bound place, adders in the warning red, the key and the door with the kit's read; the help line says what a finger does on a phone; nothing blinks with reduced motion; one stepped harness for both pages; the joins held; the figures' bosses outlined and the maze on the page of every figure. The maze's rules unchanged |
| 37 up and down in the mound | #85 | In the maze his back going up a corridor and his face coming down one, a little sticky so a diagonal never flickers, his ghost's run by distance; the maze's reduced-motion test draws the scene itself; the maze page's first script 34.4 to 31.9 kB; a pretended notch and live frames in the harness, and the camera's jump on a notched phone gone (it eases for the ground ahead either way); bubbles off a notch; the maze's way out falls back where Back has nowhere to go; the figures' states in both languages |
| 38 a third look | #86 | Every figure on one table: all 119 looked at on their sheets and every enemy in place, glammed and natural, marked and ranked; the e-scooter redrawn as a hire scooter, the gull, the crow and the pigeon on the wing beating through shapes, the salmon's water breaking, the maze's raven and mound-dweller with faces; a flyer's beat and every level's silhouettes held by a test (ADR 0046 amended). Drawing only |
| 39 the rest of the table | #87 | The bishop's guard, the coot, the squirrel and the mound-dweller redrawn; a still tell for the jumpers with reduced motion, every other tell checked (ADR 0040 amended); every boss state, carrier, thrown thing and pickup photographed in place and measured, and what is thrown kept clear of its own glow after dusk; order 38's marks kept honest. Drawing only |
| 40 what he takes, and what warns | #88 | After dusk a dark line round what he takes, the maze's rule (ADR 0044 amended); every tell ranked in place and the weakest made to read (the track rat's snout, a closing wall's stones, the water round a pad or bundle about to sink, a gust's streaks), held to a size by a test; five of the figures left at mark 2 redrawn (stove pipe, pontoons, post, balusters, fire basket). Drawing only |
| 41 the screens between | #89 | Every screen that is not a level on one table (the map, the cards, the bar, the pad, the maze's own) and the worst mended: a pressed button darker with a white ring (it vanished over white ground), a heart lost hollow, a dimmed button with a dashed edge, the map's station boards in rows, a padlock on a shut station, the "!" clear of the head, the edge arrow off a notch, the bar's coin and gold drawn as the game draws them; the last four weak tells (the welder's sparks, Bjørvika's gust, the sinking stone, the heron); the rune's stone a pale rim after dusk (ADR 0044 amended). Drawing only |
| 42 room, and the edges of the screen | #90 | The first script from 58.65 to 55.80 kB with nothing a player sees changed (ADR 0035 amended: what only later files use moved into files that already existed, dead plain drawings out); a card's foot off the home bar, the maze's list kept on the screen on its own page, the opening card holds the plate back and hides the pad, the map's boards kept off the pad and a notch (ADR 0043 amended); a thin dark line round the page's speech bubbles; the "!" three pixels wide with a two-pixel dot |
| 43 the far view | #91 | Every level's far view on one table (an ode to Oslo); the thinnest given what a person who knows Oslo looks for from there, once each, as silhouettes (`alive/far.ts`, ADR 0047 amended): Rådhuset, Akershus, Bygdøy, Vigelandsparken, Holmenkollen; every far colour held off the warning red, the paint and every role under every sky (ADR 0044 amended). Drawing only |
| 44 the rest of the far view | #92 | The places order 43 could not look up, given by the planner (not looked up; they wait for Lars) and the table finished: the jump seen from the town with the TV tower above and behind it (Vigelandsparken, Bygdøy, Slottet); Akerselva's Grefsenkollen without a tower and its two churches; Gamle Oslo's Kampen kirke once, the Barcode and Ekeberg; Østensjøvannet's reeds, ridge blocks and Østmarka; Korketrekkeren's TV tower and the town far below; Langkaia's islands; Ekeberg behind the encore's towers; the far-colour test walks the map (ADR 0044, 0047 amended). Drawing only |
| 45 the upright phone | #93 | Every level looked at upright as a phone shows it (a pixel ratio of 3) and its canvases read row by row: 40 % plain sky, 45 % ground of one material; where he stands kept, the far layers rise with him upright as on a wide screen (ADR 0043 amended); each level's tall sky and the ground under him going down in layers into its own dark, upright only (`alive/upright.ts`), ten levels; a test that no flat band takes more than a fifth of the screen upright. Drawing only |
| 46 the rest of the upright phone | #94 | The ground under him upright goes down in its own tones, not into a near-black (snow over rock, dark wet earth, stone in shaded courses, marble in its grey, water to a deep teal; the planner's call of three tries, ADR 0043 amended); the sky reaches its horizon's colour at the far view upright; Rådhuset, Bygdøy, Østensjøvannet, Bjørvika and the encore filled; Ekeberg's fjord below the viewpoint, Gamlebyen's harbour and dawn, the encore's water mirror given what is there, and the upright test names no place. Drawing only |
| 47 what Lars said, the second time | #95 | Lars's answers of 28 November: the plough beaten as he wrote it; figures of their place's own in other looks' boxes (`drawAs`): Holmenkollen's mountain hare, Slottet's balloon carts, Bjørvika's forklifts, Stortinget's bicycle; Sagene's copper spire, Paulus's slate; faces when they talk (ADR 0057): Loki's portrait in six expressions at four stages and the hero's in four beside his words at the encore; the theme written down (ADR 0058: calm Oslo, loud glamour). No difficulty retuned |
| 48 the dichotomy, seen | #96 | Calm Oslo, loud glamour in the levels (ADR 0058 amended): Stortinget quietened, Frognerseteren's dragon style and skis, the encore's stage in sequins and bulbs, Holmenkollen's enamel board and skis; Slottet's balloon cart redrawn; the raven's face in the mound (ADR 0057 amended); the characters' marks (his knit band and rivets, the troll's stone and spruce, the plough's number and rod, the serpent's barnacles and kelp); glammed and natural held apart by a test. Drawing only |
| 49 the tame glamours | #97 | The four looks order 48 named given a glamour of Loki's own (the fox his wig, the cat his leopard print, the wasp lit wings and deely boppers, the ring-throwers a boa flung as they wind up); glammed against natural measured on a look's own pixels in every level, no look named; Langkaia louder from feel's file (LOKI on a billboard on the Opera's roof, the saunas in neon); order 48's drawing looked at again on a phone. Drawing only |
| 50 steady glows | #98 | After dark every invader's glow one colour through its beat (it was each frame's commonest neon: the gulls', the crows', the salmon's, the sledgers', the braziers', the plough's and others' changed with the frame, with reduced motion too), held by three tests (ADR 0050 amended); `render/night.test.ts`'s neighbour mended at its root; Frognerseteren's dragon heads that read as birds on poles redrawn as carved dragons; the opening card's button always in reach on a phone on its side (ADR 0043 amended). Drawing only |
| 51 the plainest things | #99 | Everything drawn on one table, and what had become the plainest redrawn: Gamlebyen's market hall and longships, Vigeland's fountain's giants, the moose, the plough parked, Ekeberg's sculptures and restaurant, Akershus castle's buildings and hoist, Østensjøvannet's nest rocks; `sculpt` in the props kit; the opening card's button upright on a short phone with a notch. Drawing only |
| 52 the palace and the rest | #100 | What order 51 left at 2: Slottet's palace as the building it is (its portico, giant order and pediment, a low slate roof), its square gravel with lamps, its town houses and the hotel each its own house; Holmenkollen's tower, inrun and judges' box; Rådhuset's bells in bronze by size; Stortinget's trains in a livery of the game's own with a destination board; the bolt, the stone, the cone and the cheese. Drawing only |
| 53 the places in rectangles | #101 | What order 52 left at 2 for being rectangles beside neighbours drawn per pixel: Slottet's Stortinget, theatre and University; all of Akerselva but the wheel and the logs (Vaterland's and the mill house's roofs the right way up); Bygdøy's halls and boathouses; Rådhuset's ferry terminal; Ekeberg's trestle and stone gate; Korketrekkeren's gap and Midtstuen; Vigelandsparken's roses and hedge; the props kit's building parts (`alive/building.ts`). Drawing only |
| 54 what answers him | #102 | What in each level answers him and what lives by itself, looked at by drawing every path along each route with the clock running and him moved; the poorest given small answers of their own from the props kit (`alive/answers.ts`), read from the play and never writing it: snow off Holmenkollen's spruces and his prints in its snow, Akershus's jackdaws and grass, Korketrekkeren's powder and coal tits, Vigelandsparken's petals and sparrows, Nordmarka's ferns and bog, Rådhuset's sparrows, Bygdøy's rope barriers, Gamlebyen's weeds; still with reduced motion. Drawing only |
| 55 a second look, and the rest of the answers | #103 | Everything orders 51 to 54 drew looked at again in place on a phone's two sizes: Holmenkollen's prints, Vigelandsparken's petals, the stall's stockfish and Rådhuset's bells mended, Nordmarka's rings on the bog taken out, a flock with reduced motion drawn once in the air before it is gone; answers for the levels order 54 left: Akershus's walls to the keep, Østensjøvannet's reeds that part and mallards that paddle off, Ekeberg's long grass and a blackbird, Akerselva's bank plants and pigeons on a mill's sills, Slottet's crowd lifting its flags and pigeons on the square, Langkaia's gulls on its bollards (from feel's file). Drawing only |
| 56 loose ends, and one page for Lars | #104 | No answer rests beside a thing to take or to fear, held by a test (ten birds moved, Slottet's crowd lifts no flag beside a coin); Holmenkollen's prints a staggered trail that fades; a gull on Bjørvika's site fence (Stortinget's newspaper page tried and left out); the light census in workers of its own (it slowed every test after it); [`for-lars.md`](for-lars.md), the one page for Lars. Drawing only |
| 57 the mound, the map and the cards | #105 | The three places orders 51 to 56 had not looked at, on one table by order 51's method: the mound's hill its own dark earth to the screen's edge (it was a navy field round a black band); the map's mound an old barrow, its embankments turf and earth, the dip's ground going down upright; the rotten floor's slabs soft stone; the longship at anchor drawn as Gamlebyen's; the gate to line 2 a plywood hoarding; the torches as fire; every card in the viking page and the maze's own a panel in the game's grain (nothing in it moved). A groove tried and kept. Drawing only |
| 58 the upright leftovers | #106 | Order 46's upright table marked again, counting every plain row: Østensjøvannet's lake its old mud past the map's foot (the kit's repeated bed read as deep water); Gamlebyen's medieval layer under the old town; fair-weather clouds high over him by day and lit from below at evening in nine levels; snow falling behind the lane upright; a few stars under Nordmarka's dark; Akershus's hoist on a frame of oak; the upright test holds each place filled. Drawing only |
| 59 ready for Lars | (branch `ready-for-lars`) | The kids who never throw: only the routes, and Holmenkollen's kid under the jump a fault kept until Lars says (`game/faults.test.ts`); an address under every question in `for-lars.md`, each checked against a build (`tools/links.ts`, `?debug&untold`); the review scripts read no session's scratch, the references from disk, `from-a-phone.md`; the encore by order 51's method: a still crowd of Oslo under the stage, velvet, sequins and chrome on it, the park's trees, ruin wall and Bjørvika's towers redrawn (ADR 0052 amended). Drawing, docs and tools only |
| 31 loose ends and a second look | #79 | The cards under the header with a mouse; Slottet's first pigeon on plain street; Nordmarka's invaders keep their red outline in the dark; reduced motion held by drawing every path; Stortinget's shafts kept and copied; every word in both languages, held by a test; the tram, Vigelandsparken's gate and Korketrekkeren's lit trail redrawn |

**The single most important fact:** nothing has been judged by a person at speed or on a real
phone before going live. The Pi cannot run the game in a headless browser (HANDOVER,
"Checking"). Every claim about feel, motion, sound and touch is unverified until Lars says so.

## What to do first

1. `git fetch origin && git status -sb && git log --oneline HEAD..origin/main` (CLAUDE.md).
2. Read [`roadmap.md`](roadmap.md): is a round in flight? Is a hand-back waiting?
3. Check the Pi is tidy: [`playbook.md`](playbook.md), "Housekeeping".
4. Read [`conversations.md`](conversations.md) for what Lars has asked that is not yet live,
   and the open questions he has not answered.
5. The front page's references are on disk since order 59 (`frontgate.sh` reads them there, or from `/tmp`); if both are gone,
   take them again before any kit change: [`resources.md`](resources.md) says how.

## The rules that are easy to break

- **Pushing to `main` deploys.** Work on a branch. Bun only.
- **ADR 0003**: the body's `MOVE` and `JUMP` are fixed (one exception, ADR 0048).
- **ADR 0014**: Lars's personal places are used discreetly; no addresses, nothing about a
  wedding, in any committed file. The private notes are in the session memory directory, not
  here.
- **ADR 0035**: the viking game's first script must stay under 60 kB gzipped; the build fails
  over it. New drawing goes in lazy chunks, and a new module is named in `vite.config.ts` (one it is not told about lands in the
  first script). Order 42 made room: 55.80 kB (55.82 after order 43, 55.83 after order 44, 55.94 after order 45 and after order 46, 56.05 after order 47, after order 48 and after order 49; 56.08 on order 50's branch, 56,014 bytes by GNU gzip, 29 more than order 49's; 56,023 on order 51's branch, 9 more; 56,026 on order 52's branch, 3 more: the chunks' hashed names; 56,012 on order 53's branch, 14 fewer; 56,010 on order 54's branch, 2 fewer: the chunks' hashed names; 56,011 on order 55's branch, 1 more: the chunks' hashed names; 56,013 on order 56's branch, 2 more: the chunks' hashed names; 56,000 on order 57's branch, 13 fewer: the chunks' hashed names; 55,998 on order 58's branch, 2 fewer: the page hands feel's hook `v` for `v.t`; 56,004 on order 59's branch, 6 more: the chunks' hashed names).
- **ADR 0044**: colour means something. Yellow paint on a top edge is "stand here" and nothing
  else is that yellow; red outline hurts; pale blue outline is harmless; cyan corners are "use";
  violet is "hit now". `render/palette.test.ts` enforces it.
- **The front page**: 28 pictures byte-identical after any change to `packages/pixelkit`.
- **Nothing borrowed**: no commercial music, art or code. The reference games are GPL and were
  read for technique only.
