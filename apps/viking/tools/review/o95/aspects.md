# Order 95: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). The score before is `docs/games/aspects/state.md`'s:
V4 Readability & visual hierarchy 3 of 5 (target 4, confidence medium). The evidence is the code (`apps/viking/src/alive/arena.ts`,
`alive/lead.ts`, `levels/korketrekkeren.ts`), its tests (`alive/moments.test.ts`, `alive/lead.test.ts`, `alive/motion.test.ts`,
`render/feel.test.ts`), the counts in `before.md` and `after.md` (from the rules' own state, stepped in bun on the page's camera), and
the pictures in `~/.cache/claude-scratch-larshansen/o95/shots/`. Nobody has seen any of it move.

## V4 Readability & visual hierarchy: 3, proposed 3 (target 4; confidence medium, the same)

### V4.1 Figure-ground separation (the threats found: the boss in view)
- **V4.1-2 (every threat is found at once): met, as before; the bosses a little more often.** The boss's body is wholly in view upright
  as often as before or a little more (the troll 74.4 → 74.7 % on the iPhone, 70.8 → 71.4 on the 360 x 800; the plough 51.3 → 51.2,
  48.8 → 48.6; Loki 97.5 → 97.7), with its club or blade more (the troll 72.0 → 72.9, the plough 48.9 → 49.7). The serpent 99.0 →
  98.8: the camera now glides 0.12 s to where it comes up instead of jumping 56 px in a step; its ring is the tell, and it is in view
  within that.
- **Him never out of view in a fight**: his middle at least 6.0 px in at every step on every view (the plough's fight upright had him
  6.9 px out).
- **Measurables.** Boss wholly in view upright: as above; the ceiling (him and the boss fitting one view) 75.5 % for the troll and 52 %
  for the plough on the iPhone, so the order's 90 % is not reachable by the camera. Throws seen a second before: all, before and after.
  The promise: the same faults before and after on every view.

### V4.4 Noise in the play space (nothing in front of what must be read)
- **V4.4-1 (nothing in front hides what must be read): met, wider.** On a phone on its side the plough's body and blade clear of the
  pad's controls in 76.5, 87.1, 88.4 % of its steps (59.1, 82.4, 85.1 before); the troll's 94.3, 98.1, 99.0 (93.6, 93.2, 98.9). The
  plough is wholly in view at most 90.1 to 92.9 % on its side, so the order's 95 % is not reachable. Frognerseteren's dragon heads
  clear of the bar on the 360 x 800 and 412 x 915 phones on their side (36 and 53 % of a head before), 72 to 83 % on the iPhone (3 %).
- **Him at the side**: his middle under 16 art px from the view's side in 2.3, 4.0, 3.9 % of all steps upright (5.7, 9.8, 9.6 before);
  outside the fights 0.6, 2.3, 2.2 % (2.8, 7.1, 6.9). What is left outside a fight is the lean where a threat must be wholly in view
  and does not fit otherwise (`o95/bin/edge95.ts`: 1,157 of 1,180 steps on the 360 x 800), which ADR 0008's promise asks for.

**Why 3 and not 3.5.** The 3-anchor's missing half was the hero found by position and reading at speed; this order does not touch
either. What it does is keep the bosses and their tells off the pad and in view where the picture allows, and him off the view's edge:
a camera's part of V4.1 and V4.4 that the anchor's 5 assumes. Upright the two widest fights still show their boss whole three quarters
and half of the time, which is the picture's geometry, and nobody has seen the camera move. Until a person has played a fight on a
phone in both holds, 3.

**Also touched, for the lead:** P5 (the camera's calm in a fight: the largest change of its speed in a step 6.74 → 1.12 in the
serpent's fight, 1.7 to 2.1 → 1.4 to 1.7 on its side; 0.7 → 1.48 in the plough's upright, a start toward the side with him at his
room) and V6 (the troll's club turning to stone with it, the serpent's gold from its head, its spit drawn as anything thrown).
