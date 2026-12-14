import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { CLASSIC, PLAYER, STEP_MS, TILE, type Feel } from "@larshansen/pixelkit/config";
import { createStepper } from "@larshansen/pixelkit/loop";
import { createBody, dashStep, stepBody, type World } from "@larshansen/pixelkit/physics";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { LEAD_STEPS, drawnAt, leadOf } from "./newest";

// The newest state drawn (order 92, ADR 0074): a press shows in the first frame after the step that takes it, and the hero never steps
// back, into a wall or under the ground he stands on, at 60, 90 or 120 frames a second.

const FLOOR = 20;
const WALL = 60;
const world: World = { width: 200 * TILE, isSolid: (c, r) => r >= FLOOR || c >= WALL || c < 0, isOneWay: () => false, rampAt: () => null };

describe("the lead", () => {
  test("the newest step whole in the step that took a press, easing to the blend over six steps; none before a press", () => {
    expect(leadOf(0, 0)).toBe(1);
    expect(leadOf(LEAD_STEPS, 0)).toBe(0);
    expect(leadOf(3, 0)).toBeCloseTo(0.5, 12);
    expect(leadOf(Infinity, 0.5)).toBe(0);
    expect(leadOf(-3, 0.2)).toBe(0);
  });

  test("with no press it is the blend, exactly as before", () => {
    const body = { ...createBody(100, FLOOR * TILE), x: 104, y: 200, onGround: false };
    for (const a of [0, 0.25, 0.5, 0.99]) expect(drawnAt(body, { x: 100, y: 206 }, a, Infinity, world)).toEqual({ x: 100 + 4 * a, y: 206 - 6 * a });
  });

  test("past the newest step only on its own line: never into a wall, never off the ground he stands on", () => {
    const b = createBody(WALL * TILE - PLAYER.w / 2 - 1, FLOOR * TILE);
    b.onGround = true;
    const at = drawnAt(b, { x: b.x - 3, y: b.y + 2 }, 0.9, 0, world);
    expect(at.x + PLAYER.w).toBeLessThanOrEqual(WALL * TILE);
    expect(at.x).toBeGreaterThanOrEqual(b.x);
    expect(at.y).toBe(b.y);
  });
});

type Kind = "walk" | "jump" | "dash" | "turn";

/** A press at a moment `phase` into a step, frames at `hz`: the drawn place each frame, the steps, and the frame that ran the taking step. */
function run(feel: Feel, hz: number, kind: Kind, phase: number, lead: boolean) {
  const b = createBody(20 * TILE, FLOOR * TILE, feel);
  const before = { x: b.x, y: b.y };
  let held = { left: false, right: kind === "turn", jump: false };
  let latched = false;
  let dash = 0;
  let n = Infinity;
  let steps = 0;
  let took = -1;
  const stepper = createStepper(() => {
    before.x = b.x;
    before.y = b.y;
    const pressed = latched;
    if (pressed && kind === "dash") dash = feel.dash.steps;
    const intent = { left: held.left, right: held.right, jumpHeld: held.jump, jumpPressed: pressed && kind === "jump" };
    if (dash > 0) (dashStep(b, 1, feel.dash.speed, world), dash--);
    else stepBody(b, intent, world);
    n = pressed ? 0 : n + 1;
    if (pressed) took = steps;
    latched = false;
    steps++;
  });
  const frames: { x: number; y: number; steps: number; bx: number; by: number }[] = [];
  const period = 1000 / hz;
  const pressAt = 40 * STEP_MS + phase * STEP_MS;
  let pressed = false;
  for (let t = period, last = 0; t < 2000; last = t, t += period) {
    if (!pressed && t >= pressAt) {
      pressed = true;
      latched = true;
      if (kind === "walk") held.right = true;
      if (kind === "jump") held.jump = true;
      if (kind === "turn") held = { left: true, right: false, jump: false };
    }
    stepper.advance(t - last);
    const a = stepper.alpha();
    const p = drawnAt(b, before, a, lead ? n : Infinity, world);
    frames.push({ ...p, steps, bx: b.x, by: b.y });
  }
  return { frames, took };
}

/** Moves of more than a quarter pixel against the last such move. */
const reversals = (moves: number[], over: number) => {
  let last = 0;
  let r = 0;
  for (const m of moves) {
    if (Math.abs(m) <= over) continue;
    if (last && Math.sign(m) !== last) r++;
    last = Math.sign(m);
  }
  return r;
};

describe("at 60, 90 and 120 frames a second", () => {
  for (const feel of [SNAPPY, CLASSIC])
    for (const hz of [60, 90, 120])
      test(`${feel.name} at ${hz} Hz: the step that took a press drawn whole in the first frame after it; never a step back`, () => {
        for (const kind of ["walk", "jump", "dash", "turn"] as Kind[])
          for (let i = 0; i < 24; i++) {
            const { frames, took } = run(feel, hz, kind, i / 24, true);
            const first = frames.findIndex((f) => f.steps > took);
            const f = frames[first];
            // The newest step whole, or further on its own line: x past the newest the way he moved, and in a jump at or over it.
            if (kind === "jump") expect(f.y).toBeLessThanOrEqual(f.by + 1e-9);
            if (kind === "walk" || kind === "dash") expect(f.x).toBeGreaterThanOrEqual(f.bx - 1e-9);
            // No step back beyond the body's own turns (the blend's path has the body's own).
            const blend = run(feel, hz, kind, i / 24, false).frames;
            for (const ax of ["x", "y"] as const) {
              const drawn = frames.slice(1).map((g, j) => g[ax] - frames[j][ax]);
              const own = blend.slice(1).map((g, j) => g[ax] - blend[j][ax]);
              expect(`${kind} ${ax} ${reversals(drawn, 0.25)}`).toBe(`${kind} ${ax} ${reversals(own, 0.05)}`);
            }
          }
      });
});

describe("the page", () => {
  const main = readFileSync(new URL("../main.ts", import.meta.url), "utf8");
  test("draws the lead after the camera has its blend, not on a carrier, not while held, and `?debug&lead=0` turns it off", () => {
    expect(main).toMatch(/camera\(held \? [^\n]+\n[^\n]*\n[^\n]*\n\s+if \(ON\.lead && feelFile && !held && !ridden && state\.mode === "play"\) Object\.assign\(shown, feelFile\.drawnAt\(p\.body, before, a, state\.steps - tookAt, p\.map\)\);/);
    const debug = readFileSync(new URL("../debug.ts", import.meta.url), "utf8");
    expect(debug).toMatch(/for \(const r of Object\.keys\(ON\) as \(keyof typeof ON\)\[\]\) if \(params\.get\(r\) === "0"\) ON\[r\] = false;\n  const h = kitHarness\(params\);/);
  });
  test("a still picture is the newest step, unblended and unled, as before", () => {
    expect(main).toMatch(/function still\(\) \{\n\s+if \(mode !== "scene" \|\| !scene\) return;\n\s+Object\.assign\(shown, scene\.play\.body\);/);
  });
});
