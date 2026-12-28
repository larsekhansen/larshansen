import { ctx, layerOrigin, mix, seeded, view } from "@larshansen/pixelkit/paint";
import { WHITE } from "@larshansen/pixelkit/palette";
import { TILE } from "@larshansen/pixelkit/config";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { darker, drawFar, farPiece, lighter, type Brush, type Far } from "./far";
import { DRESSED } from "./dressed";
import { deckAt, openAt, streetAt, streetLine, surfaceAt, wetAt, type Grounded } from "./rise";
import { hashed } from "./seeds";
import { crown } from "./crown";
import { BIRCH, LEAF, NEEDLE } from "./craft";
import { spedX } from "./depth";

// The mid-ground (order 81, G42, ADR 0063): a row of buildings, trees, ships and towers between the near layer (0.4) and the street,
// on a canvas of its own at `MID` of the camera's speed, so the picture has a step between the near hills and the lane. Each level
// says what stands in it (`Art.midground`, data in its own file; Langkaia's, the first script's level, here). Its pieces stand on the
// street's line (`alive/rise.ts`) a little behind it, on a bank of land run down under them, so a view that stands above the street
// (the layer then moves down less than the ground, ADR 0063's vertical share) shows the land they stand on, never a gap. Hazed
// toward the air between the near layer and the street (`midHaze`), with its windows lit after dusk as the far pieces' are. Each
// piece is painted once and copied (ADR 0036).

/** How fast it goes, as a share of the camera's speed. */
export const MID = 0.6;
/** How far a piece's foot runs down under it into the bank (art pixels), so it stands in it, not on its rim. */
const PLINTH = 3;

export type MidKind = "house" | "block" | "church" | "tree" | "spruce" | "birch" | "ship" | "crane" | "warehouse" | "cabin" | "tower" | "wall" | "hedge" | "tent" | "pillar" | "turf";

export interface Midground {
  kinds: readonly MidKind[];
  /** Its own random numbers: the same row every visit. */
  seed: number;
  /** The mean gap between pieces (art pixels of the layer): 60 unless said. */
  gap?: number;
  /** Snow on roofs and boughs. */
  snow?: boolean;
  /** The walls its houses are painted in (Oslo's ochre, brick, cream and pale grey unless said). */
  walls?: readonly string[];
  /** How far under the street's line its feet stand (art pixels): 4 unless said. */
  sink?: number;
  /** Where along the level (world x, art pixels) it stands, when not all of it: a tunnel has none. */
  spans?: readonly (readonly [number, number])[];
  /**
   * Where along its row (its own pixels over its share of the camera's speed: world x, about) nothing of it stands since Loki dressed the city up
   * (order 141): his things, and what the birds do there, are farther off and would be seen in pieces behind it. With `?undressed` it all stands.
   */
  stage?: Stage;
  /** From here on along its row (as `stage` counts) its houses are a town's a thousand years younger, low, of timber, turf on their roofs (order 143); with `?undressed` they are not. */
  old?: number;
  /** The colour of the bank it stands on (the level's ground's top where it starts unless said). */
  bank?: string;
  /**
   * Order 103 (item 3): a second row a little farther, at `FARTHER` of the camera's speed on the same canvas, a fifth smaller, behind
   * the first: its kinds and its mean gap (90 unless said). A speed of its own where a level had fewest.
   */
  farther?: { kinds: readonly MidKind[]; gap?: number; stage?: Stage };
}

/**
 * Stretches kept free for what is farther off (order 141). With a third number what stands there is not taken away but steps aside by so many
 * of its row's pixels (order 142): where it is alone, the level would else lose a speed (`speeds.test.ts`).
 */
export type Stage = readonly (readonly [number, number, number?])[];
export const offStage = (stage: Stage | undefined, x0: number, x1: number) => DRESSED.on && !!stage?.some(([a, b, by]) => by === undefined && x1 > a && x0 < b);
/** How far a piece steps aside for it (0: it stands where it stood). */
export const aside = (stage: Stage | undefined, x0: number, x1: number) => (DRESSED.on && stage?.find(([a, b, by]) => by !== undefined && x1 > a && x0 < b)?.[2]) || 0;

/** The farther row's share of the camera's speed (order 103). */
export const FARTHER = 0.5;

/** Langkaia's (the first script's level, so its mid-ground is here, in feel's file): warehouses and ships along the quays. */
export const LANGKAIA_MID: Midground = { kinds: ["warehouse", "ship", "crane", "warehouse", "ship"], seed: 41, gap: 70 };

/** The mid-ground's haze in a level: between the near layer's and the street's, none where the level has none. */
export const midHaze = (near: number) => near * 0.6;

const WALLS = ["#c2a46a", "#a46a5c", "#d8cbb0", "#9aa7ad", "#b48a68"];
const ROOF = "#4a4446";
const GLASS = "#3b4d5c";
const STONE = ["#8d8a80", "#a29f94", "#6f6c65"];
const SNOW = "#e4ebf1";
/** The old town's logs, and the turf on its roofs. */
const TIMBER = "#6a5342";
const TURF = "#58683c";
const HULL = ["#2f3b4a", "#7a2f2a", "#24303b"];

/** Each kind's size range (width, height) in art pixels. */
const SIZE: Record<MidKind, { w: [number, number]; h: [number, number] }> = {
  house: { w: [18, 28], h: [24, 34] },
  block: { w: [24, 34], h: [34, 48] },
  church: { w: [20, 26], h: [44, 58] },
  tree: { w: [16, 24], h: [22, 32] },
  spruce: { w: [12, 18], h: [24, 38] },
  birch: { w: [12, 16], h: [24, 34] },
  ship: { w: [40, 60], h: [22, 30] },
  crane: { w: [28, 36], h: [44, 56] },
  warehouse: { w: [34, 48], h: [18, 24] },
  cabin: { w: [16, 22], h: [12, 16] },
  tower: { w: [14, 18], h: [32, 42] },
  wall: { w: [30, 42], h: [14, 18] },
  hedge: { w: [20, 32], h: [6, 9] },
  tent: { w: [20, 28], h: [14, 18] },
  pillar: { w: [8, 12], h: [70, 90] },
  turf: { w: [22, 30], h: [14, 18] }
};

export interface MidPiece {
  /** Its left, in the layer's own pixels. */
  x: number;
  kind: MidKind;
  w: number;
  h: number;
  v: number;
}

const ROWS = new Map<string, MidPiece[]>();

/** The row's pieces along a level `width` art pixels wide, made once; `far`, the farther row's (order 103: a fifth smaller). */
export function midPieces(id: string, m: Midground, width: number, far = false): MidPiece[] {
  const old = DRESSED.on ? (m.old ?? Infinity) * (far ? FARTHER : MID) : Infinity;
  const key = `${id} ${width}${far ? " farther" : ""}${old < Infinity ? " old" : ""}`;
  let list = ROWS.get(key);
  if (list) return list;
  const r = seeded(m.seed * 104729 + (far ? 11 : 7));
  const gap = far ? m.farther?.gap ?? 90 : m.gap ?? 60;
  const kinds = far ? m.farther?.kinds ?? [] : m.kinds;
  const k = far ? 0.8 : 1;
  list = [];
  for (let x = -400 + Math.floor(r() * gap); kinds.length && x < width * (far ? FARTHER : MID) + 400; ) {
    const kind = kinds[Math.floor(r() * kinds.length)];
    const s = SIZE[kind];
    const w = Math.round((s.w[0] + r() * (s.w[1] - s.w[0])) * k);
    const h = Math.round((s.h[0] + r() * (s.h[1] - s.h[0])) * k);
    const v = Math.floor(r() * 1000);
    // (In the other's place, on the same middle: the row is the same row.)
    list.push(kind === "house" && x >= old ? { x: x - 3, kind: "turf", w: w + 6, h: Math.round(h * 0.6), v } : { x, kind, w, h, v });
    x += w + Math.round(gap * (0.3 + r() * 1.2));
  }
  ROWS.set(key, list);
  return list;
}

/** A piece as painted: its shape over a plinth `PLINTH` deep, in its own tones. */
export function midPiece(p: MidPiece, m: Midground): Far {
  const snow = !!m.snow;
  const walls = m.walls ?? WALLS;
  return farPiece(`mid ${p.kind} ${p.w}x${p.h} ${p.v} ${snow ? "s" : ""} ${walls.join(",")}`, p.w, p.h + PLINTH, (b) => {
    const r = seeded(hashed(p.v, p.w, p.h));
    const wall = walls[p.v % walls.length];
    // Its foot, sunk into the bank: a house's wall and a tower's stone go on down; a tree's trunk is in the bank.
    if (p.kind !== "tree" && p.kind !== "spruce" && p.kind !== "birch" && p.kind !== "hedge" && p.kind !== "ship") b.fill(0, p.w, 1, PLINTH, darker(p.kind === "tower" || p.kind === "wall" ? STONE[2] : wall, 0.45));
    paintKind(b, p.kind, p.w, p.h, PLINTH, wall, snow, r, chimneyOf(p));
  });
}

/** A chimney's brick. */
const CHIMNEY = "#6b4a42";
/** A chimney on a piece's roof: its left column, its foot and top rows counted up from the piece's foot (plinth included). */
interface Chimney {
  x: number;
  from: number;
  to: number;
}

/**
 * Order 86: the chimney of a house (every other one, by its shape's number) or a cabin, which smokes; none on anything else. A house's
 * stands on its roof's slope at seven tenths of its width and rises three rows over it; a cabin's stands in its turf.
 */
function chimneyOf(p: MidPiece): Chimney | null {
  const top = PLINTH + p.h;
  if (p.kind === "house" && p.v % 2 === 0) {
    const roof = Math.max(5, Math.round(p.h * 0.25));
    const x = Math.round(p.w * 0.72);
    const k = Math.min(x, p.w - 1 - x - 1);
    const surface = top - roof + k + 1;
    return { x, from: surface, to: Math.min(top, surface + 3) };
  }
  if (p.kind === "turf" && p.v % 3) return { x: Math.round(p.w * 0.4), from: top, to: top };
  if (p.kind === "cabin") return { x: Math.round(p.w * 0.68), from: top - 3, to: top };
  return null;
}

/**
 * Order 86: where a piece of the row smokes from, if it does (`alive/air.ts`): its x from the piece's left and how far up from its foot
 * (plinth included) the smoke starts. A house's or a cabin's chimney; a ship's funnel, where the ship has one (the painter's own second
 * number, as `paintKind` draws it: a funnel or a mast).
 */
export function smokeFrom(p: MidPiece): { x: number; up: number } | null {
  const c = chimneyOf(p);
  if (c) return { x: c.x + 1, up: c.to + 1 };
  if (p.kind !== "ship") return null;
  const r = seeded(hashed(p.v, p.w, p.h));
  r();
  if (r() >= 0.5) return null;
  const hx = Math.round(p.w * 0.3);
  const hw = Math.round(p.w * 0.45);
  return { x: hx + hw - 4, up: PLINTH + p.h - 1 };
}

/** Windows in rows and columns over a face from `from` to `to` (rows up from the piece's foot `f`). */
function windows(b: Brush, x0: number, x1: number, f: number, from: number, to: number, step: number, wall: string) {
  for (let u = from; u + 2 <= to; u += step)
    for (let x = x0; x + 2 <= x1; x += 4) {
      b.fill(x - 1, 4, f + u - 1, f + u - 1, darker(wall, 0.12));
      b.pane(x, 2, f + u, f + u + 2, GLASS);
    }
}

function paintKind(b: Brush, kind: MidKind, w: number, h: number, f: number, wall: string, snow: boolean, r: () => number, chimney: Chimney | null) {
  const top = f + h;
  switch (kind) {
    case "house": {
      // A town house: its wall, a pitched roof, windows in rows, a door.
      const roof = Math.max(5, Math.round(h * 0.25));
      b.block(0, w, f + 1, top - roof, wall);
      for (let k = 0; k < roof; k++) b.fill(k, w - 2 * k, top - roof + k + 1, top - roof + k + 1, k === roof - 1 || snow ? (snow ? SNOW : lighter(ROOF, 0.15)) : ROOF);
      windows(b, 3, w - 2, f, 4, h - roof - 2, 6, wall);
      b.fill(Math.floor(w / 2) - 1, 3, f + 1, f + 4, darker(wall, 0.5));
      // Order 86: a chimney on the roof of every other house, which smokes (`smokeFrom`, `alive/air.ts`).
      if (chimney) b.fill(chimney.x, 2, chimney.from, chimney.to, CHIMNEY);
      return;
    }
    case "turf": {
      // A low house of logs, its roof of turf hanging over the wall; a door, one shutter, a crack of light in it; carved boards crossed at the gable.
      const roof = Math.round(h * 0.6);
      b.block(2, w - 4, f + 1, top - roof, TIMBER);
      for (let u = f + 3; u < top - roof; u += 3) b.fill(2, w - 4, u, u, darker(TIMBER, 0.25));
      for (let k = 0; k < roof; k++) {
        const x = Math.max(0, Math.round((k - 1) * 0.9));
        b.fill(x, w - 2 * x, top - roof + k + 1, top - roof + k + 1, k === roof - 1 ? lighter(TURF, 0.22) : k % 3 === 0 ? darker(TURF, 0.12) : TURF);
        if (k % 2) b.dot(x + Math.floor(r() * (w - 2 * x)), top - roof + k + 1, lighter(TURF, 0.15));
      }
      const door = Math.round(w * (r() < 0.5 ? 0.3 : 0.62));
      b.fill(door, 3, f + 1, f + 4, darker(TIMBER, 0.5));
      if (r() < 0.6) b.pane(door < w / 2 ? w - 8 : 5, 2, f + 3, f + 4, GLASS);
      return;
    }
    case "block": {
      // A block of flats: a flat roof with its edge, windows in a grid, a stair's window running up it.
      b.block(0, w, f + 1, top - 1, wall);
      b.fill(0, w, top, top, snow ? SNOW : darker(wall, 0.35));
      windows(b, 3, w - 2, f, 4, h - 3, 5, wall);
      return;
    }
    case "church": {
      // A church: its nave, a tower and a spire, a round window.
      const nave = Math.round(h * 0.38);
      const tw = Math.max(6, Math.round(w * 0.35));
      const tx = Math.round((w - tw) / 2);
      const tt = Math.round(h * 0.7);
      b.block(0, w, f + 1, f + nave, wall);
      for (let k = 0; k < 4; k++) b.fill(k, w - 2 * k, f + nave + k + 1, f + nave + k + 1, k === 3 && snow ? SNOW : ROOF);
      b.block(tx, tw, f + 1, f + tt, wall);
      const spire = h - tt;
      for (let k = 0; k < spire; k++) {
        const half = Math.max(0, Math.round((tw / 2) * (1 - k / spire)));
        b.fill(tx + Math.floor(tw / 2) - half, Math.max(1, half * 2), f + tt + k + 1, f + tt + k + 1, k % 5 === 0 ? lighter("#5a7a6a", 0.1) : "#5a7a6a");
      }
      b.pane(tx + Math.floor(tw / 2) - 1, 2, f + tt - 6, f + tt - 3, GLASS);
      return;
    }
    case "tree":
    case "birch": {
      // A broad-leafed tree (or a birch, its trunk white): its crown in clumps, lit on its upper left.
      const birch = kind === "birch";
      const trunk = Math.round(h * 0.35);
      const cx = Math.floor(w / 2);
      b.fill(cx - 1, 2, f + 1, f + trunk + 2, birch ? "#d9d6cc" : "#4a3a2e");
      if (birch) for (let u = 2; u < trunk; u += 3) b.dot(cx - (u % 2), f + u, "#3a3632");
      // Order 88: its crown in clumps of leaves, each lit on its upper left, a darker core, a few lit leaves, a ragged edge (`crown`).
      const ch = top - (f + trunk - 1) + 1;
      const leaf = birch ? BIRCH : LEAF;
      const g = crown(w, ch, Math.floor(r() * 1e6), { clump: birch ? 0.8 : 1, open: birch ? 0.3 : 0.22 });
      for (let y = 0; y < ch; y++)
        for (let x = 0; x < w; x++) {
          const t = g[y * w + x];
          if (t < 0) continue;
          // Snow lies on what faces up: the lit tops of its clumps.
          const up = y === 0 || g[(y - 1) * w + x] < 0;
          b.dot(x, top - y, snow && up && t >= 2 ? SNOW : leaf[t]);
        }
      return;
    }
    case "spruce": {
      // A spruce: tiers of boughs narrowing to its tip, snow on each tier where it has snow.
      const cx = Math.floor(w / 2);
      b.fill(cx, 1, f + 1, f + 4, "#3a2e26");
      const tiers = 4 + (h > 30 ? 1 : 0);
      for (let u = f + 3; u <= top; u++) {
        const k = (u - f - 3) / (h - 3);
        const tier = ((u - f - 3) % Math.max(3, Math.round((h - 3) / tiers))) / Math.max(3, Math.round((h - 3) / tiers));
        const half = Math.max(0, Math.round((w / 2) * (1 - k) * (0.65 + 0.35 * (1 - tier))));
        // Order 88: each tier lit along its upper left and shaded under, its tips catching the light (five tones that shift hue).
        b.fill(cx - half, half * 2 + 1, u, u, tier > 0.66 ? NEEDLE[2] : tier < 0.3 ? NEEDLE[1] : NEEDLE[2]);
        if (tier > 0.5) b.fill(cx - half, half + 1, u, u, NEEDLE[3]);
        b.dot(cx - half, u, tier > 0.5 ? NEEDLE[4] : NEEDLE[3]);
        b.dot(cx + half, u, NEEDLE[0]);
        if (snow && tier > 0.75 && half > 1) b.fill(cx - half + 1, half, u, u, SNOW);
      }
      return;
    }
    case "ship": {
      // A ship at the quay: its hull and its waterline, a house on deck with portholes, a funnel or a mast.
      const hull = Math.round(h * 0.32);
      const colour = HULL[Math.floor(r() * 3)];
      for (let u = 1; u <= hull; u++) {
        const inset = Math.max(0, Math.round((hull - u) * 0.6 - 1));
        b.fill(inset, w - inset * 2 + (u > hull - 2 ? 2 : 0) - 1, f + u, f + u, u === hull ? lighter(colour, 0.25) : colour);
      }
      b.fill(0, w, f + 2, f + 2, mix(colour, WHITE, 0.6));
      const hx = Math.round(w * 0.3);
      const hw = Math.round(w * 0.45);
      const hh = Math.round(h * 0.28);
      b.block(hx, hw, f + hull + 1, f + hull + hh, "#dcdcd4");
      for (let x = hx + 2; x + 2 < hx + hw; x += 4) b.pane(x, 2, f + hull + hh - 3, f + hull + hh - 2, GLASS);
      if (r() < 0.5) b.block(hx + hw - 6, 4, f + hull + hh + 1, top - 2, "#b0473a");
      else {
        b.fill(Math.round(w * 0.2), 1, f + hull + 1, top, "#3b3b3b");
        b.fill(Math.round(w * 0.2) - 4, 9, top - 6, top - 6, "#3b3b3b");
      }
      return;
    }
    case "crane": {
      // A harbour crane: its legs, its cab and its jib reaching out over the water, its lattice in dark steel.
      const steel = "#5b6670";
      const legs = Math.round(h * 0.5);
      b.fill(2, 2, f + 1, f + legs, steel);
      b.fill(w - 12, 2, f + 1, f + legs, steel);
      for (let u = 2; u < legs; u += 4) b.fill(3, w - 14, f + u, f + u, darker(steel, 0.2));
      b.block(Math.round(w / 2) - 6, 9, f + legs + 1, f + legs + 8, "#c9a03a");
      for (let x = 0; x < w; x++) {
        const u = f + legs + 9 + Math.round((x / w) * 4);
        b.dot(x, u, steel);
        if (x % 3 === 0) b.dot(x, u + 1, steel);
      }
      b.fill(w - 3, 1, f + legs + 2, f + legs + 12, darker(steel, 0.3));
      return;
    }
    case "warehouse": {
      // A warehouse on the quay: a long wall, a low pitched roof, wide doors and a row of small windows.
      const roof = Math.max(4, Math.round(h * 0.28));
      b.block(0, w, f + 1, top - roof, wall);
      for (let k = 0; k < roof; k++) b.fill(Math.round(k * 1.5), w - Math.round(k * 3), top - roof + k + 1, top - roof + k + 1, snow && k === roof - 1 ? SNOW : k === roof - 1 ? lighter(ROOF, 0.2) : ROOF);
      for (let x = 4; x + 8 < w; x += 13) b.fill(x, 7, f + 1, f + 9, darker(wall, 0.4));
      windows(b, 3, w - 2, f, h - roof - 4, h - roof - 1, 8, wall);
      return;
    }
    case "cabin": {
      // A red cabin with white corners, a turf or snow roof, a window.
      const red = "#8a3b2f";
      const roof = 4;
      b.block(0, w, f + 1, top - roof, red);
      b.fill(0, 1, f + 1, top - roof, "#e6e0d2");
      b.fill(w - 1, 1, f + 1, top - roof, "#e6e0d2");
      for (let k = 0; k < roof; k++) b.fill(k - 1, w - 2 * k + 2, top - roof + k + 1, top - roof + k + 1, snow ? SNOW : k === roof - 1 ? "#6b7f4a" : "#4f5f3a");
      b.pane(Math.round(w / 2) - 2, 3, f + 4, f + 6, GLASS);
      if (chimney) b.fill(chimney.x, 2, chimney.from, chimney.to, CHIMNEY);
      return;
    }
    case "tower": {
      // A fortress tower: stone in courses, a slit window or two, a cone of a roof.
      const roof = Math.round(h * 0.3);
      for (let u = 1; u <= h - roof; u++) b.fill(0, w, f + u, f + u, u % 3 === 0 ? STONE[2] : (u >> 1) % 2 ? STONE[0] : STONE[1]);
      b.fill(0, 1, f + 1, top - roof, lighter(STONE[1], 0.2));
      for (let u = 6; u < h - roof - 4; u += 9) b.pane(Math.floor(w / 2), 1, f + u, f + u + 3, GLASS);
      for (let k = 0; k < roof; k++) {
        const half = Math.max(0, Math.round((w / 2 + 1) * (1 - k / roof)));
        b.fill(Math.floor(w / 2) - half, half * 2, top - roof + k + 1, top - roof + k + 1, snow && k < 2 ? SNOW : "#4e6a5e");
      }
      return;
    }
    case "wall": {
      // A stretch of fortress wall: stone in courses and its battlements.
      for (let u = 1; u <= h - 3; u++) b.fill(0, w, f + u, f + u, u % 3 === 0 ? STONE[2] : (u + 1) % 4 ? STONE[0] : STONE[1]);
      for (let x = 0; x < w; x += 5) b.fill(x, 3, top - 2, top, snow ? SNOW : STONE[1]);
      return;
    }
    case "hedge": {
      // A clipped hedge: its flat top lit, its face in leaf.
      b.fill(0, w, f + 1, top - 1, LEAF[1]);
      for (let x = 0; x < w; x++) if ((x * 7) % 5 < 2) b.dot(x, top - 2, LEAF[2]);
      b.fill(0, w, top, top, snow ? SNOW : LEAF[3]);
      if (!snow) for (let x = 1; x < w; x += 4) b.dot(x, top, LEAF[4]);
      return;
    }
    case "pillar": {
      // A station's pillar, tiled: pale tiles in courses with their joints, a dark band at a man's height, a lamp's glow under its head.
      const tile = wall;
      for (let u = 1; u <= h; u++) b.fill(0, w, f + u, f + u, u % 4 === 0 ? darker(tile, 0.18) : tile);
      for (let u = 1; u <= h; u += 8) for (let x = (u >> 3) % 2 ? 2 : 0; x < w; x += 4) b.dot(x, f + u, darker(tile, 0.18));
      b.fill(0, 1, f + 1, f + h, lighter(tile, 0.2));
      b.fill(w - 1, 1, f + 1, f + h, darker(tile, 0.25));
      b.fill(0, w, f + 14, f + 17, "#3b4a5a");
      b.pane(1, w - 2, f + h - 6, f + h - 5, "#f2e3a8");
      return;
    }
    case "tent": {
      // A festival tent: its peaked roof in stripes, its open front dark.
      const roof = Math.round(h * 0.45);
      b.block(1, w - 2, f + 1, top - roof, "#e9e4d8");
      b.fill(4, w - 8, f + 1, f + Math.round((h - roof) * 0.8), "#2f2a33");
      for (let k = 0; k < roof; k++) {
        const half = Math.round((w / 2) * (1 - k / roof));
        b.fill(Math.floor(w / 2) - half, half * 2, top - roof + k + 1, top - roof + k + 1, k % 2 ? "#b4433e" : "#e9e4d8");
      }
      return;
    }
  }
}

/**
 * The bank the row stands on: the land between the street and what is far, from the street's line (`alive/rise.ts`, `sink` under it)
 * down past the view's foot, in the level's own ground drawn toward its shade, a lighter rim along its top. It is what shows under the
 * row when the view stands above the street and the row rises less than the ground (ADR 0063), so no piece stands on air. Drawn in
 * runs of one height: the line is smooth, so a view is a few dozen rectangles.
 */
function bank(map: TileMap, def: Grounded, sink: number, ground: string) {
  const g = ctx();
  // Quiet, as what is behind the lane is (`render/palette.test.ts`): the ground's colour shaded and drawn toward a grey.
  const body = mix(darker(ground, 0.3), "#7d8184", 0.45);
  const rim = mix(ground, body, 0.55);
  // Its top in steps of the world, two pixels high and four wide (a slope of the street's line drawn pixel by pixel cost Rådhuset's
  // heaviest frame 15 % more rectangles); of the world, not of the screen, so the steps do not crawl as the view moves.
  const STEP = 4;
  const top = (x: number) => 2 * Math.round((streetAt(map, def, view.camX + x + STEP / 2) + sink) / 2) - view.camY;
  // Over a pit with nothing at its foot it leaves the view open, as it was (a bank there read as ground).
  const pit = (x: number) => openAt(map, def, view.camX + x + STEP / 2);
  for (let x = -(((view.camX % STEP) + STEP) % STEP); x < view.w; ) {
    const y = top(x);
    const open = pit(x);
    let n = STEP;
    while (x + n < view.w && top(x + n) === y && pit(x + n) === open) n += STEP;
    if (y < view.h && !open) {
      g.fillStyle = rim;
      g.fillRect(x, y, n, 1);
      g.fillStyle = body;
      g.fillRect(x, y + 1, n, view.h - y);
    }
    x += n;
  }
}

/**
 * Whether a piece may stand where it is now, over the world from `x0` to `x1`, the street's line at `street` (world y): never over a pit
 * with nothing at its foot (it would stand on nothing), and since order 82 (#246) never on water unless it is a ship, nor behind a
 * ledge's yellow paint at the street's own height (an edge marker, as by the drop to Østensjøvannet's lake: a one-way ledge within a
 * tile over the street's line in front of it): depth must not cost a read. Each column under it is looked at (until order 82 three).
 */
export function midClear(map: TileMap, def: Grounded, kind: MidKind, x0: number, x1: number, street: number): boolean {
  const top = street - TILE;
  const foot = street;
  for (let wx = x0; wx < x1 + TILE; wx += TILE) {
    const x = Math.min(wx, x1);
    if (openAt(map, def, x) || (kind !== "ship" && wetAt(map, def, x))) return false;
    const c = Math.floor(x / TILE);
    for (let r = Math.max(0, Math.floor(top / TILE)); r <= Math.min(map.rows - 1, Math.floor(foot / TILE)); r++) if (map.isOneWay(c, r)) return false;
  }
  return true;
}

/**
 * How far (world pixels) the piece over `x0` to `x1` stands from the nearest column `midClear` would refuse it (a pit, water unless it is
 * a ship, a ledge's paint at the street's height), looked for up to `EASE` either side: 0 where one is under it, `EASE` where none is near.
 * Where the street steps near it (order 96, #290), how far its middle may move before the rule would refuse it there instead: `street` is
 * the street under its middle, which moves with the view where the street steps, and a ledge's row came into the rows it was asked at, or
 * left them, in one step, so the piece stood whole and was gone the next (Akershus, 11 times; 19 in the game). Where the street is flat
 * across the look, the two are the same.
 */
export function clearance(map: TileMap, def: Grounded, kind: MidKind, x0: number, x1: number, street: number): number {
  const line = streetLine(map, def);
  const mid = (x0 + x1) / 2;
  const c0 = Math.max(0, Math.floor((mid - EASE) / TILE - 0.5));
  const c1 = Math.min(map.cols - 1, Math.floor((mid + EASE) / TILE - 0.5) + 1);
  let flat = true;
  for (let c = c0 + 1; c <= c1 && flat; c++) flat = line[c] === line[c0];
  if (!flat && near(map, def, kind, x0 - EASE, x1 + EASE, line, c0, c1)) {
    const half = (x1 - x0) / 2;
    for (let k = 0; k < EASE; k++) for (const u of k ? [mid - k, mid + k] : [mid]) if (refused(map, def, kind, u - half, u + half, Math.round(streetAt(map, def, u)))) return k;
    return EASE;
  }
  let d = EASE;
  for (let c = Math.floor((x0 - EASE) / TILE); c <= Math.floor((x1 + EASE) / TILE); c++) {
    const a = c * TILE;
    const gap = Math.max(a - x1, x0 - (a + TILE), 0);
    if (gap >= d) continue;
    if (!midClear(map, def, kind, a + TILE / 2, a + TILE / 2, street)) d = gap;
  }
  return d;
}

/**
 * Whether anything `midClear` could refuse lies between `x0` and `x1` at any street the line takes over columns `c0` to `c1` (order 96):
 * where nothing does, a piece over a stepping street is as clear as over a flat one, and the slow look is not needed.
 */
function near(map: TileMap, def: Grounded, kind: MidKind, x0: number, x1: number, line: Float32Array, c0: number, c1: number): boolean {
  let lo = Infinity;
  let hi = -Infinity;
  for (let c = c0; c <= c1; c++) {
    lo = Math.min(lo, line[c]);
    hi = Math.max(hi, line[c]);
  }
  for (let c = Math.floor(x0 / TILE); c <= Math.floor(x1 / TILE); c++) {
    const m = c * TILE + TILE / 2;
    if (openAt(map, def, m) || (kind !== "ship" && wetAt(map, def, m))) return true;
    if (c < 0 || c >= map.cols) continue;
    for (let r = Math.max(0, Math.floor((Math.round(lo) - TILE) / TILE)); r <= Math.min(map.rows - 1, Math.floor(Math.round(hi) / TILE)); r++) if (map.isOneWay(c, r)) return true;
  }
  return false;
}

/** Whether a column under the piece over `x0` to `x1`, standing on `street`, is one `midClear` refuses (order 96). */
function refused(map: TileMap, def: Grounded, kind: MidKind, x0: number, x1: number, street: number): boolean {
  for (let c = Math.floor(x0 / TILE); c <= Math.floor(x1 / TILE); c++) if (!midClear(map, def, kind, c * TILE + TILE / 2, c * TILE + TILE / 2, street)) return true;
  return false;
}

/**
 * Order 86 (#252): over how much of the world (art pixels) a piece sinks into its bank as it comes toward what it may not stand over, and
 * rises again past it. The layer moves 0.4 of the camera's speed against the street, so a piece sinks over about 60 pixels of his run;
 * before, it vanished in a frame.
 */
export const EASE = 24;

/** A piece of the row placed: its left on the screen, its foot (world y), and how far it is sunk into its bank (0: standing). */
export interface MidPlaced {
  p: MidPiece;
  x: number;
  foot: number;
  sunk: number;
  /** Where the street is a deck over water or a gap under it (order 104, #367): cut here (world y), so its foot is not seen through the
   *  gap under the deck. */
  cut?: number;
}

/**
 * Order 104 (#367 item 3, ADR 0086): how far under the street's line a piece standing behind a deck over water or a gap is cut, the
 * deck's own planks hiding the cut (a jetty's deck and a ledge are five rows), so nothing of it shows through the gap under the deck.
 */
export const UNDER_DECK = 4;
/** How far the view stands above where it rests (art pixels), as feel's `rise` last worked it out for the page (0 in the tests). */
export const RISE = { now: 0 };
/**
 * Where a piece's cut (world y) falls on its canvas: a depth canvas is drawn `(1 - f) * rise` higher than the street (main.ts's
 * `farPass`, with the camera moved by as much), so the cut is moved back by that to fall under the deck's top on the screen.
 */
export const cutRow = (cut: number, f: number) => cut - view.camY + (view.reduced ? 0 : Math.round((1 - f) * RISE.now));
/** The same cut as the layer's own world y, for what is lit after dusk (a window's pane is lit only above it). */
export const cutAbove = (cut: number, f: number) => cut + (view.reduced ? 0 : Math.round((1 - f) * RISE.now));
/** Where a piece over the world from `x0` to `x1`, standing behind the street at `street`, is cut (world y), if it is behind a deck. */
export function deckCut(map: TileMap, def: Grounded, x0: number, x1: number, street: number): number | undefined {
  for (let u = x0; u < x1 + TILE; u += TILE) {
    const x = Math.min(u, x1);
    if (!deckAt(map, def, x) && !openAt(map, def, x)) continue;
    // At the highest under it of the street's line (it eases between columns) and of the deck's own top (the line, eased over a lower
    // quay or the water beside it, may lie under the deck), so no column under the piece shows a pixel under the planks.
    let top = street;
    for (let w = x0; w <= x1 + 1; w += 2) {
      const u = Math.min(w, x1);
      top = Math.min(top, Math.round(streetAt(map, def, u)));
      if (deckAt(map, def, u)) top = Math.min(top, surfaceAt(map, def, u));
    }
    return top + UNDER_DECK;
  }
  return undefined;
}

/**
 * Each piece of the row the view shows now, where it stands: its left on the screen and its foot (world y). Where it comes within `EASE`
 * of what `midClear` refuses, it sinks into its bank by as much as it is near (order 86, #252); over it, it is not there.
 */
export function midPlaced(def: Grounded & { id: string }, m: Midground, map: TileMap): MidPlaced[] {
  const o = Math.floor(layerOrigin(MID));
  const sink = m.sink ?? 4;
  const out: MidPlaced[] = [];
  for (const p of midPieces(def.id, m, map.width)) {
    if (offStage(m.stage, p.x / MID, (p.x + p.w) / MID)) continue;
    const x = p.x + aside(m.stage, p.x / MID, (p.x + p.w) / MID) - o;
    if (x + p.w < 0) continue;
    if (x > view.w) break;
    // Where the street is behind it: the world under its middle, as the street's canvas has it now.
    const wx = view.camX + x + p.w / 2;
    if (m.spans && !m.spans.some(([a, b]) => wx >= a && wx < b)) continue;
    const street = Math.round(streetAt(map, def, wx));
    const d = clearance(map, def, p.kind, wx - p.w / 2, wx + p.w / 2, street);
    if (d <= 0) continue;
    const sunk = d >= EASE ? 0 : Math.ceil((1 - d / EASE) * (p.h + PLINTH));
    out.push({ p, x, foot: street + sink + PLINTH, sunk, cut: deckCut(map, def, wx - p.w / 2, wx + p.w / 2, street) });
  }
  return out;
}

/**
 * Order 103: the farther row's pieces the view shows now, as `midPlaced` places the first row's, each at its own speed on the mid-ground's
 * canvas (`spedX`: its x in its own layer's pixels is world x times its share).
 */
export function fartherPlaced(def: Grounded & { id: string }, m: Midground, map: TileMap): MidPlaced[] {
  const sink = m.sink ?? 4;
  const out: MidPlaced[] = [];
  for (const p of midPieces(def.id, m, map.width, true)) {
    if (offStage(m.farther?.stage, p.x / FARTHER, (p.x + p.w) / FARTHER)) continue;
    const x = spedX(p.x / FARTHER, FARTHER, MID);
    if (x + p.w < 0 || x > view.w) continue;
    const wx = view.camX + x + p.w / 2;
    if (m.spans && !m.spans.some(([a, b]) => wx >= a && wx < b)) continue;
    const street = Math.round(streetAt(map, def, wx));
    const d = clearance(map, def, p.kind, wx - p.w / 2, wx + p.w / 2, street);
    if (d <= 0) continue;
    const sunk = d >= EASE ? 0 : Math.ceil((1 - d / EASE) * (p.h + PLINTH));
    out.push({ p, x, foot: street + sink + PLINTH, sunk, cut: deckCut(map, def, wx - p.w / 2, wx + p.w / 2, street) });
  }
  return out;
}

/**
 * Draws the mid-ground in its pass, the canvas being the page's `MID` depth: its bank, then each piece shown, standing on the street's
 * line; a piece sinking (order 86, #252) is drawn lower and cut at its bank's top, its windows lit above it only.
 */
export function drawMidground(def: Grounded & { id: string }, m: Midground, map: TileMap, ground: string) {
  if (!m.spans) bank(map, def, m.sink ?? 4, m.bank ?? ground);
  for (const q of [...(m.farther ? fartherPlaced(def, m, map) : []), ...midPlaced(def, m, map)]) {
    const f = midPiece(q.p, m);
    if (!q.sunk && q.cut === undefined) {
      drawFar(f, q.x, q.foot);
      continue;
    }
    const g = ctx();
    const line = Math.min(q.foot - PLINTH, q.cut ?? Infinity);
    g.save();
    g.beginPath();
    g.rect(Math.round(q.x) - 1, 0, f.w + 2, Math.min(line - view.camY, q.cut !== undefined ? cutRow(q.cut, MID) : Infinity));
    g.clip();
    drawFar(f, q.x, q.foot + q.sunk, q.cut !== undefined ? Math.min(line, cutAbove(q.cut, MID) - 1) : line);
    g.restore();
  }
}
