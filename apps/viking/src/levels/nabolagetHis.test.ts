import { afterEach, describe, expect, test } from "bun:test";
import { target, view } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { agesOver, forget, wornIn } from "../alive/dressed";
import "../alive/wardrobe";
import { toLab, type Rgb } from "../render/fields";
import { INKS, RAMPS, TAKES, eyes, grins, northern, sheet } from "./nabolagetHis";
import { loadLevel } from "./index";
import type { LevelDef } from "./types";

// Order 136 (ADR 0115): the northern lights of Gamle Oslo are Loki's head until the last flag. What holds: each flag lets go of something and nothing
// of his is left after the last; nothing up there is an invader's colour; and while the plough is awake the sky stands still.

const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as Rgb;
/** How far apart two colours are, and how strong one is (CIE76: the order's own measure). */
const apart = (a: string, b: string) => Math.hypot(...toLab(rgb(a)).map((v, i) => v - toLab(rgb(b))[i]));
const chroma = (c: string) => Math.hypot(toLab(rgb(c))[1], toLab(rgb(c))[2]);
/** How many pixels of a sheet are his (pink, lime, a hole, or the cloud it became), and how many the lights' own green and the blue it thins into. */
function count(state: number, q = 0) {
  let [his, green] = [0, 0];
  for (const n of sheet(236, [state, q, 0]).ink) if (n >= 13 && n <= 24) green++; else if (n) his++;
  return { his, green };
}
afterEach(() => {
  forget();
  Object.assign(view, { w: 217, h: 481, camXf: 0, camYf: 0 });
});

describe("the northern lights are his head (order 136)", () => {
  test("each flag lets go of some of him, and after the last nothing of his is left and the green stands over the town", () => {
    const all = Array.from({ length: TAKES.length + 1 }, (_, i) => count(i));
    for (let i = 1; i < all.length; i++) {
      expect(all[i].his, `after flag ${i}`).toBeLessThan(all[i - 1].his);
      expect(all[i].green, `after flag ${i}`).toBeGreaterThan(all[i - 1].green);
    }
    expect(all[0].green).toBe(0);
    expect(all.at(-1)!.his).toBe(0);
  }, 30_000);

  test("the first time from Ekeberg he has no mouth (order 154): nothing but that is another, and it goes at the flag the face goes at", () => {
    const where = (state: number) => {
      const a = sheet(238, [state, 0, 0]);
      grins(false);
      const b = sheet(238, [state, 0, 0]);
      grins(true);
      const rows: number[] = [];
      a.ink.forEach((n, i) => n !== b.ink[i] && rows.push(Math.floor(i / a.w)));
      return { rows, high: a.ink.length / a.w };
    };
    for (const state of [0, 1, 2, 3]) {
      const { rows, high } = where(state);
      // One band of it, under the middle of his shades, and not a small one.
      expect(rows.length, `after ${state}`).toBeGreaterThan(150);
      expect(Math.min(...rows), `after ${state}`).toBeGreaterThan(high / 2);
      expect(Math.max(...rows) - Math.min(...rows), `after ${state}`).toBeLessThan(40);
    }
    for (const state of [4, 5, 6]) expect(where(state).rows, `after ${state}`).toEqual([]);
  }, 30_000);

  test("nothing up there is an invader's colour: his pink and lime up there are 30 and more from theirs, and two thirds as strong at most", () => {
    const theirs = [ENEMY.hotPink, ENEMY.lime, ENEMY.warning, ENEMY.magenta];
    const near = RAMPS.flat().map((c) => Math.min(...theirs.map((e) => apart(c, e))));
    const strong = [RAMPS[0], RAMPS[1]].map((r) => Math.max(...r.map(chroma)));
    console.log(`the nearest to an invader's colour: ${Math.min(...near).toFixed(1)}; the strongest pink ${strong[0].toFixed(0)} of ${chroma(ENEMY.hotPink).toFixed(0)}, lime ${strong[1].toFixed(0)} of ${chroma(ENEMY.lime).toFixed(0)}`);
    expect(Math.min(...near)).toBeGreaterThanOrEqual(30);
    expect(strong[0]).toBeLessThan((chroma(ENEMY.hotPink) * 2) / 3);
    expect(strong[1]).toBeLessThan((chroma(ENEMY.lime) * 2) / 3);
    expect(INKS.length).toBe(30);
  });

  test("while the plough is awake nothing in the sky changes: a part on its way waits, and goes on when it is beaten", () => {
    const def = { id: "nabolaget" } as unknown as LevelDef;
    const at = (t: number, raised: (number | null)[], awake = false) => [...agesOver(def, raised, t, awake)];
    expect(at(1000, [900, null])).toEqual([100, -1]);
    expect(at(1010, [900, 1010])).toEqual([110, 0]);
    expect(at(1040, [900, 1010])).toEqual([140, 30]);
    expect(at(1041, [900, 1010], true)).toEqual([140, 30]);
    expect(at(3000, [900, 1010], true)).toEqual([140, 30]);
    expect(at(3010, [900, 1010])).toEqual([150, 40]);
    // A kept run come back: long since.
    forget();
    expect(at(5, [-999, null])[0]).toBeGreaterThan(Math.max(...TAKES));
  });

  test("the last flag goes up with the fifth's part half way, as after the fight: neither jumps, and in the end he is gone", () => {
    Object.assign(view, { w: 235, h: 508, camXf: 3200, camYf: -32, reduced: false });
    let his = 0;
    const pinks = new Set<string>(RAMPS[0]);
    const g = { globalAlpha: 1, fillStyle: "", fillRect: (_x: number, _y: number, w: number) => void (pinks.has(g.fillStyle) && (his += w * g.globalAlpha)) };
    target(g as unknown as CanvasRenderingContext2D);
    const seen = (t: number, ages: number[]) => ((his = 0), northern.draw(ages, t, false, 0), his);
    const old = [9999, 9999, 9999, 9999];
    // The sky is made in what is left of a frame, by the clock. A clock of its own, a fifth of a millisecond a piece, or the test fails when
    // the machine has other work to do (order 146's review).
    const real = performance.now;
    let clock = 0;
    performance.now = () => (clock += 0.2);
    seen(5000, [...old, 40, -1]);
    for (let i = 0; i < 6000; i++) northern.ahead();
    const all: number[] = [];
    for (let k = 0; k < 330; k += 3) all.push(seen(5003 + k, [...old, 43 + k, k])), northern.ahead(), northern.ahead();
    performance.now = real;
    const steps = all.slice(1).map((v, i) => Math.abs(v - all[i]));
    expect(all[0]).toBeGreaterThan(1000);
    expect(Math.max(...steps)).toBeLessThan(all[0] * 0.2);
    expect(all.at(-1)).toBe(0);
  }, 30_000);

  test("upright he hangs lower on the tower, and beside it: face to face", () => {
    // As he touches the flag up there on the route: the tower from 56 to 120 across, its spire's top at 170 (the camera at 1992, -204).
    Object.assign(view, { w: 235, h: 508, camXf: 1992, camYf: -204 });
    const up = eyes();
    Object.assign(view, { camXf: 52, camYf: -32 });
    expect(up.y).toBeGreaterThan(eyes().y + 8);
    // The bridge of his nose clear of the spire.
    expect(up.x).toBeGreaterThan(120);
  });
});

test("at another hour (a player may ask for one) nothing on the ground has the light of a sky that is not there", async () => {
  const def = await loadLevel("nabolaget");
  const BARS = "#e9e2d2"; // the window's own
  const inks = () => {
    const seen = new Set<string>();
    const g = { globalAlpha: 1, fillStyle: "", save() {}, restore() {}, beginPath() {}, rect() {}, clip() {}, drawImage() {}, fillRect: () => void (g.fillStyle !== BARS && seen.add(g.fillStyle)) };
    target(g as unknown as CanvasRenderingContext2D);
    Object.assign(view, { w: 4000, h: 4001 });
    for (const w of wornIn(def)) if (w.light) w.draw(1000, 1000, -1, 400, { x: 0, y: 0 });
    return seen.size;
  };
  expect(inks()).toBeGreaterThan(0);
  northern.hour(false);
  const by = inks();
  northern.hour(true);
  expect(by).toBe(0);
});
