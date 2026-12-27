import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { lights, target, view } from "@larshansen/pixelkit/paint";
import { DRESSED, flagsAt, forget } from "../alive/dressed";
import { WARDROBE } from "../alive/wardrobe";
import { autopilot } from "../game/bot";
import { newPlay, stepPlay } from "../game/play";
import type { Flag } from "@larshansen/pixelkit/checkpoint";
import { loadLevel } from "./index";
import { BRANCHES, BARRIER, GAP, HIS_PLACES, RIDE, trackY } from "./korketrekkeren";
import { hisSnow } from "./korketrekkerenHis";
import { KORKETREKKEREN_ROUTE } from "./routes";
import type { LevelDef, View } from "./types";

// The snowball that comes along down Korketrekkeren (order 140, ADR 0119): it is on the near slope below the run, and nothing he must read is ever
// behind it; where it is follows from where he is, and nothing is remembered.

const WAYS = { up: { w: 235, h: 508 }, side: { w: 423, h: 196 } } as const;
type Way = keyof typeof WAYS;
type Snow = ReturnType<typeof hisSnow>;
interface Step { x: number; y: number; t: number; raised: (number | null)[]; enemies: { look: string; x: number; y: number; alive: boolean }[]; coins: { x: number; y: number }[]; drawn: { x: number; y: number; w: number; h: number }[] }

let def: LevelDef;
let flags: Flag[];
const steps: Step[] = [];
const was = { ...view };
beforeAll(async () => {
  def = await loadLevel("korketrekkeren");
  const p = newPlay(def, { hasShield: true });
  flags = p.flags;
  const pilot = autopilot(KORKETREKKEREN_ROUTE);
  for (let n = 0; n < 6000 && p.runeAt === null; n++) {
    const k = pilot(p);
    if (!k) break;
    stepPlay(p, k);
    steps.push({ x: p.body.x + PLAYER.w / 2, y: p.body.y, t: p.t, raised: [...p.raisedAt], enemies: p.enemies.map((e) => ({ look: e.def.look, x: e.x, y: e.y, alive: e.alive })), coins: [], drawn: [] });
  }
});
afterAll(() => {
  Object.assign(view, was);
  forget();
  lights.length = 0;
});

/** The page's `v`, as the slope sees it. */
const at = (s: Pick<Step, "x" | "y" | "t" | "raised">) => ({ t: s.t, him: { x: s.x, y: s.y + PLAYER.h }, flags: flags.map((f, i) => ({ ...f, raisedAt: s.raised[i] })), enemies: [], sky: { phase: "evening" } }) as unknown as View;
const pose = (way: Way, x = 0, y = 0, reduced = false) => Object.assign(view, { ...WAYS[way], camX: x, camY: y, camXf: x, camYf: y, k: 1, dpr: 1, reduced });
/** Everything `draw` fills, in the world. */
function fills(draw: () => void) {
  const out: { x: number; y: number; w: number; h: number; a: number }[] = [];
  const g = { fillStyle: "", globalAlpha: 1, fillRect: (x: number, y: number, w: number, h: number) => void out.push({ x: x + view.camX, y: y + view.camY, w, h, a: g.globalAlpha }) };
  target(new Proxy(g, { get: (t, k) => (k in t ? t[k as "fillStyle"] : () => undefined) }) as unknown as CanvasRenderingContext2D);
  lights.length = 0;
  draw();
  return out;
}
/** How it is drawn at a step: the rows it covers, each from and to, by its picture; its shade on the snow is not it. */
const shapes = new Map<string, Map<number, [number, number]>>();
function shape(s: Snow, way: Way, b: ReturnType<Snow["ballAt"]>) {
  const [x, y] = [Math.round(b.x), Math.round(b.y)];
  const key = `${way} ${b.size} ${b.n} ${b.lamps} ${Math.round((b.turn / (Math.PI * 2)) * 24) % 24}`;
  let rows = shapes.get(key);
  if (!rows) {
    shapes.set(key, (rows = new Map()));
    const down = b.y + b.r + 4;
    for (const f of fills(() => s.drawBall(b))) {
      if (f.y >= down - 6) continue;
      for (let j = f.y; j < f.y + f.h; j++) {
        const r = rows.get(j - y) ?? [Infinity, -Infinity];
        rows.set(j - y, [Math.min(r[0], f.x - x), Math.max(r[1], f.x + f.w - x)]);
      }
    }
  }
  return [...rows].map(([j, [a, z]]) => ({ y: j + y, a: a + x, z: z + x }));
}
/** From a box to what is drawn: 0 or less if they meet. */
const apart = (rows: { y: number; a: number; z: number }[], q: { x: number; y: number; w: number; h: number }) =>
  rows.reduce((m, r) => Math.min(m, Math.hypot(Math.max(0, r.a - q.x - q.w, q.x - r.z), Math.max(0, r.y - q.y - q.h, q.y - r.y - 1))), Infinity);

/** At each step of the proved route with the ball on it. */
function walk(way: Way, see: (s: Step, b: ReturnType<Snow["ballAt"]>, snow: Snow, n: number) => void) {
  pose(way, 0, 0);
  const snow = hisSnow(WARDROBE, HIS_PLACES);
  const d = { ...def, art: { ...def.art, dressed: () => snow.worn } } as LevelDef;
  steps.forEach((s, n) => {
    flagsAt(d, at(s));
    const age = snow.ages(s.x);
    if (age[0] >= 16) see(s, snow.ballAt(s.x, age), snow, n);
  });
}

describe("the snowball down Korketrekkeren (order 140)", () => {
  test("nothing he must read is behind it, at any step of the proved route, both ways up", () => {
    expect(steps.length).toBeGreaterThan(2500);
    for (const way of ["up", "side"] as const) {
      const least: Record<string, [number, string]> = {};
      const see = (what: string, d: number, n: number) => d < (least[what]?.[0] ?? Infinity) && (least[what] = [Math.round(d * 10) / 10, `step ${n}`]);
      walk(way, (s, b, snow, n) => {
        const rows = shape(snow, way, b);
        // He, with the sledge under him and its bow before him.
        see("him", apart(rows, { x: s.x - 14, y: s.y - 6, w: 30, h: PLAYER.h + 8 }), n);
        for (const e of s.enemies) if (e.alive && Math.abs(e.x - b.x) < 120) see(e.look, apart(rows, { x: e.x - 12, y: e.y - 18, w: 24, h: 20 }), n);
        for (const h of [...BRANCHES, BARRIER]) if (Math.abs(h.x - b.x) < 120) see("branch or barrier", apart(rows, { x: h.x - 6, y: h.y - 14, w: h.w + 12, h: h.h + 18 }), n);
        // The run itself, its bumps and all: its edge, and the four rows of crust that show it.
        let run = Infinity;
        for (const r of rows) for (const x of [r.a, (r.a + r.z) / 2, r.z]) {
          const y = trackY(Math.max(RIDE.from, Math.min(RIDE.to - 1, x)));
          if (y !== null) run = Math.min(run, r.y - y - 4);
        }
        see("the run", run, n);
        // The gap's edges, with the posts that stand there.
        see("the gap's near edge", apart(rows, { x: GAP.from - 10, y: trackY(GAP.from - 2)! - 12, w: 12, h: 16 }), n);
        see("the gap's far edge", apart(rows, { x: GAP.to - 2, y: trackY(GAP.to)! - 12, w: 14, h: 16 }), n);
        for (const c of [179, 181]) see("the gap's coins", apart(rows, { x: c * TILE, y: 24 * TILE, w: TILE, h: TILE }), n);
      });
      if (process.env.SAY) console.log(way, JSON.stringify(least));
      // Snow between them, at the least: ten pixels to him, to a coin in the air and to what he must duck for; five to whoever rides on the run's edge and to
      // the gap's corners; and the run's own edge, four rows deep, is never touched.
      const need: Record<string, number> = { "him": 10, "branch or barrier": 10, "the gap's coins": 10, "the run": 0 };
      for (const [what, [d, where]] of Object.entries(least)) expect(`${way}: ${what} ${d >= (need[what] ?? 5) ? "clear" : `${d} px at ${where}`}`).toBe(`${way}: ${what} clear`);
    }
  });

  test("it comes along ahead of him, never back, and grows by one after another of his things", () => {
    for (const way of ["up", "side"] as const) {
      let [x, size, n] = [0, 0, 0];
      const had: number[] = [];
      const bad: string[] = [];
      walk(way, (s, b, _snow, k) => {
        if (b.x < x - 0.01 || b.size < size || b.n < n) bad.push(`step ${k}: ${b.x.toFixed(1)} after ${x.toFixed(1)}, size ${b.size} after ${size}, ${b.n} after ${n}`);
        if (s.x < RIDE.to && b.x < s.x) bad.push(`step ${k}: behind him`);
        if (b.n > n) had.push(k);
        [x, size, n] = [b.x, b.size, b.n];
      });
      expect(bad).toEqual([]);
      expect(had.length).toBe(5);
    }
  });

  test("where it is follows from where he is: put back, set down by an address, or on a slope nobody has seen before, it is the same ball", () => {
    pose("up");
    const seen = new Map<number, string>();
    const say = (b: ReturnType<Snow["ballAt"]>) => `${b.x.toFixed(2)} ${b.y.toFixed(2)} ${b.size} ${b.n} ${b.lamps}`;
    walk("up", (_s, b, _snow, n) => void seen.set(n, say(b)));
    const fresh = hisSnow(WARDROBE, HIS_PLACES);
    const d = { ...def, art: { ...def.art, dressed: () => fresh.worn } } as LevelDef;
    // From the middle of the run, and backwards.
    for (const n of [2600, 2210, 1700, 1300, 1000]) {
      flagsAt(d, at(steps[n]));
      expect(say(fresh.ballAt(steps[n].x, fresh.ages(steps[n].x)))).toBe(seen.get(n)!);
    }
    // Put back to a flag he has raised, it is beside him again, no smaller than it was there and with everything it has taken.
    const late = steps[2300];
    const back = { ...late, x: HIS_PLACES.flags[4] + 8 };
    flagsAt(d, at(back));
    const [then, now] = [fresh.ballAt(late.x, fresh.ages(late.x)), fresh.ballAt(back.x, fresh.ages(back.x))];
    expect(now.n).toBe(then.n);
    expect(now.x - back.x).toBeLessThan(60);
    // He stands still: it waits.
    const still = { ...late, t: late.t + 400 };
    flagsAt(d, at(still));
    expect(fresh.ballAt(still.x, fresh.ages(still.x)).x).toBe(then.x);
  });

  test("at the gap it jumps beside him, below his feet, and comes down past the far edge", () => {
    for (const way of ["up", "side"] as const) {
      let most = 0;
      walk(way, (s, b) => {
        const air = b.foot - b.y - b.r;
        if (b.x > GAP.from && b.x < GAP.to) {
          most = Math.max(most, air);
          expect(b.y - b.r).toBeGreaterThan(s.y + PLAYER.h);
        }
      });
      expect(most).toBeGreaterThan(8);
    }
  });

  test("with reduced motion nothing rolls: whatever he does between two flags, the picture is the same; and undressed there is none of it", () => {
    for (const way of ["up", "side"] as const) {
      const snow = hisSnow(WARDROBE, HIS_PLACES);
      const d = { ...def, art: { ...def.art, dressed: () => snow.worn } } as LevelDef;
      const n = steps.findIndex((s) => s.x > 2160);
      const look = (s: Step, reduced: boolean) => {
        pose(way, 2100, 300, reduced);
        const v = at(s);
        flagsAt(d, v);
        return JSON.stringify(fills(() => snow.draw(d, v)));
      };
      expect(look(steps[n], true)).toBe(look(steps[n + 60], true));
      expect(look(steps[n], false)).not.toBe(look(steps[n + 60], false));
      DRESSED.on = false;
      expect(look(steps[n], false)).toBe("[]");
      DRESSED.on = true;
    }
  });
});
