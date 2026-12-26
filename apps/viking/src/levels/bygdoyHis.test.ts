import { afterEach, describe, expect, test } from "bun:test";
import { target, view } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { DRESSED, FADE, PLAIN, flagsAt, forget, since, wornIn, type Worn } from "../alive/dressed";
import "../alive/wardrobe";
import type { Grid } from "../alive/props";
import { newPlay } from "../game/play";
import { BYGDOY, OSEBERG, RAFT } from "./bygdoy";
import { bareRaft } from "./bygdoyHis";
import type { View } from "./types";

// Order 137: three museums, and all of them show him. What holds: the Oseberg ship is a grave, and nothing of his is on it, not while it falls either; when
// each is over nothing of his is left in what stands there; and the raft always has one sail, his or its own.

// (The view as it was, its size too: who comes after in the same run measures with it.)
const { w: W, h: H } = view;
afterEach(() => (forget(), void Object.assign(view, { w: W, h: H, camX: 0, camY: 0, camXf: 0, camYf: 0, reduced: false })));
type Rect = readonly [x: number, y: number, w: number, h: number, c: string];
/** What a piece draws at an age, in the world. */
function drawn(w: Worn, age: number, t = 400): Rect[] {
  Object.assign(view, { w: 5000, h: 5001, camX: 0, camY: 0, reduced: false });
  const got: Rect[] = [];
  const g = { globalAlpha: 1, fillStyle: "", save() {}, restore() {}, beginPath() {}, rect() {}, clip() {}, drawImage() {}, fillRect: (x: number, y: number, a: number, b: number) => void got.push([x, y, a, b, g.fillStyle]) };
  target(g as unknown as CanvasRenderingContext2D);
  w.draw(w.x, typeof w.y === "number" ? w.y : w.y(), age, t, { x: 0, y: 0 });
  return got;
}
const list = () => wornIn(BYGDOY);

describe("he is the exhibition (order 137)", () => {
  test("nothing of his is on the Oseberg ship, hanging, coming off or falling", () => {
    const { x, y, w, h, piece } = OSEBERG;
    const g = { w, h, c: new Array(w * h).fill(null), from: 0, to: w } as unknown as Grid;
    piece(g);
    const ship = (g as unknown as { c: (string | null)[] }).c;
    expect(ship.filter(Boolean).length).toBeGreaterThan(20_000);
    const on: string[] = [];
    for (const one of list())
      for (let age = -1; age < one.ends + 4; age += 1)
        for (const [rx, ry, rw, rh] of drawn(one, age))
          for (let j = ry; j < ry + rh; j++) for (let i = rx; i < rx + rw; i++) if (i >= x && i < x + w && j >= y && j < y + h && ship[(j - y) * w + (i - x)] && on.length < 12) on.push(`${one.name} at ${age}: ${i},${j}`);
    expect(on).toEqual([]);
  });

  test("when each is over, nothing of his is left in what stands there; and something stands there", () => {
    const his = new Set<string>([ENEMY.hotPink, ENEMY.magenta, ENEMY.lime, ENEMY.poison, ENEMY.plum, ENEMY.plumLight, ENEMY.plumDark, ENEMY.purple]);
    for (const w of list()) {
      expect(drawn(w, -1).some((r) => his.has(r[4]) || w.name === "bust of gold foil"), w.name).toBe(true);
      for (const age of [w.ends, PLAIN]) {
        const left = drawn(w, age);
        expect(left.filter((r) => his.has(r[4])), w.name).toEqual([]);
        expect(left.reduce((n, r) => n + r[2] * r[3], 0), w.name).toBeGreaterThan(150);
      }
    }
  });

  test("behind the prow all is told before the shield lies in his way and holds the game", () => {
    const oils = list().find((w) => w.flag === 5)!;
    // (Seventeen steps on the proved route, ten for one who comes faster; his hair is the pink of it.)
    const pink = (age: number) => drawn(oils, age).filter((r) => r[4] === ENEMY.hotPink || r[4] === ENEMY.lime).length;
    expect(pink(0)).toBeGreaterThan(20);
    expect(pink(9)).toBe(0);
  });

  test("the raft has its own sail or his, never both and never none; and without him it is as it always was", () => {
    const flags = newPlay(BYGDOY).flags;
    const at = (t: number, raised: number | null) => {
      Object.assign(view, { reduced: false });
      flagsAt(BYGDOY, { t, him: { x: 1944, y: 290 }, sky: { phase: "day" }, flags: flags.map((f, i) => ({ ...f, raisedAt: i === 3 ? raised : null })) } as unknown as View);
      return bareRaft({ x: RAFT.w, y: 304 });
    };
    expect(at(900, null)).toBe(true);
    expect(at(1010, 1000)).toBe(true);
    expect(at(1200, 1000)).toBe(false);
    // The raft takes its own back when the last of his has gone into the sea, not before.
    const sail = list().find((w) => w.flag === 3)!;
    for (let t = 1000; t < 1200; t++) {
      const bare = at(t, 1000);
      const age = since(3, 1998, 304);
      const cloth = drawn(sail, age, t).some((r) => r[4] === "#f4eee0");
      if (cloth) expect(bare, `step ${t}`).toBe(true);
    }
    view.reduced = true;
    expect(FADE).toBeLessThan(76);
    DRESSED.on = false;
    expect(bareRaft({ x: 1952, y: 304 })).toBe(false);
    DRESSED.on = true;
  });
});
