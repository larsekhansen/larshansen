import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { TILE } from "@larshansen/pixelkit/config";
import { target, view } from "@larshansen/pixelkit/paint";
import { DRESSED, flagsAt, forget, wornIn, type Worn } from "../alive/dressed";
import { WARDROBE } from "../alive/wardrobe";
import { newPlay } from "../game/play";
import { SERPENT_STEPS, type Serpent } from "../game/serpent";
import { fairSky, rides } from "./gamlebyenHis";
import { loadLevel } from "./index";
import type { Boss, LevelDef, View } from "./types";

// The fair in the ruins (order 143, ADR 0122): each ride has the shape of what was there, his lamps burn and do not blink, the sky over the town
// loses a seventh of the fair at each flag and gets nothing back, he comes down in his wheel while the viking crosses the water, and two of the
// coaster's humps are the serpent's.

const UP = { w: 235, h: 508 };
const SIDE = { w: 423, h: 196 };
const was = { ...view };
let def: LevelDef;
let his: Map<string, Worn>;
beforeAll(async () => {
  def = await loadLevel("gamlebyen");
  look({});
  his = new Map(wornIn(def).map((w) => [w.name, w]));
});
afterAll(() => {
  Object.assign(view, was);
  DRESSED.on = true;
  forget();
});
const look = (over: Partial<typeof view>) => Object.assign(view, { ...UP, camX: 0, camY: 0, camXf: 0, camYf: 0, k: 1, dpr: 1, reduced: false }, over);
/** The flags as they are at step `t`, each raised at the step given. */
const flags = (t: number, raised: Record<number, number> = {}) =>
  flagsAt(def, { t, him: { x: 0, y: 0 }, stands: 265, sky: { phase: "night" }, flags: newPlay(def).flags.map((f, i) => ({ ...f, raisedAt: raised[i] !== undefined && raised[i] <= t ? raised[i] : null })) } as unknown as View);

type Fill = { x: number; y: number; w: number; h: number; c: string; a: number };
function fills(draw: () => void): Fill[] {
  const out: Fill[] = [];
  const kept: (number[] | null)[] = [];
  let clip: number[] | null = null;
  const g = {
    fillStyle: "", globalAlpha: 1, beginPath() {}, clip() {}, drawImage() {},
    save: () => void kept.push(clip),
    restore: () => void (clip = kept.pop() ?? null),
    rect: (x: number, y: number, w: number, h: number) => void (clip = clip ? [Math.max(x, clip[0]), Math.max(y, clip[1]), Math.min(x + w, clip[2]), Math.min(y + h, clip[3])] : [x, y, x + w, y + h]),
    fillRect(x: number, y: number, w: number, h: number) {
      const [a, b, c, d] = clip ?? [-1e9, -1e9, 1e9, 1e9];
      const [x0, y0, x1, y1] = [Math.max(x, a), Math.max(y, b), Math.min(x + w, c), Math.min(y + h, d)];
      if (x1 > x0 && y1 > y0) out.push({ x: x0, y: y0, w: x1 - x0, h: y1 - y0, c: g.fillStyle, a: g.globalAlpha });
    }
  };
  target(g as unknown as CanvasRenderingContext2D);
  draw();
  return out;
}
const cells = (f: Fill, each: (x: number, y: number) => void) => { for (let y = Math.round(f.y); y < Math.round(f.y + f.h); y++) for (let x = Math.round(f.x); x < Math.round(f.x + f.w); x++) each(x, y); };
function mask(draw: () => void): Set<number> {
  const s = new Set<number>();
  for (const f of fills(draw)) cells(f, (x, y) => s.add(y * 4096 + x));
  return s;
}
const shared = (a: Set<number>, b: Set<number>) => { let n = 0; for (const v of a) if (b.has(v)) n++; return n / (a.size + b.size - n); };
const lum = (c: string) => { const m = c.startsWith("#") ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : c.match(/[\d.]+/g)!.map(Number); const f = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); };
const alpha = (c: string) => (c.startsWith("rgba") ? Number(c.match(/[\d.]+/g)![3]) : 1);

describe("the fair in the ruins (order 143)", () => {
  test("each ride has the shape of what was there: laid over one another, both ways up", () => {
    const said: string[] = [];
    const bad: string[] = [];
    const least: Record<string, number> = { castle: 0.7, carousel: 0.6, wheel: 0.4, target: 0.85, gallery: 0.6, house: 0.6, hump: 0.4 };
    for (const [way, size] of [["upright", UP], ["side", SIDE]] as const) {
      look(size);
      flags(0);
      const P = rides(WARDROBE);
      const [x, y] = [400, 400];
      const pairs: Record<string, [() => void, () => void]> = {
        castle: [() => P.castle(1).at(x, y, true), () => P.church(0).at(x, y)],
        carousel: [() => P.carousel.at(x, y, true), () => P.mill.at(x, y)],
        wheel: [() => P.wheel(0).at(x, y, true), () => P.tread(0).at(x, y)],
        target: [() => P.target("round").at(x, y, true), () => P.target(2).at(x, y)],
        gallery: [() => P.gallery.at(x, y, true), () => P.rampart.at(x, y)],
        house: [() => P.fun.at(x, y, true), () => P.hall(0).at(x, y)],
        hump: [() => P.hump(2).at(x, y, true), () => P.hump(2).at(x, y)]
      };
      for (const [n, [a, b]] of Object.entries(pairs)) {
        const s = shared(mask(a), mask(b));
        said.push(`${n} ${way}: ${(s * 100).toFixed(0)} %`);
        if (s <= least[n]) bad.push(said[said.length - 1]);
      }
    }
    console.log(`Shared of both shapes: ${said.join(", ")}`);
    expect(bad).toEqual([]);
  });

  test("his lamps burn, they do not run or blink: what does not move is the same at every step", () => {
    look({ camX: 0 });
    flags(0);
    for (const name of ["gate", "gallery"]) {
      const w = his.get(name)!;
      const at = (t: number) => fills(() => w.draw(w.x, 200, -1, t, { x: 0, y: 0 }, 0)).filter((f) => name === "gate" || f.y > 150).map((f) => Object.values(f).join(" "));
      for (const t of [101, 107, 160]) expect(at(t), name).toEqual(at(100));
    }
  });

  test("the sky over the town gives back a seventh of the fair at each flag, and nothing comes back; at the last the stars have it", () => {
    for (const size of [UP, SIDE]) {
      look(size);
      const sky = fairSky(Array.from({ length: 7 }, (_, i) => [newPlay(def).flags[i].x + 4, newPlay(def).flags[i].bottom - 30] as const));
      const glow = (raised: Record<number, number>, t: number) => {
        flags(t, raised);
        // (The fair's own colours have little green in them; the stars' have much.)
        return fills(() => void sky.draw([], t, false, 0)).reduce((n, f) => { const m = f.c.match(/[\d.]+/g)!.map(Number); return n + (m[1] < m[0] * 0.75 ? f.w * f.h * alpha(f.c) * f.a : 0); }, 0);
      };
      let last = Infinity;
      for (let n = 0; n <= 7; n++) {
        const now = glow(Object.fromEntries(Array.from({ length: n }, (_, i) => [i, 100])), 1000);
        expect(now, `after ${n} flags`).toBeLessThan(last);
        last = now;
      }
      expect(last).toBe(0);
      // And while one goes, every step is less than the one before.
      let before = Infinity;
      for (let t = 100; t < 180; t += 20) { const now = glow({ 0: 0, 1: 100 }, t); expect(now).toBeLessThanOrEqual(before); before = now; }
    }
    look({});
  }, 30_000);

  test("he sits at the top until the third flag, comes down past the viking, does not look, and is a great man again as he goes up", () => {
    look({});
    const w = his.get("wheel")!;
    const at = (t: number) => {
      flags(t, { 2: 1000 });
      // Where his own bowl is: nothing else in the fair is painted in its gold.
      const gold = fills(() => w.draw(w.x, w.y as number, -1, t, { x: 0, y: 0 }, 0)).filter((f) => { const m = [1, 3, 5].map((i) => parseInt(f.c.slice(i, i + 2), 16)); return f.h === 1 && f.w > 8 && m[0] > 190 && m[1] > 120 && m[2] < 110; });
      return gold.length ? Math.max(...gold.map((f) => f.y)) : null;
    };
    const top = at(900)!;
    expect(at(400)).toBe(top);
    const low = Math.max(...[1240, 1270, 1300, 1330, 1360].map((t) => at(t)!));
    expect(low - top).toBeGreaterThan(120);
    expect(at(1500)!).toBeLessThan(low - 40);
    // The same step, the same place: nothing is kept of the way there.
    expect(at(1300)).toBe(at(1300));
    forget();
  });

  test("two of the coaster's humps are where the serpent's own will be, to the pixel, and it is they that go on moving", () => {
    look({ camX: 4000, camY: 0 });
    const boss = def.boss as unknown as Boss<Serpent>;
    const draw = (t: number, over: Partial<Serpent>, raised: Record<number, number>) => {
      flags(t, raised);
      const s = { ...boss.create(), ...over } as Serpent;
      return fills(() => def.art.boss!(s, { t, him: { x: 0, y: 0 }, sky: { phase: "night" }, flags: [], boss: s, play: null } as unknown as View));
    };
    const body = (l: Fill[]) => { const s = new Set<number>(); for (const f of l) if (lum(f.c) < 0.16) cells(f, (x, y) => s.add(y * 8192 + x)); return s; };
    for (const t of [5000, 5061, 5122]) {
      const [asleep, awake] = [body(draw(t, {}, { 6: 100 })), body(draw(t, { phase: "ring", since: t - 1, ring: SERPENT_STEPS.ring }, { 6: 100 }))];
      expect(asleep.size).toBeGreaterThan(100);
      let kept = 0;
      for (const v of asleep) if (awake.has(v)) kept++;
      expect(kept / asleep.size, `at ${t}`).toBeGreaterThan(0.97);
    }
    // Lit until the last flag, and never again.
    const lit = (raised: Record<number, number>) => draw(6000, {}, raised).filter((f) => f.c === "#fff3d2").length;
    expect(lit({})).toBeGreaterThan(4);
    expect(lit({ 6: 100 })).toBe(0);
    // As the town is without him, there is nothing in the water before it wakes.
    DRESSED.on = false;
    expect(draw(6000, {}, {}).length).toBe(0);
    DRESSED.on = true;
    forget();
  });

  test("everything of his is gone from the harbour before the serpent's first move", () => {
    look({ camX: 3900 });
    const w = his.get("coaster")!;
    flags(100000);
    expect(fills(() => w.draw(w.x, 208, 131, 5000, { x: 0, y: 0 }, 0)).length).toBe(0);
    expect(w.ends).toBeLessThanOrEqual(130);
    expect(w.x).toBeGreaterThan(236 * TILE);
  });

  test("the wheel, turning, does not flash: no more of it goes a tenth of light there and back over three times a second than a desktop may show (ADR 0098)", () => {
    const B = 240;
    const w = his.get("wheel")!;
    for (const [size, most] of [[SIDE, 1376], [UP, 6996]] as const) {
      look(size);
      const [ox, oy] = [w.x - B / 2, size === UP ? -20 : -60];
      const last = new Float32Array(B * B).fill(0.02);
      const dir = new Int8Array(B * B);
      const hits = new Uint8Array(B * B);
      const memo = new Map<string, number>();
      for (let t = 1200; t < 1260; t++) {
        flags(t, { 2: 1000 });
        const buf = new Float32Array(B * B).fill(0.02);
        for (const f of fills(() => w.draw(w.x, w.y as number, -1, t, { x: 0, y: 0 }, 0))) {
          const v = memo.get(f.c) ?? (memo.set(f.c, lum(f.c)), memo.get(f.c)!);
          const [x0, x1] = [Math.max(0, Math.round(f.x) - ox), Math.min(B, Math.round(f.x + f.w) - ox)];
          for (let j = Math.max(0, Math.round(f.y) - oy); j < Math.min(B, Math.round(f.y + f.h) - oy); j++) if (x1 > x0) buf.fill(v, j * B + x0, j * B + x1);
        }
        for (let k = 0; k < B * B; k++) {
          const d = buf[k] - last[k];
          if (t > 1200 && Math.abs(d) >= 0.1 && Math.min(buf[k], last[k]) < 0.8 && Math.sign(d) !== dir[k]) (dir[k] = Math.sign(d)), hits[k]++;
        }
        last.set(buf);
      }
      const n = hits.reduce((a, h) => a + (h > 7 ? 1 : 0), 0);
      expect(n, `${size.w} wide: ${n}`).toBeLessThan(most);
    }
    look({});
    forget();
  });

  // Each is written straight into a canvas's memory (`canvasOf`), which takes a colour one way only.
  test("every colour of a picture is a plain #rrggbb", () => {
    for (const box of [UP, SIDE]) {
      look(box);
      const P = rides(WARDROBE);
      const all = [P.lamps, P.gate(0, true), P.gate(1, false), P.helmet, P.glasses, P.stave, P.castle(1), P.church(2), P.carousel, P.deck, P.old(3), P.horse(0, 8, 0, true, false), P.horse(1, 4, 1, false, false), P.mill, P.millFloor, P.stones, P.legs, P.wheel(0), P.tread(0), P.gondola(0), P.yoke, P.bowl, P.bust("bites"), P.whole("sits"), P.jib, P.tower, P.block(true), P.mason(false), P.gallery, P.duck(true, 0), P.target("round"), P.target(3), P.rampart, P.fun, P.pupil, P.ball(1, false), P.ball(1, true), P.hall(3), P.spinner(true), P.hump(0), P.car, P.head(0), P.town, P.shutter(1), P.grazing(0), P.child, P.balloon];
      const odd = new Set<string>();
      for (const p of all) for (const on of [true, false]) for (const c of p.pixels(on).c) if (c && !/^#[0-9a-f]{6}$/.test(c)) odd.add(c);
      expect([...odd]).toEqual([]);
    }
  });
});
