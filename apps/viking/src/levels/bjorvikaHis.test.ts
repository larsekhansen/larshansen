import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { ctx, target, view } from "@larshansen/pixelkit/paint";
import { TILE } from "@larshansen/pixelkit/config";
import { DRESSED, wornIn, type Worn } from "../alive/dressed";
import { aside, offStage } from "../alive/midground";
import { WARDROBE } from "../alive/wardrobe";
import { FAR, airFoot, airUnder, eveningLights, farPix, farStatue, ferry, hisBjorvika, parts, sunX } from "./bjorvikaHis";
import { loadLevel } from "./index";
import type { LevelDef } from "./types";

// The statue in the harbour (order 142, ADR 0121): each of its parts has the shape of what the site was missing, the far one loses one thing a
// flag, he himself hangs over the traverse and rides on nothing the viking rides on, and there is one wreath.

const UP = { w: 235, h: 508 };
const SIDE = { w: 423, h: 196 };
const was = { ...view };
let def: LevelDef;
let his: Map<string, Worn>;
/** What the sky's canvas gets of the far one the very first time it is asked for, before anything else of his has been made. */
let first = 0;
beforeAll(async () => {
  def = await loadLevel("bjorvika");
  look({});
  first = fills(() => farStatue(def, ctx(), { x: 164, y: 66 }, 300)).length;
  his = new Map(wornIn(def).map((w) => [w.name, w]));
});
afterAll(() => {
  Object.assign(view, was);
  DRESSED.on = true;
});
const look = (over: Partial<typeof view>) => Object.assign(view, { ...UP, camX: 0, camY: 0, camXf: 0, camYf: 0, k: 1, dpr: 1, reduced: false }, over);

type Fill = { x: number; y: number; w: number; h: number; c: string };
/** What is filled, each rectangle cut to its clip. */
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
      if (x1 > x0 && y1 > y0) out.push({ x: x0, y: y0, w: x1 - x0, h: y1 - y0, c: g.fillStyle });
    }
  };
  target(g as unknown as CanvasRenderingContext2D);
  draw();
  return out;
}
/** The pixels something covers. */
function mask(draw: () => void): Set<number> {
  const s = new Set<number>();
  for (const f of fills(draw)) for (let y = Math.round(f.y); y < Math.round(f.y + f.h); y++) for (let x = Math.round(f.x); x < Math.round(f.x + f.w); x++) s.add(y * 4096 + x);
  return s;
}
/** How much of both together both cover. */
function shared(a: Set<number>, b: Set<number>): number {
  let n = 0;
  for (const v of a) if (b.has(v)) n++;
  return n / (a.size + b.size - n);
}

describe("the statue in the harbour (order 142)", () => {
  test("each part has the shape of what it becomes: laid over one another, both ways up", () => {
    const said: string[] = [];
    const bad: string[] = [];
    const least = { boot: 0.75, hand: 0.6, robe: 0.7, tablet: 0.55, shades: 0.7, wig: 0.5, arm: 0.6 } as Record<string, number>;
    for (const [way, size, k] of [["upright", UP, 1], ["side", SIDE, 0.66]] as const) {
      look(size);
      const P = parts(WARDROBE);
      const [x, y] = [400, 400];
      const pairs: Record<string, [() => void, () => void]> = {
        boot: [() => P.boot.at(x, y), () => P.lorry.at(x, y)],
        hand: [() => P.hand.at(x, y), () => P.digger(false).at(x, y)],
        robe: [() => P.robe.at(x, y), () => { P.scaffold.at(x, y); for (const i of [0, 1, 2, 3]) P.net(i, 0).at(x, y); }],
        tablet: [() => P.tablet.at(x, y), () => P.pane(1, 0).at(x, y)],
        shades: [() => P.shades(1).at(x, y), () => { for (const u of P.LENS) P.drum(0).at(x + u * k, y); }],
        // (The hair goes flat under them: it is the two hives on top of it that sink, coil for coil, to where the bees' stand; the rest of what is counted there is their bed of grass.)
        wig: [() => P.beehives.at(x, y - Math.round(11 * k)), () => P.garden.at(x, y)],
        arm: [() => P.arm.at(x, y), () => P.mast(true).at(x, y)]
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

  test("large: a part that goes out of the picture is a statue, one as high as he is would be a prop", () => {
    for (const [size, least] of [[UP, 80], [SIDE, 52]] as const) {
      look(size);
      for (const n of ["boot", "hand", "robe", "tablet", "crown", "arm", "head"]) {
        const w = his.get(n)!;
        const y = typeof w.y === "function" ? w.y() : w.y;
        look({ ...size, camX: w.x - 200, camY: y - 300, camYf: y - 300 });
        const ys = fills(() => w.draw(w.x, y, -1, 100, { x: 0, y: 0 }, 0)).filter((f) => f.w > 2);
        expect(Math.max(...ys.map((f) => f.y + f.h)) - Math.min(...ys.map((f) => f.y)), n).toBeGreaterThan(least);
      }
    }
  });

  test("the far one loses one thing at each flag, and never gets one back; at the ninth only its plinth stands", () => {
    for (const k of [1.05, 0.8]) {
      const of = (gone: number) => farPix(WARDROBE, k, gone).c;
      const his = (c: readonly (string | null | undefined | "")[]) => c.filter(Boolean).length;
      for (let n = 1; n <= FAR.rest; n++) {
        const [a, b] = [of(n - 1), of(n)];
        expect(a.filter((c, i) => c !== b[i]).length, `flag ${n}`).toBeGreaterThan(k * k * 8);
        // (The robe has him under it, and the wig his head: there is no less of a drawing for that, but no more either.)
        expect(his(b), `flag ${n}`).toBeLessThanOrEqual(his(a));
      }
      // Nothing of him over the plinth's top but the scaffold's thin lines.
      const p = farPix(WARDROBE, k, FAR.rest);
      let over = 0;
      for (let y = 0; y < Math.floor(76 * k); y++) for (let x = 0; x < p.w; x++) if (p.c[y * p.w + x]) over++;
      expect(over).toBeLessThan(p.w * p.h * 0.06);
    }
  });

  test("the far one is in the level's first frame too, which is painted sky first", () => {
    expect(first).toBeGreaterThan(200);
  });

  test("he hangs abreast of the viking and rides on nothing the viking rides on", () => {
    const w = his.get("himself")!;
    for (const size of [UP, SIDE]) {
      const feet = (x: number, t: number) => {
        look({ ...size, camX: Math.round(x - size.w * 0.38), camY: size === UP ? -12 : 40, camYf: size === UP ? -12 : 40 });
        view.camXf = view.camX;
        const y = typeof w.y === "function" ? w.y() : w.y;
        const f = fills(() => w.draw(w.x, y, -1, t, { x, y: 146 }, 0));
        const wide = f.filter((q) => q.w >= 30);
        return { x: Math.round((Math.min(...wide.map((q) => q.x)) + Math.max(...wide.map((q) => q.x + q.w))) / 2) - x, foot: Math.max(...f.map((q) => q.y + q.h)) };
      };
      // Where he is follows from where the viking is: the same place at another time of day, but for a pixel or two of swaying.
      for (let x = 233 * TILE; x < 250 * TILE; x += 40) {
        const all = [0, 77, 200, 390, 1500].map((t) => feet(x, t));
        expect(Math.max(...all.map((q) => q.x)) - Math.min(...all.map((q) => q.x)), `at ${x}`).toBeLessThanOrEqual(3);
        // His pallet is over the viking's head, out of a jump's reach from the hooks: nobody takes it for one.
        expect(Math.max(...all.map((q) => q.foot)), `at ${x}`).toBeLessThan(12 * TILE - (size === UP ? 40 : 18));
      }
    }
  });

  test("there is one wreath: on his brow, on the hook, and round the sun", () => {
    const w = his.get("head")!;
    for (const size of [UP, SIDE]) for (const reduced of [false, true]) {
      look({ ...size, reduced });
      const P = parts(WARDROBE);
      const [three, round] = [P.wreath3.frame().name, P.wreath.frame().name];
      expect(three).not.toBe(round);
      const y = typeof w.y === "function" ? w.y() : w.y;
      look({ ...size, reduced, camX: w.x - 150, camY: 0 });
      const green = (age: number) => fills(() => w.draw(w.x, y, age, 100, { x: 0, y: 0 }, 0)).filter((f) => P.wreath.frame().ink.includes(f.c) && !["#d8b8a4"].includes(f.c));
      for (const age of [-1, 20, 61, 62, 100, 200, 380, 2000]) {
        const xs = green(age).flatMap((f) => [f.x, f.x + f.w]);
        // One ring's breadth of leaves, wherever it is.
        expect(xs.length, `at ${age}`).toBeGreaterThan(0);
        expect(Math.max(...xs) - Math.min(...xs), `at ${age}`).toBeLessThan(110);
      }
    }
  });

  test("undressed there is none of it: no far statue, no ferry, no windows, and the sun where it always stood", () => {
    look({ camX: 4117 });
    expect(sunX()).toBeCloseTo(0.79, 5);
    DRESSED.on = false;
    const g = {} as CanvasRenderingContext2D;
    expect(sunX()).toBe(0.7);
    expect(fills(() => { farStatue(def, g, { x: 164, y: 66 }, 300); ferry(g, 300); eveningLights(); })).toEqual([]);
    DRESSED.on = true;
  });

  test("nobody of the crew comes out of nothing: four rise from under the picture, and one stands where he stands while the hand is lowered to him", () => {
    const beam = his.get("beam")!;
    // On its side at the ninth flag: until the beam is on its way there is nothing in the picture but the cables let down for it.
    look({ ...SIDE, camX: beam.x - 150, camY: 55, camYf: 55 });
    const to = typeof beam.y === "function" ? beam.y() : beam.y;
    let paid = 0;
    for (let age = 0; age < 40; age++) {
      const all = fills(() => beam.draw(beam.x, to, age, age, { x: 0, y: 0 }, 0));
      expect(all.filter((f) => f.c !== "#d8b8a4" && f.y < view.h), `at ${age}`).toEqual([]);
      const long = Math.max(...all.filter((f) => f.c === "#d8b8a4").map((f) => f.h), 0);
      expect(long - paid, `at ${age}`).toBeLessThan(12);
      paid = long;
    }
    const hand = his.get("hand")!;
    for (const size of [UP, SIDE]) {
      const feet = new Set<number>();
      const hangs = new Set<number>();
      for (const cam of [100, 150, 168, 175, 190, 240, 300]) {
        look({ ...size, camX: hand.x - 100, camY: cam, camYf: cam + 0.4 });
        // On an upright screen a piece is placed with the camera farther down than it is drawn with (`drawWorn`).
        const y = typeof hand.y === "function" ? hand.y() : hand.y;
        if (size === UP) view.camY -= 22;
        const all = fills(() => hand.draw(hand.x, y, -1, 0, { x: 0, y: 0 }, 0));
        if (size === UP) view.camY += 22;
        const vest = all.filter((f) => f.c === "#e8743c");
        // The heap he takes from is not in the sky over the quay.
        expect(all.some((f) => f.c === "#d0a68c" && f.h > 2), `the heap at ${cam}`).toBe(cam < 200);
        feet.add(Math.max(...vest.map((f) => f.y + f.h)) + cam - (size === UP ? 22 : 0));
        hangs.add(y);
      }
      expect(feet.size).toBe(1);
      expect(hangs.size).toBeGreaterThan(2);
    }
  });

  test("a piece marks what it drew, all of it and no more: the pass of its layer costs by what is marked, and cuts the rest", () => {
    let told: number[][] = [];
    const flags = [20, 40, 70, 93, 138, 170, 213, 231, 259].map((c) => c * TILE + 8);
    const list = hisBjorvika({ ...WARDROBE, marks: (x, y, w, h) => void told.push([x - view.camX, y - view.camY, w, h]) }, { quay: 26 * TILE, open: 18 * TILE, upper: 14 * TILE, roof: 10 * TILE, jib: 3 * TILE + 8, flags });
    const says = (name: string, over: Partial<typeof view>, age: number) => {
      const w = list.find((q) => q.name === name)!;
      look({ camX: w.x - 100, ...over });
      const y = typeof w.y === "function" ? w.y() : w.y;
      told = [];
      const all = fills(() => w.draw(w.x, y, age, 0, { x: 0, y: 0 }, 0)).filter((f) => f.x < view.w && f.x + f.w > 0 && f.y < view.h && f.y + f.h > 0);
      return { told, all };
    };
    // The hand is over the picture and the man beside it: nothing is marked between them.
    expect(says("hand", { camX: his.get("hand")!.x - 190, camY: 300, camYf: 300 }, -1).told).toEqual([]);
    // The head is down and its wreath up: a ring's breadth is marked, and its cables, and not the way it fell.
    for (const [name, age] of [["head", 900], ["boot", 900], ["robe", -1], ["tablet", -1], ["shades", -1], ["crown", -1], ["himself", -1]] as const) {
      const { told: [box], all } = says(name, { camY: name === "boot" ? 100 : -12, camYf: name === "boot" ? 100 : -12 }, age);
      const right = Math.max(...all.map((f) => f.x + f.w));
      const low = Math.max(...all.map((f) => f.y + f.h));
      expect(box[0] + box[2], name).toBeLessThanOrEqual(right + 15);
      expect(box[1] + box[3], name).toBeLessThanOrEqual(low + 15);
    }
    // Nothing is drawn beside what is marked, at any moment: it would be cut (the tips of the crown were).
    for (const [w, h] of [[235, 508], [423, 196]]) for (const { name } of list) for (const age of [-1, 4, 12, 20, 30, 44, 60, 90, 140, 400]) {
      const camY = name === "boot" ? 112 : name === "hand" || name === "robe" ? (h > w ? -14 : 150) : -12;
      const { told: [box], all } = says(name, { w, h, camY, camYf: camY }, age);
      const beside = all.filter((f) => f.x < box[0] || f.y < box[1] || f.x + f.w > box[0] + box[2] || f.y + f.h > box[1] + box[3]);
      expect(beside.length, `${name}, ${age} steps, ${w} wide`).toBe(0);
    }
  });

  test("the evening's warm air ends where there is ground, not across the wreath, and undressed as it did", () => {
    look({ camYf: -12 });
    const roof = 10 * TILE;
    const at = (stands: number) => airFoot(stands - view.camYf, roof) + view.camYf;
    // On the quay, on the roof and at the rune: under him, under him, and on the roof under the scaffold.
    expect([26 * TILE - 7, roof - 7, 57].map(at)).toEqual([26 * TILE - 7, roof - 7, roof - 7]);
    DRESSED.on = false;
    expect(at(57)).toBe(57);
    // Undressed nothing is laid under him either: the evening is main's own.
    airUnder(new Proxy({}, { get: () => { throw new Error("drawn"); } }) as CanvasRenderingContext2D, 80, "#ffb98a", 0.34, 0.7);
    DRESSED.on = true;
  });

  test("the block by the shades steps aside and is not taken away, and undressed it stands where it stood", () => {
    const { stage } = def.art.midground!;
    expect(offStage(stage, 2207, 2262)).toBe(false);
    expect(aside(stage, 2207, 2262)).toBe(11);
    // The one before the robe is gone, and nobody else moves.
    expect([offStage(stage, 980, 1010), aside(stage, 980, 1010), aside(stage, 1500, 1540)]).toEqual([true, 0, 0]);
    DRESSED.on = false;
    expect([offStage(stage, 980, 1010), aside(stage, 2207, 2262)]).toEqual([false, 0]);
    DRESSED.on = true;
  });

  test("with reduced motion he stands still, and nothing of the evening moves", () => {
    look({ reduced: true, camX: 3700, camXf: 3700 });
    const w = his.get("himself")!;
    const y = typeof w.y === "function" ? w.y() : w.y;
    const at = (t: number) => JSON.stringify(fills(() => w.draw(w.x, y, -1, t, { x: 3800, y: 146 }, 0)));
    const still = at(0);
    for (const t of [40, 180, 200, 215, 240, 280, 300, 320, 777]) expect(at(t), `at ${t}`).toBe(still);
    const beam = his.get("beam")!;
    const by = typeof beam.y === "function" ? beam.y() : beam.y;
    const sat = (t: number) => JSON.stringify(fills(() => beam.draw(beam.x, by, 1000, t, { x: 0, y: 0 }, 0)));
    for (const t of [40, 200, 777]) expect(sat(t), `the beam at ${t}`).toBe(sat(0));
  });
});
