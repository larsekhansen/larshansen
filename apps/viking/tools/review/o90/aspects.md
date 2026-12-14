# Order 90: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(T1 2.5, P2 3.5). The evidence is the code, its tests (`render/light.test.ts`, `game/record.test.ts`, `ladder.test.ts`, `rest.test.ts`,
the kit's `loop.test.ts`, `game/pause.test.ts`), the Pi's frame times before and after (`after.md`) and the pictures. No phone has run
it: the numbers a phone gives are exactly what this order makes it possible to get, and what is still missing.

## T1 Performance, frame pacing & loading: 2.5, proposed 3 (target 4; confidence low, the same)

The red team's reasons for 2.5 were "the only phone report is lag; the only frame times measured are 3 to 5 times over budget on the
Pi's software renderer; idle screens draw at full rate; no scaling down". Two of the four are answered (idle screens, scaling down);
the first two stand until Lars pastes the card's text, but now take him two minutes. So 3, and the confidence can only rise with a
phone's numbers.

### T1.1 Frame rate & budget
- **T1.1-2 (draw cost is measured per level against a budget): met, from partly.** Every player's page counts its frames per place:
  the 50th, 95th and 99th percentiles, the worst (unclamped, #206), the shares over 20 and 33 ms, the draw's own time. `?perf` shows them;
  the pause's "How it ran" gives them as text. The ladder holds the 95th percentile against 20 ms at 60 Hz.
- **T1.1-1 (the slowest level inside the display's frame time on a mid-range phone): unknown, still.** No phone has run it. What is new
  is that the answer is two minutes away (`for-lars.md`, "Light on the phone").
- **T1.1-3 (the heaviest view keeps headroom): unknown on a phone; on the Pi, see `after.md`** (Nordmarka by night is the heaviest view
  at every size, before and after).

### T1.6 Battery & heat
- **T1.6-2 (idle screens do not burn full power): met, from absent.** On a 60 Hz screen: the map at rest and a card over a level 60 to
  15 frames a second, the pause and the broken card 60 to 1, play 60 (the kit's own loop on a pretended screen, `after.md`). The game's
  time is kept (four steps a frame at 15).
- **T1.6-3 (the screen does not sleep in a long stretch without touch): met, from absent, where the browser has the Screen Wake Lock
  API** (Safari 16.4 and later, Chrome 84 and later): asked in a level being played, let go on the pause, the map, a card and when
  hidden. Nothing where it is absent.
- **T1.6-1 (frame rate holds through ten minutes): unknown.** The record now shows it per place, from the card, after ten minutes.

### T1.8 Scaling to weak devices
- **T1.8-1 (on a slow device the game lowers its cost by itself or by a setting): met, from absent.** The ladder's four rungs below the
  game as drawn (the air; the far layers' own motion, kept canvases; soft light; two depth canvases), stepped one at a time by the 95th
  percentile with a least time on each and a calm that doubles after a bounce; `?quality=0..4` by hand. What each saves on the Pi is in
  `after.md`; on a phone it is unmeasured. It does not lower the pixel ratio or the resolution (the art canvases are already at the
  art's resolution; the text canvas at the device's).

## P2 Responsiveness & latency: 3.5, proposed 3.5 (held; target 5; confidence medium)

Nothing here changes how a press is taken. What could have: the rest. A resting page woken by a press takes its next frame at once, and
the kit's `wake()` does not step the time it rested, so a press acts from its own step, as at the full rate (`loop.test.ts`: at most one
step at the frame a wake brings after two seconds of rest). P2.2-4 (no spiral of steps) holds: still five steps at most a frame, and at
15 a second four. The record makes P2.5-3 (a slow frame gives a slow game) visible per place (steps a frame), which no number did before.
P2.1-3 (finger to light measured on a phone) is still absent: the record measures frames, not a finger.

## Also touched, no score proposed

- **T1.2 Loading**: the first script 59,079 to 58,585 bytes gzipped (Vite's preloading off, the walk to a click with the `careful`
  file); the first scene waits for nothing more. Too small to move a score.
- **T4 Robustness (T4.8 error containment)**: the broken card now also comes for an error in an event handler or a timer, a promise
  nobody waited on, and a lazily loaded file that broke as it ran (`guard-*` pictures; `game/pause.test.ts`, `render/light.test.ts`);
  a browser extension's error, a refused permission (a `DOMException`) and a file that did not come (its own card) do not bring it. The
  loop's own guard (order 78, G83) was there before; this closes the rest of #199.
