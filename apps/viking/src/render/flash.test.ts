import { afterAll, describe, expect, test } from "bun:test";
import { ctx, drawLights, lights, target, view } from "@larshansen/pixelkit/paint";
import { drawTimed } from "@larshansen/pixelkit/timed";
import { flagsAt, forget, overheadOf, wornIn } from "../alive/dressed";
import { WARDROBE } from "../alive/wardrobe";
import { LOKI_STEPS, type Loki } from "../game/loki";
import { newPlay, type Play } from "../game/play";
import { PLOUGH_STEPS } from "../game/plough";
import { SHIELD_RULES } from "../game/shield";
import { ORDER, loadLevel } from "../levels/index";
import { HIS_PLACES, RIDE, speedAt, trackY } from "../levels/korketrekkeren";
import { hisSnow } from "../levels/korketrekkerenHis";
import { TAKES } from "../levels/nabolagetHis";
import type { Boss, LevelDef, View } from "../levels/types";
import { skyOf } from "./fields";
import { hazardEdge } from "./stand";
import "./feel";

// Flashes (order 118, ADR 0098; G96, X1.5-1): WCAG 2.3.1's general flash and red flash thresholds, measured on what the game draws,
// art pixel by art pixel, a step at a time for two seconds. A flash is a pair of opposing changes in relative luminance of a tenth or
// more where the darker is under 0.8 (a red flash: to or from a saturated red, R / (R + G + B) at least 0.8, its (R - G - B) x 320
// changing by more than 20). What flashes more than three times in any one second may cover no more than a quarter of a ten-degree
// field of view: WCAG's 341 x 256 CSS px at desktop size (21,824 CSS px), and on a phone held at 30 cm, about 320 x 240 CSS px
// (19,200). An art pixel is 1.66 CSS px on an upright iPhone, 2.0 on its side and 4.0 at 1280 x 800 (`viewFor`). Each thing is drawn
// alone, and what blinks on a level is counted as if all of it blinked together, which only makes it larger. With reduced motion
// nothing here flashes at all. The table: `apps/viking/tools/review/o118/before.md`.

/** CSS px a side of an art pixel, and a quarter of a ten-degree field in CSS px, at each of the three sizes. */
const SIZES = [
  { name: "an iPhone upright", css: 390 / 235, field: [320, 240] },
  { name: "an iPhone on its side", css: 844 / 423, field: [320, 240] },
  { name: "a desktop, 1280 x 800", css: 1280 / 321, field: [341, 256] }
];
const SECOND = 60;

type RGB = [number, number, number];
const parse = (s: string): RGB | null => {
  if (s.startsWith("#") && s.length === 7) return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)) as RGB;
  const m = s.match(/^rgba?\(([^)]+)\)$/);
  return m ? (m[1].split(",").map(Number).slice(0, 3) as RGB) : null;
};
const alphaOf = (s: string) => Number(s.match(/^rgba\([^,]+,[^,]+,[^,]+,([^)]+)\)$/)?.[1] ?? 1);

/** Every art pixel a drawing paints in a box, its colour composed over what was there (black under all). */
function painted(draw: () => void, box: { x0: number; y0: number; x1: number; y1: number }): Map<number, RGB> {
  const px = new Map<number, RGB>();
  const W = box.x1 - box.x0;
  const rec = {
    fillStyle: "" as unknown,
    globalAlpha: 1,
    globalCompositeOperation: "source-over",
    fillRect(x: number, y: number, w: number, h: number) {
      const c = typeof rec.fillStyle === "string" ? parse(rec.fillStyle) : null;
      if (!c) return;
      const a = rec.globalAlpha * alphaOf(rec.fillStyle as string);
      const add = rec.globalCompositeOperation === "lighter";
      for (let j = Math.max(box.y0, Math.round(y)); j < Math.min(box.y1, Math.round(y + h)); j++)
        for (let i = Math.max(box.x0, Math.round(x)); i < Math.min(box.x1, Math.round(x + w)); i++) {
          const k = (j - box.y0) * W + (i - box.x0);
          const was = px.get(k) ?? [0, 0, 0];
          px.set(k, was.map((v, n) => Math.min(255, add ? v + c[n] * a : v + (c[n] - v) * a)) as RGB);
        }
    }
  };
  const any = new Proxy(rec, { get: (t, k) => (k in t ? t[k as keyof typeof t] : () => undefined), set: (t, k, v) => ((t as Record<string | symbol, unknown>)[k] = v, true) });
  target(any as unknown as CanvasRenderingContext2D);
  draw();
  return px;
}

const lum = ([r, g, b]: RGB) => {
  const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const saturatedRed = ([r, g, b]: RGB) => r + g + b > 0 && r / (r + g + b) >= 0.8;

/** Frames of a drawing, a step apart: for each pixel, the steps it changed by a flash's half (general, and to or from a saturated red). */
export function transitions(frames: Map<number, RGB>[]): { general: Map<number, number[]>; red: Map<number, number[]> } {
  const keys = new Set(frames.flatMap((f) => [...f.keys()]));
  const general = new Map<number, number[]>();
  const red = new Map<number, number[]>();
  for (const k of keys) {
    const seq = frames.map((f) => f.get(k) ?? ([0, 0, 0] as RGB));
    const gen: number[] = [];
    const rd: number[] = [];
    let lastGen = 0;
    let lastRed = 0;
    for (let i = 1; i < seq.length; i++) {
      const [a, b] = [lum(seq[i - 1]), lum(seq[i])];
      const dir = Math.sign(b - a);
      // A change of a tenth in luminance with the darker under 0.8, opposite to the last one counted.
      if (Math.abs(b - a) >= 0.1 && Math.min(a, b) < 0.8 && dir !== lastGen) (gen.push(i), (lastGen = dir));
      const [p, q] = [seq[i - 1], seq[i]];
      const d = q[0] - q[1] - q[2] - (p[0] - p[1] - p[2]);
      if ((saturatedRed(p) || saturatedRed(q)) && Math.abs(d) * (320 / 255) > 20 && Math.sign(d) !== lastRed) (rd.push(i), (lastRed = Math.sign(d)));
    }
    if (gen.length > 1) general.set(k, gen);
    if (rd.length > 1) red.set(k, rd);
  }
  return { general, red };
}

/** Flashes in a second from `from`: half the changes in it, whole. */
const inSecond = (at: number[], from: number) => Math.floor(at.filter((i) => i >= from && i < from + SECOND).length / 2);

/**
 * The most art pixels flashing more than three times in the same second inside any window `fw` x `fh` (a ten-degree field at a size,
 * in art pixels), over every second the frames hold (begun every third step); and the most flashes any pixel makes in a second. The
 * pixels are counted in cells of four by four and the window rounded up to whole cells, which can only count more.
 */
function worst(m: Map<number, number[]>, W: number, H: number, steps: number, fw: number, fh: number) {
  const starts: number[] = [];
  for (let s = 0; s <= Math.max(0, steps - SECOND); s += 3) starts.push(s);
  let most = 0;
  for (const at of m.values()) for (const s of starts) most = Math.max(most, inSecond(at, s));
  if (most <= 3) return { area: 0, most };
  const C = 4;
  const [cw, ch] = [Math.ceil(W / C), Math.ceil(H / C)];
  const [ww, wh] = [Math.ceil(fw / C) + 1, Math.ceil(fh / C) + 1];
  let area = 0;
  for (const s of starts) {
    const sum = new Int32Array((cw + 1) * (ch + 1));
    let any = false;
    for (const [k, at] of m) if (inSecond(at, s) > 3) ((sum[(Math.floor(Math.floor(k / W) / C) + 1) * (cw + 1) + Math.floor((k % W) / C) + 1] += 1), (any = true));
    if (!any) continue;
    for (let y = 1; y <= ch; y++) for (let x = 1; x <= cw; x++) sum[y * (cw + 1) + x] += sum[(y - 1) * (cw + 1) + x] + sum[y * (cw + 1) + x - 1] - sum[(y - 1) * (cw + 1) + x - 1];
    const at = (x: number, y: number) => sum[Math.min(ch, y) * (cw + 1) + Math.min(cw, x)];
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) area = Math.max(area, at(x + ww, y + wh) - at(x, y + wh) - at(x + ww, y) + at(x, y));
  }
  return { area, most };
}

type Box = { x0: number; y0: number; x1: number; y1: number };
/** For each size, the most art pixels flashing more than three times a second in a ten-degree field there, general and red. */
function measure(draw: (t: number) => void, box: Box, t0: number, steps = 2 * SECOND) {
  const frames: Map<number, RGB>[] = [];
  for (let t = t0; t < t0 + steps; t++) frames.push(painted(() => draw(t), box));
  const { general, red } = transitions(frames);
  const [W, H] = [box.x1 - box.x0, box.y1 - box.y0];
  return SIZES.map((z) => {
    const [fw, fh] = [Math.round(z.field[0] / z.css), Math.round(z.field[1] / z.css)];
    const g = worst(general, W, H, steps, fw, fh);
    const r = worst(red, W, H, steps, fw, fh);
    return { size: z.name, area: g.area, redArea: r.area, most: g.most, mostRed: r.most, quarter: Math.floor((fw * fh) / 4) };
  });
}

const optsFor = (def: LevelDef) => ({ pole: ORDER.indexOf(def.id) > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: def.rune > 10 });
const viewOf = (def: LevelDef, p: Play, t: number, phase: "day" | "night"): View =>
  ({ sky: skyOf(def, phase), t, alpha: 1, doors: new Map(), now: new Date(2026, 11, 15, phase === "day" ? 12 : 22), him: { x: p.body.x + 5, y: p.body.y + 7 }, flourish: null, facing: 1, troll: null, flags: [], enemies: p.enemies, boss: p.boss?.state ?? null, cleared: [], runeAt: null, grounds: p.grounds?.state ?? null }) as unknown as View;

const saved = { ...view };
afterAll(() => void Object.assign(view, saved));

type Measured = ReturnType<typeof measure>;
/** Each thing that blinks, drawn as the page draws it with motion and with reduced motion, held to the limit at every size. */
async function row(name: string, run: () => Measured) {
  Object.assign(view, { camX: 0, camY: 0, camXf: 0, camYf: 0, w: 8192, h: 2048 });
  view.reduced = false;
  const got = run();
  view.reduced = true;
  const still = run();
  view.reduced = false;
  if (process.env.FLASH_TABLE) console.log("FLASH", name, JSON.stringify(got.map((g) => [g.area, g.redArea, g.most, g.mostRed, g.quarter])), "still", Math.max(...still.map((g) => g.most + g.mostRed)));
  for (const g of got) expect({ name, ...g, under: g.area <= g.quarter && g.redArea <= g.quarter }).toEqual({ name, ...g, under: true });
  // With reduced motion nothing blinks: no pixel changes and changes back more than once a second (a ledge gone and back within a
  // second is the rule's own beat, at most once a second; a blink is twice or more).
  expect({ name, stillFlashes: Math.max(...still.map((g) => Math.max(g.most, g.mostRed))) <= 1 }).toEqual({ name, stillFlashes: true });
}

describe("nothing flashes more than three times a second over more than a quarter of a ten-degree field (WCAG 2.3.1), at three sizes", () => {
  /** Every one of a level's things on a beat drawn together where they are, through the longest of their beats and a second more. */
  const together = <T,>(things: T[], at: (x: T) => Box, draw: (x: T, t: number) => void, period: number) => {
    const boxes = things.map(at);
    const box = { x0: Math.min(...boxes.map((b) => b.x0)), y0: Math.min(...boxes.map((b) => b.y0)), x1: Math.max(...boxes.map((b) => b.x1)), y1: Math.max(...boxes.map((b) => b.y1)) };
    return measure((t) => things.forEach((x) => draw(x, t)), box, 600, period + SECOND);
  };
  test("ledges on a beat through their warning, every level's together where they are", async () => {
    for (const id of [...ORDER, "encore"]) {
      const def = await loadLevel(id);
      if (!def.timed.length) continue;
      const period = (l: (typeof def.timed)[0]) => l.on + l.warn + l.off;
      await row(`${id}: its ledges on a beat`, () =>
        together(def.timed, (l) => ({ x0: l.x - 4, y0: l.y - 4, x1: l.x + l.w + 4, y1: l.y + 12 }), (l, t) => drawTimed(l, t, false), Math.max(...def.timed.map(period)))
      );
    }
  }, 300_000);

  test("hazards through their warning (the warning red's edge), every level's together where they are", async () => {
    for (const id of [...ORDER, "encore"]) {
      const def = await loadLevel(id);
      const hazards = (def.hazards ?? []).filter((h) => h.beat);
      if (!hazards.length) continue;
      const period = (h: (typeof hazards)[0]) => h.beat!.rest + h.beat!.warn + h.beat!.live;
      await row(`${id}: its hazards on a beat`, () =>
        together(hazards, (h) => ({ x0: h.x - 2, y0: h.y - 2, x1: h.x + h.w + 2, y1: h.y + 3 }), (h, t) => hazardEdge(h, t), Math.max(...hazards.map(period)))
      );
    }
  }, 300_000);

  /** A boss drawn alone in a phase, its age in it from `age`, two seconds of it, at night with its lights. */
  async function bossRow(name: string, id: string, set: Record<string, unknown>, age: number, box: (s: { x: number; def: { floor: number } }) => [number, number, number, number]) {
    const def = await loadLevel(id);
    const p = newPlay(def, optsFor(def));
    const boss = def.boss as Boss<{ x: number; since: number; def: { floor: number } }>;
    const s = Object.assign(boss.create(), set, { since: 1000 });
    const [x0, y0, x1, y1] = box(s);
    await row(name, () =>
      measure(
        (t) => {
          lights.length = 0;
          def.art.boss?.(s, viewOf(def, p, t, "night"));
          drawLights();
        },
        { x0, y0, x1, y1 },
        1000 + age
      )
    );
  }
  test("the plough revving (its beacons), and about to drive again (order 118)", async () => {
    const box = (s: { x: number; def: { floor: number } }) => [Math.round(s.x) - 60, s.def.floor - 80, Math.round(s.x) + 60, s.def.floor + 4] as [number, number, number, number];
    await bossRow("the plough revving", "nabolaget", { phase: "windup", x: 2600, dir: -1 }, 0, box);
    await bossRow("the plough stuck, about to drive again", "nabolaget", { phase: "stuck", x: 2600, dir: -1 }, PLOUGH_STEPS.stuck - 60, box);
  }, 120_000);
  test("Loki revving (his beacons), posing to the end of his pose (order 118), and his show", async () => {
    const box = (s: { x: number; def: { floor: number } }) => [Math.round(s.x) - 50, s.def.floor - 70, Math.round(s.x) + 50, s.def.floor + 4] as [number, number, number, number];
    const def = await loadLevel("encore");
    const mid = (s: { def: { x0: number; x1: number } }) => (s.def.x0 + s.def.x1) / 2;
    const at = mid((def.boss as Boss<Loki>).create());
    await bossRow("Loki revving", "encore", { phase: "rev", x: at, attack: "charge", round: 1 }, 0, box);
    await bossRow("Loki posing, to the end of it", "encore", { phase: "pose", x: at, round: 1 }, LOKI_STEPS.pose - 2 * SECOND, box);
  }, 120_000);
});

/**
 * His things coming off the city (orders 129 and 131), each alone where it stands over a pale sky, from half a second before its flag to its end, the
 * camera still. The same count as above, kept as the steps are drawn: a piece is up to 360 art pixels wide and takes three seconds and more.
 */
describe("what comes off at a flag flashes no more than that either (order 131)", () => {
  const B = 360;
  const seen = new Map<string, number>();
  const lumOf = (c: string) => seen.get(c) ?? (seen.set(c, lum(parse(c) ?? [0, 0, 0])), seen.get(c)!);
  type Rect = [number, number, number, number];
  function areas(w: ReturnType<typeof wornIn>[number]): { area: number[]; drew: number } {
    const top = typeof w.y === "function" ? w.y() : w.y;
    const [ox, oy] = [w.x - B / 2, top - B + 60];
    let clip: Rect = [0, 0, B, B];
    const kept: Rect[] = [];
    const buf = new Float32Array(B * B).fill(0.55);
    // The box drawn in, in this step and in the last: nothing else can have changed.
    const none: Rect = [B, B, 0, 0];
    let box = none;
    let was = none;
    let drew = 0;
    const cut = (x: number, y: number, ww: number, h: number): Rect => [Math.max(clip[0], Math.round(x) - ox), Math.max(clip[1], Math.round(y) - oy), Math.min(clip[2], Math.round(x + ww) - ox), Math.min(clip[3], Math.round(y + h) - oy)];
    const rec = {
      fillStyle: "" as unknown,
      save: () => void kept.push(clip),
      restore: () => void (clip = kept.pop() ?? clip),
      rect: (x: number, y: number, ww: number, h: number) => void (clip = cut(x, y, ww, h)),
      fillRect(x: number, y: number, ww: number, h: number) {
        const v = lumOf(String(rec.fillStyle));
        const [x0, y0, x1, y1] = cut(x, y, ww, h);
        if (x1 <= x0 || y1 <= y0) return;
        box = [Math.min(box[0], x0), Math.min(box[1], y0), Math.max(box[2], x1), Math.max(box[3], y1)];
        for (let j = y0; j < y1; j++) buf.fill(v, j * B + x0, j * B + x1);
      }
    };
    target(new Proxy(rec, { get: (o, k) => (k in o ? o[k as keyof typeof o] : () => undefined), set: (o, k, v) => ((o as Record<string | symbol, unknown>)[k] = v, true) }) as unknown as CanvasRenderingContext2D);
    const last = new Float32Array(B * B).fill(0.55);
    const dir = new Int8Array(B * B);
    const hits = new Map<number, number[]>();
    for (let age = -30; age < Math.min(200, w.ends); age++) {
      for (let j = was[1]; j < was[3]; j++) buf.fill(0.55, j * B + was[0], j * B + was[2]);
      box = none;
      w.draw(w.x, top, age < 0 ? -1 : age, 400 + age, { x: 0, y: 0 }, age < 0 && age > -20 ? -age : 0);
      const [ax, ay, bx, by] = [Math.min(box[0], was[0]), Math.min(box[1], was[1]), Math.max(box[2], was[2]), Math.max(box[3], was[3])];
      was = box;
      if (box !== none) drew++;
      for (let j = ay; j < by; j++) {
        for (let k = age > -30 ? j * B + ax : B * B; k < j * B + bx; k++) {
          const d = buf[k] - last[k];
          if ((d < 0.1 && d > -0.1) || Math.min(buf[k], last[k]) >= 0.8 || Math.sign(d) === dir[k]) continue;
          dir[k] = Math.sign(d);
          const at = hits.get(k);
          if (at) at.push(age);
          else hits.set(k, [age]);
        }
        last.set(buf.subarray(j * B + ax, j * B + bx), j * B + ax);
      }
    }
    const busy = [...hits].filter(([, at]) => at.length > 7);
    // Every place the window can stand, to the art pixel, round what flashes.
    const windows = SIZES.map((z) => z.field.map((v) => Math.round(v / z.css)));
    const area = SIZES.map(() => 0);
    const xs = busy.map(([k]) => k % B);
    const ys = busy.map(([k]) => Math.floor(k / B));
    const [x0, y0] = [xs.reduce((a, b) => Math.min(a, b), B), ys.reduce((a, b) => Math.min(a, b), B)];
    const [W, H] = [xs.reduce((a, b) => Math.max(a, b), 0) - x0 + 1, ys.reduce((a, b) => Math.max(a, b), 0) - y0 + 1];
    for (let from = -30; busy.length && from < w.ends; from += 3) {
      const sum = new Int32Array((W + 1) * (H + 1));
      let all = 0;
      busy.forEach(([, at], i) => inSecond(at, from) > 3 && (sum[(ys[i] - y0 + 1) * (W + 1) + xs[i] - x0 + 1]++, all++));
      if (all <= Math.min(...area)) continue;
      for (let y = 1; y <= H; y++) for (let x = 1; x <= W; x++) sum[y * (W + 1) + x] += sum[(y - 1) * (W + 1) + x] + sum[y * (W + 1) + x - 1] - sum[(y - 1) * (W + 1) + x - 1];
      windows.forEach(([ww, wh], i) => {
        if (all <= area[i]) return;
        for (let y = 0; y <= Math.max(0, H - wh); y++) {
          const [a, b] = [y * (W + 1), Math.min(H, y + wh) * (W + 1)];
          for (let x = 0; x <= Math.max(0, W - ww); x++) {
            const r = Math.min(W, x + ww);
            const n = sum[b + r] - sum[a + r] - sum[b + x] + sum[a + x];
            if (n > area[i]) area[i] = n;
          }
        }
      });
    }
    return { area, drew };
  }
  const TWO_WAYS = new Set(["akerselva", "stortinget", "bjorvika"]);
  test("every piece of his, at three sizes", async () => {
    Object.assign(view, { camX: 0, camY: 0, camXf: 0, camYf: 0, reduced: false });
    const over: string[] = [];
    const unseen: string[] = [];
    for (const id of ORDER) {
      const def = await loadLevel(id);
      const worn = def.art.dressed ? wornIn(def) : [];
      // (Loki on his balcony, and at his railing, is a file of its own, asked for as the level's list is made: here before he is measured.)
      if (id === "slottet") await import("../show/balcony").then(() => new Promise((done) => setTimeout(done, 0)));
      if (id === "ekeberg") await import("../show/railing").then(() => new Promise((done) => setTimeout(done, 0)));
      for (const w of worn) {
        const name = `${id}: ${w.name}`;
        Object.assign(view, { w: 8192, h: 4001 });
        const got = areas(w);
        if (got.drew < 30) unseen.push(name);
        // Order 133's are larger on an upright screen than on its side: each is measured the way up it is seen.
        if (TWO_WAYS.has(id)) {
          Object.assign(view, { w: 8192, h: 8193 });
          got.area[0] = areas(w).area[0];
        }
        got.area.forEach((area, i) => {
          const z = SIZES[i];
          const quarter = Math.floor((Math.round(z.field[0] / z.css) * Math.round(z.field[1] / z.css)) / 4);
          if (process.env.FLASH_TABLE) console.log("FLASH", name, z.name, area, quarter);
          if (area > quarter) over.push(`${name}, ${z.name}: ${area} of ${quarter}`);
        });
      }
    }
    // Every one was drawn in the box, or nothing was measured.
    expect(unseen).toEqual([]);
    expect(over).toEqual([]);
  }, 120_000);
});

/**
 * The snowball down Korketrekkeren (order 140): it turns as a ball turns that rolls, so what sticks out of it goes round faster than the four seconds his
 * discs take. Alone, over the snow's own light, held where it is as it turns, as everything here is; where it goes round fastest with the most on it (he is
 * at his fastest there), as his lamps come on it, and at its largest.
 */
describe("the snowball flashes no more than that either (order 140)", () => {
  test("where it goes fastest and where it is largest, both ways up; and with reduced motion it does not move", async () => {
    const level = await loadLevel("korketrekkeren");
    const p = newPlay(level);
    const { flags } = p;
    const snow = hisSnow(WARDROBE, HIS_PLACES);
    const def = { ...level, art: { ...level.art, dressed: () => snow.worn } } as LevelDef;
    for (const [w, h] of [[235, 508], [423, 196]] as const)
      for (const from of [2895, 3405, 3790]) {
        const x: number[] = [from];
        for (let i = 1; i < 75; i++) x.push(Math.min(RIDE.to - 1, x[i - 1] + speedAt(x[i - 1])));
        await row(`the snowball from ${from}, ${w} x ${h}`, () => {
          const was = { ...view };
          try {
            return measure((t) => {
              const him = { x: x[t - 2000], y: (trackY(x[t - 2000]) ?? 430) - 7 };
              const v = { ...viewOf(def, p, t, "day"), him, flags: flags.map((f, i) => ({ ...f, raisedAt: f.x < him.x ? 100 + i * 10 : null })) } as View;
              Object.assign(view, { w, h });
              flagsAt(def, v);
              const b = snow.ballAt(him.x, snow.ages(him.x));
              // (With reduced motion the picture stands still, and he goes: nothing of it may.)
              const [cx, cy] = view.reduced ? [from - 40, trackY(from)! - 20] : [Math.round(b.x) - 60, Math.round(b.y) - 60];
              Object.assign(view, { camX: cx, camY: cy, camXf: cx, camYf: cy });
              const g = ctx();
              g.fillStyle = "#a9b4d2";
              g.fillRect(0, 0, 120, 120);
              if (view.reduced) snow.draw(def, v);
              else snow.drawBall(b);
              // (A second and a little; with reduced motion a third of one shows whether it moves, and `korketrekkerenHis.test.ts` holds that it never does.)
            }, { x0: 10, y0: 10, x1: 110, y1: 110 }, 2000, view.reduced ? 20 : 66);
          } finally {
            Object.assign(view, { ...was, reduced: view.reduced });
          }
        });
      }
    forget();
  }, 60_000);
});

/**
 * What he has hung over a whole place (order 136): the largest thing on the screen, so it is held harder than the rule. Nothing in it goes a flash's tenth
 * there and back more than three times in a second, not a pixel; and what goes there and back once, as a lock's bright edge moves by, is under what the
 * rule lets flash over and over. Through every flag, upright and on its side, drawn as the page draws it.
 */
describe("what hangs over the whole place turns slowly, and never to and fro (order 136)", () => {
  test("Gamle Oslo's northern lights, from before each flag until the next sky hangs still", async () => {
    const def = await loadLevel("nabolaget");
    const over = overheadOf(def)!;
    const said: string[] = [];
    let [worst, most] = [0, 0];
    for (const [w, h] of [[235, 508], [423, 196]]) {
      Object.assign(view, { w, h, camX: 1000, camY: 0, camXf: 1000, camYf: 0, reduced: false });
      const flat = lum([11, 22, 54]);
      const buf = new Float32Array(w * h);
      let drew = 0;
      const rec = {
        fillStyle: "",
        globalAlpha: 1,
        fillRect(x: number, y: number, ww: number, hh: number) {
          drew++;
          const c = lum(parse(rec.fillStyle)!);
          for (let j = Math.max(0, y); j < Math.min(h, y + hh); j++) for (let i = Math.max(0, x); i < Math.min(w, x + ww); i++) buf[j * w + i] += (c - buf[j * w + i]) * rec.globalAlpha;
        }
      };
      target(rec as unknown as CanvasRenderingContext2D);
      for (let flag = 0; flag < 6; flag++) {
        const frames: Float32Array[] = [];
        const ages = (age: number) => Array.from({ length: 6 }, (_, i) => (i < flag ? 9999 : i === flag && age >= 0 ? age : -1));
        // Every sheet it wants is there, as it is when he comes to a flag.
        over.draw(ages(-1), 500, false, 0);
        for (let i = 0; i < 4000; i++) over.ahead();
        for (let age = -30; age < TAKES[flag] + 60; age += 6) {
          buf.fill(flat);
          over.draw(ages(age), 1000 + age, false, 0);
          over.ahead();
          frames.push(Float32Array.from(buf));
        }
        // Within any second: how much of the sky goes up a tenth and down again (or down and up), once; and how much of it more than three times.
        const N = SECOND / 6;
        let [once, often] = [0, 0];
        for (let i = 0; i + N < frames.length; i += 2) {
          let [one, many] = [0, 0];
          for (let k = 0; k < w * h; k += 7) {
            let [from, dir, turns] = [frames[i][k], 0, 0];
            for (let j = i + 1; j <= i + N; j++) {
              const d = frames[j][k] - from;
              if (dir === 0 ? Math.abs(d) >= 0.1 : d * dir <= -0.1) (dir = Math.sign(d)), turns++, (from = frames[j][k]);
              else if (dir && d * dir > 0) from = frames[j][k];
            }
            if (turns >= 2) one += 7;
            if (turns > 6) many += 7;
          }
          (once = Math.max(once, one)), (often = Math.max(often, many));
        }
        said.push(`${w > h ? "on its side" : "upright"}, flag ${flag + 1}: once ${once}, more than three times ${often}`);
        worst = Math.max(worst, often), (most = Math.max(most, once));
      }
      expect(drew).toBeGreaterThan(1000);
    }
    console.log(`Art px of the sky whose light goes a tenth there and back within a second:\n  ${said.join("\n  ")}`);
    expect(worst).toBe(0);
    // And once is under what may flash over and over at a desktop's size.
    expect(most).toBeLessThan(1376);
  }, 120_000);
});
