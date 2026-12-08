import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { CLASSIC, PLAYER, type Feel } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import type { Input } from "@larshansen/pixelkit/input";
import { LANGKAIA } from "../levels/langkaia";
import { ENCORE } from "../levels/encore";
import { ENCORE_ROUTE } from "../levels/routes/encore";
import { createThumbs, padLayout } from "../render/pad";
import { playMoves } from "./bot";
import { CARD_GRACE, cardKey } from "./card";
import { createKeeper } from "./hand";
import { newPlay, stepPlay, type Play } from "./play";
import { SHIELD_RULES } from "./shield";

// Order 71: no step lost between the hand and the body. The page reads what the keys and the touch pad hold once a step, at its
// start (`intentFrom` in the kit's scene.ts, as `main.ts`'s `play` asks it), and a key's or a button's press is kept until the
// step has read it (the kit's `input.ts`). So whatever the hand does between two steps, the very next step has it: he moves, or
// leaves the ground, in the first step after the event, with either body. The page's own frame loop runs the steps as the screen
// draws (a step a sixtieth of a second, the kit's `loop.ts`): what comes between the event and that step is under a frame.

const HERE = { x: 700, bottom: 256 };

// What `input.ts` listens on, for a test with no page: a window and a document that dispatch, an `Element` to tell a focused button.
// Lent to the kit only while it is listening or hearing, and taken back, so no other test file sees a page that is not there.
const win = new EventTarget();
const doc = Object.assign(new EventTarget(), { hidden: false });
const g = globalThis as unknown as Record<string, unknown>;
function lent<T>(f: () => T): T {
  Object.assign(g, { window: win, document: doc, Element: class {} });
  try {
    return f();
  } finally {
    for (const k of ["window", "document", "Element"]) delete g[k];
  }
}
const { createInput: create } = await import("@larshansen/pixelkit/input");
const { intentFrom } = await import("@larshansen/pixelkit/scene");
const { handIntent } = await import("./hand");
const createInput = () => lent(create);

const key = (type: "keydown" | "keyup", code: string) => lent(() => win.dispatchEvent(Object.assign(new Event(type), { code, repeat: false, metaKey: false, ctrlKey: false, altKey: false })));

/**
 * The page's step, as `main.ts` runs it: what the hand asks now (since order 72 the page's own `handIntent`, `game/hand.ts`; `kit`: the
 * kit's `intentFrom`, which the front page reads), one step of the rules, the presses spent.
 */
function step(p: Play, input: Input, kit = false) {
  const ev = stepPlay(p, { ...(kit ? intentFrom : handIntent)(input, false) });
  input.endStep();
  return ev;
}

/** Steps from an event (done between two steps) to the first step in which he moves across, and to the first in which he leaves the ground. */
function stepsToAnswer(feel: Feel, press: (input: Input) => void, release?: (input: Input) => void) {
  const input = createInput();
  const p = newPlay(LANGKAIA, { start: HERE, feel });
  for (let i = 0; i < 5; i++) step(p, input);
  const x0 = p.body.x;
  press(input);
  release?.(input);
  let moved = -1;
  let up = -1;
  for (let n = 1; n <= 10; n++) {
    const ev = step(p, input);
    if (moved < 0 && p.body.x !== x0) moved = n;
    if (up < 0 && (ev.step.jumped || !p.body.onGround)) up = n;
  }
  input.clear();
  return { moved, up, vx: p.body.vx };
}

describe("no step lost between the hand and the body (order 71)", () => {
  for (const feel of [CLASSIC, SNAPPY])
    test(`${feel.name}: a key, the move pad and the jump button answer in the first step after them`, () => {
      // The keyboard: a direction, and the jump.
      expect(stepsToAnswer(feel, () => key("keydown", "ArrowRight")).moved).toBe(1);
      expect(stepsToAnswer(feel, () => key("keydown", "Space")).up).toBe(1);
      // The touch pad, as `render/pad.ts` follows a finger: down on the move pad's right half, and on the jump.
      const rects = padLayout(390, 844, { top: 0, right: 0, bottom: 0, left: 0 });
      const pad = (at: { x: number; y: number; w: number; h: number }, dx: number) => (input: Input) => {
        const thumbs = createThumbs(() => rects, (a, on) => input.hold(a, on));
        thumbs.down(1, at.x + dx, at.y + at.h / 2);
      };
      expect(stepsToAnswer(feel, pad(rects.move, rects.move.w * 0.75)).moved).toBe(1);
      expect(stepsToAnswer(feel, pad(rects.jump, rects.jump.w / 2)).up).toBe(1);
      // A tap of the jump let go before the step still jumps (a short hop): its press is kept until a step has read it.
      expect(stepsToAnswer(feel, () => key("keydown", "Space"), () => key("keyup", "Space")).up).toBe(1);
    });

  test("at once at full speed with the snappy body: two steps from a press to a full run (the classic body, eight)", () => {
    const full = (feel: Feel) => {
      const input = createInput();
      const p = newPlay(LANGKAIA, { start: HERE, feel });
      step(p, input);
      key("keydown", "ArrowRight");
      let n = 0;
      while (p.body.vx < feel.move.run - 1e-9 && n < 30) (step(p, input), n++);
      key("keyup", "ArrowRight");
      return n;
    };
    expect([full(CLASSIC), full(SNAPPY)]).toEqual([8, 2]);
    expect(PLAYER.w).toBe(10);
  });
});

// Order 72: the hand measured from the event to the body's first changed number (a row of `apps/viking/tools/review/o72/hand.md` each),
// a direction tapped between two steps, and a jump pressed while the page holds him.

/** The pad at 390 x 844, as `render/pad.ts` lays it out, its fingers feeding `input`. */
const RECTS = padLayout(390, 844, { top: 0, right: 0, bottom: 0, left: 0 });
const thumbsOn = (input: Input) => createThumbs(() => RECTS, (a, on) => input.hold(a, on));
const midY = (r: { y: number; h: number }) => r.y + r.h / 2;

describe("from the hand to the body (order 72)", () => {
  for (const feel of [CLASSIC, SNAPPY])
    test(`${feel.name}: a direction tapped and let go between two steps moves him in the next step, a key or the move pad; the kit's intent alone missed it`, () => {
      for (const kit of [false, true]) {
        const tap = (how: "key" | "pad") => {
          const input = createInput();
          const p = newPlay(LANGKAIA, { start: HERE, feel });
          for (let i = 0; i < 5; i++) step(p, input, kit);
          const x0 = p.body.x;
          if (how === "key") (key("keydown", "ArrowRight"), key("keyup", "ArrowRight"));
          else {
            const t = thumbsOn(input);
            t.down(1, RECTS.move.x + RECTS.move.w * 0.75, midY(RECTS.move));
            t.up(1);
          }
          step(p, input, kit);
          input.clear();
          return p.body.x - x0;
        };
        // The page's own intent: a step's worth of his first acceleration (0.22 px, or the snappy body's 1.4). The kit's: nothing.
        expect([tap("key"), tap("pad")].map((d) => +d.toFixed(2))).toEqual(kit ? [0, 0] : [feel.move.accel, feel.move.accel].map((d) => +d.toFixed(2)));
      }
    });

  for (const feel of [CLASSIC, SNAPPY])
    test(`${feel.name}: a slide across the move pad, a second finger on the jump, the jump let go: each in the first step after it`, () => {
      const input = createInput();
      const t = thumbsOn(input);
      const p = newPlay(LANGKAIA, { start: HERE, feel });
      for (let i = 0; i < 3; i++) step(p, input);
      // Down on the left half: he runs left.
      t.down(1, RECTS.move.x + RECTS.move.w * 0.25, midY(RECTS.move));
      for (let i = 0; i < 20; i++) step(p, input);
      expect(p.body.vx).toBeCloseTo(-feel.move.run, 6);
      // The finger slides to the right half: the very next step his speed turns right.
      t.move(1, RECTS.move.x + RECTS.move.w * 0.75, midY(RECTS.move));
      step(p, input);
      expect(p.body.vx).toBeCloseTo(-feel.move.run + feel.move.accel, 6);
      for (let i = 0; i < 20; i++) step(p, input);
      // A second finger on the jump while the first holds right: off the ground the next step, still running right.
      t.down(2, RECTS.jump.x + RECTS.jump.w / 2, midY(RECTS.jump));
      const ev = step(p, input);
      expect([ev.step.jumped, p.body.onGround, p.body.vx > 0]).toEqual([true, false, true]);
      step(p, input);
      // Let go of the jump two steps up: the next step his rise is cut (the short hop's 0.45).
      const vy = p.body.vy;
      t.up(2);
      step(p, input);
      expect(p.body.vy).toBeCloseTo(vy * feel.jump.cut + feel.jump.gravityUp, 6);
      t.clear();
      input.clear();
    });

  test("a press during the card after a rune: the card's, not his; a key in its first 24 steps (0.4 s) is no answer to it", () => {
    // While a card is up the page holds him (`held` in `main.ts`'s `play`: `state.finished`), so no key reaches the rules: what a key
    // does there is the card's (`game/card.ts`). A key in its first 24 steps was likely pressed for the rune and is swallowed; after
    // that any key takes him to the map, where the next press is his again (the map is a new scene: its first step reads the hand).
    expect(CARD_GRACE).toBe(24);
    expect([0, 23, 24, 60].map((age) => cardKey("clear", " ", false, age))).toEqual([false, false, true, true]);
    expect(cardKey("clear", " ", true, 60)).toBe(false);
  });

  /** The page holding him for `wait` steps (a door's walk in and the next scene opening), a jump pressed `before` steps before its end, then his own steps in a new scene. */
  const afterWait = (feel: typeof SNAPPY, before: number, released = false) => {
    const keeper = createKeeper();
    const wait = 44 + 6;
    for (let s = wait; s > 0; s--) keeper.held(s === before + 1, feel);
    const p = newPlay(LANGKAIA, { start: HERE, feel });
    const kept = keeper.take();
    const ev = stepPlay(p, { left: false, right: false, jumpHeld: !released, jumpPressed: kept });
    const vy = p.body.vy;
    const again = stepPlay(p, { left: false, right: false, jumpHeld: false, jumpPressed: keeper.take() });
    return { jumped: ev.step.jumped, later: again.step.jumped, vy };
  };

  test("the map's door, or a level's: a jump pressed in a door's wait is taken on the first step in the next scene as the snappy body's buffer takes one; the classic body's, as before, not", () => {
    // `main.ts`: while the page holds him at a door (`state.mode` "enter" for the walk in, 44 steps; "away" until the next scene opens)
    // the keeper is told each step, and his first step of his own asks it (`game/hand.ts`, through feel's file).
    expect([0, 1, 6].map((b) => afterWait(SNAPPY, b).jumped)).toEqual([true, true, true]);
    expect([7, 8, 30].map((b) => afterWait(SNAPPY, b).jumped)).toEqual([false, false, false]);
    // Once only: the step after it keeps nothing.
    expect(afterWait(SNAPPY, 0).later).toBe(false);
    // Let go before the wait ended: a short hop, as a buffered tap is.
    expect(afterWait(SNAPPY, 2, true).vy).toBeCloseTo(-SNAPPY.jump.speed * SNAPPY.jump.cut + SNAPPY.jump.gravityUp, 6);
    expect([0, 1, 6].map((b) => afterWait(CLASSIC, b).jumped)).toEqual([false, false, false]);
  });

  test("the arrival from the front page (order 74): a jump pressed as the helmet comes down is kept for his first step, as at a door", () => {
    // The page holds him 70 steps as the helmet drops onto him (`frozen` in `main.ts`); since order 74 the keeper is told on those steps
    // as on a door's (order 72 had left it, for ten bytes of the first script), so the same seven steps before the end are kept. The
    // keeper is the door's, held above; here the page's own wiring, read from its source (`main.ts` needs a browser).
    const main = readFileSync(new URL("../main.ts", import.meta.url), "utf8");
    expect(main).toMatch(/if \(state\.mode !== "play" \|\| frozen\(\)\) feelFile\?\.keeper\.held\(input\.pressed\("jump"\), body\(\)\);/);
    expect(main).toMatch(/const held = frozen\(\) \|\|/);
    expect(main).toMatch(/const kept = !held && !!feelFile\?\.keeper\.take\(\);/);
    const keeper = createKeeper();
    for (let s = 70; s > 0; s--) keeper.held(s === 3, SNAPPY);
    expect(keeper.take()).toBe(true);
  });

  for (const feel of [CLASSIC, SNAPPY])
    test(`${feel.name}: a respawn holds nothing: a jump pressed as he falls in is taken on his first step back, as on a landing`, () => {
      // The rules put him back within the step he falls in (`putBack` in `play.ts`, which leaves the body's buffer as it was), and the
      // next step is his: a jump pressed on that step or up to its buffer less two before it (6 with the snappy body, 4 with the classic)
      // is taken there, as one pressed before a landing is.
      // Off the end of Langkaia's pier by a jump of his own (so no edge's grace is left to jump with in the air), into the harbour.
      const fall = (before: number | null) => {
        const p = newPlay(LANGKAIA, { start: { x: 66 * 16 + 8, bottom: 256 }, feel });
        let splash = -1;
        for (let n = 0; n < 200 && splash < 0; n++) {
          const press = n === 0 || (before !== null && n === SPLASH[feel.name] - before);
          const ev = stepPlay(p, { left: false, right: true, jumpHeld: press, jumpPressed: press });
          if (ev.splash) splash = n;
        }
        return { splash, jumped: stepPlay(p, { left: false, right: false, jumpHeld: true, jumpPressed: false }).step.jumped };
      };
      const SPLASH: Record<string, number> = {};
      SPLASH[feel.name] = fall(null).splash;
      expect(SPLASH[feel.name]).toBeGreaterThan(10);
      const window = feel.jump.bufferSteps - 2;
      expect(fall(0).jumped).toBe(true);
      expect(fall(window).jumped).toBe(true);
      expect(fall(window + 1).jumped).toBe(false);
    });

  test("a talk panel holds nothing: while Loki speaks in his panel a key moves him in the next step", () => {
    const p = newPlay(ENCORE, { pole: true, shield: SHIELD_RULES, hasShield: true, feel: SNAPPY });
    // Along the route to the first line Loki says (his panel comes with it, `levels/encore.ts`'s `talk`), then a key.
    const r = playMoves(p, ENCORE_ROUTE, { max: 60 * 60, until: (q) => q.t > 60 && !!q.boss && (q.boss.state as { phase: string }).phase === "strut" });
    expect(r.done).toBe(true);
    const x0 = p.body.x;
    const ev = stepPlay(p, { left: true, right: false, jumpHeld: false, jumpPressed: false });
    expect(p.body.x).toBeLessThan(x0);
    void ev;
  });
});
