# 0123. A change to how he moves is tried behind an address, and the live game waits for the word

**The answer, 29 December 2026: yes to both halves** ([#471](https://github.com/larsekhansen/larshansen/issues/471), [#448](https://github.com/larsekhansen/larshansen/issues/448)). Order 148 put them into the game ([0129](0129-a-jump-keeps-its-speed.md) the jump, [0130](0130-rides-that-wait-for-him.md) the rides) and took the address and `radhusetTry.ts` away.
Points 1 to 5 hold for the next trial.

Decided 2026-12-28 by the order 144 implementer, on the lead's order (`docs/games/orders/144-keep-him-moving.md`), from the aspect map's P3, S2 and S4, for Lars to answer (#448, #471).
Within [0003](0003-fixed-body-constants.md) (run and jump never change: a yes to the jump would amend it), [0020](0020-waiting-is-not-length.md), [0059](0059-two-bodies-snappy-by-default.md) and [0098](0098-fair-warning.md).

## Context

Two things in how he moves have been wrong for a long time, and both are Lars's to decide. A jump off something that moves loses its speed, so straight up from the ferry he comes down in the fjord. And Rådhuset stands still for almost half the way: the bells, the ferry, the lift, the swinging bell, the clock's hand, each with a wait.

Asked in words, neither question can be answered. "Shall a jump keep the ferry's speed?" is yes to anyone, until it turns out what it does to sixteen levels that were built and proved without it. Changed at once, it cannot be taken back quietly: the routes, the ghosts and the measures all stand on the rules.

## Decision

**1. A trial is a level, or a rule, behind an address:** `?debug&level=radhuset&try=moving`. Without the word nothing is different: not a step, not a picture, not a number in a run file. That is proved before it is shown and again at the end, with the 51 run files, the maze's runs, the ghosts and the pictures.

**2. A trial is a whole thing that can be played, not a sketch.** The way through is proved, the careless player has run it, and it looks finished. What is judged is the idea, so nothing else may be in the way of it.

**3. A trial says what it costs before it is answered.** The jump is turned on on paper for every level with something that carries him, and what would have to be mended is counted. It is not mended.

**4. A trial may not touch:** what is kept (his progress is read and never written, and the run he left is let alone, as on every `?debug` page), any other level, any word, the first script beyond the few bytes that ask for it, or the kit for anyone who has not asked.

**5. After the answer it goes one of two ways, in one round.** *Yes, or half:* the half goes into the level, the table of what it costs becomes the order, the routes are proved again, and the address goes away. *No:* the files go away too (`levels/radhusetTry.ts` with its test and its route, `keep.ts` with its test and its opt-in, the lines in `debug.ts`, `main.ts`, `vite.config.ts` and `tools/links.ts`). A trial that is left lying is a second game to keep alive. If nobody has answered in ten rounds the lead asks once more, and then takes it out.

**What this trial does:**

- **A jump keeps the speed of what it left** (`Feel.keep`, `packages/pixelkit/src/keep.ts`, `try=jump`). While he is over it he goes with it, step for step, also when it stops or turns. Past its edge he is his own: he has the speed it had, and an 8 % share of it goes in every step, and more when he steers against it. A wall takes it, and landing does. Only sideways: a lift throws nobody. A bell that hangs and a floor that lies still give nothing.
- **The rides come to him** (`levels/radhusetTry.ts`, `try=ride`). A ride that waits is a ride whose own clock stands still, and a bell that comes is a bell whose beat begins now. So everything that asks where a thing is, or how long it has left, gets a true answer: the drawing, the sounds, the warning, the route, the rules. The ferry, the lift and the bell on its rod stand at his side when he comes, say for half a second that they are leaving once he has his foot on them, and stand at the other end until he is off. The next bell in the row is there as he lands on the one before it. Its two seconds and its second of warning (0098) begin with his foot. A tip of the clock's hand goes on to where he can step on it, and waits.
- **What waits looks as if it waits:** the ferry is made fast to the quay and her funnel smokes, the bell on its rod is held by a rope to the tower, the clock's hand ticks where it stands.

## Consequences

- `Feel` has one more thing a body may ask for. No body in the game or on the front page asks, but for the trial's.
- A carrier's `offset` is no longer a constant for a level that has `grounds`: what wants to know where a carrier was some time ago, by asking with an earlier step, gets the place it would have had with the clock it has now. In the trial one thing does ask so far back, the rings the ferry's funnel answers a tune with: if he stays aboard at the far quay they may stop early.
- Rådhuset's sign by the carillon says "Wait for the next one." In the trial that is hardly true any more. No word was changed; after a yes it is one to look at.

## Considered and not chosen

- **The jump keeps the speed it had at take-off, and no more.** The simplest, and then it works on a ferry in open water. But the ferry stops while he is in the air, and he goes on without it: of 564 jumps straight up from her he comes back on deck in 460, against 564 when he goes with her.
- **He goes with it wherever he is in the air.** Then the ferry steers him from the other side of the fjord.
- **The speed past the edge kept whole till he lands.** It carries him twice as far as he has ever jumped, and leaves him sliding on when he turns round. Careless players lost most hearts with this one.
- **A lift gives its speed too.** Then every gap in the tower is another gap, and he can be thrown over a wall.
- **Shorter waits by quicker timetables.** It cuts the wait of whoever comes just too late and leaves whoever comes just right with the same: it is the timetable that makes him stand, not its length.
- **The waits played away** (order 134's floats and mugs). It made the ride something to do. It did not make him move.

To undo it: `git revert` of order 144's commits that name the trial. The map (0124) stands on its own.
