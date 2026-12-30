import { expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { EDGE_AGAIN, edgesAgain, noEdges, underSlope } from "../alive/ground";
import { newPlay } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import type { LevelDef } from "../levels/types";
import { deltaE, type Rgb } from "./fields";
import { standTops } from "./tiles";
import { DPR, SKIES, composed, framed, passes, scenes } from "./uprightframe";

// Easy to see (order 146, ADR 0128). Lars, twice: "platforms still arent easy enough to see." What he can stand on is said one way everywhere
// (`alive/ground.ts`, "The edge he can stand on"; `render/stand.ts`, the paint), and this holds that it is seen in front of whatever a level
// draws behind it: each level drawn upright as his phone shows it (360 x 780 at 3), at places along its way, and every top in view measured in
// the picture as the pictures of the page were (`tools/review/o146/before.md`):
//
//   step    how far the top parts from what is over it, or its light from its dark (CIEDE2000), over all but the worst fifth of its length;
//   lines   the six strongest other level lines within 22 pixels over or under it, by the same step;
//   score   step less half the lines. In the page's own pictures a glance may miss what is under 23: by eye, over 88 places drawn by lot,
//           that is where "I found it" ended. Here it is 40, for the page loses some of it to the light that falls and to what moves.
//
// If this fails for a level you are drawing: do not touch the edge. Quieten what lies in the band behind the lane (no pale line, no row of
// windows, sills, fences or people within his own height over the ground: `docs/games/handbook/playbook.md`, "The rule for whoever draws a backdrop").
//
// No browser, no light that falls and nothing that moves: the page's own pictures hold those (`tools/review/o146/after.md`).

const LINE = 40;
/** The fewest stretches a level is to have in view at its places, or the test looks at nothing (it did once: it asked the drawing where the tops were). */
const FEWEST = 8;
/** How many places a level is looked at, evenly along its coins (they lie along his way). */
const LOOKS = [0.08, 0.36, 0.64, 0.92];

/** Places known to be under the line, with why. None may be added without a word on what was tried. */
const KNOWN: Record<string, string> = {};

interface Frame {
  px: Float32Array;
  w: number;
  h: number;
}
/** The step between two rows' means at column x: rows a..a+n-1 against b..b+m-1. */
const memo = new Map<number, number>();
function part(f: Frame, x: number, a: number, n: number, b: number, m: number): number {
  const mean = (from: number, rows: number): Rgb => {
    const c = [0, 0, 0];
    for (let k = 0; k < rows; k++) for (let i = 0; i < 3; i++) c[i] += f.px[((from + k) * f.w + x) * 3 + i] / rows;
    return c.map(Math.round) as unknown as Rgb;
  };
  const p = mean(a, n);
  const q = mean(b, m);
  if (p[0] === q[0] && p[1] === q[1] && p[2] === q[2]) return 0;
  const key = (((p[0] << 16) | (p[1] << 8) | p[2]) * 2 ** 24) + ((q[0] << 16) | (q[1] << 8) | q[2]);
  let d = memo.get(key);
  if (d === undefined) memo.set(key, (d = deltaE(p, q)));
  return d;
}
const at = (xs: number[], q: number) => xs.sort((a, b) => a - b)[Math.floor(q * (xs.length - 1))];
/** How far a top stands out: `y(x)` its row in the frame, from `x0` to `x1`. */
function standsOut(f: Frame, y: (x: number) => number, x0: number, x1: number): number {
  const cols: number[] = [];
  for (let x = x0; x < x1; x += 4) cols.push(x);
  const line = (k: number, over: number, q: number) => at(cols.map((x) => Math.max(part(f, x, y(x) + k, 2, y(x) + over, 4), part(f, x, y(x) + k, 2, y(x) + k - 2, 2))), q);
  const step = Math.max(...[0, 1, 2, 3].map((k) => line(k, -4, 0.2)));
  const others: number[] = [];
  for (let k = -22; k < 22; k++) if (k < -5 || k >= 12) others.push(line(k, k - 4, 0.5));
  others.sort((a, b) => b - a);
  return step - others.slice(0, 6).reduce((n, v) => n + v / 6, 0) / 2;
}

/** Ground he can walk on, by the map and not by the drawing: open over it, no water, no slope over it, and nothing on it that always hurts. */
function ground(def: LevelDef, map: TileMap, c: number, r: number): boolean {
  if (!map.isSolid(c, r) || map.isSolid(c, r - 1) || map.isWater(c, r - 1) || map.isWater(c, r)) return false;
  const [x, y] = [c * TILE, r * TILE];
  return !underSlope(map, x + TILE / 2, y) && !(def.hazards ?? []).some((h) => !h.beat && h.x < x + TILE && h.x + h.w > x && h.y < y && h.y + h.h > y - 6);
}

/** Every stretch of 48 pixels of a top in view: where, and its row in the frame. */
function topsIn(def: LevelDef, map: TileMap, f: Frame): { id: string; x0: number; x1: number; y: (x: number) => number }[] {
  const out: { id: string; x0: number; x1: number; y: (x: number) => number }[] = [];
  const add = (id: string, x0: number, x1: number, y: (x: number) => number) => {
    for (let a = Math.max(0, x0); a < Math.min(f.w - 1, x1); a += 48) {
      const b = Math.min(f.w - 1, x1, a + 48);
      const ys = [y(a), y(b - 1)];
      if (b - a >= 20 && Math.min(...ys) > 46 + 26 && Math.max(...ys) < f.h - 26) out.push({ id: `${id}, ${a + view.camX}`, x0: a, x1: b, y });
    }
  };
  for (let r = Math.floor(view.camY / TILE); r <= (view.camY + view.h) / TILE && r < map.rows; r++) {
    const c1 = Math.min(map.cols, Math.ceil((view.camX + view.w) / TILE));
    for (const [what, is] of [["ground", (c: number) => ground(def, map, c, r)], ["a ledge", (c: number) => map.isOneWay(c, r)]] as [string, (c: number) => boolean][])
      for (let c = Math.floor(view.camX / TILE); c < c1; c++) {
        if (!is(c)) continue;
        const from = c;
        while (c + 1 < c1 && is(c + 1)) c++;
        add(`${what} at row ${r}`, from * TILE - view.camX, (c + 1) * TILE - view.camX, () => r * TILE - view.camY);
      }
  }
  // Korketrekkeren's run is a stair of small steps, no tiles (`def.grounds`): one line to him. (The other levels' grounds move, and nothing that moves is drawn here.)
  const run = (def.id === "korketrekkeren" ? (def.grounds?.everywhere() ?? []) : []).filter((g) => g.x + g.w > view.camX && g.x < view.camX + view.w).sort((a, b) => a.x - b.x);
  for (let i = 0; i < run.length; i++) {
    const from = i;
    while (i + 1 < run.length && Math.abs(run[i + 1].x - run[i].x - run[i].w) < 1) i++;
    const all = run.slice(from, i + 1);
    add("the run", Math.round(run[from].x) - view.camX, Math.round(run[i].x + run[i].w) - view.camX, (x) => Math.round((all.filter((g) => g.x <= x + view.camX + 0.5).pop() ?? all[0]).y) - view.camY);
  }
  map.ramps.forEach(({ points: p }, i) => add(`slope ${i}`, p[0][0] - view.camX, p[p.length - 1][0] - view.camX, (x) => Math.round(map.rampAt(x + view.camX + 0.5) ?? 0) - view.camY));
  return out;
}

test("everything he can stand on along the way stands out from what is drawn behind it, in every level and the encore", async () => {
  const was = { ...view };
  const under: string[] = [];
  const few: string[] = [];
  const table: string[] = [];
  try {
    for (const { id, def } of await scenes()) {
      const p = newPlay(def, { pole: true, shield: SHIELD_RULES, hasShield: true });
      const way = p.skilling.map((s) => s.box).sort((a, b) => a.x - b.x);
      const all: number[] = [];
      const sky = SKIES[SKIES.length - 1].sky(def);
      for (const k of LOOKS) {
        const him = way.length ? way[Math.floor(k * way.length)] : { x: p.body.x + k * (p.map.width - p.body.x) * 0.9, y: p.body.y };
        const { v, cam } = framed(p, { name: "", x: him.x, y: him.y, t: 100 }, 360, 780);
        Object.assign(view, { w: v.w, h: v.h, k: v.k, dpr: DPR, camX: Math.round(cam.x), camXf: cam.x, camY: Math.round(cam.y), camYf: cam.y, reduced: true });
        const mid = { x: him.x + PLAYER.w / 2, y: him.y };
        noEdges();
        const out = composed(def, p, passes(def, p, 100, mid), sky, 100, mid, 30);
        // As the page has it: the edges once more over the light, and after dusk the paint over the tint.
        edgesAgain(out.ctx, EDGE_AGAIN[sky.phase]);
        if (sky.phase !== "day") {
          out.ctx.globalAlpha = 0.85;
          standTops(p.map, def.art);
        }
        const f = { px: out.px, w: view.w, h: view.h };
        for (const t of topsIn(def, p.map, f)) {
          const s = standsOut(f, t.y, t.x0, t.x1);
          all.push(s);
          if (s < LINE && !KNOWN[`${id}: ${t.id}`]) under.push(`${id}: ${t.id}: ${s.toFixed(1)}`);
        }
      }
      all.sort((a, b) => a - b);
      if (all.length < FEWEST) few.push(`${id}: ${all.length}`);
      table.push(`${id}: ${all.length} looked at, the least ${all[0]?.toFixed(0)}, the middle ${all[all.length >> 1]?.toFixed(0)}`);
    }
  } finally {
    Object.assign(view, was);
  }
  console.log(`What he can stand on, how far it stands out (${LINE} is the least):\n  ${table.join("\n  ")}`);
  expect(few).toEqual([]);
  expect(under).toEqual([]);
}, 20_000);
