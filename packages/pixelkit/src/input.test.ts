import { afterAll, beforeAll, describe, expect, test } from "bun:test";

// Order 87 (G17): a gamepad pulled out lets go of every action it held. `createInput` listens on the window and the document, and reads
// `navigator.getGamepads`; the test gives it the least of each.
let pads: (Partial<Gamepad> | null)[] = [];
const was = { window: (globalThis as any).window, document: (globalThis as any).document, get: Object.getOwnPropertyDescriptor(globalThis.navigator, "getGamepads") };
beforeAll(() => {
  (globalThis as any).window = { addEventListener() {} };
  (globalThis as any).document = { addEventListener() {}, hidden: false };
  Object.defineProperty(globalThis.navigator, "getGamepads", { value: () => pads, configurable: true, writable: true });
});
afterAll(() => {
  (globalThis as any).window = was.window;
  (globalThis as any).document = was.document;
  if (was.get) Object.defineProperty(globalThis.navigator, "getGamepads", was.get);
  else delete (globalThis.navigator as any).getGamepads;
});

const { createInput } = await import("./input");
const pressed = (i: number[]) => Array.from({ length: 16 }, (_, k) => ({ pressed: i.includes(k), touched: false, value: i.includes(k) ? 1 : 0 }));
const pad = (axes: number[], buttons: number[]): Partial<Gamepad> => ({ connected: true, axes, buttons: pressed(buttons) as unknown as GamepadButton[] });

describe("a gamepad (order 87, G17)", () => {
  test("pulled out while it holds a walk, a dash and a jump, it lets go of each", () => {
    const input = createInput();
    pads = [pad([-1, 0], [0, 1])];
    input.pollPad();
    expect(input.held.left && input.held.jump && input.held.dash).toBe(true);
    pads = [];
    input.pollPad();
    expect(Object.values(input.held).some(Boolean)).toBe(false);
    // Plugged in again holding nothing, nothing is pressed.
    input.endStep();
    pads = [pad([0, 0], [])];
    input.pollPad();
    expect((["left", "right", "jump", "dash"] as const).some((a) => input.pressed(a) || input.held[a])).toBe(false);
  });

  test("gone to sleep (there, not connected) is the same as pulled out", () => {
    const input = createInput();
    pads = [pad([1, 0], [])];
    input.pollPad();
    expect(input.held.right).toBe(true);
    pads = [{ ...pad([1, 0], []), connected: false }];
    input.pollPad();
    expect(input.held.right).toBe(false);
  });

  test("a page that never had one: polling holds nothing and lets go of nothing the keys hold", () => {
    const input = createInput();
    pads = [];
    input.hold("right", true);
    input.pollPad();
    expect(input.held.right).toBe(true);
    expect(input.pressed("right")).toBe(true);
  });

  test("pulled out, it lets go only of what it held", () => {
    const input = createInput();
    pads = [pad([0, 0], [0])];
    input.pollPad();
    input.hold("right", true);
    pads = [];
    input.pollPad();
    expect(input.held.jump).toBe(false);
    expect(input.held.right).toBe(true);
  });
});
