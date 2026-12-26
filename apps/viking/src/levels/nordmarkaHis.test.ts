import { afterAll, describe, expect, test } from "bun:test";
import { TILE } from "@larshansen/pixelkit/config";
import { target, view } from "@larshansen/pixelkit/paint";
import { PLAIN, flagsAt, forget, nightWorn, since, wornIn } from "../alive/dressed";
import "../alive/wardrobe";
import { newPlay } from "../game/play";
import { NORDMARKA, MARKS_ON_TRUNKS } from "./nordmarka";
import { hisNight, own } from "./nordmarkaHis";
import type { View } from "./types";

// Order 137 (ADR 0116): what is drawn in the dark for its own sake lights nothing he needs. Loki's night-lights and the dark's own light lie over the
// wood's dark, so a lamp beside a coin would show him the coin. Here every pixel of them, his and coming off and what comes back, is laid against
// everything he looks for: enemies with their glow, coins, ledges and edges, the blue marks, the benches, the boards, the hut's own window.

const G = 288;
type Box = { x0: number; y0: number; x1: number; y1: number; what: string };
type Rect = { x: number; y: number; w: number; h: number; c: string };
const p = newPlay(NORDMARKA);
const map = p.map;

const boxes: Box[] = [];
const keep = (what: string, x: number, y: number, w: number, h: number, by: number) => void boxes.push({ x0: x - by, y0: y - by, x1: x + w + by, y1: y + h + by, what });
for (const e of p.enemies) {
  const d = e.def as { look?: string; range?: number; rise?: number };
  const [range, rise] = [(d.range ?? 0) * TILE, d.rise ?? 0];
  // Its own glow reaches ten pixels round it (`overDark`).
  keep(`the ${d.look}`, e.x - e.w / 2 - range, e.y - e.h - rise, e.w + range * 2, e.h + rise * 2, 10);
}
p.skilling.forEach((c) => keep(`the coin at ${c.box.x}`, c.box.x, c.box.y, c.box.w, c.box.h, 2));
for (const m of MARKS_ON_TRUNKS) keep(`the mark at ${m.x}`, m.x, m.y, 3, 5, 6);
for (const f of p.flags) keep(`the flag's mark at ${f.x}`, f.x - 2, f.bottom - 26, 8, 8, 4);
for (const b of p.benches) keep(`the bench at ${b.x}`, b.x - 8, b.bottom - 12, 16, 12, 2);
keep("the hut's own window", 2034, 231, 10, 9, 6);
for (const [x, y] of [[320, 258], [2096, 258], [3040, 258]]) keep(`the board at ${x}`, x - 28, y, 56, 11, 1);
for (let r = 1; r < map.rows; r++)
  for (let c = 0; c < map.width / TILE; c++) {
    if (map.isOneWay(c, r)) keep(`the ledge at ${c * TILE},${r * TILE}`, c * TILE, r * TILE, TILE, 4, 1);
    else if (map.isSolid(c, r) && !map.isSolid(c, r - 1)) keep(`the ground at ${c * TILE},${r * TILE}`, c * TILE, r * TILE, TILE, 3, 0);
  }

/** Every pixel's row of what is drawn, in the world, see-through or not. */
function recorder() {
  const got: Rect[] = [];
  const st: number[] = [];
  const g = {
    globalAlpha: 1, fillStyle: "", strokeStyle: "", lineWidth: 1, globalCompositeOperation: "source-over",
    save: () => void st.push(g.globalAlpha), restore: () => void (g.globalAlpha = st.pop()!),
    beginPath() {}, arc() {}, clip() {}, rect() {}, stroke() {}, drawImage() {},
    fillRect(x: number, y: number, w: number, h: number) {
      const a = /rgba\(.*,\s*([\d.]+)\)/.exec(String(g.fillStyle));
      if (g.globalAlpha * (a ? Number(a[1]) : 1) >= 0.03) got.push({ x: x + view.camX, y: y + view.camY, w, h, c: g.fillStyle });
    }
  };
  target(g as unknown as CanvasRenderingContext2D);
  return Object.assign(got, { g: g as unknown as CanvasRenderingContext2D });
}
// (The view as it was: who comes after in the same run measures with it.)
const was = { ...view };
afterAll(() => void Object.assign(view, was));
/** The whole level in one picture; `tall`: as on an upright screen, where some of it stands otherwise. */
const wide = (tall = false) => Object.assign(view, { w: 5000, h: tall ? 6000 : 2000, camX: 0, camY: 0, camXf: 0, camYf: 0, k: 1, dpr: 1, reduced: false });
/** What the rects of `who` lie on that he looks for. */
function touched(who: string, rects: readonly Rect[], into: Map<string, number>) {
  for (const r of rects)
    for (const b of boxes)
      if (r.x < b.x1 && r.x + r.w > b.x0 && r.y < b.y1 && r.y + r.h > b.y0) into.set(`${who}: ${b.what}`, (into.get(`${who}: ${b.what}`) ?? 0) + 1);
}

describe("he is afraid of the dark (order 137)", () => {
  test("none of his night-lights lies on an enemy or its glow, a coin, an edge, a mark, a bench, a board or the hut's own window, his or going out", () => {
    const on = new Map<string, number>();
    const drawn: string[] = [];
    for (const tall of [true, false]) for (const w of wornIn(NORDMARKA)) {
      wide(tall);
      let n = 0;
      for (const age of [-1, -1, -1, -1, ...Array.from({ length: Math.ceil(w.ends / 4) }, (_, i) => i * 4), PLAIN]) {
        const got = recorder();
        w.draw(w.x, G, age, 1000 + n * 37, { x: 0, y: 0 });
        n += got.length ? 1 : 0;
        touched(w.name, got, on);
      }
      drawn.push(`${w.name}: ${n}`);
    }
    console.log(drawn.join("\n"));
    expect(Object.fromEntries(on)).toEqual({});
  });

  test("nor does the dark's own light when all of it has come back", () => {
    wide();
    const on = new Map<string, number>();
    const v = { t: 0, him: { x: 0, y: 0 }, sky: { phase: "twilight" }, troll: null, flags: p.flags.map((f) => ({ ...f, raisedAt: -2000 })) } as unknown as View;
    for (let t = 0; t < 4000; t += 61) {
      flagsAt(NORDMARKA, Object.assign(v, { t }));
      const got = recorder();
      hisNight(NORDMARKA, v, G, 1, false);
      touched("the dark's own", got, on);
    }
    forget();
    expect(Object.fromEntries(on)).toEqual({});
  });

  /** What is drawn over the wood's dark at step `t` with him at `x` and the first `n` flags up, the last of them at step 1000: his lamps, and all of it. */
  function night(t: number, x: number, n: number, troll: { phase: string } | null = null) {
    const v = { t, him: { x, y: 200 }, sky: { phase: "twilight" }, troll, flags: p.flags.map((f, i) => ({ ...f, raisedAt: i < n - 1 ? -2000 : i === n - 1 ? 1000 : null })) } as unknown as View;
    flagsAt(NORDMARKA, v);
    const his = recorder();
    nightWorn(NORDMARKA, t);
    const all = recorder();
    hisNight(NORDMARKA, v, G, 1, false);
    return { his, all };
  }

  test("at each flag they go out, then it is quite dark for a moment, and then the dark's own light comes", () => {
    const said: string[] = [];
    const moments: number[] = [];
    // (Only one who runs from the last flag makes it come sooner; the others are as long for everybody.)
    for (const [i, speed] of [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [5, 1.75]] as const) {
      forget();
      const f = p.flags[i];
      const list = wornIn(NORDMARKA).filter((w) => w.flag === i && !w.way);
      let [out, first, all] = [0, 0, 0];
      for (let age = 0; age < 240 && !all; age += 2) {
        // The clock alone: nothing is in view.
        Object.assign(view, { w: 1, camX: -9000 });
        night(1000 + age, f.x - 12 + age * speed, i + 1);
        wide();
        const k = own(i, f.x, G - 60);
        if (k > 0.02 && !first) first = age;
        if (k >= 1) all = age;
        if (first) continue;
        for (const w of list) {
          const count = (at: number) => {
            const got = recorder();
            w.draw(w.x, G, at, 1000 + age, { x: 0, y: 0 });
            // (The candle's smoke is no light.)
            return got.filter((r) => r.c !== "#b9b4d8").length;
          };
          if (count(since(i, w.x, G - 30)) > count(PLAIN)) out = age;
        }
      }
      said.push(`flag ${i + 1}${speed ? ", for one who runs" : ""}: his last light at step ${out}, the dark's own from ${first}, all of it at ${all}`);
      moments.push(first - out);
    }
    console.log(said.join("\n"));
    expect(Math.min(...moments)).toBeGreaterThanOrEqual(8);
  });

  test("while the troll is awake nothing of it changes, and for one who runs all of it has come when it wakes (order 137)", () => {
    forget();
    // What a screen on its side shows of it: he is where the troll wakes, two thirds across.
    Object.assign(view, { w: 481, h: 400, camX: 2900, camY: 0, camXf: 2900, camYf: 0, reduced: false });
    // He touches the last flag twelve pixels before it and runs: 56 steps later he is where the troll wakes.
    for (let age = 0; age < 56; age++) night(1000 + age, 3068 + age * 1.8, 6, { phase: "asleep" });
    const at = night(1056, 3169, 6, { phase: "waking" });
    expect(at.his.length, "none of his lamps is left").toBe(night(9000, 3169, 6, { phase: "asleep" }).his.length);
    forget();
    for (let age = 0; age < 56; age++) night(1000 + age, 3068 + age * 1.8, 6, { phase: "asleep" });
    const woke = night(1056, 3169, 6, { phase: "waking" }).all;
    expect(woke.length).toBeGreaterThan(200);
    for (const [t, phase] of [[1200, "walk"], [1900, "stuck"], [4000, "hit"]] as const) expect(night(t, 3300, 6, { phase }).all, `${phase} at ${t}`).toEqual(woke);
  });
});
