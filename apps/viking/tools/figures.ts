// Every figure the game draws, on one page (order 35): a PNG sheet of each at four times size, on the sheets' neutral ground,
// its states in rows and each state's frames in a row, with no words in the picture; and `figures.json` beside them, naming
// each as a player would say it (English and Norwegian), the levels it is met in and its states in row order.
//
//   bun tools/figures.ts <dir> [--scale=4]
//
// What is drawn comes from the game's own tables (`src/alive/figures.ts` lists them; a new enemy, carrier, thrower, boss or
// prop appears without a word here), through the glance tools that already drew parts of it (`glance/frames.ts`, `bosses.ts`,
// `serpent.ts`, `loki.ts`, the census in `src/alive/census.ts`):
// - him: every frame of his table, a state a row;
// - every enemy: a row for each state it is drawn in (still, moving, winding up, its glamour breaking), glammed in the lean of
//   each level it is met in (levels with the same lean share their rows), then its natural self and its glam marks alone; what
//   can hurt him with the page's outline (the near-black line and the warning red), its natural self in the calm pale;
// - every boss in every state its sheet has (the troll, the plough, the serpent), with the outline the page gives it in that
//   state (the warning red while it can hurt, the calm pale while it cannot: order 36), and Loki at each of his four stages through
//   every move and tell, drawn by the encore's own art (his club, his beacons, the ring of foam and the jaws, his stars);
// - each level's carriers, a row each (alike ones once), at four moments of its round;
// - what each thrower throws, in flight in its two frames and spent;
// - the pickups and the things every level has, the sheep and the heron;
// - every prop kind of the props kit (ADR 0051), each piece it is drawn as, from every level;
// - what answers him (order 54): each bird sitting and pecking and flying off, each plant's tuft upright and bending aside either
//   way (a row a level's colours), the rope hanging and swinging;
// - (order 65) the mound's earth and a slab of its rotten floor, and the line map's own pieces (the barrow, the longship at anchor, the
//   hoarding across line 2, the embankment), as order 57 drew them.
// Nothing it writes belongs in the repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TILE } from "@larshansen/pixelkit/config";
import { carrierDrawn, carrierPeriod, carrierShown, drawCarrier } from "@larshansen/pixelkit/carrier";
import { skyFor } from "@larshansen/pixelkit/oslo";
import { ctx, target, view } from "@larshansen/pixelkit/paint";
import { ENEMY, PAINT, ROLES } from "@larshansen/pixelkit/palette";
import { writePng } from "../../../tools/png";
import { census } from "../src/alive/census";
import { pixels, type Frame } from "../src/alive/frames";
import { ENEMY_STATES, FIGURE_NAMES, HIM_ROWS, LOKI_MOVES, LOKI_PLAIN, LOKI_STAGES, MAP_STATES, MAZE_STATES, THROWN_STATE, figureKinds, stateOfFrame, stateWords, thingState, type FigureKind } from "../src/alive/figures";
import { MARGIN, SHEET } from "../src/alive/him";
import { PROPS, panelDoor } from "../src/alive/props";
import { newPlay } from "../src/game/play";
import { createLoki, type Loki, type LokiPhase } from "../src/game/loki";
import { BUILT, loadLevel } from "../src/levels/index";
import { ENCORE, LOKI_DEF } from "../src/levels/encore";
import type { LevelDef, View } from "../src/levels/types";
import { levelPaint, parseColour, tinted } from "../src/render/fields";
import { KART_PIECES } from "../src/levels/kartArt";
import { hillBlock } from "@larshansen/maze/look";
import { FALL_STEPS } from "@larshansen/maze/rules";
import type { Door } from "@larshansen/pixelkit/doors";
import { drawShot } from "../src/render/pickups";
import { HERO_FACES, LOKI_FACES, heroPortrait, lokiPortrait } from "../src/render/faces";
import * as mazeFigures from "@larshansen/maze/figures";
import { RAVEN_FACES, ravenPortrait } from "@larshansen/maze/talk";
import * as mazeArt from "@larshansen/maze/render";
import { textTarget } from "@larshansen/pixelkit/text";
import { noPage } from "../src/render/sprite";
import { STAND_LEDGE } from "../src/render/stand";
import { bossSheets } from "./glance/bosses";
import { frameSheets } from "./glance/frames";
import { serpentSheets } from "./glance/serpent";
import "../src/render/feel";
import { answersOf, figureOf, ropePiece } from "../src/alive/answers";

const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith("--"));
if (!dir) {
  console.error("usage: bun tools/figures.ts <dir> [--scale=4]");
  process.exit(2);
}
const SCALE = Number(args.find((a) => a.startsWith("--scale="))?.slice(8) ?? 4);
/** The sheets' neutral ground (`glance/framesheet.py`'s light ground), between the frames too. */
const GROUND: [number, number, number] = [214, 220, 206];
/** Art pixels between frames and round the sheet. */
const GAP = 3;

/** A frame as a grid of colours ("" nothing), and a sheet as rows of them, each row a state. */
type Grid = string[][];
interface Row {
  state: string;
  frames: Grid[];
  /** A prop's row: the keys of the pieces in it, as the props kit keeps them. */
  pieces?: string[];
}

// --- The page's outline, where there is no page (order 36) -----------------------------------------------------------------
// The bosses and Loki choose their rim by their phase inside their own drawing (`outlined(…, rim)`): the warning red while they
// can hurt, the calm pale while they cannot. With no page, `outlined` only draws; here it is handed each shape and its rim, and the
// shape is drawn into a recorder of its own and painted back outlined as the page outlines it (the near-black line, then the rim).
noPage.outline = (draw, rim) => {
  const was = ctx();
  const inner: Rect[] = [];
  const rec = {
    fillStyle: "" as unknown,
    globalAlpha: 1,
    fillRect(x: number, y: number, w: number, h: number) {
      if (typeof rec.fillStyle === "string" && !rec.fillStyle.startsWith("rgba") && rec.globalAlpha >= 0.99) inner.push({ x, y, w, h, c: rec.fillStyle });
    }
  };
  const any = new Proxy(rec, { get: (t, k) => (k in t ? (t as Record<string | symbol, unknown>)[k] : () => undefined), set: (t, k, v) => (((t as Record<string | symbol, unknown>)[k] = v), true) });
  target(any as unknown as CanvasRenderingContext2D);
  try {
    draw();
  } finally {
    target(was);
  }
  if (!inner.length) return;
  const x0 = Math.floor(Math.min(...inner.map((r) => r.x)));
  const y0 = Math.floor(Math.min(...inner.map((r) => r.y)));
  const [g] = grids([inner]);
  const out = outline(g, rim);
  out.forEach((row, y) =>
    row.forEach((c, x) => {
      if (!c) return;
      was.fillStyle = c;
      was.fillRect(x0 + x - 2, y0 + y - 2, 1, 1);
    })
  );
};

// --- Grids -----------------------------------------------------------------------------------------------------------------

type Rect = { x: number; y: number; w: number; h: number; c: string };
/** What a drawing paints, as rectangles, through a recorder (translucent fills, glows and shadows, left out). */
function record(draw: () => void): Rect[] {
  const rects: Rect[] = [];
  const rec = {
    fillStyle: "" as unknown,
    globalAlpha: 1,
    fillRect(x: number, y: number, w: number, h: number) {
      if (typeof rec.fillStyle === "string" && !rec.fillStyle.startsWith("rgba") && rec.globalAlpha >= 0.99) rects.push({ x, y, w, h, c: rec.fillStyle });
    }
  };
  const any = new Proxy(rec, { get: (t, k) => (k in t ? (t as Record<string | symbol, unknown>)[k] : () => undefined), set: (t, k, v) => (((t as Record<string | symbol, unknown>)[k] = v), true) });
  target(any as unknown as CanvasRenderingContext2D);
  try {
    draw();
  } finally {
    target(undefined as unknown as CanvasRenderingContext2D);
  }
  return rects;
}

/** Rectangles as grids of one size, so a row's frames line up (all of a figure's frames on one grid, from their least x and y). */
function grids(frames: Rect[][]): Grid[] {
  const all = frames.flat();
  if (!all.length) return frames.map(() => [[]]);
  const x0 = Math.floor(Math.min(...all.map((r) => r.x)));
  const y0 = Math.floor(Math.min(...all.map((r) => r.y)));
  const w = Math.ceil(Math.max(...all.map((r) => r.x + r.w))) - x0;
  const h = Math.ceil(Math.max(...all.map((r) => r.y + r.h))) - y0;
  return frames.map((rs) => {
    const g = Array.from({ length: h }, () => Array<string>(w).fill(""));
    for (const r of rs)
      for (let y = Math.round(r.y); y < Math.round(r.y + r.h); y++) for (let x = Math.round(r.x); x < Math.round(r.x + r.w); x++) if (g[y - y0] && x - x0 >= 0 && x - x0 < w) g[y - y0][x - x0] = r.c;
    return g;
  });
}

/** A frame of the game's per-pixel maps as a grid of its size, with `pad` pixels round it. */
function frameGrid(f: Frame, w: number, h: number, ox = 0, oy = 0): Grid {
  const g = Array.from({ length: h }, () => Array<string>(w).fill(""));
  pixels(f, 1, w, (c, r, colour) => {
    if (r + oy >= 0 && r + oy < h && c + ox >= 0 && c + ox < w) g[r + oy][c + ox] = colour;
  });
  return g;
}

/**
 * The page's outline round a shape (`outlined` in `render/sprite.ts`): the shape grown by two pixels in the rim's colour, inside
 * it grown by one in the near-black line, the shape over both.
 */
function outline(g: Grid, rim: string): Grid {
  const h = g.length + 4;
  const w = (g[0]?.length ?? 0) + 4;
  const out = Array.from({ length: h }, () => Array<string>(w).fill(""));
  const at = (x: number, y: number) => !!g[y - 2]?.[x - 2];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (at(x, y)) {
        out[y][x] = g[y - 2][x - 2];
        continue;
      }
      let near = 3;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (Math.abs(dx) + Math.abs(dy) <= 2 && at(x + dx, y + dy)) near = Math.min(near, Math.abs(dx) + Math.abs(dy));
      if (near === 1) out[y][x] = ENEMY.line;
      else if (near === 2) out[y][x] = rim;
    }
  return out;
}

const sameGrid = (a: Grid, b: Grid) => a.length === b.length && a.every((r, y) => r.length === b[y].length && r.every((c, x) => c === b[y][x]));
const sameRow = (a: Grid[], b: Grid[]) => a.length === b.length && a.every((g, i) => sameGrid(g, b[i]));

// --- The sheet -------------------------------------------------------------------------------------------------------------

/** The sheet as a PNG: rows of frames on the neutral ground, each frame in a cell as large as its row's largest, at `SCALE`. */
function sheet(rows: Row[]): Uint8Array {
  const cells = rows.map((r) => ({ w: Math.max(1, ...r.frames.map((g) => g[0]?.length ?? 0)), h: Math.max(1, ...r.frames.map((g) => g.length)) }));
  const W = Math.max(...rows.map((r, i) => GAP + r.frames.length * (cells[i].w + GAP))) * SCALE;
  const H = (GAP + cells.reduce((n, c) => n + c.h + GAP, 0)) * SCALE;
  const rgba = new Uint8Array(W * H * 4);
  for (let i = 0; i < W * H; i++) rgba.set([...GROUND, 255], i * 4);
  const hex = new Map<string, number[]>();
  const rgb = (c: string) => {
    let v = hex.get(c);
    if (!v) {
      const h = c.replace("#", "");
      const f = h.length === 3 ? h.split("").map((d) => d + d).join("") : h.slice(0, 6);
      hex.set(c, (v = [0, 2, 4].map((k) => parseInt(f.slice(k, k + 2), 16))));
    }
    return v;
  };
  let top = GAP;
  rows.forEach((row, ri) => {
    const { w: cw, h: ch } = cells[ri];
    row.frames.forEach((g, fi) => {
      // Each frame stands on the foot of its cell, in the middle across.
      const ox = GAP + fi * (cw + GAP) + Math.floor((cw - (g[0]?.length ?? 0)) / 2);
      const oy = top + (ch - g.length);
      g.forEach((line, y) =>
        line.forEach((c, x) => {
          if (!c || !c.startsWith("#")) return;
          const [r, gg, b] = rgb(c);
          for (let sy = 0; sy < SCALE; sy++)
            for (let sx = 0; sx < SCALE; sx++) {
              const i = (((oy + y) * SCALE + sy) * W + (ox + x) * SCALE + sx) * 4;
              rgba[i] = r;
              rgba[i + 1] = gg;
              rgba[i + 2] = b;
            }
        })
      );
    });
    top += ch + GAP;
  });
  return writePng({ w: W, h: H, rgba });
}

// --- What is drawn ---------------------------------------------------------------------------------------------------------

const DAY = skyFor(new Date(2026, 5, 15, 12), "day");
const viewAt = (t: number, more: Partial<View> = {}): View => ({ sky: DAY, t, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x: -999, y: -999 }, flourish: null, facing: 1, troll: null, flags: [], enemies: [], boss: null, cleared: [], runeAt: null, grounds: null, ...more }) as View;
const wide = () => Object.assign(view, { camX: 0, camY: 0, camXf: 0, camYf: 0, w: 4000, h: 4000, reduced: false });
/** Rows of a figure from its frames by name: a state is the name before its first comma or colon, its number off. */
function byName(frames: { name: string; px: Grid }[]): Row[] {
  const rows: Row[] = [];
  for (const f of frames) {
    const state = stateOfFrame(f.name);
    const row = rows.find((r) => r.state === state) ?? rows[rows.push({ state, frames: [] }) - 1];
    row.frames.push(f.px);
  }
  return rows;
}

/** Him: every frame of his tables (the kit's and the page's own in motion, order 73), in the states they keep (still, running, in the air ...). */
function him(): Row[] {
  const w = 10 + 2 * MARGIN;
  const h = 16 + 2 * MARGIN;
  const ROWS = HIM_ROWS.map(([state, keys]) => [state, keys as (keyof typeof SHEET)[]] as [string, (keyof typeof SHEET)[]]);
  const listed = new Set(ROWS.flatMap(([, ks]) => ks));
  // A frame his tables gain comes in a row of its own.
  for (const k of Object.keys(SHEET) as (keyof typeof SHEET)[]) if (!listed.has(k)) ROWS.push([k, [k]]);
  return ROWS.map(([state, keys]) => ({ state, frames: keys.flatMap((k) => [SHEET[k]].flat()).map((f) => frameGrid(f as Frame, w, h, MARGIN, MARGIN)) }));
}

/** Every enemy look in every level it is met in: its states glammed in each lean (alike leans once), its natural self, its marks. */
async function enemies(): Promise<Map<string, Row[]>> {
  const all = await census(true);
  const out = new Map<string, Row[]>();
  const looks = new Map<string, [string, (typeof all)[string]][]>();
  for (const [key, c] of Object.entries(all)) {
    const look = key.slice(0, key.lastIndexOf("@"));
    (looks.get(look) ?? looks.set(look, []).get(look)!).push([c.level, c]);
  }
  for (const [look, seen] of looks) {
    // One grid for every frame of the look, so its frames line up from row to row.
    const states = (c: (typeof all)[string]) => [
      [ENEMY_STATES.still, c.idle, ENEMY.warning],
      [ENEMY_STATES.moving, c.move, ENEMY.warning],
      ...(c.windup ? [[ENEMY_STATES.windup, [c.windup], ENEMY.warning] as const] : []),
      [ENEMY_STATES.breaking, c.death, ""]
    ] as const;
    const blocks = seen.map(([level, c]) => ({ level, states: states(c) }));
    const first = seen[0][1];
    const rest = [[ENEMY_STATES.natural, first.natural, ROLES.calm], ...(first.marks ? [[ENEMY_STATES.marks, [first.marks], ""] as const] : [])] as const;
    // Each state's frames on one grid, so they line up along the row; what the look draws plain (a jumper's ripple, its splash)
    // laid over the outlined shape without an outline, as the page draws it (order 38).
    const take = (ds: readonly { rects: (Rect & { plain?: true })[] }[], rim: string) => {
      const both = grids(ds.flatMap((d) => [d.rects.filter((r) => !r.plain), d.rects.filter((r) => r.plain)]));
      return ds.map((_, i) => {
        const g = rim ? outline(both[2 * i], rim) : pad(both[2 * i]);
        both[2 * i + 1].forEach((row, y) => row.forEach((c, x) => c && (g[y + 2][x + 2] = c)));
        return g;
      });
    };
    const rows: (Row & { levels: string[] })[] = [];
    for (const b of blocks) {
      const mine = b.states.map(([state, ds, rim]) => ({ state, frames: take(ds, rim) }));
      // Levels that lean alike draw alike: their rows once, naming every level.
      const same = rows.length >= mine.length && rows.find((_r, i) => i % mine.length === 0 && mine.every((m, j) => rows[i + j] && rows[i + j].state.startsWith(m.state) && sameRow(rows[i + j].frames, m.frames)));
      if (same) {
        const i = rows.indexOf(same);
        for (let j = 0; j < mine.length; j++) rows[i + j].levels.push(b.level);
      } else for (const m of mine) rows.push({ ...m, levels: [b.level] });
    }
    for (const [state, ds, rim] of rest) rows.push({ state, frames: take(ds, rim), levels: [] });
    out.set(look, rows.map((r) => ({ state: r.levels.length && seen.length > 1 ? `${r.state}, glammed as at ${r.levels.join(", ")}` : r.state, frames: r.frames })));
  }
  return out;
}

/** Two pixels of nothing round a grid, as the outline gives an outlined one, so both sit alike. */
const pad = (g: Grid): Grid => {
  const w = (g[0]?.length ?? 0) + 4;
  return [Array(w).fill(""), Array(w).fill(""), ...g.map((r) => ["", "", ...r, "", ""]), Array(w).fill(""), Array(w).fill("")];
};

/** The bosses' sheets (the troll, the plough, the serpent) in rows by state. */
function bosses(): Map<string, Row[]> {
  wide();
  const out = new Map<string, Row[]>();
  const b = bossSheets();
  out.set("troll", byName(b.troll));
  out.set("plough", byName(b.plough));
  out.set("serpent", byName(serpentSheets().serpent));
  return out;
}

/** Loki at each of his four stages (glammed, the wig off, the shades off, the jacket off) through every move and its tell, and plain, by the encore's own art. */
function loki(): Row[] {
  wide();
  const T = 1000;
  const at = (phase: LokiPhase, hits: number, age: number, more: Partial<Loki> = {}) => {
    const s = createLoki(LOKI_DEF);
    Object.assign(s, { phase, since: T - age, hits, x: LOKI_DEF.home, dir: -1, aim: LOKI_DEF.floor }, more);
    return record(() => ENCORE.art.boss!(s, viewAt(T, { boss: s })));
  };
  // His moves in the order of `LOKI_MOVES` (their names, in both languages, are the figures' table's).
  const MOVES: [string, LokiPhase, number, Partial<Loki>?][] = (
    [
      ["asleep", 10],
      ["waking", 60],
      ["strut", 10, { x: LOKI_DEF.home }],
      ["strut", 10, { x: LOKI_DEF.home + 4 }],
      ["strut", 10, { x: LOKI_DEF.home + 8 }],
      ["club", 30],
      ["slam", 8, { wave: { x: LOKI_DEF.home, at: T - 8 } }],
      ["rev", 30],
      ["charge", 10],
      ["ring", 30, { ring: { x: LOKI_DEF.home - 60, y: LOKI_DEF.floor, fixed: false } }],
      ["bite", 10, { ring: { x: LOKI_DEF.home - 60, y: LOKI_DEF.floor, fixed: true } }],
      ["pose", 10],
      ["pose", 40],
      ["reel", 5]
    ] as [LokiPhase, number, Partial<Loki>?][]
  ).map(([phase, age, more], i) => [LOKI_MOVES[i], phase, age, more]);
  const stages = LOKI_STAGES;
  // He reels from the hit that knocks off the next piece: drawn with that hit counted.
  const drawn = stages.map((_, hits) => MOVES.map(([, phase, age, more]) => at(phase, phase === "reel" ? Math.min(3, hits + 1) : hits, age, more)));
  const plain = [at("plain", 3, 10), at("plain", 3, 70), at("leave", 3, 20)];
  const gs = grids([...drawn.flat(), ...plain]);
  const rows: Row[] = stages.map((stage, i) => ({ state: `${stage}: ${MOVES.map(([m]) => m).join("; ")}`, frames: gs.slice(i * MOVES.length, (i + 1) * MOVES.length) }));
  rows.push({ state: LOKI_PLAIN, frames: gs.slice(stages.length * MOVES.length) });
  return rows;
}

/** A level's carriers, a row each (alike ones once), at four moments of their round, each where it is then. */
function carriers(def: LevelDef): Row[] {
  wide();
  const rows: Row[] = [];
  def.carriers.forEach((d, i) => {
    const period = Math.max(4, carrierPeriod(d));
    const shown: number[] = [];
    for (let t = 0; t < period && shown.length < 4; t += Math.max(1, Math.floor(period / 16))) if (carrierShown(d, t) && (shown.length === 0 || t - shown[shown.length - 1] >= period / 5)) shown.push(t);
    const frames = shown.map((t) => {
      const at = carrierDrawn(d, t, 1);
      view.camX = view.camXf = Math.round(at.x) - 200;
      view.camY = view.camYf = Math.round(at.y) - 200;
      const rs = record(() => (def.art.carrier ? def.art.carrier(i, at, viewAt(t)) : drawCarrier(d, t, 1, false, STAND_LEDGE)));
      // The page draws on the screen, less the camera: where it is on the screen, less where the camera put it.
      return rs.map((r) => ({ ...r, x: r.x - 200, y: r.y - 200 }));
    });
    if (!frames.length || !frames.some((f) => f.length)) return;
    const gs = grids(frames).map(pad);
    if (!rows.some((r) => sameRow(r.frames, gs))) rows.push({ state: `${d.kind} ${i + 1}`, frames: gs });
  });
  return rows;
}

/** What a level's throwers throw, by thrower: in flight in its two frames, and spent (the shield stopped it). */
function thrown(def: LevelDef): Map<string, Grid[]> {
  wide();
  const play = newPlay(def, { hasShield: def.rune > 10 });
  const out = new Map<string, Grid[]>();
  play.enemies.forEach((e, i) => {
    if (e.def.kind !== "thrower") return;
    const look = e.def.look === "gull" ? "gull (thrower)" : e.def.look;
    if (out.has(look)) return;
    const v = viewAt(0, { enemies: play.enemies });
    const shot = (x: number, spent?: number) => ({ x, y: 200, vx: -2, vy: 0.3, born: 0, by: i, spent }) as never;
    const drawn = [shot(200), shot(203), shot(200, 0)].map((s, k) =>
      record(() => {
        v.t = k * 4;
        void (def.art.shot?.(s, v) || drawShot(s));
      })
    );
    out.set(look, grids(drawn).map((g) => outline(g, ENEMY.warning)));
  });
  return out;
}

/** The pickups and things every level has, and the sheep and the heron, from `glance/frames.ts`'s sheets. */
async function things(): Promise<Map<string, Row[]>> {
  const f = await frameSheets(["things", "bench", "bracteate", "rune stone", "flag", "ski pole and feather", "shield", "sheep", "heron"]);
  // Each sheet's rows by the figures' table's rule for its frames' names (`thingState`), so the test can hold their words.
  const rows = (sheet: string, frames: { name: string; px: Grid }[]): Row[] => byName(frames.map((x) => ({ ...x, name: thingState(sheet, x.name) })));
  const of = (name: string, pick: (n: string) => boolean = () => true) => (f[name] ?? []).filter((x) => pick(x.name));
  const out = new Map<string, Row[]>();
  out.set("skilling", rows("skilling", of("things", (n) => n !== "cheese")));
  out.set("cheese", rows("cheese", of("things", (n) => n === "cheese")));
  out.set("bracteate", rows("bracteate", of("bracteate")));
  out.set("rune", rows("rune stone", of("rune stone")));
  out.set("pole", rows("pole", of("ski pole and feather", (n) => n.startsWith("ski"))));
  out.set("feather", rows("feather", of("ski pole and feather", (n) => n.startsWith("feather"))));
  out.set("shield", rows("shield", of("shield")));
  out.set("bench", rows("bench", of("bench")));
  out.set("flag", rows("flag", of("flag")));
  out.set("sheep", rows("sheep", of("sheep")));
  out.set("heron", rows("heron", of("heron")));
  return out;
}

/** Every prop kind every level draws (and the doors drawn from a scene's doors), each piece it is drawn as, from the props kit. */
async function props(): Promise<{ rows: Map<string, Row[]>; used: Record<string, string[]> }> {
  PROPS.pieces = new Map();
  const used: Record<string, string[]> = {};
  for (const st of [...BUILT, { id: "encore" }]) {
    PROPS.used = new Set();
    levelPaint(await loadLevel(st.id), "day");
    // The kiosk's and the yellow house's doors, shut and open, as the props test draws them.
    target({ fillRect() {} } as unknown as CanvasRenderingContext2D);
    for (const open of [false, true]) {
      const door = { id: "d", kind: "door", x: 0, w: 14, h: 30, bottom: 100, sign: "", name: "", href: null, soon: false, secret: false, open, shake: 0 } as never;
      if (st.id === "stortinget") panelDoor(door, PAINT.shopDoor, PAINT.shopDoorPanel);
      if (st.id === "nabolaget") panelDoor(door, PAINT.homeDoor, PAINT.homeDoorPanel);
    }
    used[st.id] = [...PROPS.used];
  }
  const rows = new Map<string, Row[]>();
  for (const [kind, pieces] of PROPS.pieces) {
    const gs = [...pieces.entries()]
      .map(([key, { w, piece }]) => {
        const g = Array.from({ length: piece.h }, () => Array<string>(w).fill(""));
        for (let i = 0; i < piece.runs.length; i += 4) for (let x = 0; x < piece.runs[i + 2]; x++) if (g[piece.runs[i + 1]]) g[piece.runs[i + 1]][piece.runs[i] + x] = piece.ink[piece.runs[i + 3]];
        return { key, g };
      })
      .sort((a, b) => a.g.length * (a.g[0]?.length ?? 0) - b.g.length * (b.g[0]?.length ?? 0));
    // Pieces alike but for their place are one; at most eight to a row, smallest first.
    const seen: Grid[] = [];
    const kept = gs.filter(({ g }) => !seen.some((s) => sameGrid(s, g)) && seen.push(g));
    const r: Row[] = [];
    for (let i = 0; i < kept.length; i += 8) r.push({ state: i ? "its pieces, smallest first, continued" : "its pieces, smallest first", frames: kept.slice(i, i + 8).map((p) => p.g), pieces: kept.slice(i, i + 8).map((p) => p.key) });
    rows.set(kind, r);
  }
  PROPS.pieces = undefined;
  PROPS.used = undefined;
  return { rows, used };
}

/**
 * What the maze draws (order 36), by the maze's own drawing (`@larshansen/maze`): him in the mound with his torch (standing and
 * breathing, running by distance, both ways) and his ghost, an adder along its wave (lying along a corridor and up one, both
 * ways, its tongue in and out), the raven (its head turned each way, blinking), a standing stone (unlit, lit, flaring), the rune
 * key, a teleport stone (ready, cooling, sending him), the mound-dweller.
 */
function maze(): Map<string, Row[]> {
  wide();
  const out = new Map<string, Row[]>();
  // On the sharp canvas, as the maze draws him; the ghost is half see-through there and is drawn here as its colours.
  const text = (draw: () => void) => {
    const rects: Rect[] = [];
    const rec = {
      fillStyle: "" as unknown,
      globalAlpha: 1,
      fillRect(x: number, y: number, w: number, h: number) {
        if (typeof rec.fillStyle === "string" && !rec.fillStyle.startsWith("rgba")) rects.push({ x, y, w, h, c: rec.fillStyle });
      }
    };
    textTarget(new Proxy(rec, { get: (t, k) => (k in t ? (t as Record<string | symbol, unknown>)[k] : () => undefined), set: (t, k, v) => (((t as Record<string | symbol, unknown>)[k] = v), true) }) as unknown as CanvasRenderingContext2D);
    draw();
    return rects;
  };
  Object.assign(view, { k: 1, dpr: 1, camX: 0, camY: 0, camXf: 0, camYf: 0 });
  type View = "side" | "away" | "toward";
  const pose = (moving: boolean, dist: number, facing: 1 | -1, t: number, view: View = "side") => ({ moving, dist, facing, t, view });
  const himRow = (poses: ReturnType<typeof pose>[]) => ({ frames: grids(poses.map((p) => text(() => mazeArt.drawHim(40, 40, p, false, 1, 4)))).map(pad) });
  // His side, and since order 37 his back going up a corridor and his face coming down one, each standing and running (the
  // same four frames of run, by distance), facing the way he last went sideways (his torch on that side).
  // Each sheet's rows in the order of `MAZE_STATES`, whose names (both languages) are the figures' table's.
  const named = (file: string, rows: Omit<Row, "state">[]): Row[] => rows.map((r, i) => ({ ...r, state: MAZE_STATES[file][i] }));
  out.set(
    "maze-him",
    named("maze-him", [
      himRow([pose(false, 0, 1, 0), pose(false, 0, 1, 30), pose(false, 0, 1, 206)]),
      himRow([0, 3, 6, 9].map((d) => pose(true, d, 1, 0))),
      himRow([0, 3, 6, 9].map((d) => pose(true, d, -1, 0))),
      himRow([pose(false, 0, 1, 0, "away"), pose(false, 0, 1, 30, "away")]),
      himRow([0, 3, 6, 9].map((d) => pose(true, d, 1, 0, "away"))),
      himRow([0, 3, 6, 9].map((d) => pose(true, d, -1, 0, "away"))),
      himRow([pose(false, 0, 1, 0, "toward"), pose(false, 0, 1, 30, "toward"), pose(false, 0, 1, 206, "toward")]),
      himRow([0, 3, 6, 9].map((d) => pose(true, d, 1, 0, "toward"))),
      himRow([0, 3, 6, 9].map((d) => pose(true, d, -1, 0, "toward"))),
      { frames: grids([text(() => mazeArt.drawHim(40, 40, pose(false, 0, 1, 0), true, 1, 0)), text(() => mazeArt.drawHim(40, 40, pose(false, 0, 1, 0, "away"), true, 1, 0)), text(() => mazeArt.drawHim(40, 40, pose(false, 0, 1, 0, "toward"), true, 1, 0))]).map(pad) }
    ])
  );
  const ghostRow = (view: View) => ({ frames: grids([0, 3, 6, 9].map((d) => text(() => mazeArt.drawGhost(40, 40, pose(true, d, 1, 0, view))))).map(pad) });
  out.set("maze-ghost", named("maze-ghost", [ghostRow("side"), ghostRow("away"), ghostRow("toward")]));
  out.set(
    "maze-adder",
    named("maze-adder", [
      { frames: grids([0, 4, 8, 12, 16, 20].map((t) => record(() => mazeFigures.drawAdder(40, 40, true, 1, t)))) },
      { frames: grids([0, 4, 8, 12, 16, 20].map((t) => record(() => mazeFigures.drawAdder(40, 40, true, -1, t)))) },
      { frames: grids([0, 7, 14].map((t) => record(() => mazeFigures.drawAdder(40, 40, false, 1, t)))) }
    ])
  );
  const frameRow = (fs: Frame[]) => ({ frames: fs.map((f) => pad(frameGrid(f, f.x1, f.y1))) });
  // The raven whole (order 38): perched, its head toward him, turned the other way, blinking.
  out.set("maze-raven", named("maze-raven", [{ frames: grids([[1, 1, false], [1, -1, false], [1, 1, true]].map(([f, l, b]) => record(() => mazeFigures.drawRavenAt(40, 40, f as 1, l as 1, b as boolean)))).map(pad) }]));
  out.set("maze-stone", named("maze-stone", [frameRow([mazeFigures.STONES.unlit, mazeFigures.STONES.lit, mazeFigures.STONES.flare])]));
  out.set("maze-key", named("maze-key", [frameRow([mazeFigures.KEY])]));
  const portal = { c: 2, r: 2, twin: { c: 0, r: 0 }, pair: 0 };
  out.set("maze-portal", [
    {
      state: MAZE_STATES["maze-portal"][0],
      frames: grids([
        record(() => mazeArt.drawPortal(portal, { t: 0, portalCool: 0, portalFlash: null })),
        record(() => mazeArt.drawPortal(portal, { t: 0, portalCool: 30, portalFlash: null })),
        record(() => mazeArt.drawPortal(portal, { t: 0, portalCool: 60, portalFlash: { pair: 0, age: 2 } }))
      ]).map(pad)
    }
  ]);
  out.set("maze-dweller", named("maze-dweller", [frameRow([mazeFigures.DWELLER[-1], mazeFigures.DWELLER[0], mazeFigures.DWELLER[1]])]));
  return out;
}

/**
 * The mound's own ground and floor as order 57 drew them, and the line map's own pieces (order 65; order 57 drew them and the page of every
 * figure had none): the hill's earth round the corridors at four places, through the night's tint as the mound shows its still layer; a
 * slab of the rotten floor whole, in its three stages of cracks and fallen (still, as with reduced motion: no shake); the map's barrow over
 * a door of the kit's size by day and under snow, its longship at anchor, its hoarding across line 2, its embankment by day and under snow.
 */
function groundPieces(): Map<string, Row[]> {
  const out = new Map<string, Row[]>();
  const hex = (rgb: number[]) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
  const piece = (p: { w: number; h: number; at: (x: number, y: number) => string | null }): Grid => pad(Array.from({ length: p.h }, (_, y) => Array.from({ length: p.w }, (_, x) => p.at(x, y) ?? "")));
  const night = (c: string) => hex(tinted(parseColour(c)!.rgb, "night"));
  const hill = (c: number, r: number): Grid => {
    const n = 3;
    const px = hillBlock(c, r, n);
    const w = n * TILE;
    return pad(Array.from({ length: w }, (_, y) => Array.from({ length: w }, (_, x) => (px[y * w + x] ? night(px[y * w + x]) : ""))));
  };
  out.set("maze-hill", [{ state: MAZE_STATES["maze-hill"][0], frames: [hill(0, 0), hill(7, 3), hill(13, 9), hill(22, 1)] }]);
  wide();
  Object.assign(view, { k: 1, dpr: 1, reduced: true });
  out.set("maze-slab", [{ state: MAZE_STATES["maze-slab"][0], frames: grids([-1, 20, 60, 100, FALL_STEPS].map((age) => record(() => mazeArt.drawCrumble(3, 2, age)))).map(pad) }]);
  view.reduced = false;
  const door = { w: TILE, h: 2 * TILE } as Door;
  out.set("map-barrow", [{ state: MAP_STATES["map-barrow"][0], frames: [piece(KART_PIECES.barrow(door, false)), piece(KART_PIECES.barrow(door, true))] }]);
  out.set("map-longship", [{ state: MAP_STATES["map-longship"][0], frames: [piece(KART_PIECES.longship())] }]);
  out.set("map-hoarding", [{ state: MAP_STATES["map-hoarding"][0], frames: [piece(KART_PIECES.hoarding())] }]);
  out.set("map-embankment", [{ state: MAP_STATES["map-embankment"][0], frames: [piece(KART_PIECES.embankment(false)), piece(KART_PIECES.embankment(true))] }]);
  return out;
}

/** What answers him (order 54, `alive/answers.ts`): its birds, its plants a row a level's tuft, its rope; flakes, prints and rings are not figures. */
async function answerSheets(): Promise<Map<string, Row[]>> {
  const out = new Map<string, Row[]>();
  const seen = new Set<string>();
  const row = (state: string, fs: Frame[]): Row => ({ state, frames: fs.map((f) => pad(frameGrid(f, f.x1, f.y1))) });
  for (const st of BUILT) {
    await loadLevel(st.id);
    for (const a of answersOf(st.id)) {
      const kind = figureOf(a);
      if (!kind) continue;
      const file = `answer-${kind}`;
      const rows = out.get(file) ?? out.set(file, []).get(file)!;
      if (a.kind === "flock" && !rows.length) rows.push(row("sitting, and pecking", [a.bird.perched, a.bird.pecking]), row("flying off", [a.bird.up, a.bird.down]));
      if (a.kind === "stems" && !seen.has(a.plant.name)) seen.add(a.plant.name), rows.push(row("upright, and bending aside either way", [2, 1, 3, 0, 4].map((i) => a.plant.leans[i])));
      if (a.kind === "rope" && !rows.length) rows.push(row("hanging, and swinging", [0, -1, 1, -2, 2].map((d) => ropePiece(a, a.spans[0].x1 - a.spans[0].x0, a.sag + d))));
      // Order 55: water birds, each afloat and dabbling, facing right and left.
      if (a.kind === "paddle" && !rows.length) for (const b of a.birds) rows.push(row("afloat, and dabbling", [b.afloat, b.dabbling, b.left.afloat, b.left.dabbling]));
    }
  }
  return out;
}

// --- The run ---------------------------------------------------------------------------------------------------------------

mkdirSync(dir, { recursive: true });
const sheets = new Map<string, Row[]>();
sheets.set("him", him());
for (const [look, rows] of await enemies()) sheets.set(`enemy-${look}`, rows);
for (const [boss, rows] of bosses()) sheets.set(`boss-${boss}`, rows);
sheets.set("boss-loki", loki());
for (const [file, rows] of maze()) sheets.set(file, rows);
for (const [file, rows] of groundPieces()) sheets.set(file, rows);
// The portraits in the talk panel (order 47): Loki's six expressions a row, a row a stage of the fight; the hero's four.
const portraitRow = (state: string, fs: Frame[]): Row => ({ state, frames: fs.map((f) => frameGrid(f, f.x1, f.y1)) });
sheets.set("portrait-loki", ["glammed", "the wig knocked off", "the shades knocked off", "plain"].map((st, i) => portraitRow(`his face, ${st}`, LOKI_FACES.map((f) => lokiPortrait(f, i)))));
sheets.set("portrait-hero", [portraitRow("his face, quiet", HERO_FACES.map((f) => heroPortrait(f)))]);
// The raven's three in the mound (order 48).
sheets.set("portrait-raven", [portraitRow("its face, quiet", RAVEN_FACES.map((f) => ravenPortrait(f)))]);
const throws = new Map<string, { level: string; frames: Grid[] }[]>();
for (const st of BUILT) {
  const def = await loadLevel(st.id);
  if (def.carriers.length) sheets.set(`carrier-${def.id}`, carriers(def));
  for (const [look, frames] of thrown(def)) (throws.get(look) ?? throws.set(look, []).get(look)!).push({ level: def.id, frames });
}
for (const [look, seen] of throws) {
  const rows: (Row & { levels: string[] })[] = [];
  for (const s of seen) {
    const same = rows.find((r) => sameRow(r.frames, s.frames));
    if (same) same.levels.push(s.level);
    else rows.push({ state: "", frames: s.frames, levels: [s.level] });
  }
  sheets.set(`thrown-${look}`, rows.map((r) => ({ state: `${THROWN_STATE.en} (${r.levels.join(", ")})`, frames: r.frames })));
}
for (const [kind, rows] of await things()) sheets.set(`${kind === "sheep" || kind === "heron" ? "harmless" : "pickup"}-${kind}`, rows);
const { rows: propRows, used } = await props();
for (const [kind, rows] of propRows) sheets.set(`prop-${kind}`, rows);
for (const [file, rows] of await answerSheets()) sheets.set(file, rows);

const kinds = await figureKinds(used);
const listed = new Map<string, FigureKind>(kinds.map((k) => [k.file, k]));
const json: { file: string; name: { en: string; nb: string } | null; levels: string[]; states: { en: string; nb: string }[]; pieces?: string[][] }[] = [];
/** States the figures' table has no words for (`stateWords`): said, and the run fails. */
const unnamed: string[] = [];
for (const [file, rows] of sheets) {
  const k = listed.get(file);
  if (!rows.length || !rows.some((r) => r.frames.length)) {
    console.log(`nothing drawn: ${file}`);
    continue;
  }
  writeFileSync(join(dir, `${file}.png`), sheet(rows));
  // Each state in both languages (order 37, ADR 0016); a prop's rows keep the keys of their pieces beside them.
  const states = rows.map((r) => stateWords(r.state) ?? (unnamed.push(`${file}: ${r.state}`), { en: r.state, nb: "" }));
  json.push({ file: `${file}.png`, name: FIGURE_NAMES[file] ?? null, levels: k?.levels ?? [], states, ...(rows.some((r) => r.pieces) ? { pieces: rows.map((r) => r.pieces ?? []) } : {}) });
}
// What the tables list and nothing drew, and what was drawn with no name, are said, not left out.
for (const k of kinds) if (!sheets.has(k.file)) console.log(`listed, not drawn: ${k.file}`);
for (const j of json) if (!j.name) console.log(`drawn, no name: ${j.file}`);
for (const u of unnamed) console.log(`a state with no words in STATE_WORDS: ${u}`);
writeFileSync(join(dir, "figures.json"), JSON.stringify(json, null, 1) + "\n");
console.log(`${json.length} sheets and figures.json in ${dir}`);
if (unnamed.length) process.exit(1);
