# Order 138: only when it moves

Written 27 December 2026 by the lead session, after order 137. No level is dressed up in this round and nothing new is drawn. **On a phone held upright the hills, the sun and whole towns jump when he jumps,** in eleven of sixteen levels, and have done so for weeks. Nobody had seen it, because every
picture of a sky was taken with his feet on the ground. So this round does two things: it makes what is far away stand still, and then it looks at the whole game **as it moves**, for everything else that a still picture cannot show.

It serves the first promise ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)): it feels good in the hand, every second. The aspects are **V5** (depth and parallax, the owner's named love in Silksong), **P6** (the camera), **T1** and **V6**. **What a player will notice:** the world stands
firm. They will not know why it feels better.

## What I saw

Filmed on the live build with a camera that has followed him, one jump each, six frames: `~/.cache/claude-scratch-larshansen/o138/look/hop-h.png` (Holmenkollen) and `hop-e.png` (Ekeberg). Open these two first.

- **Holmenkollen:** the sun with its ring goes up with him and comes down again, and the hills with it. **Ekeberg:** the bands of the evening sky heave, the clouds are swallowed by them, and a town with a hundred lit windows comes up from behind the trees and sinks again. Each time he jumps.
- **Why.** The camera holds its height while he is in the air (order 78, the kit's `steady`). The far layers do not: on an upright screen they are placed round *him* (`farPass` in `main.ts`, `him = shown.y …`), and the same sum stands in `alive/dressed.ts`, `alive/falling.ts`, `alive/upright.ts`,
  `alive/speedcount.ts`, `render/uprightframe.ts`, `render/depthcheck.ts`, `levels/gamlebyen.ts` and `levels/nordmarka.ts`. The sky's own colours are laid by his row too.
- **How much.** With him 40 px up and the camera where it was, at four places a level (`o138/bin/hop138.test.ts`; copy it into a folder under `apps/viking/tools/` to run it), each layer moves this many art pixels. It should be nought:

  | Level | far | mid | near |
  |---|---|---|---|
  | Akershus | 17 to 40 | 17 to 40 | 0 to 27 |
  | Rådhuset | 1 to 40 | 1 to 40 | 0 to 1 |
  | Slottet | 0 to 40 | 0 to 40 | 0 |
  | Holmenkollen | 30 | 22 | 0 |
  | Akerselva | 34 | 30 | 0 |
  | Nordmarka | 36 | 30 | 0 |
  | Ekeberg | 35 | 0 | 0 |
  | Gamle Oslo | 34 | 30 | 0 |
  | Vigelandsparken | 1, on the plateau 40 | 0 | 0 |
  | Korketrekkeren | 40 | 0 | 0 |
  | Bjørvika | 34 | 34 | 34 |

  Langkaia, Stortinget, Bygdøy, Østensjøvannet, Gamlebyen and the encore: nought by this measure, which does not see what the falling light and the tall sky draw.
- **Order 137 met it in Nordmarka alone,** and held the moon and its own sky still there by two sums of their own.

## What I want to see

### 1. What is far away stands still

- **The far layers are placed by where he stands, not by where he is in a jump.** One height, reckoned in one place, eased as the camera eases, and used by everybody who does the sum today. The two sums order 137 made for Nordmarka go out again.
- **In a jump, a fall or a throw with the camera at rest nothing far away moves:** no layer, no sun, moon, star, cloud, aurora or band of colour, no light that falls from them, and nothing of Loki's that hangs on a layer.
- **Where the camera does move, each layer moves by its own share and no more,** the farther the less, and with no jerk as he lands on something higher or lower. That is where a quick mend goes wrong: a height that is held in the air and let go at the landing hops once, there. Look at a jump up on
  to a ledge, a ladder of ledges, a lift, a cannon, a tower's top, a long fall, a life lost and the last flag again.
- **Standing still, every picture is as it is today, to the pixel** (the 85 places, both ways up).
- **A test in the suite** holds it for every level and the encore: in the air, on the way up and as he lands. It takes little time.
- This is worth the whole round if it needs it.

### 2. The game as it moves

- **A tool that looks at motion.** Play every level's proved route with the page's own camera, upright and on its side, and for every step reckon how far each depth canvas has moved, against what its share says. Then four lists for the whole game, each with level, step, how much and what it is:
  1. **a layer that moves otherwise than its share** by more than a pixel;
  2. **what shivers:** to and fro within three frames, a layer or a thing on it (one that is a pixel off from its neighbour every other frame is the commonest);
  3. **what pops:** a thing that is there from one frame to the next, or gone, inside the picture and not at its edge, and that is not an answer to something he did;
  4. **where the camera jerks:** its speed changes in one step by more than it does anywhere in a plain run and jump. Landings, lifts, cannons, a boss's frame, a door, the sledge's start and stop.
- **Look at each list's worst ten as strips** and say of each whether a player would see it. Most may be nothing. Mend what one would see, the worst first; what is not mended goes in after.md with its number.
- **The camera's way of following is not tuned anew.** Its numbers are Lars's to judge. Only a jerk is a fault.
- The tool stays in `apps/viking/tools/` with a line in the playbook on how to run it, and takes at most ten minutes for the whole game: from now on every round that touches a layer runs it.

## The rules that cannot bend

- **No rule changes.** No box, speed, timing, position or throw. The 51 run files and the maze's ghosts byte-identical.
- **What he must read is as clear as today,** and what can hurt him: an enemy's contrast against what is behind it changes when what is behind it stands still. Nothing that is 25 (CIE76) or over in a jump today may fall under it. The bots' walk measures it with him in the air too.
- **With reduced motion** nothing moves that did not.
- **A frame** costs no more than today; a layer that stands still can be kept and should cost less. Say what it saves in the air. **No first sight over 12 ms** (ADR 0103). **The first script** no larger than main's 53,478 bytes gzipped, and `main.ts` should lose more than it gains.
- **The front page is not touched:** 28 of 28. It has its own camera and its own far layers: look whether they hop too, and only say so.
- `packages/pixelkit` only as an opt-in that only viking uses, and only if there is no other way.
- Words, story, difficulty and sound are as they are.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0014, 0036, 0045, 0047, 0063, 0068, 0101, 0103, 0109, 0115, 0116; DESIGN.md on the camera, the depth canvases and "each layer its share of the vertical".
- **Then the code:** `main.ts` (`camera`, `farPass`, `render`), the kit's `steady` and `follow`, `render/backdrop.ts` (`climbed`), `alive/rise.ts`, `alive/upright.ts`, `alive/falling.ts`, `alive/midground.ts`, `alive/dressed.ts`, `render/uprightframe.ts`, `render/depthcheck.ts`, `alive/speedcount.ts`,
  and every level's `far`, `mid`, `near`, `falls` and `sky`.
- **A page asked for with `&steps=N` puts the camera on him at once,** also in mid jump, and hides the fault. It is seen only by a camera that has followed him (`o138/bin/live.js` and `strip.js`, run by `eye.ts`).
- **Branch.** The lead has made `hills-still` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in orders 129, 131, 133, 136 and 137. Yours goes under `~/.cache/claude-scratch-larshansen/o138/`; `main-dist` and `runs-main` there are the live build and its run files, `bin/` the tools (look at each before you trust it, and give each batch its own
  port). Every browser batch with `TMPDIR=~/.cache/claude-scratch-larshansen/o138/tmp`. Leave alone what stands in `/tmp`.
  - Measure once, at the end, on the last commit with code in it, the independent checks side by side; timings alone.

## Pictures for the hand-back

- One jump at Holmenkollen, Ekeberg, Gamle Oslo and Bjørvika as strips of six, before above and after below, with a line across at the height the hills' top had at first.
- A jump up on to a ledge, the same way, in the two levels where it was hardest.
- The worst of each list in part 2, before and after. Name the four I should open first.

## Docs, in the same change

- ADR 0117: the far layers are placed by where he stands (amends [0063](../../adr/0063-depth-in-layers.md)), and motion is measured, not looked for in stills. Its row in `docs/adr/README.md`.
- DESIGN.md, `HANDOVER.md`, start-here, the playbook, roadmap, lessons, and `for-lars.md` with addresses and at most two questions.
- `apps/viking/tools/review/o138/`: `before.md` (short), `after.md`, `aspects.md` (V5, P6, T1, V6).

## Measures

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build. The frame walk; the mirrored walk no worse (33 pass, 1 fail). Suite time at most 15 s over origin/main's.
- The 85 places identical to origin/main's, both ways up, and with `&undressed`; say which are not and why.
- The hop table, before and after, for every level and the encore, also at the landing on a ledge two tiles up. The four lists' lengths, before and after.

## Hand back

In plain words: part 1 and part 2, done, partly or not; the four pictures; proudest and weakest; the measures with what is not met; for Lars; undo in one line; departures and found; the branch and commits.
