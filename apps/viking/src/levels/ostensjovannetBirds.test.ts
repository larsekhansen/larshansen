import { afterAll, beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { target, view } from "@larshansen/pixelkit/paint";
import { NOTICE, posed } from "../alive/notice";
import { clock } from "../alive/parts";
import { untilThrow, windingUp, type Enemy } from "../game/enemies";
import { newPlay, type Play } from "../game/play";
import "../render/feel";
import { loadLevel } from "./index";
import { SWAN } from "./ostensjovannet";
import type { LevelDef, View } from "./types";

// The swans and the gulls have seen him (order 141, ADR 0111). A swan's three seconds are to be read off its neck: longer for each, and the hiss that
// comes after them the other way, low and with its wings out. Drawing alone: the rules' clock is read and never touched.

let def: LevelDef;
let p: Play;
const was = { ...view };
beforeAll(async () => {
  def = await loadLevel("ostensjovannet");
  p = newPlay(def, { hasShield: true });
});
beforeEach(() => void Object.assign(view, { w: 6000, h: 1000, camX: 0, camY: 0, camXf: 0, camYf: 0, reduced: false }));
afterAll(() => {
  Object.assign(view, was);
  posed.as = null;
  NOTICE.on = true;
});

const of = (look: string) => ({ ...p.enemies.find((e) => e.def.look === look)! }) as Enemy;
/** The cells an enemy covers at step `t`, from where it stands, with him `him` to the right of it. */
function cells(e: Enemy, t: number, him: number): Set<string> {
  const out = new Set<string>();
  const g = { fillStyle: "", globalAlpha: 1, fillRect(x: number, y: number, w: number, h: number) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) out.add(`${x + i - Math.round(e.x)},${y + j - Math.round(e.y)}`); } };
  target(new Proxy(g, { get: (o, k) => (k in o ? o[k as "fillStyle"] : () => undefined) }) as unknown as CanvasRenderingContext2D);
  clock.t = t;
  def.art.enemy!(e, { t, him: { x: e.x + him, y: e.y } } as unknown as View);
  return out;
}
const apart = (a: Set<string>, b: Set<string>) => [...a].filter((c) => !b.has(c)).length + [...b].filter((c) => !a.has(c)).length;
const top = (s: Set<string>) => Math.min(...[...s].map((c) => Number(c.split(",")[1])));
const swan = (n: number, more: Partial<Enemy> = {}) => Object.assign(of("swan"), { calm: true, dir: 1, n }, more);

describe("a swan that has seen him (order 141)", () => {
  test("its neck is longer for each second he stays, and its hiss goes down below where it began", () => {
    for (const side of [60, -60])
      for (const reduced of [false, true]) {
        view.reduced = reduced;
        const [rest, one, two, three, hiss] = [0, 20, 80, 140, 200].map((n) => top(cells(swan(n), 500, side)));
        expect(one).toBeLessThan(rest);
        expect(two).toBeLessThanOrEqual(one - 3);
        expect(three).toBeLessThanOrEqual(two - 3);
        expect(hiss, "the hiss is low").toBeGreaterThanOrEqual(rest + 6);
      }
  });

  test("nothing it shows before the hiss looks like it: all of it is nearer the swan at peace, and seventy pixels and more off the hiss", () => {
    const [rest, hiss] = [cells(swan(0), 500, 60), cells(swan(200), 500, 60)];
    for (let n = 1; n < SWAN.tell; n += 3)
      for (const side of [60, -60]) {
        const c = cells(swan(n), 500, side);
        expect(apart(c, hiss), `at ${n}`).toBeGreaterThan(70);
        expect(apart(c, rest), `at ${n}`).toBeLessThan(apart(c, hiss));
      }
  });

  test("it looks at him wherever he is, away and again, never oftener than three times a second, and in the last second not away", () => {
    let changes = 0;
    let before = "";
    for (let n = 1; n < SWAN.tell; n++) {
      const c = [...cells(swan(n), 500, 60)].sort().join(" ");
      if (before && c !== before) changes++;
      before = c;
    }
    expect(changes).toBe(4);
    expect(apart(cells(swan(20), 500, 60), cells(swan(20), 500, -60)), "its head is on the other side").toBeGreaterThan(8);
  });

  test("rid of him it is pleased for a second and a half and then at peace; and its clock, its place and its facing are as the rules left them", () => {
    const e = swan(100);
    const rest = cells(swan(0), 700, 300);
    const kept = JSON.stringify([e.x, e.y, e.dir, e.calm, e.n]);
    cells(e, 700, 60);
    expect(JSON.stringify([e.x, e.y, e.dir, e.calm, e.n])).toBe(kept);
    e.n = 0;
    expect(apart(cells(e, 701, 300), rest)).toBeGreaterThan(6);
    expect(apart(cells(e, 760, 300), rest)).toBeGreaterThan(6);
    expect(apart(cells(e, 701 + 100, 300), cells(swan(0), 801, 300))).toBe(0);
    // One who has only looked in is not worth it.
    const f = swan(10);
    cells(f, 700, 60);
    f.n = 0;
    expect(apart(cells(f, 701, 300), rest)).toBe(0);
  });

  test("with nobody noticed (`&unseen`) it is the swan it was", () => {
    NOTICE.on = false;
    for (const n of [20, 80, 140]) expect(apart(cells(swan(n), 500, 60), cells(swan(0), 500, 60))).toBe(0);
    NOTICE.on = true;
  });
});

describe("a gull on its nest that has seen him (order 141)", () => {
  test("it turns its head after him, over its back when he has gone by; and rising to dive it is as it was", () => {
    const e = of("nester");
    const rest = Array.from({ length: 2000 }, (_, t) => t).find((t) => !windingUp(e, t) && untilThrow(e, t) > 60)!;
    const rise = Array.from({ length: 2000 }, (_, t) => t).find((t) => windingUp(e, t))!;
    const still = cells(e, rest, 60);
    const up = cells(e, rise, 60);
    const look = (back: boolean, way: "level" | "up" | "down") => {
      posed.as = { show: "look", age: 0, back, way, hurry: false };
      const c = cells(e, rest, 60);
      const r = cells(e, rise, 60);
      posed.as = null;
      expect(apart(r, up), "the rise").toBe(0);
      return c;
    };
    const [ahead, back] = [look(false, "level"), look(true, "level")];
    expect(apart(ahead, still)).toBeGreaterThan(8);
    expect(apart(ahead, back)).toBeGreaterThan(12);
    for (const c of [ahead, back, look(false, "up"), look(false, "down"), look(true, "down")]) expect(apart(c, up), "nothing like the rise").toBeGreaterThan(40);
  });
});
