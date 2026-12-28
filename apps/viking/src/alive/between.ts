import { ctx, layerOrigin, light, seeded, view } from "@larshansen/pixelkit/paint";
import type { Phase } from "@larshansen/pixelkit/oslo";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { darker, drawFar, farPiece, lighter, type Brush, type Far } from "./far";
import { EASE, clearance, cutRow, deckCut, offStage, type Stage } from "./midground";
import { streetAt, type Grounded } from "./rise";
import { hashed } from "./seeds";
import { crown } from "./crown";
import { BIRCH, LEAF, NEEDLE } from "./craft";
import { spedX } from "./depth";

// The depth between (order 103, V5.1 and V5.6, ADR 0085): the place's own things close behind him, between the mid-ground (0.6) and
// the lane, on a canvas of their own at `BETWEEN` of the camera's speed: lamp posts, railings and tree trunks in a park, masts and
// bollards on a quay, columns by the Storting, the churchyard's trees and wall at Gamlebyen, spruce trunks in the forest. Their slide
// against the ground is the strongest depth the eye gets. Each level says what stands there (`Art.between`, data in its own file;
// Langkaia's, the first script's level, here), and may name a few things nearer still (`near`, at `NEARER` on the same canvas: a
// speed of their own, `alive/depth.ts`'s `spedX`).
//
// Sparse, a few pieces a screen with gaps, standing on the street's line a little behind it (`alive/rise.ts`) with their feet run on
// down under it, so the street in front hides their feet however the layer's share of the vertical moves them (ADR 0063: the view
// above its rest draws them a fifth of the rise higher than the ground). Never over a pit, on water (but a mast, a post or reeds), or
// behind a ledge's paint at the street's height (`midClear`'s rule, eased as the mid-ground's pieces are). Hazed toward the level's air
// (`betweenHaze`, between the mid-ground's and none) and drawn in quiet, darkened tones of the place's own materials, so a figure on the
// lane stands out from them. After dusk a lamp's lantern is lit (the kit's lights, over the night's tint). Each piece painted once and
// copied (ADR 0036). Dropped at the quality ladder's lowest rung with the mid-ground (ADR 0072); with reduced motion it goes with the
// ground, as every layer does.

/** How fast it goes, as a share of the camera's speed. */
export const BETWEEN = 0.8;
/** The nearer pieces' share (`near`), drawn on the same canvas. */
export const NEARER = 0.9;
/** How far a piece's foot runs down under the street's line (art pixels): more than any share of the vertical opens (32 x 0.2). */
const ROOT = 10;

export type BetweenKind = "lamp" | "trunk" | "birch" | "spruce" | "railing" | "fence" | "mast" | "bollard" | "column" | "wall" | "reeds" | "flag" | "truss" | "post";

export interface Between {
  kinds: readonly BetweenKind[];
  /** Its own random numbers: the same row every visit. */
  seed: number;
  /** The mean gap between pieces (art pixels of the layer): 110 unless said. */
  gap?: number;
  /** Snow on what faces up. */
  snow?: boolean;
  /** Where along the level (world x) it stands, when not all of it. */
  spans?: readonly (readonly [number, number])[];
  /** As the mid-ground's (order 141): where nothing of either row stands since Loki dressed the city up. */
  stage?: Stage;
  /** A few things nearer still, at `NEARER` of the camera's speed: their kinds and their mean gap (220 unless said). */
  near?: { kinds: readonly BetweenKind[]; gap?: number };
  /** The lamp's metal and lantern, where the place's are its own (Oslo's dark green unless said). */
  metal?: string;
}

/** Langkaia's (the first script's level, so here, in feel's file): masts, bollards, lamp posts and the quay's railing. */
export const LANGKAIA_BETWEEN: Between = { kinds: ["mast", "lamp", "bollard", "railing", "lamp"], seed: 71, gap: 120, near: { kinds: ["bollard", "lamp"] } };

/** Its haze in a level: between the mid-ground's (0.6 of the near layer's) and the street's none. */
export const betweenHaze = (near: number) => near * 0.35;

/** Each kind's size range (width, height above the street's line) in art pixels. */
const SIZE: Record<BetweenKind, { w: [number, number]; h: [number, number] }> = {
  lamp: { w: [7, 7], h: [26, 32] },
  trunk: { w: [22, 30], h: [34, 46] },
  birch: { w: [16, 20], h: [34, 44] },
  spruce: { w: [16, 22], h: [38, 52] },
  railing: { w: [26, 40], h: [7, 8] },
  fence: { w: [28, 44], h: [9, 12] },
  mast: { w: [13, 17], h: [40, 52] },
  bollard: { w: [5, 6], h: [5, 6] },
  column: { w: [9, 11], h: [40, 48] },
  wall: { w: [34, 50], h: [11, 14] },
  reeds: { w: [10, 16], h: [12, 18] },
  flag: { w: [11, 13], h: [34, 42] },
  truss: { w: [9, 9], h: [40, 50] },
  post: { w: [3, 3], h: [14, 18] }
};

/** The quiet tones every piece is drawn in: the place's materials a step toward the dark and the grey, below the figures. */
const IRON = "#3c4a44";
const STONE = ["#8a877e", "#a09c91", "#6c6962"];
const BARK = ["#4e4038", "#3e332d", "#655449"];
const WOOD = ["#6f5a48", "#5a493b"];
const SNOW = "#dfe6ec";
const GLASS = "#e9dcae";

export interface BetweenPiece {
  /** Its left, in the layer's own pixels. */
  x: number;
  kind: BetweenKind;
  w: number;
  h: number;
  v: number;
  /** Its share of the camera's speed. */
  f: number;
}

const ROWS = new Map<string, BetweenPiece[]>();

/** The row's pieces along a level `width` art pixels wide at `f` of the camera's speed, made once. */
function rowOf(key: string, kinds: readonly BetweenKind[], seed: number, gap: number, width: number, f: number): BetweenPiece[] {
  let list = ROWS.get(key);
  if (list) return list;
  const r = seeded(hashed(seed, 103, Math.round(f * 100)));
  list = [];
  for (let x = -300 + Math.floor(r() * gap); x < width * f + 300; ) {
    const kind = kinds[Math.floor(r() * kinds.length)];
    const s = SIZE[kind];
    const w = Math.round(s.w[0] + r() * (s.w[1] - s.w[0]));
    const h = Math.round(s.h[0] + r() * (s.h[1] - s.h[0]));
    list.push({ x, kind, w, h, v: Math.floor(r() * 1000), f });
    x += w + Math.round(gap * (0.45 + r() * 1.1));
  }
  ROWS.set(key, list);
  return list;
}

/** The pieces of a level's layer between, its own row and its nearer one. */
export function betweenPieces(id: string, b: Between, width: number): { row: BetweenPiece[]; near: BetweenPiece[] } {
  return {
    row: rowOf(`${id} ${width}`, b.kinds, b.seed, b.gap ?? 110, width, BETWEEN),
    near: b.near ? rowOf(`${id} ${width} near`, b.near.kinds, b.seed + 1, b.near.gap ?? 220, width, NEARER) : []
  };
}

/** A piece as painted: its shape over its root `ROOT` deep. */
function piece(p: BetweenPiece, b: Between): Far {
  const snow = !!b.snow;
  const metal = b.metal ?? IRON;
  return farPiece(`between ${p.kind} ${p.w}x${p.h} ${p.v} ${snow ? "s" : ""} ${metal}`, p.w, p.h + ROOT, (br) => {
    const r = seeded(hashed(p.v, p.w, p.h, 103));
    paint(br, p.kind, p.w, p.h, ROOT, snow, metal, r);
  });
}

/** Where a lamp's lantern (or a light tower's lamp) is lit after dusk: its glass from the piece's left and rows up from its foot. */
const lantern = (p: BetweenPiece) => ({ x: Math.floor(p.w / 2) - 1, w: 3, from: ROOT + p.h - (p.kind === "truss" ? 3 : 5), to: ROOT + p.h - (p.kind === "truss" ? 2 : 3) });

function paint(b: Brush, kind: BetweenKind, w: number, h: number, f: number, snow: boolean, metal: string, r: () => number) {
  const top = f + h;
  const cx = Math.floor(w / 2);
  switch (kind) {
    case "lamp": {
      // An Oslo lamp post: a cast-iron post on a foot, a little arm, a lantern with its cap; the glass lit after dusk.
      b.fill(cx - 1, 3, 1, f + 2, darker(metal, 0.2));
      b.fill(cx, 1, f + 3, top - 6, metal);
      b.dot(cx - 1, f + 3, metal);
      b.fill(cx - 1, 3, top - 6, top - 6, lighter(metal, 0.15));
      const l = { x: cx - 1, from: top - 5, to: top - 3 };
      b.fill(l.x - 1, 5, l.from - 1, l.from - 1, metal);
      b.fill(l.x, 3, l.from, l.to, GLASS);
      b.fill(l.x - 1, 1, l.from, l.to, metal);
      b.fill(l.x + 3, 1, l.from, l.to, metal);
      b.fill(l.x - 1, 5, l.to + 1, l.to + 1, metal);
      b.dot(cx, top, snow ? SNOW : metal);
      return;
    }
    case "trunk":
    case "birch": {
      // A tree close behind the lane: its trunk and a low bough, its crown in clumps lit on its upper left (`crown`), the lower part
      // of the crown open so the lane's backdrop shows through.
      const birch = kind === "birch";
      const trunk = Math.round(h * 0.42);
      const bark = birch ? "#cfccc2" : BARK[0];
      b.fill(cx - 1, 3, 1, f + trunk + 3, bark);
      b.fill(cx - 1, 1, f, f + trunk, birch ? "#e2dfd6" : BARK[2]);
      b.fill(cx + 1, 1, f, f + trunk + 3, birch ? "#9d998f" : BARK[1]);
      if (birch) for (let u = f + 2; u < f + trunk; u += 3) b.dot(cx - ((u >> 1) % 2), u, "#3a3632");
      b.fill(cx + 2, 3, f + trunk - 2, f + trunk - 2, bark);
      const ch = top - (f + trunk) + 1;
      const leaf = birch ? BIRCH : LEAF;
      const g = crown(w, ch, Math.floor(r() * 1e6), { clump: birch ? 0.8 : 1.1, open: birch ? 0.32 : 0.26 });
      for (let y = 0; y < ch; y++)
        for (let x = 0; x < w; x++) {
          const t = g[y * w + x];
          if (t < 0) continue;
          const up = y === 0 || g[(y - 1) * w + x] < 0;
          b.dot(x, top - y, snow && up && t >= 2 ? SNOW : leaf[t]);
        }
      return;
    }
    case "spruce": {
      // A spruce close by: its trunk going up through its lower boughs, which hang; tiers narrowing to its tip, snow on them.
      b.fill(cx, 1, 1, f + 6, BARK[1]);
      const tiers = 5;
      const step = Math.max(4, Math.round((h - 6) / tiers));
      for (let u = f + 5; u <= top; u++) {
        const k = (u - f - 5) / Math.max(1, h - 5);
        const tier = ((u - f - 5) % step) / step;
        const half = Math.max(0, Math.round((w / 2) * (1 - k) * (0.6 + 0.4 * (1 - tier))));
        b.fill(cx - half, half * 2 + 1, u, u, tier > 0.6 ? NEEDLE[2] : NEEDLE[1]);
        if (tier > 0.5) b.fill(cx - half, half + 1, u, u, NEEDLE[3]);
        b.dot(cx - half, u, tier > 0.5 ? NEEDLE[4] : NEEDLE[3]);
        b.dot(cx + half, u, NEEDLE[0]);
        if (snow && tier > 0.72 && half > 1) b.fill(cx - half + 1, half, u, u, SNOW);
      }
      b.fill(cx, 1, f + 6, f + Math.round(h * 0.4), BARK[0]);
      return;
    }
    case "railing":
    case "fence": {
      // A railing (iron: a top rail and bars) or a fence (wood: two rails and pales), its posts every eight pixels.
      const iron = kind === "railing";
      const c = iron ? metal : WOOD[0];
      for (let x = 0; x < w; x += 8) b.fill(x, iron ? 1 : 2, 1, top, iron ? c : WOOD[1]);
      b.fill(0, w, top - 1, top - 1, c);
      if (iron) {
        b.fill(0, w, top, top, snow ? SNOW : lighter(c, 0.2));
        for (let x = 2; x < w; x += 3) b.fill(x, 1, f + 1, top - 2, darker(c, 0.1));
      } else {
        b.fill(0, w, f + 3, f + 3, c);
        for (let x = 1; x < w; x += 3) b.fill(x, 1, f + 1, top - 1 + (x % 2), lighter(c, 0.1));
        if (snow) b.fill(0, w, top, top, SNOW);
      }
      return;
    }
    case "mast": {
      // A sailing boat's mast at the quay behind: the mast, its boom, the stays down to the deck's ends, a pennant.
      b.fill(cx, 1, f - 1, top, "#5d5549");
      b.fill(cx - 4, 6, f + 6, f + 6, "#5d5549");
      for (let u = f + 2; u < top - 2; u++) {
        const k = (u - f) / h;
        // The stays in a warm pale rope, off his grey (the steel grey they were stood 6 from it at Rådhuset).
        b.dot(Math.round(cx - (cx - 0.5) * (1 - k)), u, "#b3a88f");
        b.dot(Math.round(cx + (w - 1 - cx) * (1 - k)), u, "#b3a88f");
      }
      b.fill(cx + 1, 3, top - 2, top - 2, "#8a5b52");
      b.fill(0, w, 1, f, "#3a4552");
      return;
    }
    case "bollard": {
      // A quay's bollard: a squat iron post, its cap lit.
      b.fill(0, w, 1, top - 1, metal);
      b.fill(0, 1, f + 1, top - 1, lighter(metal, 0.2));
      b.fill(-1, w + 2, top - 1, top, snow ? SNOW : lighter(metal, 0.15));
      return;
    }
    case "column": {
      // A stone column close by: a base, a fluted shaft lit on its left, a capital.
      b.fill(-1, w + 2, f + 1, f + 3, STONE[2]);
      b.fill(0, w, f + 4, top - 4, STONE[0]);
      b.fill(0, 1, f + 4, top - 4, lighter(STONE[1], 0.2));
      for (let x = 2; x < w - 1; x += 3) b.fill(x, 1, f + 5, top - 5, darker(STONE[0], 0.12));
      b.fill(w - 1, 1, f + 4, top - 4, STONE[2]);
      b.fill(-1, w + 2, top - 3, top, STONE[1]);
      b.fill(-1, w + 2, top, top, snow ? SNOW : lighter(STONE[1], 0.2));
      return;
    }
    case "wall": {
      // A stretch of old stone wall (a churchyard's, a fortress's parapet): stones in courses, a coping on top.
      for (let u = 1; u <= top - 2; u++) b.fill(0, w, u, u, u % 3 === 0 ? STONE[2] : (u >> 1) % 2 ? STONE[0] : STONE[1]);
      for (let u = f + 1; u <= top - 2; u += 3) for (let x = (u * 5) % 7; x < w; x += 7) b.dot(x, u, STONE[2]);
      b.fill(-1, w + 2, top - 1, top, snow ? SNOW : lighter(STONE[1], 0.15));
      return;
    }
    case "reeds": {
      // Reeds at the water's edge: stalks of two greens leaning a little, a few brown heads.
      for (let x = 0; x < w; x += 2) {
        const hh = Math.round(h * (0.6 + r() * 0.4));
        const lean = r() < 0.5 ? 0 : 1;
        for (let u = 1; u <= f + hh; u++) b.dot(x + (u > f + hh * 0.6 ? lean : 0), u, u % 4 ? "#5f6e45" : "#4b5a38");
        if (r() < 0.4) b.fill(x + lean, 1, f + hh - 2, f + hh, "#6d5038");
      }
      return;
    }
    case "flag": {
      // A flagpole with its flag hanging still: a white pole, a knob, a flag of muted cloth.
      b.fill(cx, 1, 1, top, "#d7d3c8");
      b.dot(cx, top + 0, "#b9a46a");
      const cloth = ["#8e4a44", "#4f6a8a", "#6c7a4a"][Math.floor(r() * 3)];
      b.fill(cx + 1, Math.max(4, w - cx - 2), top - 9, top - 2, cloth);
      b.fill(cx + 1, 1, top - 9, top - 2, darker(cloth, 0.2));
      return;
    }
    case "truss": {
      // A festival's light tower: a square truss in dark aluminium, a lamp at its head.
      const c = "#59606a";
      b.fill(0, 1, 1, top, c);
      b.fill(w - 1, 1, 1, top, c);
      for (let u = f + 1; u < top; u += 4) {
        b.fill(0, w, u, u, c);
        for (let k = 1; k < w - 1; k++) b.dot(k, u + Math.round((k / w) * 3), darker(c, 0.15));
      }
      b.fill(-1, w + 2, top - 1, top, c);
      b.fill(cx - 1, 3, top - 3, top - 2, GLASS);
      return;
    }
    case "post": {
      // A plain post (a mooring's, a path's), its top lit.
      b.fill(0, w, 1, top, WOOD[1]);
      b.fill(0, 1, f + 1, top, WOOD[0]);
      b.fill(0, w, top, top, snow ? SNOW : lighter(WOOD[0], 0.2));
      return;
    }
  }
}

/** A piece of the layer placed: its left on this canvas, its foot (world y), how far it is sunk (0: standing). */
export interface BetweenPlaced {
  p: BetweenPiece;
  x: number;
  foot: number;
  sunk: number;
  /** Behind a deck over water or a gap: cut here (world y), under the deck's top (order 104, `deckCut`). */
  cut?: number;
}

/**
 * Each piece the view shows now, where it stands: its left on the canvas and its foot (world y). Where it comes within `EASE` of what the
 * mid-ground's rule refuses (a pit, water, a ledge's paint at the street's height), it sinks behind the street by as much as it is near;
 * over it, it is not there. The nearer pieces are placed at their own speed on the same canvas (`spedX`).
 */
export function betweenPlaced(def: Grounded & { id: string }, b: Between, map: TileMap): BetweenPlaced[] {
  const o = Math.floor(layerOrigin(BETWEEN));
  const { row, near } = betweenPieces(def.id, b, map.width);
  const out: BetweenPlaced[] = [];
  const place = (p: BetweenPiece, x: number, share: number) => {
    if (offStage(b.stage, p.x / share, (p.x + p.w) / share)) return;
    if (x + p.w + 2 < 0 || x - 2 > view.w) return;
    const wx = view.camX + x + p.w / 2;
    if (b.spans && !b.spans.some(([a, z]) => wx >= a && wx < z)) return;
    const street = Math.round(streetAt(map, def, wx));
    // A mast, a mooring post or reeds may stand in water; nothing stands over a pit.
    const d = clearance(map, def, p.kind === "mast" || p.kind === "post" || p.kind === "reeds" ? "ship" : "house", wx - p.w / 2, wx + p.w / 2, street);
    if (d <= 0) return;
    const sunk = d >= EASE ? 0 : Math.ceil((1 - d / EASE) * (p.h + 2));
    out.push({ p, x, foot: street + ROOT + 2, sunk, cut: deckCut(map, def, wx - p.w / 2, wx + p.w / 2, street) });
  };
  for (const p of row) place(p, p.x - o, BETWEEN);
  // The nearer ones: where a canvas of their own would put them (their x in their own layer's pixels, as world x times their share).
  for (const p of near) place(p, spedX(p.x / NEARER, NEARER, BETWEEN), NEARER);
  return out;
}

/**
 * Draws the layer between in its pass, the canvas being the page's `BETWEEN` depth: each piece shown, standing behind the street's line;
 * a piece sinking is drawn lower and cut at the line. After dusk each lamp's lantern is lit.
 */
export function drawBetween(def: Grounded & { id: string }, b: Between, map: TileMap, phase: Phase) {
  const dark = phase !== "day";
  for (const q of betweenPlaced(def, b, map)) {
    const f = piece(q.p, b);
    const line = q.foot - ROOT - 2;
    if (q.sunk) {
      const g = ctx();
      g.save();
      g.beginPath();
      g.rect(Math.round(q.x) - 1, 0, f.w + 2, Math.min(line - view.camY + 1, q.cut !== undefined ? cutRow(q.cut, BETWEEN) : Infinity));
      g.clip();
      drawFar(f, q.x, q.foot + q.sunk);
      g.restore();
      continue;
    }
    // Behind a deck over water or a gap (order 104, #367): cut just under the deck's top, which hides the cut, so nothing of it shows
    // through the gap under the deck.
    if (q.cut !== undefined) {
      const g = ctx();
      g.save();
      g.beginPath();
      g.rect(Math.round(q.x) - 1, 0, f.w + 2, cutRow(q.cut, BETWEEN));
      g.clip();
      drawFar(f, q.x, q.foot);
      g.restore();
    } else drawFar(f, q.x, q.foot);
    if (dark && (q.p.kind === "lamp" || q.p.kind === "truss")) {
      const l = lantern(q.p);
      light(Math.round(q.x) + view.camX + l.x, q.foot - l.to, l.w, l.to - l.from + 1, "lamp");
    }
  }
}
