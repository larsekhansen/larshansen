import { ctx, lights, target, view } from "@larshansen/pixelkit/paint";
import type { LevelDef, View } from "../levels/types";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { ANY_METHOD, parseColour, skyOf } from "./fields";
import { drawTiles, drawWater } from "./tiles";
import { farDown } from "./farpass";
import { LANGKAIA_MID, MID, drawMidground } from "../alive/midground";
import { STRIP, skirtSpans } from "../alive/rise";
import "../alive/ground";
import "../alive/props";

// For the tests only (order 81, ADR 0063), never imported by the page: whether a layer's own share of the vertical opens a gap. A
// level's layers are drawn as the page draws them (`farPass` in main.ts: each far layer and the mid-ground `(1 - f) * rise` higher
// than the ground, its foot copied down under it; upright, the far view moved down round him) into a context that keeps only which
// pixels are covered, and the holes are counted: what nothing covers that is not joined to the open sky above (the sky showing under
// a layer's foot, between it and the layer in front), and in a level under the ground anything nothing covers. The same view with no
// share of the vertical is the measure: the parallax may open no hole the level did not have.

/** How opaque a fill style is (a gradient or a pattern counts as paint): worked out once a style. */
const ALPHA = new Map<unknown, number>();
function alphaOf(style: unknown): number {
  let a = ALPHA.get(style);
  if (a === undefined) {
    a = typeof style === "string" ? parseColour(style)?.a ?? 0 : 1;
    if (typeof style === "string") ALPHA.set(style, a);
  }
  return a;
}

/** A context that draws nothing and keeps which pixels of the view are covered (by any paint not clear). */
function coverage(w: number, h: number, sky: ReadonlySet<unknown> = new Set()) {
  const px = new Uint8Array(w * h);
  let style: unknown = "#000000";
  let ty = 0;
  /** The outlines of the path being made: straight lines only (order 141: Korketrekkeren's hill is one outline a colour, and counted as nothing). */
  const path: [number, number][][] = [];
  const base = {
    globalAlpha: 1,
    globalCompositeOperation: "source-over",
    canvas: { width: w, height: h },
    get fillStyle() {
      return style;
    },
    set fillStyle(v: unknown) {
      style = v;
    },
    setTransform(_a: number, _b: number, _c: number, _d: number, _e: number, f: number) {
      ty = f;
    },
    createLinearGradient: () => ({ addColorStop: () => undefined }),
    beginPath() {
      path.length = 0;
    },
    moveTo(x: number, y: number) {
      path.push([[x, y]]);
    },
    lineTo(x: number, y: number) {
      if (path.length) path[path.length - 1].push([x, y]);
      else path.push([[x, y]]);
    },
    fill() {
      // Row by row: what lies between the lines the row's middle crosses, in pairs, as rectangles.
      for (let yy = 0; yy < h; yy++) {
        const at = yy + 0.5 - ty;
        const cut: number[] = [];
        for (const o of path)
          o.forEach(([ax, ay], i) => {
            const [bx, by] = o[(i + 1) % o.length];
            if (ay <= at !== by <= at) cut.push(ax + ((at - ay) / (by - ay)) * (bx - ax));
          });
        cut.sort((a, b) => a - b);
        for (let i = 0; i + 1 < cut.length; i += 2) this.fillRect(cut[i], yy - ty, cut[i + 1] - cut[i], 1);
      }
    },
    fillRect(x: number, y: number, rw: number, rh: number) {
      // Any paint over the sky is something seen there (a gradient, a wash): only a clear colour leaves it open.
      if (this.globalAlpha <= 0 || (this.globalCompositeOperation !== "source-over" && this.globalCompositeOperation !== "destination-over")) return;
      if (alphaOf(style) <= 0) return;
      // A colour the level paints as sky (`Art.farSky`) is sky.
      if (sky.has(style)) return;
      const x0 = Math.max(0, Math.floor(x));
      const y0 = Math.max(0, Math.floor(y + ty));
      const x1 = Math.min(w, Math.ceil(x + rw));
      const y1 = Math.min(h, Math.ceil(y + ty + rh));
      for (let yy = y0; yy < y1; yy++) px.fill(1, yy * w + x0, yy * w + Math.max(x0, x1));
    }
  };
  Object.setPrototypeOf(base, ANY_METHOD);
  return { ctx: base as unknown as CanvasRenderingContext2D, px };
}

/** A camera to check: where it stands, how far above where it rests for the street (`rise`), and where he stands (his middle). */
export interface Camera {
  x: number;
  y: number;
  rise: number;
  him: { x: number; y: number };
}

/** How wide a hole may open before it is a gap (art pixels): sky seen anew between two rows of trees or through a scaffold is narrower. */
export const GAP = 32;

/**
 * The gaps the layers' share of the vertical opens in a view of a level at a camera (`Camera`), as `x, y, width x height`: each run of
 * pixels it leaves uncovered that the same view with no share had covered, under the open sky (not joined to it; under the ground
 * anywhere), wider than `GAP`, and with nothing next to it that was open before: a band opened under a layer's foot, not a thing
 * that moved in front of sky (a beam, a cable, a gull leaves its old place open beside the sky it was in). None wanted.
 */
export function gaps(def: LevelDef, map: TileMap, size: { w: number; h: number }, cam: Camera): string[] {
  const { w, h } = size;
  const base = coverOf(def, map, size, cam, false);
  const all = coverOf(def, map, size, cam, true);
  const last = w * (h - 1);
  const near = (i: number) => {
    const x = i % w;
    return [i - w, i + w, x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1].filter((j) => j >= 0 && j < last);
  };
  // Marks what is joined to the seeds and passes `ok`, and gives it back.
  const flood = (seeds: number[], ok: (j: number) => boolean, mark: Uint8Array): number[] => {
    const todo = seeds.slice();
    const got = seeds.slice();
    for (const i of seeds) mark[i] = 1;
    while (todo.length) for (const j of near(todo.pop()!)) if (ok(j) && !mark[j]) (mark[j] = 1), todo.push(j), got.push(j);
    return got;
  };
  const open = new Uint8Array(w * h);
  if (!def.underground) flood([...Array(w).keys()].filter((x) => !all[x]), (j) => !all[j], open);
  // What the share left open that was covered: under the sky, a hole.
  const fresh = (j: number) => !all[j] && !open[j] && !!base[j];
  const seen = new Uint8Array(w * h);
  const out: string[] = [];
  for (let i = 0; i < last; i++) {
    if (!fresh(i) || seen[i]) continue;
    // One run of them (every pixel of it was covered before, so what was open before beside it is outside it).
    let x0 = w, x1 = -1, y0 = h, y1 = -1, beside = false;
    for (const j of flood([i], fresh, seen)) {
      const x = j % w;
      const y = (j - x) / w;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
      if (!beside) for (const k of near(j)) if (!base[k]) beside = true;
    }
    if (!beside && x1 - x0 + 1 > GAP) out.push(`${x0}, ${y0}, ${x1 - x0 + 1} x ${y1 - y0 + 1}`);
  }
  return out;
}

/** Which pixels of the view the level's layers cover (1) at a camera, with their share of the vertical or not. */
export function coverOf(def: LevelDef, map: TileMap, size: { w: number; h: number }, cam: Camera, share: boolean): Uint8Array {
  const sky = skyOf(def, "day");
  const was = { ...view, g: ctx() };
  Object.assign(view, { w: size.w, h: size.h, k: 1, reduced: false });
  const v: View = { sky, t: 0, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: cam.him, flourish: null, facing: 1, troll: null, flags: [], enemies: [], boss: null, cleared: [], runeAt: null, grounds: null };
  const all = new Uint8Array(size.w * size.h);
  const take = (px: Uint8Array) => {
    for (let i = 0; i < px.length; i++) all[i] |= px[i];
  };
  const art = def.art;
  const mids = art.midground ?? (def.id === "langkaia" ? LANGKAIA_MID : undefined);
  view.camYf = cam.y;
  const dy = farDown(cam.him.y, def);
  const painted = new Set<unknown>(art.farSky ?? []);
  const layers: [number, (() => void) | undefined][] = [
    [0.12, art.far && (() => art.far!(v))],
    [0.2, art.mid && (() => art.mid!(v))],
    [0.4, art.near && (() => art.near!(v))],
    [MID, mids && (() => drawMidground(def, mids, map, art.ground(0).top))]
  ];
  for (const [f, draw] of layers) {
    if (!draw) continue;
    const s = share ? Math.round((1 - f) * cam.rise) : 0;
    const c = coverage(size.w, size.h, painted);
    target(c.ctx);
    view.camX = Math.floor(cam.x);
    view.camXf = cam.x;
    view.camY = view.camYf = Math.floor(cam.y) + dy + s;
    c.ctx.setTransform(1, 0, 0, 1, 0, dy);
    draw();
    c.ctx.setTransform(1, 0, 0, 1, 0, 0);
    lights.length = 0;
    // Its skirt (`skirt` in `alive/rise.ts`, as feel's `skirt` calls it): moved up, its foot copied `s` down within its spans (none for
    // the mid-ground with a bank, which runs to the view's foot); moved down under the ground, its top copied up.
    const banked = !!mids && !mids.spans;
    if (s && !(f === MID && banked)) {
      const px = c.px.slice();
      if (s > 0) {
        const spans = skirtSpans(map, def, Math.floor(cam.x), Math.floor(cam.y), s, size.w, size.h, banked ? (mids!.sink ?? 4) - Math.round((1 - MID) * cam.rise) : null);
        for (let x = 0; x < size.w; x++) {
          const [t, b] = spans[Math.floor(x / STRIP)];
          for (let y = Math.max(t, s); y < b; y++) if (!px[y * size.w + x] && c.px[(y - s) * size.w + x]) px[y * size.w + x] = 1;
        }
      }
      if (s < 0 && def.underground) {
        const was = px.slice();
        for (let y = 0; y < size.h; y++) {
          const from = y - s;
          if (from >= size.h) continue;
          for (let x = 0; x < size.w; x++) if (!px[y * size.w + x] && was[from * size.w + x]) px[y * size.w + x] = 1;
        }
      }
      take(px);
    } else take(c.px);
  }
  // The street: its backdrop, its water and its tiles, at the camera.
  const c = coverage(size.w, size.h);
  target(c.ctx);
  view.camX = Math.floor(cam.x);
  view.camXf = cam.x;
  view.camY = view.camYf = Math.floor(cam.y);
  art.back(v);
  drawWater(map, 0);
  drawTiles(map, art, sky, def.underground);
  lights.length = 0;
  take(c.px);
  target(was.g);
  Object.assign(view, { w: was.w, h: was.h, k: was.k, camX: was.camX, camY: was.camY, camXf: was.camXf, camYf: was.camYf, reduced: was.reduced });
  return all;
}
