import { afterAll, beforeAll, expect, test } from "bun:test";
import { R, ctx, target, view } from "@larshansen/pixelkit/paint";
import { drawnOn, watch } from "./drawnon";

// A canvas that knows where it has been drawn on (order 145). The pictures are held in a browser (`tools/review/o145`); here, that a box is never
// smaller than what was drawn, whichever way it is drawn and however the canvas is turned, and that a wipe takes all of it.

type M = { a: number; b: number; c: number; d: number; e: number; f: number };
/** As much of a canvas's context as is asked: its turning, and what was wiped. */
class Page {
  canvas = { width: 300, height: 100 };
  m: M = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
  kept: [M, string][] = [];
  wiped: number[][] = [];
  getTransform() {
    return { ...this.m };
  }
  setTransform(...a: [M] | number[]) {
    this.m = typeof a[0] === "object" ? { ...a[0] } : { a: a[0], b: a[1] as number, c: a[2] as number, d: a[3] as number, e: a[4] as number, f: a[5] as number };
  }
  resetTransform() {
    this.m = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
  }
  transform() {}
  rotate() {
    this.m = { ...this.m, b: 0.5, c: -0.5 };
  }
  translate(x: number, y: number) {
    this.m = { ...this.m, e: this.m.e + this.m.a * x, f: this.m.f + this.m.d * y };
  }
  scale(x: number, y: number) {
    this.m = { ...this.m, a: this.m.a * x, d: this.m.d * y };
  }
  save() {
    this.kept.push([{ ...this.m }, this.globalCompositeOperation]);
  }
  restore() {
    [this.m, this.globalCompositeOperation] = this.kept.pop()!;
  }
  fillStyle: unknown = "red";
  globalCompositeOperation = "source-over";
  filled: [string, ...number[]][] = [];
  fillRect(...a: number[]) {
    this.filled.push([this.globalCompositeOperation, ...a]);
  }
  drawImage() {}
  clearRect(...a: number[]) {
    this.wiped.push(a);
  }
  fill() {}
  stroke() {}
  fillText() {}
  strokeText() {}
  strokeRect() {}
  putImageData() {}
}
const G = globalThis as unknown as { CanvasRenderingContext2D?: unknown };
const was = G.CanvasRenderingContext2D;
beforeAll(() => void (G.CanvasRenderingContext2D = Page));
const onto = ctx();
afterAll(() => (target(onto), void (G.CanvasRenderingContext2D = was)));
const page = () => {
  const p = new Page();
  const g = p as unknown as CanvasRenderingContext2D;
  watch(g);
  g.clearRect(0, 0, 300, 100);
  return { p, g, box: () => Object.values(drawnOn(g) ?? {}) };
};
const picture = { width: 10, height: 20 } as HTMLCanvasElement;

test("nothing drawn: nothing to haze", () => {
  const { p, g, box } = page();
  expect(box()).toEqual([]);
  g.clearRect(10, 0, 300, 100);
  expect(box()).toEqual([]);
  expect(p.wiped).toEqual([[0, 0, 300, 100], [10, 0, 300, 100]]);
});

test("each way of drawing is seen, turned as the canvas is, until it is wiped whole", () => {
  const { p, g, box } = page();
  g.fillRect(30, 40, 5, 6);
  expect(box()).toEqual([30, 40, 35, 46]);
  g.drawImage(picture, 20.5, 40);
  expect(box()).toEqual([20, 40, 35, 60]);
  g.drawImage(picture, 100, 10, 4, 4);
  expect(box()).toEqual([20, 10, 104, 60]);
  g.drawImage(picture, 0, 0, 5, 5, 110, 70, 5, 5);
  expect(box()).toEqual([20, 10, 115, 75]);
  g.save();
  g.translate(150, 0);
  g.scale(-2, 1);
  g.fillRect(0, 80, 10, 5);
  g.restore();
  expect(box()).toEqual([20, 10, 150, 85]);
  g.fillRect(0, 0, 1, 1);
  expect(box()).toEqual([0, 0, 150, 85]);
  g.setTransform(3, 0, 0, 3, 0, 0);
  g.clearRect(0, 0, 300 / 3, 100 / 3);
  expect(p.wiped.at(-1)).toEqual([0, 0, 100, 100 / 3]);
  expect(g.getTransform().a).toBe(3);
  expect(box()).toEqual([]);
  // Off the canvas is nowhere, also when something else is on it.
  g.fillRect(-50, 0, 20, 20);
  expect(box()).toEqual([]);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillRect(90, 90, 5, 5);
  g.fillRect(0, -30, 10, 20);
  g.fillRect(300, 0, 10, 10);
  expect(box()).toEqual([90, 90, 95, 95]);
});

test("what has no plain box counts as all of it", () => {
  for (const draw of [(g: CanvasRenderingContext2D) => g.stroke(), (g: CanvasRenderingContext2D) => g.fill(), (g: CanvasRenderingContext2D) => g.fillText("a", 1, 1), (g: CanvasRenderingContext2D) => (g.rotate(1), g.fillRect(1, 1, 1, 1))]) {
    const { g, box } = page();
    draw(g);
    expect(box()).toEqual([0, 0, 300, 100]);
  }
});

test("what falls wholly beside the canvas is not drawn, however it is turned, and what touches its edge is", () => {
  const { p, g } = page();
  const drawn = (x: number, w = 5) => {
    p.filled = [];
    g.fillRect(x, 0, w, 5);
    target(g);
    R(x, 0, w, 5, "blue");
    return p.filled.length / 2;
  };
  view.camX = view.camY = 0;
  g.setTransform(2, 0, 0, 2, 100, 0);
  expect([drawn(-55), drawn(-54), drawn(100), drawn(99)]).toEqual([0, 1, 0, 1]);
  // Mirrored, the other way round.
  g.setTransform(-1, 0, 0, 1, 300, 0);
  expect([drawn(290), drawn(300), drawn(-5)]).toEqual([1, 0, 0]);
  // Aslant, and in a way of laying that takes away what is beside it, nobody can say.
  g.rotate(1);
  expect(drawn(900)).toBe(1);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "destination-in";
  expect(drawn(900)).toBe(1);
  // One nobody watches is drawn on as ever.
  const other = new Page();
  target(other as unknown as CanvasRenderingContext2D);
  R(900, 0, 1, 1, "blue");
  expect([other.fillStyle, other.filled]).toEqual(["blue", [["source-over", 900, 0, 1, 1]]]);
});
