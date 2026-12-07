import { describe, expect, test } from "bun:test";
import { CLASSIC, PLAYER, type Feel } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import type { Input } from "@larshansen/pixelkit/input";
import { LANGKAIA } from "../levels/langkaia";
import { createThumbs, padLayout } from "../render/pad";
import { newPlay, stepPlay, type Play } from "./play";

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
const createInput = () => lent(create);

const key = (type: "keydown" | "keyup", code: string) => lent(() => win.dispatchEvent(Object.assign(new Event(type), { code, repeat: false, metaKey: false, ctrlKey: false, altKey: false })));

/** The page's step, as `main.ts` runs it: what the hand holds now, one step of the rules, the presses spent. */
function step(p: Play, input: Input) {
  const ev = stepPlay(p, { ...intentFrom(input, false) });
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
