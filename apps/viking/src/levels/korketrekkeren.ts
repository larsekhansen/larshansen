import { box, column, layerWorldX } from "@larshansen/pixelkit/backdrop";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import type { Hazard } from "@larshansen/pixelkit/hazard";
import { seen, stamp } from "@larshansen/pixelkit/kept";
import { hashed } from "../alive/seeds";
import { R, ctx, layerOrigin, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { ENEMY, INK, LAND, METAL, PALETTE, PLANTS, STONE, WHITE } from "@larshansen/pixelkit/palette";
import type { Carrier } from "@larshansen/pixelkit/physics";
import type { LedgeLook } from "@larshansen/pixelkit/props";
import * as K from "@larshansen/pixelkit/swatches/sledge";
import { pulseAge, pulsePhase } from "@larshansen/pixelkit/timed";
import type { Enemy, EnemyDef } from "../game/enemies";
import type { Play } from "../game/play";
import { standsAt } from "../render/farpass";
import { tbaneDoor } from "../render/furniture";
import { drawLook, drawLookShot } from "../render/looks";
import { clock, forced, moving, step4 } from "../alive/parts";
import { FOE_INK, drawFoe, mark, seeing } from "../alive/foes";
import { part, seenFrame, type Poses, type Upper } from "../alive/notice";
import { frame, paint, type Piece } from "../alive/frames";
import { HIM_INK } from "../alive/him";
import { plane } from "../alive/depth";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { inTheGround, skyBand, underBand } from "../alive/upright";
import { custom, drawProp, edgeAlong, hash as hash4, tile as textured, type Grain } from "../alive/ground";
import { CAST, bargeBoard, box as pbox, carvedWood, dot, dragonHead, logWall, poolAlong, prop, shingles, skiWood, skis, tone, type Grid, type Stuff } from "../alive/props";
import { along, byWindow, glints, glow, lamps, lay, motes, over, pane, paneLeft, rgba, sheet, stand, stepsOf, sun, treeShade, wash, wave, windows } from "../alive/falling";
import { mapBuilder } from "./build";
import { drawSlope, wornOnTheSlope, type Places } from "./korketrekkerenHis";
import type { Grounds, LevelDef, LevelRules, View } from "./types";
import { answers, COAL_TIT, DIPPER, drawAnswers, flock, shed } from "../alive/answers";

// Level 13, rune K: Korketrekkeren, the sledge run from Frognerseteren down to Midtstuen, on a winter
// afternoon. The breather of line 2, and its one idea: a sledge he cannot stop. At the top he walks
// (the hut, a sign, a bench, and boys throwing snowballs from the porch: the shield). Then he sits on
// the sledge, and from there to Midtstuen it carries him to the right at the speed of each stretch of
// the run: he can jump (the same jump) and duck (down, where the shield would be: it stays packed),
// and nothing else. A hit costs a heart and he rides on, blinking; off the run, he is put back at the
// last flag, on the sledge. At Midtstuen the sledge stops and he walks to the rune.
//
// The run is drawn steep, but the body never stands on a slope (ADR 0003, 0026): it is a stair of
// narrow ledges four pixels wide, each a pixel or two lower than the one before, as Bygdøy's decks
// are, and the sledge's speed is the level's, set by stretch, not gained on the way down.
//
//   #  snow at the top and at Midtstuen   =  the roof of the shed where the sledges are hired   t  T-banen
//   b  bench   $  skilling   &  brown cheese
//
// Stretches: the first bends with snow bumps only; two sledgers, slower, to jump; low branches to duck;
// the crossing of the line, its barriers coming down on a beat; the steep bit and the jump over the
// gap, with a long clear landing; the trees at dusk with lanterns (branches, a last sledger); the
// run-out to Midtstuen.

const COLS = 270;
const ROWS = 40;
/** The ground at the top, and at Midtstuen: the tops of rows 12 and 35. */
export const TOP_ROW = 12;
export const END_ROW = 35;

/** Where he sits on the sledge (his middle past this), and where it stops at Midtstuen. */
export const RIDE = { from: 33 * TILE + 2, to: 250 * TILE };
/** The gap in the run, where the old bridge over the stream is gone: he must jump it. */
export const GAP = { from: 178 * TILE, to: 182 * TILE };
/** How wide each of the run's ledges is. */
export const SEG = 4;

/** The run's line, through these points (column, height of its surface in pixels): steep where it is fast. */
const POINTS: [number, number][] = [
  [33, 192], [38, 196], [70, 228], [110, 290], [140, 334], [146, 340], [162, 340], [166, 346], [178, 426], [182, 432], [196, 446], [235, 520], [250, 560]
];
/** The snow bumps in the first bends: each rises six pixels over three ledges and drops away at once. */
export const BUMPS = [44, 52, 60];

function lineY(x: number): number {
  for (let i = 1; i < POINTS.length; i++) {
    const [c1, y1] = POINTS[i];
    if (x <= c1 * TILE) {
      const [c0, y0] = POINTS[i - 1];
      return y0 + ((x - c0 * TILE) / ((c1 - c0) * TILE)) * (y1 - y0);
    }
  }
  return POINTS[POINTS.length - 1][1];
}
const hump = (x: number) => {
  for (const c of BUMPS) {
    const dx = x - c * TILE;
    if (dx >= -12 && dx < 0) return 2 * (Math.floor((dx + 12) / SEG) + 1);
  }
  return 0;
};

/** The top of each of the run's ledges, left to right from where the sledge starts; null over the gap. */
export const TOPS: (number | null)[] = Array.from({ length: (RIDE.to - (RIDE.from - 2)) / SEG }, (_, i) => {
  const x = RIDE.from - 2 + i * SEG;
  return x >= GAP.from && x < GAP.to ? null : Math.round(lineY(x + SEG / 2) - hump(x));
});
const X0 = RIDE.from - 2;

/** The run's surface at x, or null over the gap or off the run. */
export function trackY(x: number): number | null {
  const i = Math.floor((x - X0) / SEG);
  return i < 0 || i >= TOPS.length ? null : TOPS[i];
}

/** The speed of the sledge at x, by stretch, easing from one to the next over three tiles; never over twice his run. */
export const STRETCHES: [number, number][] = [[33, 1.2], [70, 1.5], [140, 1.4], [162, 2.2], [196, 1.4], [235, 1.4], [250, 0.8]];
export function speedAt(x: number): number {
  const c = x / TILE;
  const n = STRETCHES.length;
  const [ca, va] = STRETCHES[n - 2];
  const [cb, vb] = STRETCHES[n - 1];
  // The run-out slows all along it.
  if (c >= cb) return vb;
  if (c >= ca) return va + ((c - ca) / (cb - ca)) * (vb - va);
  // Elsewhere the speed changes over a stretch's first three tiles.
  let v = STRETCHES[0][1];
  for (let i = 1; i < n - 1; i++) {
    const [c1, v1] = STRETCHES[i];
    if (c < c1) break;
    const v0 = STRETCHES[i - 1][1];
    v = c < c1 + 3 ? v0 + ((c - c1) / 3) * (v1 - v0) : v1;
  }
  return v;
}

const b = mapBuilder(COLS, ROWS);
// --- Frognerseteren: the end of the line, the hut, its porch and its roof ------------------------------
b.ground(0, 32, TOP_ROW);
b.run(29, 31, TOP_ROW - 2, "=");
// --- Midtstuen: the platform and the path ------------------------------------------------------------
b.ground(250, COLS - 1, END_ROW);

/** A flag on the run: on the row just above its surface there, so he is put back onto it. */
const onRun = (c: number) => Math.floor(trackY(c * TILE + TILE / 2)! / TILE) - 1;
b.put(2, TOP_ROW - 1, "t").put(4, TOP_ROW - 1, "S");
b.put(5, TOP_ROW - 1, "i").put(32, TOP_ROW - 1, "i").put(255, END_ROW - 1, "i");
b.put(7, TOP_ROW - 1, "b");
b.put(31, TOP_ROW - 1, "f");
for (const c of [70, 112, 146, 166, 205, 244]) b.put(c, onRun(c), "f");
b.put(262, END_ROW - 1, "r").put(182, 20, "o").put(30, TOP_ROW - 3, "&");

// Skilling: on the porch, along the run at his height (the sledge takes them), over the bumps and the
// sledgers (a jump takes them), under the branches (ducking takes them), over the gap.
const coinOn = (c: number, up = 0) => b.put(c, Math.floor((trackY(c * TILE + TILE / 2)! - 10) / TILE) - up, "$");
for (const c of [12, 17, 21, 26]) b.put(c, TOP_ROW - 2, "$");
for (const c of [36, 39, 42, 48, 50, 56, 58, 64, 66, 72, 75, 78, 103, 106, 113, 120, 128, 136, 143, 150, 156, 160, 170, 174, 186, 189, 192, 199, 202, 210, 217, 224, 230, 238, 242, 246]) coinOn(c);
for (const c of [44, 52, 60, 88, 100, 226]) coinOn(c, 1);
for (const c of [179, 181]) b.put(c, 24, "$");
for (const c of [254, 257, 260]) b.put(c, END_ROW - 1, "$");

export const MAP = b.rows_();

// --- The run, the sledge and what is on the run ----------------------------------------------------

/** What the run keeps of its own: whether he lies back on the sledge (for drawing him so). */
interface Ride {
  duck: boolean;
}

/** The run: the ledge under his middle, as the physics takes it, carrying him onto it as he goes down. */
function runGround(him: { x: number; y: number; onGround: boolean }): Carrier[] {
  const now = trackY(him.x + PLAYER.w / 2);
  if (now === null) return [];
  const feet = him.y + PLAYER.h;
  const standing = him.onGround && Math.abs(feet - now) <= 4;
  return [{ x: X0, y: now, w: RIDE.to - X0, dx: 0, dy: standing ? now - feet : 0 }];
}

export const GROUNDS: Grounds<Ride> = {
  create: () => ({ duck: false }),
  carriers: (_s, _t, him) => runGround(him),
  everywhere: () => TOPS.flatMap((y, i) => (y === null ? [] : [{ x: X0 + i * SEG, y, w: SEG, dx: 0, dy: 0 }]))
};

/** A low branch over the run at column c: its needles hang to his head's height, not to a ducked one's. */
const branch = (c: number): Hazard => {
  const x = c * TILE;
  const top = Math.min(...[x, x + 7, x + 13].map((xx) => trackY(xx)!));
  return { x, y: top - 16, w: 14, h: 7 };
};
/** The crossing's barrier: up, it is no harm; for a second its lights blink and it comes down; down, duck. */
export const BARRIER: Hazard = { x: 154 * TILE, y: 340 - 16, w: 2 * TILE, h: 7, beat: { rest: 150, warn: 60, live: 120 } };
export const BRANCHES = [116, 124, 132, 206, 214].map(branch);
export const HAZARDS: Hazard[] = [...BRANCHES.slice(0, 3), BARRIER, ...BRANCHES.slice(3)];

/**
 * A sledger: waits at the top of its stretch until he comes within ten tiles, then rides down it at its
 * own speed, slower than his, and pulls off at the bottom. Put back behind it (a fall), it waits again.
 */
function sledger(e: Enemy, p: Play) {
  const range = (e.def.range ?? 0) * TILE;
  const start = e.home - range;
  const hx = p.body.x + PLAYER.w / 2;
  if (e.n !== undefined && hx < start - 12 * TILE) e.n = undefined;
  if (e.n === undefined) {
    e.x = start;
    if (hx >= start - 10 * TILE) e.n = p.t;
  } else e.x = Math.min(e.home + range, start + (p.t - e.n) * (e.def.speed ?? 0.5));
  e.calm = e.x >= e.home + range;
  e.y = trackY(e.x) ?? e.y;
  e.dir = 1;
}

export const RULES: LevelRules = {
  enemy(e, p) {
    if (e.def.look !== "sledger") return false;
    sledger(e, p);
    return true;
  },
  /**
   * On the run he sits on the sledge, and it carries him at the stretch's speed whatever he presses: he
   * cannot walk, stop or dash. Down is a duck there (the shield stays packed), and ducking he cannot jump.
   */
  intent(p, k) {
    const b = p.body;
    const x = b.x + PLAYER.w / 2;
    p.riding = x >= RIDE.from && x < RIDE.to;
    p.ducking = p.riding && !!k.shield;
    const s = p.grounds?.state as Ride | undefined;
    if (s) s.duck = p.ducking;
    if (!p.riding) return k;
    b.vx = speedAt(x);
    b.launched = true;
    b.facing = 1;
    return { left: false, right: false, jumpHeld: k.jumpHeld && !p.ducking, jumpPressed: k.jumpPressed && !p.ducking };
  },
  carry: (x) => (x >= RIDE.from && x < RIDE.to ? speedAt(x) : 0),
  lead: (w) => Math.round(w * 0.28)
};

/**
 * Boys throwing snowballs from the hut's balcony, facing the way he comes (the shield); a crow over the
 * hut; three sledgers on the run, slower than he is; an owl in the trees at dusk; a fox at Midtstuen.
 */
export const ENEMIES: EnemyDef[] = [
  { kind: "flyer", look: "crow", c: 10, r: TOP_ROW - 8, range: 3, rise: 5, period: 170 },
  // Their beats chosen (by a search) so that a man who walks on under the balcony is nearly always hit.
  { kind: "thrower", look: "kid", c: 15, r: TOP_ROW - 3, period: 150, lead: true, faces: -1 },
  { kind: "thrower", look: "kid", c: 19, r: TOP_ROW - 3, period: 150, offset: 75, lead: true, faces: -1 },
  { kind: "thrower", look: "kid", c: 23, r: TOP_ROW - 3, period: 150, offset: 125, lead: true, faces: -1 },
  { kind: "walker", look: "sledger", c: 84, r: 15, range: 8, speed: 0.5, w: 14, h: 10 },
  { kind: "walker", look: "sledger", c: 100, r: 17, range: 8, speed: 0.5, w: 14, h: 10 },
  { kind: "flyer", look: "owl", c: 210, r: 21, range: 2, rise: 4, period: 200 },
  { kind: "walker", look: "sledger", c: 225, r: 29, range: 7, speed: 0.5, w: 14, h: 10 },
  { kind: "walker", look: "fox", c: 266, r: END_ROW - 1, range: 1 }
];

export const KORKETREKKEREN_RULES = { COLS, ROWS };

// --- Art ----------------------------------------------------------------------------------------------
const P = PALETTE;
/** The snow's top (order 26). */
const CRUST: Grain = { name: "kt-crust", kind: "snow", ramp: [mix(K.runGroove, INK, 0.15), mix(K.slopeShade, K.slope, 0.5), K.slope, mix(K.slope, K.bank, 0.5), K.bank], accent: { sparkle: WHITE } };
/** The stones in the run's snow (order 45). */
const KT_STONE = mix(STONE.base, K.slope, 0.35);
/** Under the run's snow, on an upright screen (order 45): stones in it, darkening from three tiles down; order 46: through the packed crust's darkest step to the stones' rock. */
const STONES = inTheGround({ stone: KT_STONE, deep: 3, every: 64 });
/**
 * Where the run begins and where it ends (order 141, on an upright screen): its hillside met the flat's snow in a straight upright seam, as if cut with a
 * ruler. The hill's own snow goes on in under the flat, farther in the deeper it is, its edge blown and broken: a drift, drawn once and copied.
 */
const DRIFTED = { w: 88, h: 236, from: 22, strip: 11 };
const drift = (which: "start" | "end", x0: number) =>
  custom(`kt-drifted ${which} ${x0}`, DRIFTED.strip, DRIFTED.h, (px, by) => {
    const bx = x0 + px;
    // From the seam out over the flat; from the run's surface down.
    const out = which === "start" ? DRIFTED.w - 1 - bx : bx;
    const d = by + DRIFTED.from;
    const far = 6 + 62 * Math.sin((Math.min(1, by / 150) * Math.PI) / 2) + 5 * Math.sin(d / 11 + (which === "start" ? 0 : 2)) + 3 * Math.sin(d / 4.3);
    if (out > far || (out > far - 14 && hash4(Math.floor((bx + (d >> 1) * 5) / 4), d >> 1, 97) > (far - out) / 14)) return null;
    const P = BODY_PERIOD * SEG;
    const wx = (which === "start" ? bx - DRIFTED.w : RIDE.to - X0 + bx) % P;
    return bodyAt((wx + P) % P, d);
  });
/** (At the end under the ground's dark, which is one over both; at the start over it: the flat's layers go in under the hill's snow, where the run has none. In strips, each made as it comes into view.) */
function drifted(which: "start" | "end") {
  const x = which === "start" ? X0 - DRIFTED.w : RIDE.to;
  if (!seen(x, x + DRIFTED.w)) return;
  const y = trackY(which === "start" ? X0 + 1 : RIDE.to - 1)! + DRIFTED.from;
  for (let k = 0; k < DRIFTED.w; k += DRIFTED.strip) if (seen(x + k, x + k + DRIFTED.strip)) drawProp(drift(which, k), x + k, y, DRIFTED.strip);
}

/**
 * Upright, the run's own snow under the lane (order 117, #409 point 4). The run is ramps, not tiles, so under it the level's own snow went
 * down plain to the pit's dark at the map's foot. Now it is packed by the sledges, in crusts following the run: each crust a line lit
 * pink-white by the low sun over a pixel of blue shade, a pixel up and down across a piece so the layers never lie ruled; by turns in it
 * an old track (a sledge's two runners pressed into a crust that was once the surface), the ridge a run leaves along its edge, an ice
 * lens with a glint, the grains of packed snow; deeper, the same toward the dusk's blue. Two tiles wide, a tile high, painted once a kind
 * and copied, from two tiles under the run's surface (`trackY`; its crust and the strip under it as they are) down the view; not in the gap.
 */
function packedRun() {
  const foot = ROWS * TILE + 8 * TILE;
  for (let x = Math.floor(view.camX / (2 * TILE)) * 2 * TILE; x < view.camX + view.w; x += 2 * TILE) {
    const a = trackY(x + 1);
    const z = trackY(x + 2 * TILE - 1);
    if (a === null || z === null || (x + 2 * TILE > GAP.from - TILE && x < GAP.to + TILE)) continue;
    for (let d = 2, y = Math.max(a, z) + 2 * TILE; y + TILE <= foot && y < view.camY + view.h; d++, y += TILE) {
      if (y + TILE < view.camY) continue;
      packed(hashed(1173, x >> 5, d) % 7, d % 3, Math.min(3, Math.floor(d / 3)), x, y);
    }
  }
}
function packed(kind: number, row: number, deep: number, x: number, y: number) {
  stamp(`kt-packed ${row} ${kind} ${deep}`, x - view.camX, y - view.camY, 2 * TILE, TILE, () => {
    const dusk = (c: string) => mix(c, K.dusk, deep * 0.12);
    const lit = dusk(mix(K.bank, K.slope, 0.15));
    const shade = dusk(mix(K.slopeShade, K.runGroove, 0.5));
    const y0 = 4 + row * 4;
    const lift = (k: number) => (k > 6 && k < 13 ? -1 : k > 19 && k < 27 ? 1 : 0);
    for (let k = 0; k < 2 * TILE; k++) {
      let d = lift(k);
      // The ridge: the crust raised in a low hump where a run's edge was thrown up.
      if (kind === 2 && k > 8 && k < 24) d -= k > 12 && k < 20 ? 2 : 1;
      // An old track: the crust pressed down by two runners a hand apart.
      const rut = kind === 1 && (k === 11 || k === 12 || k === 17 || k === 18);
      R(k, y0 + d + (rut ? 1 : 0), 1, 1, rut ? dusk(mix(K.runGroove, K.slopeShade, 0.3)) : lit);
      R(k, y0 + d + 1 + (rut ? 1 : 0), 1, 1, shade);
    }
    if (kind === 3) {
      // An ice lens in the layer under it, lit, a glint on it.
      R(10, y0 + 5, 8, 1, dusk(mix(K.bank, WHITE, 0.25)));
      R(11, y0 + 6, 6, 1, dusk(mix(K.slopeShade, K.dusk, 0.2)));
      R(13, y0 + 4, 1, 1, dusk(WHITE));
    } else if (kind === 4) for (let k = 2; k < 30; k += 3 + (k % 2)) R(k, y0 + 4 + (k % 3 === 0 ? 1 : 0), 1, 1, shade);
  });
}
const DEEP = [CRUST.ramp[0], mix(KT_STONE, INK, 0.3)];
const UNDER = {
  letters: "#",
  from: 3,
  over: 120,
  dark: "#1d1b2f",
  most: 0.85,
  things: STONES,
  deep: { "#": DEEP },
  // Past the gap the run's hill goes down through the flat's own tones (order 141): it darkened to another colour, and the two met at Midtstuen in a line.
  open: (c: number) => (c * TILE > GAP.to ? DEEP : undefined)
};

/** The view's floor follows the run down, a few rows under it. */
const floorAt = (x: number) => Math.min(ROWS * TILE, (trackY(Math.max(X0, Math.min(RIDE.to - 1, x))) ?? (x < X0 ? TOP_ROW * TILE : END_ROW * TILE)) + 5 * TILE);

/** The ground behind the run at a street x: the run's height there, or the flat at either end. */
const behind = (sx: number) => trackY(Math.max(X0, Math.min(RIDE.to - 1, sx))) ?? (sx < X0 ? TOP_ROW * TILE : END_ROW * TILE);
/** How far over the run the tallest spruce behind it reaches (its foot 31 over the run at most, 16 more in the farther row, 45 tall and its spire): where the dusk under them begins (order 63). */
const DUSK_TOP = 96;

/**
 * Where the forest opens (order 44), in world x: once, over the crossing of the line and the gap where the old bridge over the
 * stream is gone, where the level's own ground opens; there the town and the fjord lie far below to the south-east. Elsewhere the
 * spruces hide them, as they do on the run.
 */
const OPEN = [2380, 2960] as const;

/**
 * The far hills: the fjord and the town far below, white hills over them, the low sun along their tops. Kept at the height he stands at. Since
 * order 44 as one sees it from up here: the hills beyond the fjord low on the horizon, the fjord under them with its islands, the
 * town along its near shore in its small lights after dusk (it was a stone-grey fleck every few pixels under hills half as high again).
 */
function farHills(v: View) {
  const base = standsAt(v) + 20;
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.12);
    const h = 38 + Math.round(9 * Math.sin(wx * 0.011) + 4 * Math.sin(wx * 0.037));
    column(x, base - h, base + 400, mix(LAND.farHills, WHITE, 0.4));
    column(x, base - h, base - h + 2, mix(K.lantern, WHITE, 0.55));
  }
  // The fjord far down under the hills, and the snow on the slopes before it, as planes running away from him (order
  // 23): strips each a little faster than the one above; the water drifts, the snow lies still.
  // The farthest water, under the hills, still and flat, in the plane's farthest tone (order 44; as strips of the plane it cost twenty
  // copies a frame; a paler tone came within 10 of the calm outline).
  box(0, base - 26, view.w, 14, mix(P.water, WHITE, 0.45));
  plane({ layer: 0.12, top: base - 12, bottom: base + 40, from: 0.12, to: 0.3, tones: [mix(P.water, WHITE, 0.45), mix(P.water, WHITE, 0.38), mix(P.water, WHITE, 0.3)], glint: WHITE, drift: 0.06, strip: 2, near: 5 }, v.t);
  box(0, base + 40, view.w, 360, mix(P.water, WHITE, 0.35));
  // The fjord's islands, low and wooded under snow, out on the water where the forest opens.
  for (const [wx, k, dy] of [[2470, 0, 0], [2700, 1, 4], [2880, 2, 2]] as const) drawFar(island(k), layerX(wx, 0.12), base - 21 + dy);
  // The town along the fjord's near shore: two pieces in turn, laid end to end along the layer.
  const t0 = town(0);
  const o = ((Math.floor(layerOrigin(0.12)) % (t0.w * 2)) + t0.w * 2) % (t0.w * 2);
  for (let x = -o, k = 0; x < view.w; x += t0.w, k++) drawFar(town(k % 2), x, base - 8);
}

/** The town far below along the fjord's near shore: snowy roofs close together, a block here and there, a lit window now and then after dusk; two kinds. */
const town = (kind: number) =>
  farPiece(`korketrekkeren town ${kind}`, 160, 7, (b) => {
    const roof = mix(LAND.farHills, WHITE, 0.55);
    const wall = mix(LAND.farHills, STONE.dark, 0.25);
    for (let x = 0; x < 160; x++) {
      const h = 3 + ((x * 7 + kind * 3) % 5 === 0 ? 2 : (x * 3 + kind) % 4 === 0 ? 1 : 0) + (Math.sin(x * (kind ? 0.19 : 0.23) + kind) > 0.6 ? 1 : 0);
      b.fill(x, 1, 1, h - 1, wall);
      b.dot(x, h, roof);
    }
    for (let x = 3 + kind * 2; x < 160; x += 7) b.pane(x, 1, 2, 2, darker(wall, 0.2));
  });

/** An island on the fjord far below: low, wooded, snow on its shores; three shapes. */
const island = (kind: number) =>
  farPiece(`korketrekkeren island ${kind}`, [22, 14, 30][kind], 4, (b) => {
    const w = [22, 14, 30][kind];
    const wood = mix(LAND.forestDark, LAND.farHills, 0.35);
    for (let x = 0; x < w; x++) {
      const k = (x - w / 2) / (w / 2);
      const h = Math.round(3.6 * Math.sqrt(Math.max(0, 1 - k * k)) + ((x * 5 + kind) % 4 === 0 ? 0.6 : 0));
      if (h < 1) continue;
      b.fill(x, 1, 1, h, x % 5 === kind ? darker(wood, 0.1) : wood);
      b.dot(x, 1, mix(K.bank, LAND.farHills, 0.3));
    }
  });

/**
 * Tryvannstårnet on Tryvannshøgda, close above Frognerseteren at the top of the run (order 44): a thin concrete shaft, a thick
 * collar near its top, the mast over it. Its foot is behind the hill; against the low sun it stands dark, lit on its left edge.
 */
const tvTower = () =>
  farPiece("korketrekkeren tower", 9, 92, (b) => {
    const concrete = mix(STONE.dark, INK, 0.2);
    b.fill(3, 3, 1, 58, concrete);
    b.fill(3, 1, 1, 58, lighter(concrete, 0.3));
    b.fill(5, 1, 1, 58, darker(concrete, 0.15));
    b.block(0, 9, 55, 61, lighter(concrete, 0.08));
    b.fill(0, 9, 55, 55, darker(concrete, 0.25));
    b.fill(0, 9, 61, 61, lighter(concrete, 0.3));
    b.fill(3, 3, 62, 66, concrete);
    b.fill(4, 1, 67, 92, darker(concrete, 0.3));
    b.fill(3, 3, 78, 78, darker(concrete, 0.3));
  });

/**
 * The hill the farther spruces stand on, where the forest opens (order 140, #363): it falls away to the fjord either side of the opening. There was
 * nothing under them there: they hung over the water, and the sky showed under their feet. In the forest it goes on, between the trunks.
 */
const FAR_HILL = [mix(mix(K.slopeShade, LAND.farHills, 0.55), PLANTS.spruce, 0.16), mix(K.slope, LAND.farHills, 0.4), mix(mix(K.slopeShade, LAND.farHills, 0.55), PLANTS.spruce, 0.24)] as const;
/** The run's height behind it, straight on over the gap. */
const past = (sx: number) => (sx >= GAP.from && sx < GAP.to ? trackY(GAP.from - 2)! + ((sx - GAP.from) / (GAP.to - GAP.from)) * (trackY(GAP.to)! - trackY(GAP.from - 2)!) : behind(sx));
/** How high over the run it stands, and which of its two folds are there, by the pixel of its layer: reckoned once (again with reduced motion). */
let hill: { f: number; from: number; up: Float64Array; folds: Int8Array } | null = null;
function hillOf(f: number) {
  const from = Math.floor(OPEN[0] * f) - 332;
  const n = Math.ceil(OPEN[1] * f) + 332 - from;
  const [up, folds] = [new Float64Array(n), new Int8Array(n).fill(-1)];
  for (let i = 0; i < n; i++) {
    const wx = (i + from) / f;
    // How far into the forest from its edge, in pixels of the layer.
    const edge = (wx < (OPEN[0] + OPEN[1]) / 2 ? OPEN[0] - wx : wx - OPEN[1]) * f;
    if (edge < -70 || edge > 330) continue;
    // Up out of the forest, along under its feet, and down to the water past the last of them.
    const high = edge > 250 ? 44 * (1 - (edge - 250) / 80) : edge > 14 ? 44 : 44 - ((14 - edge) * (14 - edge)) / 52;
    up[i] = high - 2 * Math.sin(wx * 0.018) - 1.5 * Math.sin(wx * 0.046);
    // Two folds in it, broken.
    folds[i] = (Math.sin(wx * 0.031) > -0.3 ? 1 : 0) + (Math.sin(wx * 0.022 + 2) > 0 ? 2 : 0);
  }
  return (hill = { f, from, up, folds });
}
/** Its runs of columns that are alike, in this picture: from where, how wide, how high (in the picture's own rows), which folds (-1: no hill). */
const runs: number[] = [];
function farHill(factor: number) {
  const f = view.reduced ? 1 : factor;
  const h = hill?.f === f ? hill : hillOf(f);
  const first = Math.round(layerWorldX(0, factor) * f) - h.from;
  if (first + view.w < 0 || first >= h.up.length) return;
  runs.length = 0;
  let [from, high, folds] = [0, 0, -1];
  let x = 0;
  for (; x < view.w; x += 2) {
    const two = h.folds[first + x] ?? -1;
    const top = two < 0 ? 0 : Math.round(past(x + view.camX) - h.up[first + x]) - view.camY;
    if (top === high && two === folds) continue;
    if (x) runs.push(from, x - from, high, folds);
    [from, high, folds] = [x, top, two];
  }
  runs.push(from, x - from, high, folds);
  const g = ctx();
  // One outline a colour, a step at each new height: the whole in its edge's colour, and in its own two rows lower.
  const outline = (color: string, dy: number) => {
    g.fillStyle = color;
    g.beginPath();
    for (let i = 0, up = false; i < runs.length; i += 4) {
      const [x, w, y] = [runs[i], runs[i + 1], runs[i + 2] + dy];
      if (runs[i + 3] < 0) {
        up = false;
        continue;
      }
      if (!up) g.moveTo(x, view.h);
      g.lineTo(x, y);
      g.lineTo(x + w, y);
      up = true;
      if (!(runs[i + 7] >= 0)) g.lineTo(x + w, view.h);
    }
    g.fill();
  };
  outline(FAR_HILL[1], 0);
  outline(FAR_HILL[0], 2);
  g.fillStyle = FAR_HILL[2];
  for (let i = 0; i < runs.length; i += 4)
    if (runs[i + 3] > 0) {
      if (runs[i + 3] & 1) g.fillRect(runs[i], runs[i + 2] + 14, runs[i + 1], 1);
      if (runs[i + 3] & 2) g.fillRect(runs[i], runs[i + 2] + 27, runs[i + 1], 2);
    }
}

/** Spruce on the slope behind the run, layered, snow on their boughs. Darker in the trees at dusk. Each shape is drawn once and copied (ADR 0036). */
function spruces(factor: number, n: number, fade: number) {
  // Behind the forest at the top, the TV tower stands close above Frognerseteren (order 44): it rises out of the view as he goes down.
  if (factor < 0.3) drawFar(tvTower(), layerX(-355, factor) - 4, TOP_ROW * TILE + 10), farHill(factor);
  for (let i = 0; i < n; i++) {
    const wx = i * 31 + ((i * 17) % 13);
    // Where the forest opens over the crossing and the gap, the spruces stand back (order 44).
    if (wx > OPEN[0] && wx < OPEN[1]) continue;
    const x = layerX(wx, factor);
    if (x < -20 || x > view.w + 20) continue;
    const foot = behind(x + view.camX) - 14 - ((i * 7) % 18) - (factor < 0.3 ? 16 : 0);
    const h = 30 + ((i * 11) % 16);
    const sx = x + view.camX;
    const dusk = sx > 196 * TILE && sx < 236 * TILE ? 0.45 : 0;
    const green = mix(mix(PLANTS.spruce, LAND.farHills, fade), K.dusk, dusk);
    const halfOf = (k: number) => Math.floor((k / h) * 9) + 1 - (k % 6 === 5 ? 1 : 0);
    let most = 1;
    for (let k = 0; k < h; k++) most = Math.max(most, halfOf(k));
    // Its spire over the top tier (order 26, section 3c): a pixel of snow, a pixel of green; the piece two rows taller for it.
    stamp(`kt ${fade} ${h} ${dusk}`, x - most, foot - h - 2 - view.camY, most * 2 + 1, h + 6, () => {
      R(most, 0, 1, 1, mix(K.bank, green, 0.3 + dusk));
      R(most, 1, 1, 1, green);
      for (let k = 0; k < h; k++) R(most - halfOf(k), k + 2, halfOf(k) * 2 + 1, 1, k % 6 === 0 ? mix(K.bank, green, 0.3 + dusk) : green);
      R(most, h + 2, 2, 4, mix(PLANTS.spruceTrunk, LAND.farHills, fade));
    });
  }
}

/** Frognerseteren: the T-bane's last stop, the dark log restaurant with its carved dragon heads, the porch. */
/**
 * Frognerseteren at the top of the run (order 67: its log walls were bands four pixels high of two browns with a dark line, its warm
 * windows squares with a bar, its roof eighteen rows of one shingle with a pale row every fourth, its balcony's rail bars; the carving
 * orders 48 and 50 put on it stood on the plainest walls on the screen). Now one piece of the props kit, kept and copied while on the
 * screen: the props kit's log wall, round tarred logs lit along their tops with the chinking between and the ends standing out at the
 * corners; the windows framed in the carving's weathered wood, small panes warm with the afternoon inside, a sill; the roof in courses of
 * round-ended shingles with snow lying along the ridge and caught on the courses, the eaves' snow as before; the balcony's floor and its
 * rail of turned balusters in the carving's wood, its posts; the shed where the sledges are hired in lighter logs. The carved dragon
 * heads, the barge board and the skis are the props kit's, over it, as before. Every top he and the kids stand on is where it was.
 */
/** Frognerseteren's tarred logs: the chinking, the underside, the face, the lit top, a weathered highlight. */
const FROGNER_LOGS: Stuff = { name: "frognerseteren logs", ramp: [mix(K.logs, INK, 0.4), K.logs, mix(K.logs, K.logsLight, 0.6), K.logsLight, mix(K.logsLight, STONE.light, 0.22)] };
/** The shed's lighter logs. */
const SHED_LOGS: Stuff = { name: "shed logs", ramp: [mix(K.logs, INK, 0.25), mix(K.logs, K.logsLight, 0.5), K.logsLight, mix(K.logsLight, STONE.light, 0.3)] };
/** Its shingles, dark. */
const FROGNER_SHINGLE: Stuff = { name: "frognerseteren shingle", ramp: [mix(K.shingle, INK, 0.4), K.shingle, mix(K.shingle, STONE.light, 0.14), mix(K.shingle, STONE.light, 0.26)] };
/** Its windows' glass, warm with the afternoon inside: the frame's shadow on it, the pane, a glint. */
const FROGNER_GLASS: Stuff = { name: "frognerseteren glass", ramp: [mix(mix(P.sail, K.lantern, 0.5), K.logs, 0.35), mix(mix(P.sail, K.lantern, 0.5), K.logs, 0.15), mix(P.sail, K.lantern, 0.5)] };
const FROGNER_X0 = 11 * TILE;
const FROGNER_X1 = 28 * TILE;
const FROGNER_TOP = TOP_ROW * TILE - 4 * TILE - 22;
/** The foot of the dragon heads at the ends of its ridge (they stand 20 px over it): the camera keeps their tops clear of the bar. */
const HEADS_Y = TOP_ROW * TILE - 4 * TILE - 21;
function frognerPiece(g: Grid) {
  const gr = TOP_ROW * TILE;
  const at = (x: number, y: number, c: string | null) => dot(g, x - (FROGNER_X0 - 10), y - FROGNER_TOP, c);
  const C = (i: number) => tone(CARVED, i);
  const S = (i: number) => tone(FROGNER_SHINGLE, i);
  const ox = 10;
  const oy = gr - 4 * TILE - FROGNER_TOP;
  // The log walls, up to the roof.
  logWall(g, FROGNER_LOGS, ox, oy, FROGNER_X1 - FROGNER_X0, 4 * TILE, 4, 3, 12);
  // The windows: framed in the carving's wood, small panes of warm glass, a mullion and a transom, a sill, the shade under the head.
  for (let x = FROGNER_X0 + 14; x < FROGNER_X1 - 14; x += 34) {
    const y = gr - 54;
    for (let r = -1; r < 13; r++)
      for (let i = -1; i < 13; i++) {
        const frame = r === -1 || r === 12 || i === -1 || i === 12 || i === 5 || r === 5;
        const c = frame ? (r === -1 || i === -1 ? C(3) : i === 12 || r === 12 ? C(1) : C(2)) : r === 0 || i === 6 ? tone(FROGNER_GLASS, 0) : r === 1 || i === 7 ? tone(FROGNER_GLASS, 1) : tone(FROGNER_GLASS, 2);
        at(x + i, y + r, c);
      }
    for (let i = -2; i < 14; i++) at(x + i, y + 13, C(3)), at(x + i, y + 14, C(0));
  }
  // The roof: courses of round-ended shingles from the eaves up, each row in by two pixels a side; snow along the ridge and caught on
  // the courses; the eaves' snow.
  const eaves = gr - 4 * TILE - 4;
  shingles(g, FROGNER_SHINGLE, ox - 8, ox + FROGNER_X1 - FROGNER_X0 + 7, eaves - FROGNER_TOP, 18, 2, S(3));
  for (let k = 0; k < 18; k++) {
    const y = eaves - k;
    const a = FROGNER_X0 - 8 + k * 2;
    const b = FROGNER_X1 + 8 - k * 2;
    for (let x = a; x < b; x++) {
      if (k >= 16) at(x, y, k === 17 ? K.bank : mix(K.bank, K.slopeShade, 0.4));
      else if (k % 4 === 0 && k > 0 && hash4(x >> 2, k, 3, 71) < 0.55) at(x, y, x - a < 3 ? K.bank : mix(K.bank, K.slopeShade, 0.25));
    }
  }
  for (let k = 0; k < FROGNER_X1 - FROGNER_X0 + 16; k += 3) {
    at(FROGNER_X0 - 8 + k, gr - 4 * TILE - 5, K.bank);
    at(FROGNER_X0 - 7 + k, gr - 4 * TILE - 5, K.bank);
    at(FROGNER_X0 - 8 + k, gr - 4 * TILE - 4, K.bank);
    at(FROGNER_X0 - 7 + k, gr - 4 * TILE - 4, K.bank);
  }
  // The balcony along the first floor, where the boys stand: its floor lit along its edge, a rail of turned balusters on its posts.
  const bal = gr - 2 * TILE;
  for (let x = FROGNER_X0 + 8; x < FROGNER_X1 - 8; x++) {
    at(x, bal - 3, C(3));
    at(x, bal - 2, C(2));
    at(x, bal - 1, C(0));
    at(x, bal - 13, C(3));
    at(x, bal - 12, C(1));
  }
  for (let x = FROGNER_X0 + 10; x < FROGNER_X1 - 10; x += 6)
    for (let r = bal - 11; r < bal - 3; r++) {
      const bulge = r === bal - 8 || r === bal - 7;
      at(x, r, C(3));
      at(x + 1, r, C(1));
      if (bulge) at(x - 1, r, C(2)), at(x + 2, r, C(0));
    }
  for (let x = FROGNER_X0 + 12; x < FROGNER_X1 - 8; x += 40) for (let r = bal; r < gr; r++) at(x, r, C(3)), at(x + 1, r, C(2)), at(x + 2, r, C(0));
  // The shed where the sledges are hired (its roof he can stand on), in lighter logs.
  logWall(g, SHED_LOGS, 29 * TILE - (FROGNER_X0 - 10), gr - 2 * TILE - FROGNER_TOP, 3 * TILE, 2 * TILE, 4, 0, 13);
}
function frognerseteren(v: View) {
  tbaneDoor(v.doors.get("tbane"));
  const g = TOP_ROW * TILE;
  const x0 = FROGNER_X0;
  const x1 = FROGNER_X1;
  if (!seen(x0 - 12, 32 * TILE)) return;
  prop("frognerseteren", [FROGNER_LOGS, SHED_LOGS, FROGNER_SHINGLE, FROGNER_GLASS, CARVED], "", 32 * TILE - (x0 - 10), g - FROGNER_TOP, x0 - 10, FROGNER_TOP, frognerPiece);
  // Its warm windows' light after dark, as before.
  for (let x = x0 + 14; x < x1 - 14; x += 34) light(x, g - 54, 12, 12);
  // The carved barge board along its eaves, and a dragon head at each end of the ridge (order 48: the dragon style that makes it
  // Frognerseteren); skis against the wall.
  bargeBoard(CARVED, x0 - 8, x1 + 8, g - 4 * TILE - 3);
  dragonHead(CARVED, x0 + 26, HEADS_Y, -1);
  dragonHead(CARVED, x1 - 26, HEADS_Y, 1);
  skis(SKI, x0 + 3, g);
  // The hire sledges leaning on the shed.
  for (let k = 0; k < 3; k++) R(29 * TILE + 4 + k * 12, g - 18, 4, 18, k % 2 ? SLEDGE_WINE : K.sledgeWood);
}

/**
 * The dragon style (order 48; DESIGN, "Calm Oslo, loud glamour": details of the national romantic kind where the place truly has
 * them). Frognerseteren is the city's dragon-style log house: dragon heads carved on its gables, carved barge boards along its eaves,
 * skis against the wall. The pieces are the props kit's (`dragonHead`, `bargeBoard`, `skis`); its carved wood here.
 */
/** Pale birch skis (a warmer wood came within 6 of a coin's copper). */
export const SKI_BIRCH = "#b8a888";
// Weathered grey-brown, as old carving out in the weather goes (the logs' warm brown came within 4 of a coin's copper as a prop).
const CARVED: Stuff = carvedWood("#6a5a48", K.logs);
const SKI: Stuff = skiWood(SKI_BIRCH);

/** The red plastic sledge among the hire sledges (order 34; ADR 0044 amended): a deep wine red, 20.7 off the warning red where the kit's was 5.9. */
const SLEDGE_WINE = "#8a2030";

/** The edge of the run and of the snow either end of it (`Art.edge`): the low sun's light, the blue of the snow's shade. */
const EDGE = ["#fff2f0", "#33305a"] as const;

/** The run: packed snow along the stair of ledges, a groove from the runners, banks either side, the slope under it. */
function theRun() {
  // The run is two kilometres of rectangles end to end: only what is on the screen is drawn.
  const i1 = Math.min(TOPS.length, Math.ceil((view.camX + view.w - X0) / SEG) + 1);
  for (let i = Math.max(0, Math.floor((view.camX - X0) / SEG) - 1); i < i1; i++) {
    const x = X0 + i * SEG;
    const y = TOPS[i];
    if (y === null) continue;
    // Order 105: the snow under the run, its layers and its marks, one copy a ledge (it was the slope's colour, a line of shade at 18
    // and two more drawn every two pixels: the same lines are in the piece).
    const k = i % BODY_PERIOD;
    // (Its first row is the runners' groove, under the edge he glides on: order 146.)
    drawProp(custom(`kt-body ${k}`, SEG, BODY_H + 1, (bx, by) => (by ? bodyAt(k * SEG + bx, by + 4) : K.runGroove)), x, y + 4, SEG);
    if (i % 3 === 0) R(x, y - 2, 2, 2, K.bank);
  }
  // The edge of the run, either side of the gap (order 146: three pixels of a paler snow and a groove, and he seemed to glide in the hillside).
  for (const [from, to] of [[X0, GAP.from], [GAP.to, X0 + TOPS.length * SEG]]) edgeAlong((x) => TOPS[Math.floor((x - X0) / SEG)] ?? 0, from, to, from === X0 ? 4 : 2, EDGE);
  // The hillside under the run: young spruce, stones and a fence, so it is not one plain sheet.
  hillside();
  for (let x = X0 + 10, i = 0; x < RIDE.to; x += 37, i++) {
    if (!seen(x - 4, x + 34)) continue;
    const y = trackY(x);
    if (y === null) continue;
    const top = y + 44 + ((i * 13) % 30);
    const h = 10 + ((i * 5) % 8);
    for (let k = 0; k < h; k++) R(x - Math.floor((k / h) * 4), top + k, Math.floor((k / h) * 8) + 1, 1, k % 4 === 0 ? K.bank : mix(PLANTS.spruce, K.slope, 0.25));
    if (i % 3 === 1) R(x + 14, top + 22, 6, 3, mix(STONE.base, K.slope, 0.4));
    if (i % 4 === 2) for (let k = 0; k < 3; k++) R(x + 20 + k * 6, top - 6, 1, 6, P.woodDark);
  }
}

/**
 * The snow under the run (order 105, #371 item 1, ADR 0087): it carries its material down as every other level's ground has since order
 * 104. Wind-packed layers, each a crust lit along its top over a line of shade, broken now and then; under the first layers the shade
 * comes in clods (wider than tall, as packed snow breaks), more of it the deeper, until the snow is the dusk's cool blue shade; and its
 * own marks, sparse, placed along a period of the run: a buried stone's hump under its lit cap, a drift's edge, an old ski track's two
 * lines, a spruce twig. Every tone is one the level paints already (the slope, the hollow, the shade, the gully's blues). A strip a
 * ledge wide (`SEG`), drawn once and copied, so the run's ledges draw no more than they did.
 */
const BODY_H = 260;
const BODY_PERIOD = 96;
const SNOW_DOWN = [K.slope, mix(K.slope, K.slopeShade, 0.55), K.slopeShade, mix(K.slopeShade, K.dusk, 0.15), mix(K.slopeShade, K.dusk, 0.3)];
/** Where the shade's clods come in: from each depth, the next tone down, all of it by the next. */
const SNOW_BANDS: [number, number][] = [[26, 70], [70, 118], [118, 175], [175, 240]];
/** The layers' depths under the run's surface (the first three where the run's lines of shade were). */
const SNOW_LAYERS = [18, 34, 51, 70, 92, 117, 146, 178, 214];
type SnowMark = { x: number; d: number; kind: "stone" | "drift" | "tracks" | "twig"; w: number };
const SNOW_MARKS: SnowMark[] = [
  { x: 14, d: 46, kind: "stone", w: 11 },
  { x: 58, d: 82, kind: "tracks", w: 26 },
  { x: 102, d: 28, kind: "twig", w: 7 },
  { x: 131, d: 60, kind: "drift", w: 18 },
  { x: 178, d: 104, kind: "stone", w: 9 },
  { x: 214, d: 40, kind: "tracks", w: 22 },
  { x: 258, d: 128, kind: "twig", w: 6 },
  { x: 286, d: 74, kind: "drift", w: 16 },
  { x: 330, d: 54, kind: "twig", w: 7 },
  { x: 352, d: 150, kind: "stone", w: 10 }
];
const SNOW_STONE = [mix(STONE.dark, K.slopeShade, 0.5), mix(STONE.base, K.slopeShade, 0.5)];
const SNOW_TWIG = mix(PLANTS.spruce, K.slopeShade, 0.45);
/** The tone (an index of `SNOW_DOWN`) at a depth, before its marks: the band's clods. */
function snowTone(wx: number, d: number) {
  let t = 0;
  for (const [a, b] of SNOW_BANDS) {
    if (d < a) break;
    const share = Math.min(1, (d - a) / (b - a));
    const row = d >> 1;
    const clod = hash4(Math.floor((wx + row * 5) / 3), row, 91);
    t += clod < share * 0.9 + (share >= 1 ? 0.1 : 0) ? 1 : 0;
    if (clod >= share * 0.9 + (share >= 1 ? 0.1 : 0)) break;
  }
  return t;
}
/** The colour at `wx` along the period (0 to `BODY_PERIOD * SEG`) and `d` pixels under the run's surface. */
function bodyAt(wx: number, d: number): string {
  let t = snowTone(wx, d);
  for (const m of SNOW_MARKS) {
    const dx = wx - m.x;
    if (dx < -1 || dx > m.w + 1 || d < m.d - 4 || d > m.d + 6) continue;
    const dy = d - m.d;
    if (m.kind === "stone") {
      // A stone's back under its cap of snow: the cap lit along its top, the stone showing under it in the stone's colours.
      const half = m.w / 2;
      const cx = dx - half;
      const top = Math.round((cx * cx) / (half * half) * 3) - 3;
      if (dx >= 0 && dx < m.w && dy === top - 1) return K.bank;
      if (dx >= 0 && dx < m.w && dy >= top + 1 && dy <= 2) return SNOW_STONE[dy <= top + 1 && cx < 0 ? 1 : 0];
    } else if (m.kind === "drift") {
      // A drift's edge: a lit lip that curls over, its shade under it.
      const lip = Math.round(Math.sin((dx / m.w) * Math.PI) * -2);
      if (dx >= 0 && dx < m.w && dy === lip) return K.bank;
      if (dx >= 1 && dx < m.w - 1 && dy === lip + 1) return SNOW_DOWN[Math.min(4, t + 1)];
    } else if (m.kind === "tracks") {
      // An old ski track, buried: its two lines.
      if (dx >= 0 && dx < m.w && (dy === 0 || dy === 3) && hash4(wx, d, 93) < 0.85) return SNOW_DOWN[Math.min(4, t + 1)];
    } else if (dx >= 0 && dx < m.w && (dy === Math.floor(dx / 3) || (dx % 2 === 1 && dy === Math.floor(dx / 3) - 1))) return SNOW_TWIG;
  }
  // The wind's layers: a crust lit along its top over its shade, broken now and then.
  for (const at of SNOW_LAYERS) {
    if (d !== at - 1 && d !== at && d !== at + 1) continue;
    if (at > 40 && hash4(Math.floor(wx / 5), at, 92) < 0.22) break;
    if (d === at - 1) return at < 40 ? SNOW_DOWN[t] : t ? SNOW_DOWN[t - 1] : K.bank;
    return SNOW_DOWN[Math.min(4, t + (at < 40 ? 2 : 1))];
  }
  return SNOW_DOWN[t];
}

/** A small number from a place, the same every visit. */
const hash = (a: number, b: number) => {
  const n = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return n - Math.floor(n);
};

/**
 * What the hillside under the run has, so it is not one sheet of snow (order 20): drifts the wind has
 * packed, a boulder under its cap, a sapling buried to its top, a hare's tracks, the old fence's last
 * posts, the shadow of a hollow. Placed along the run at depths below it, each drawn once and copied
 * (ADR 0036, 0041); quieter than anything he meets, and nothing with a top to stand on.
 */
const HILLSIDE = Array.from({ length: 140 }, (_, i) => {
  const x = X0 + 24 + i * 26 + Math.floor(hash(i, 1) * 14);
  // Half near the run, where a wide view sees them; half deeper, for a tall one.
  return { x, depth: i % 2 ? 28 + Math.floor(hash(i, 2) * 44) : 72 + Math.floor(hash(i, 2) * 130), kind: Math.floor(hash(i, 3) * 6) };
}).filter((f) => f.x < RIDE.to - 24 && trackY(f.x) !== null);
const DRIFT = mix(K.bank, K.slope, 0.35);
const HOLLOW = mix(K.slope, K.slopeShade, 0.55);
const SAPLING = mix(PLANTS.spruce, K.slope, 0.55);
const BOULDER = mix(STONE.base, K.slope, 0.5);
const TRACK = mix(K.slopeShade, K.runGroove, 0.5);
function hillside() {
  for (const f of HILLSIDE) {
    if (!seen(f.x - 2, f.x + 26)) continue;
    const y = (trackY(f.x) as number) + f.depth;
    stamp(`kt-hill ${f.kind}`, f.x - view.camX, y - view.camY, 26, 12, () => {
      if (f.kind === 0) {
        // A drift: a lit crest, its lee in shade.
        R(2, 6, 20, 1, DRIFT);
        R(5, 5, 12, 1, DRIFT);
        R(4, 7, 18, 1, HOLLOW);
      } else if (f.kind === 1) {
        // A boulder under a cap of snow, only its side showing.
        R(6, 6, 9, 4, BOULDER);
        R(7, 10, 7, 1, HOLLOW);
        R(5, 5, 11, 2, DRIFT);
      } else if (f.kind === 2) {
        // A sapling buried to its top tier.
        R(10, 3, 1, 7, SAPLING);
        R(8, 6, 5, 1, SAPLING);
        R(7, 8, 7, 1, SAPLING);
        R(9, 4, 3, 1, DRIFT);
        R(6, 9, 9, 1, HOLLOW);
      } else if (f.kind === 3) {
        // A hare's tracks across the slope.
        for (let k = 0; k < 5; k++) {
          R(2 + k * 5, 6 + (k % 2), 1, 2, TRACK);
          R(4 + k * 5, 6 + (k % 2), 1, 1, TRACK);
        }
      } else if (f.kind === 4) {
        // The old fence's last posts, leaning, nearly buried.
        for (let k = 0; k < 3; k++) R(4 + k * 7 + (k % 2), 4 + k, 1, 6 - k, mix(P.woodDark, K.slope, 0.45));
        R(3, 9, 20, 1, HOLLOW);
      } else {
        // A hollow in the snow, its far edge lit.
        R(3, 7, 18, 2, HOLLOW);
        R(6, 6, 12, 1, DRIFT);
      }
    });
  }
}

/**
 * What answers him (order 54, `alive/answers.ts`): the run's bank throws up a puff of powder as the sledge goes by at its bumps and
 * bends (none within two tiles of a low branch, which hurts), back the way he came, and it settles; coal tits on the old fence's
 * posts below the run lift off as he comes past and are back once he has long gone. In the snow's own white and the bank's.
 */
// The bank's lit white and the run's shade, so the puff shows against the snow it comes off.
const POWDER = [WHITE, K.slopeShade, K.bank] as const;
const FENCES = [14, 26, 30].map((i) => {
  const x = X0 + 10 + i * 37;
  const top = (trackY(x) as number) + 44 + ((i * 13) % 30);
  return [0, 1, 2].map((k) => ({ x: x + 20 + k * 6 + (k % 2), y: top - 6, facing: (k === 1 ? -1 : 1) as 1 | -1 }));
});
const ANSWERS = answers("korketrekkeren", [
  ...[44, 52, 60, 70, 80, 140, 150].map((c) => {
    const x = c * TILE - 12;
    const y = trackY(x) as number;
    return shed(`powder off the bank at ${c}`, x, y - 3, 12, y + 2, POWDER, { n: 12, reach: 4, kick: 1.3, sway: 0.2 });
  }),
  ...FENCES.map((at, k) => flock(`coal tits on the old fence ${k + 1}`, COAL_TIT, at, { reach: 48, height: 6 * TILE })),
  // Order 66: a dipper on the old bridge's stump at the gap's far lip (the stream under it), facing the gap; it flies off ahead of the
  // sledge while he is still on the steep bit (a sledge at speed would catch up with a bird set off nearer), its feet on the stump's
  // snow-capped top where its two middle splinters are level.
  flock("a dipper on the old bridge's stump", DIPPER, [{ x: GAP.to + 1, y: (trackY(GAP.from - 2) as number) - 2, facing: -1 }], { reach: 112, height: 6 * TILE })
]);

/** Under the flats (the top and Midtstuen): the snow in packed layers, a stone, a root, a lens of ice. Each tile is drawn once and copied. */
function snowBody(c: number, r: number, x: number, y: number) {
  const depth = r - (c < 100 ? TOP_ROW : END_ROW);
  const fill = mix(K.slope, K.slopeShade, Math.min(0.8, depth * 0.18));
  const layer = (r * 7) % 6;
  const kind = Math.floor(hash(c, r) * 9);
  stamp(`kt-snow ${Math.min(5, depth)} ${layer} ${kind}`, x - view.camX, y - view.camY, TILE, TILE, () => {
    R(0, 0, TILE, TILE, fill);
    // The wind's layers, a crust lighter over a shade, running on from tile to tile in every other row.
    if (layer % 2 === 0) {
      R(0, 4 + layer, TILE, 1, mix(fill, K.bank, 0.4));
      R(0, 5 + layer, TILE, 1, mix(fill, K.slopeShade, 0.3));
    }
    if (kind === 0) {
      R(4, 9, 6, 3, mix(STONE.base, fill, 0.5));
      R(4, 8, 6, 1, mix(fill, K.bank, 0.6));
    } else if (kind === 1) {
      for (let k = 0; k < 3; k++) R(5 + k * 2, 11 - k, 2, 1, mix(P.woodDark, fill, 0.6));
    } else if (kind === 2) R(8, 12, 5, 2, mix(fill, K.runGroove, 0.6));
    else if (kind === 3) R(2, 13, 3, 1, mix(fill, K.slopeShade, 0.7));
  });
}

/**
 * The gap in the run (order 53): a gully where the old bridge over the stream is gone. Its snowy sides go down in drifts, their crusts
 * catching the last light and their hollows in the dusk's blue, rocks showing through with snow on their tops; the stream at the bottom
 * between rims of ice, foam on it, stones in it capped with snow; and the old bridge's stumps either side, tarred timber with their
 * broken tops splintered, an iron strap and its bolts, snow on what is left. One piece of scenery, painted once and copied (`custom`,
 * not the props kit: the gully's snow is the slope's own and the props test's calm bound is for things, not snow); under it the gully
 * goes on down in the dusk as before.
 */
const GAP_H = 92;
function gapPixels(w: number): (x: number, y: number) => string | null {
  const SH = [mix(K.slopeShade, K.dusk, 0.62), mix(K.slopeShade, K.dusk, 0.45), mix(K.slopeShade, K.dusk, 0.3), mix(K.slopeShade, K.dusk, 0.15), K.slopeShade, K.slope];
  const rocks = [[6, 14], [52, 20]] as const;
  return (x, y) => {
    // x from GAP.from - 4, y from y0 - 4.
    const k = x - 4;
    const depth = y - 8;
    // The stumps of the old bridge, either side (5 wide, from y0 - 3 down 40), drawn over the gully's edge.
    const sx = x >= 1 && x <= 5 ? x - 1 : x >= w + 2 && x <= w + 6 ? x - w - 2 : -1;
    if (sx >= 0 && y >= 1 && y <= 42) {
      const jag = [1, 3, 2, 1, 2][sx];
      if (y >= jag) {
        if (y < jag + 2) return sx < 3 ? K.bank : K.slope;
        if (y === 12 || y === 13) return sx === 1 || sx === 3 ? mix(METAL.lampPost, WHITE, 0.2) : METAL.lampPost;
        return sx === 0 ? K.logsLight : sx === 4 ? mix(K.logs, INK, 0.35) : (y + sx * 3) % 7 === 0 ? mix(K.logs, INK, 0.2) : K.logs;
      }
    }
    if (k < 0 || k >= w) return null;
    const d = Math.min(k, w - 1 - k);
    const side = Math.min(60, d * 3);
    if (depth < 0) return null;
    // The stream between its rims of ice, foam on it; stones in it, capped with snow.
    if (k >= 12 && k < w - 12 && depth >= 66 && depth < 71) return depth === 66 ? P.foam : depth === 67 && hash4(k, 0, 1, 83) < 0.3 ? P.foam : P.water;
    if ((k === 11 || k === w - 12) && depth >= 65 && depth < 71) return mix(K.bank, K.dusk, 0.15);
    for (let s = 0; s < 4; s++) {
      const bx = 10 + s * 12;
      const by = 60 - (s % 2) * 3;
      if (k >= bx && k < bx + 6 && depth >= by && depth < by + 4) return depth === by ? (k === bx || k === bx + 5 ? null : mix(K.bank, K.dusk, 0.12)) : k === bx + 5 ? mix(STONE.base, K.dusk, 0.55) : mix(STONE.base, K.dusk, 0.3);
    }
    // Rocks showing through the snow on the sides, their tops capped.
    for (const [rx, ry] of rocks) {
      const dx = k - rx;
      const dy = depth - ry;
      if (dx >= 0 && dx < 6 && dy >= 0 && dy < 5 && !(dy === 0 && (dx === 0 || dx === 5))) return dy === 0 || (dy === 1 && dx > 0 && dx < 5) ? K.bank : dx === 5 || dy === 4 ? mix(STONE.dark, K.dusk, 0.4) : mix(STONE.base, K.dusk, 0.25);
    }
    if (depth < side) {
      // The sides in drifts: the crust of each drift lit along its top, its hollow in shade, darker toward the middle and the bottom.
      const t = d / w;
      const row = depth + Math.round(1.5 * Math.sin(k * 0.3 + (k < w / 2 ? 0 : 2)));
      const drift = row % 15;
      let i = Math.max(0, Math.min(5, Math.round(4.6 - t * 6 - depth / 30)));
      const crust = hash4(k >> 3, Math.floor(row / 15), 5, 83) < 0.55;
      if (drift === 0 && crust) i = Math.min(5, i + 1);
      else if (drift === 1 && crust) i = Math.max(0, i - 1);
      return SH[i];
    }
    return depth < 76 ? mix(K.slopeShade, K.dusk, 0.5) : mix(K.slopeShade, K.dusk, 0.56);
  };
}
function gap() {
  if (!seen(GAP.from - 4, GAP.to + 4)) return;
  const y0 = trackY(GAP.from - 2)!;
  const w = GAP.to - GAP.from;
  drawProp(custom(`ko gap ${w} ${y0}`, w + 8, GAP_H, gapPixels(w)), GAP.from - 4, y0 - 4, w + 8);
  R(GAP.from, y0 - 4 + GAP_H, w, ROWS * TILE, mix(K.slopeShade, K.dusk, 0.56));
}

/** The crossing of the line: rails across the run, a post with lights each side, the barrier's arm. */
function crossing(t: number) {
  const y = trackY(BARRIER.x)!;
  R(BARRIER.x - 10, y + 1, BARRIER.w + 20, 2, METAL.rail);
  R(BARRIER.x - 10, y + 4, BARRIER.w + 20, 1, METAL.rail);
  const phase = pulsePhase(t, BARRIER.beat!);
  const { age, of } = pulseAge(t, BARRIER.beat!);
  // The lights blink while it comes down and while it is down: seen from far off.
  const lit = phase !== "rest" && (view.reduced || Math.floor(t / 15) % 2 === 0);
  for (const px of [BARRIER.x - 8, BARRIER.x + BARRIER.w + 4]) {
    R(px, y - 34, 3, 34, METAL.lampPost);
    R(px - 3, y - 36, 9, 6, INK);
    R(px - 2, y - 35, 3, 3, lit ? K.signalOn : K.signalOff);
    R(px + 2, y - 35, 3, 3, lit && !view.reduced ? K.signalOff : lit ? K.signalOn : K.signalOff);
    if (lit) light(px - 2, y - 35, 7, 3, "lamp");
  }
  // The arm: up along its post at rest, coming down over the warning, across at his head's height when down.
  const down = phase === "live" ? 1 : phase === "warn" ? (view.reduced ? 0 : age / of) : 0;
  const ax = BARRIER.x - 6;
  const ay = BARRIER.y + 2;
  const len = BARRIER.w + 8;
  for (let k = 0; k < len; k++) {
    const a = (1 - down) * (Math.PI / 2);
    const xx = Math.round(ax + Math.cos(a) * k);
    const yy = Math.round(ay - Math.sin(a) * k);
    R(xx, yy, 2, 2, Math.floor(k / 5) % 2 ? K.barrierRed : K.barrier);
  }
}

/**
 * A low spruce branch over the run, its needles hanging to head height, snow on it. It comes down out of the wood and bends under its snow
 * (order 146: it was a level bar, and both who were asked where one can stand took it for a shelf).
 */
function branchArt(h: Hazard, dusk: boolean) {
  const [W, H] = [56, 34];
  if (!seen(h.x - 34, h.x - 34 + W)) return;
  const green = dusk ? mix(PLANTS.spruce, K.dusk, 0.3) : PLANTS.spruce;
  // The wood's middle line: down from the left, lowest over the needles that hurt (their top is row 24, columns 34 to 47), its tip up again.
  const at = (x: number) => Math.round(x < 40 ? 21 - 17 * (1 - x / 40) ** 1.6 : 21 - ((x - 40) / 16) ** 2 * 5);
  const branch = custom(`kt-branch ${dusk}`, W, H, (x, y) => {
    const d = y - at(x);
    const thick = x < 14 ? 3 : x < 44 ? 2 : 1;
    if (d < 0) return d >= -(x % 11 < 6 ? 2 - (x % 11 === 0 || x % 11 === 5 ? 1 : 0) : 0) && x > 4 && x < 53 ? K.bank : null;
    if (d < thick) return d ? mix(PLANTS.spruceTrunk, INK, 0.25) : PLANTS.spruceTrunk;
    // The needles: in sprays, short up by the wood and to head height where they hurt.
    const hurts = x >= 31 && x < 51;
    const long = hurts ? 24 + 2 + ((x * 3) % 5) - at(x) : x > 3 && x % 8 < 5 ? 3 + ((x * 5) % 4) : 0;
    return d < long ? ((x + y) % 3 ? green : mix(green, INK, 0.25)) : null;
  });
  drawProp(branch, h.x - 34, h.y - 24, W);
}

/** The lit trail's poles (order 31): tarred wood, as the restaurant's logs are, darkest first. */
const POLE_TAR: Stuff = { name: "lit-trail pole", ramp: [mix(K.logs, INK, 0.35), K.logs, K.logsLight, mix(K.logsLight, WHITE, 0.12)] };

/**
 * A pole of the lit trail (order 31; ADR 0051): Oslo's ski trails and sledge runs are lit by lamps on tarred wooden poles, an
 * arm out at the top with a brace under it and a small iron hood over the lamp. 9 x 36, the pole where the old post stood;
 * the lamp's lens is registered as a lamp's light. It was a grey post with a square box on top.
 */
function lightPole(x: number, y: number) {
  prop("light pole", [POLE_TAR, CAST], "", 9, 36, x - 2, y - 36, (g) => {
    const W = (i: number) => tone(POLE_TAR, i);
    const I = (i: number) => tone(CAST, i);
    for (let r = 2; r < 36; r++) {
      dot(g, 2, r, r % 9 === 4 ? W(2) : W(3));
      dot(g, 3, r, r % 11 === 7 ? W(0) : W(1));
    }
    dot(g, 2, 2, W(2));
    pbox(g, 3, 2, 4, 1, W(1));
    dot(g, 3, 3, W(1));
    dot(g, 4, 3, W(0));
    dot(g, 3, 4, W(0));
    pbox(g, 4, 2, 5, 1, I(1));
    dot(g, 4, 2, I(2));
    pbox(g, 4, 3, 5, 1, I(0));
    pbox(g, 5, 4, 3, 1, K.lantern);
    dot(g, 6, 5, K.lantern);
    pbox(g, 2, 34, 2, 2, W(0));
  });
}

/** Where a pole's lamp hangs over the run: its lens, under the hood at the end of the arm. */
const LENS = { dx: 3, dy: -32, w: 3, h: 2 };

/** The lit trail's poles, every sixth column through the trees at dusk. */
const TRAIL = Array.from({ length: 7 }, (_, k) => 198 + k * 6);

/** The trees at dusk: the lit trail's poles along the run, their light on the snow. */
function lanterns(t: number) {
  for (const c of TRAIL) {
    const x = c * TILE + 4;
    const y = trackY(x)!;
    lightPole(x, y);
    const glow = view.reduced ? 0 : Math.round(Math.sin(t * 0.05 + c));
    R(x - 8, y - 1, 18 + glow, 1, mix(K.lantern, K.run, 0.4));
  }
}

/**
 * The lit trail after dark (order 32, ADR 0054): each pole's lamp is registered over the dusk under the trees (in front, so the
 * dusk drawn there does not dim it, as it did), and its light falls on the run under it, a warm pool following the run's steps.
 */
function trailLights() {
  for (const c of TRAIL) {
    const x = c * TILE + 4;
    if (!seen(x - 14, x + 20)) continue;
    const y = trackY(x)!;
    light(x + LENS.dx, y + LENS.dy, LENS.w, LENS.h, "lamp");
    poolAlong(x + LENS.dx + 1, 13, trackY);
  }
}

/**
 * Midtstuen's shelter at the end of the run (order 53): a roof of shingle in courses on two posts of tarred timber, each braced to the
 * roof's beam, a back wall of tarred boards between them, the notice board framed in timber and lit after dark; snow on the roof.
 */
const SHINGLES: Stuff = { name: "shelter shingle", ramp: [mix(K.shingle, INK, 0.3), K.shingle, mix(K.shingle, WHITE, 0.1), mix(K.shingle, WHITE, 0.2)] };
function shelterFront(g: Grid) {
  const w = 6 * TILE;
  const L = (i: number) => tone(POLE_TAR, i);
  const S = (i: number) => tone(SHINGLES, i);
  // Local: x from the shelter's left - 2, y from its roof's top (g - 42).
  const at = (x: number, y: number, c: string) => dot(g, x + 2, y, c);
  // The back wall: tarred boards, their joints, darker toward the foot.
  for (let y = 7; y < 42; y++) for (let x = 7; x < w - 7; x++) at(x, y, (x - 7) % 5 === 4 ? L(0) : y > 36 ? L(0) : hash4(x >> 2, y >> 3, 2, 84) < 0.15 ? L(2) : L(1));
  // The notice board's frame (its sheet is drawn over it, lit after dark).
  for (let y = 11; y < 27; y++) for (let x = 9; x < w - 9; x++) if (y === 11 || y === 26 || x === 9 || x === w - 10) at(x, y, y === 11 || x === 9 ? L(3) : L(0));
  // The posts, lit down their left, and a brace from each to the roof's beam.
  for (const px of [4, w - 7])
    for (let y = 6; y < 42; y++) {
      at(px, y, L(3));
      at(px + 1, y, L(2));
      at(px + 2, y, L(0));
    }
  for (let k = 0; k < 6; k++) {
    at(7 + k, 12 - k, L(2));
    at(w - 8 - k, 12 - k, L(1));
  }
  // The roof: shingles in courses over the eaves, the beam under them lit along its face.
  for (let y = 0; y < 6; y++)
    for (let x = -2; x < w + 2; x++) at(x, y, y === 5 ? S(0) : y % 2 === 1 ? S(1) : (x + y * 2) % 4 === 0 ? S(1) : x < 2 ? S(3) : S(2));
  for (let x = 0; x < w; x++) {
    at(x, 6, L(2));
    at(x, 7, L(0));
  }
}
function midtstuen(v: View) {
  const g = END_ROW * TILE;
  const x = 256 * TILE;
  if (!seen(x - 4, x + 6 * TILE + 4)) return;
  prop("shelter", [POLE_TAR, SHINGLES], "midtstuen", 6 * TILE + 4, 42, x - 2, g - 42, shelterFront);
  // The snow on its roof, the notice board's sheet.
  R(x - 2, g - 44, 6 * TILE + 4, 2, K.bank);
  R(x + 4, g - 45, 6 * TILE - 10, 1, K.bank);
  R(x + 10, g - 30, 6 * TILE - 20, 14, mix(P.sail, K.lantern, 0.3));
  for (let k = 0; k < 5; k++) R(x + 14 + k * 14, g - 27, 9, 8, mix(mix(P.sail, K.lantern, 0.3), INK, 0.12));
  light(x + 10, g - 30, 6 * TILE - 20, 14, "soft");
  void v;
}

/**
 * The sledge, drawn as a frame (order 25; way 3, ADR 0045), 18 x 5 from its runner's back end: a wooden seat lit along
 * its top with the gaps between its slats, its struts, dark runners with a glint, curling up at the front.
 */
const SLEDGE_INK: Record<string, string> = { H: mix(K.sledgeWood, WHITE, 0.3), w: K.sledgeWood, g: mix(K.sledgeWood, INK, 0.35), s: mix(K.sledgeWood, INK, 0.2), r: K.sledgeRunner, R: mix(K.sledgeRunner, WHITE, 0.35) };
const SLEDGE_FRAME = frame("the sledge", SLEDGE_INK, [[".................R", ".HHHHHHHHHHHHHH.Rr", ".wwgwwwwgwwwwgw.r.", "..s..s....s..s.r..", "rrRrrrrrRrrrrrrr.."]]);
function sledgeAt(x: number, y: number) {
  paint(SLEDGE_FRAME, x - 8, y - 5, 1, 18);
}

/**
 * Lying back on the sledge to duck, drawn as a frame in his own colours (order 25; until then this was the one picture
 * of him still in rectangles): his helmet and pompom at the back, his face turned up, the cape under him, the tunic and
 * belt, his legs out along the sledge to his boots at its front. 18 x 5.
 */
const LYING = frame("lying back on the sledge", HIM_INK, [["..Ww..............", ".jiIIR............", "rrrRRrS...........", ".zsSeScCbBbynDDDKL", "..zssScxbbbyydddkk"]]);
function lyingBack(x: number, y: number) {
  paint(LYING, x - 9, y - 10, 1, 18);
}

/**
 * Whether a sledger is about to set off, or just has: from four tiles before he comes near enough to set it
 * going (ten tiles) until a fifth of a second after it has. Drawing only: when it goes is the rules' (order 20).
 */
export function sledgerReady(e: Enemy, him: number, t: number) {
  const start = e.home - (e.def.range ?? 0) * TILE;
  return e.n === undefined ? him >= start - 14 * TILE : t - e.n < 12;
}

/**
 * A sledger (order 27, redrawn: Lars, "make kid, sledgers more detailed"), 20 x 15 from its runners: a kid you can see
 * sitting on a sledge you can see. The sledge: a deck of slats (orange wood, lit along its top, the gaps between its slats
 * dark), struts down to two runners in the plum's dark that curl up at its nose. The kid: a bobble hat (the poison green,
 * its white bobble, a turned-up cuff), a face with an eye and a red cheek, a scarf wound at its neck and streaming back
 * (four frames as it rides), a puffy jacket (pink, or plum every other one), its legs out front along the deck to its
 * boots, its mitten forward on the rope that runs to the nose. Sitting it breathes; riding, the bumps jolt it (four frames
 * by the distance it goes). About to set off it leans forward over the nose and digs its mittens into the snow either
 * side to push (order 20). Pulled off at the end of its stretch, up on the bank, it is out of the way and harmless: it
 * stands beside its empty sledge, outlined in the calm pale (order 22). Under the glamour its bobble is neon and it rides
 * in shades.
 */
const SLEDGE = [
  ".OOoOOOoOOOoOOOoOOl.",
  ".ooloooloooloooloo.d",
  "..d...d......d...dd.",
  ".dddddddddddddddddd."
];
const SLEDGER_KID = [
  ".....WW.............",
  "....GGGg............",
  "...GGGGgg...........",
  "...wwwwwww..........",
  "...aaaaela..........",
  "...aapaaa...........",
  "...SSSSSs...........",
  "..JJJJJJJ...........",
  "..JjjjjjjjjjG.......",
  "..jjjjjjjk...llll...",
  "..kkkkkkkkkkkkdd.ll."
];
const SLEDGER_LEAN = [
  ".......WW...........",
  "......GGGg..........",
  ".....GGGGgg.........",
  ".....wwwwwww........",
  ".....aaaaaela.......",
  ".....aaapaaa........",
  "....JSSSSSs.........",
  "...JJjjjjjjjJ.......",
  "...JjjjjjjjjjjJ.....",
  "...jjjjjjjjkkkjj....",
  "..kkkkkkkkkkdd..jG.."
];
/** Pulled off: it stands on the bank beside its sledge (the sledge as it lies, the kid upright at its back end). */
const SLEDGER_STANDING = [
  "..WW...",
  ".GGGg..",
  "GGGGgg.",
  "wwwwww.",
  "aaaela.",
  "apaaa..",
  "SSSSs..",
  "JJJJJJ.",
  "JjjljjG",
  "jjjljj.",
  "kkkkkk.",
  ".dd.dd.",
  ".ll.ll."
];
/** Its scarf's end, streaming back off its neck as it rides. */
const SCARF = [["SS..", ".ss."], ["....", "SSs."], ["S...", ".Ss."], ["....", ".SSs"]];
const SLEDGER_INK = [
  { J: ENEMY.pink, j: ENEMY.pink, k: ENEMY.plum, S: ENEMY.orangeLight, s: ENEMY.orange },
  { J: ENEMY.plumLight, j: ENEMY.plum, k: ENEMY.plumDark, S: ENEMY.orangeLight, s: ENEMY.orange }
];
/** Its glam (order 27): its bobble in neon, shades over its eye. */
const SLEDGER_GLAM = (dx: number, dy: number) => [mark(["NN"], 5 + dx, dy), mark(["nlle"], 4 + dx, 4 + dy)];
/**
 * What it shows when it has seen him (order 140, as every other's since order 132): it looks back over its shoulder as he comes up behind, right up
 * with its hat hanging as he goes over, and after him when he has. Startled, its hat hops; it has hit him: its eyes shut, and it rocks with it. Its
 * sledge goes on under it all the while, and the lean before it pushes off is as it was: nothing is shown over that.
 */
const sledgerSeen = (head: readonly string[], glam: readonly (readonly [rows: readonly string[], dx: number, dy: number])[], dy = 0, dx = 0): Upper => (k) => {
  const down = k % 2 ? 1 : 0;
  return [[SLEDGE, 0, 11], [SLEDGER_KID.slice(6), 0, 6 + down], part(head, 3 + dx, dy + down), ...(k ? [[SCARF[k - 1], 0, 6 + down] as Piece] : []), ...glam.map(([rows, x, y]) => mark(rows, x + dx, y + dy + down))];
};
const HAT = ["..WW", ".GGGg", "GGGGgg", "wwwwwww"];
const HAT_BACK = ["...WW", "..gGGG", ".ggGGGG", "wwwwwww"];
const ON = [["NN"], 5, 0] as const;
const ON_BACK = [["NN"], 6, 0] as const;
const FACE = [...HAT, "aaaaela", "aapaaa"];
const FACE_BACK = [...HAT_BACK, "aleaaaa", ".aaapaa"];
const SLEDGER_SEEN: Poses = {
  glow: "o",
  legs: () => [],
  level: sledgerSeen(FACE, [ON, [["nlle"], 4, 4]]),
  up: sledgerSeen([...HAT.slice(0, 3), "wwwaela", "wwaaaaa", "aapaaa"], [ON, [["nlle"], 4, 3]]),
  over: sledgerSeen(["...aela", "GGwaaaa", "GGGwaap", "GGgwaaa", "WWg.aa", "WW..a"], [[["NN"], 3, 5], [["nlle"], 5, 0]]),
  back: sledgerSeen(FACE_BACK, [ON_BACK, [["elln"], 5, 4]]),
  backUp: sledgerSeen([...HAT_BACK.slice(0, 3), "aleawww", "aaaaaww", ".aaapaa"], [ON_BACK, [["elln"], 5, 3]]),
  start: [sledgerSeen([...HAT, "aaaeela", "aapallp"], [ON, [["nlll"], 4, 3]]), sledgerSeen(FACE, [ON, [["nlle"], 4, 4]])],
  startBack: [sledgerSeen([...HAT_BACK, "aleeaaa", "pllapaa"], [ON_BACK, [["llln"], 5, 3]]), sledgerSeen(FACE_BACK, [ON_BACK, [["elln"], 5, 4]])],
  flinch: [sledgerSeen(FACE.slice(0, 5), [ON, [["nlle"], 4, 4]], 1), sledgerSeen(FACE, [ON, [["nlle"], 4, 4]])],
  pleased: [sledgerSeen([...HAT, "aaaaala", "aapllp"], [ON, [["nlll"], 4, 3]]), sledgerSeen([...HAT, "aaaaala", "aapllp"], [ON, [["nlll"], 4, 3]], 0, -1)]
};
const sledgerLooks = (coat: Record<string, string>) => {
  const ink = { ...FOE_INK, ...coat };
  const f = (label: string, kid: readonly string[], dy: number, scarf?: number, dx = 0) =>
    frame(`sledger, ${label}`, ink, [SLEDGE, 0, 11], [kid, 0, dy], ...(scarf === undefined ? [] : [[SCARF[scarf], 0, 6 + dy] as Piece]), ...SLEDGER_GLAM(dx, dy));
  return {
    ink,
    seen: { ...SLEDGER_SEEN },
    sit: [f("sitting", SLEDGER_KID, 0), f("sitting, breathing", SLEDGER_KID, 1)],
    // Riding: the kid jolted down a pixel on every other bump of the snow, the scarf streaming.
    ride: [0, 1, 2, 3].map((k) => f(`riding ${k + 1}`, SLEDGER_KID, k % 2 ? 0 : 1, k)),
    lean: f("leaning in to push off", SLEDGER_LEAN, 0, undefined, 2),
    off: frame("sledger, pulled off, standing by its sledge", ink, [SLEDGE, 0, 11], [SLEDGER_STANDING, -6, 2], ...SLEDGER_GLAM(-8, 2))
  };
};
const SLEDGERS = SLEDGER_INK.map(sledgerLooks);
seeing(Object.fromEntries(SLEDGERS.map((l, i) => [`sledger ${i + 1}`, { w: 18, h: 15, idle: l.sit, move: l.ride, seen: l.seen, ink: l.ink, glow: ENEMY.orange }])));
function sledgerArt(e: Enemy, v: View) {
  const l = SLEDGERS[e.def.c % 2];
  const at = e.calm ? { ...e, x: e.x + 18, y: e.y - 7 } : e;
  if (e.calm) return drawFoe(at, l.off, 18, 15);
  const ready = !e.calm && sledgerReady(e, v.him.x, v.t);
  const own = clock.t + (e.def.offset ?? 0);
  // Riding once it has set off (for the census, whenever it is drawn moving).
  const riding = !e.calm && (forced.state ? moving(e) : e.n !== undefined);
  const f = ready ? l.lean : seenFrame(e, v.t, l.seen, l.ink, `sledger ${e.def.c % 2}`) ?? (riding ? l.ride[view.reduced ? 0 : step4(e)] : l.sit[Math.floor(own / 60) % 2]);
  // After dark it glows in the orange of its sledge and its scarf (order 50): the jolts made the orange and its light the commonest in turn.
  drawFoe(at, f, 18, 15, false, ENEMY.orange);
}

const PORCH: LedgeLook = { body: K.logs, top: mix(K.carved, WHITE, 0.2), edge: mix(K.logs, INK, 0.3), joint: K.logs };

/** Its own sky (order 82, `docs/games/COLOUR.md`): a pink cold evening on the sledge run: violet over pink, the sun low behind the hill. */
const LOOKS: LevelDef["looks"] = { evening: { top: "#343a72", band: ["#a97aa6", 0.58], low: "#e6bcc6", sun: { x: 0.28, up: 18, colour: "#ffc6a2" }, clouds: { kind: "streaks", n: 3, lit: "#e9b2b6", shade: "#8b6c93", seed: 6 } } };

// Its light (order 124, ADR 0102): the last of the winter sun, low on the left behind the spruces. Their shade comes down the snow long and
// blue with pink light between, every crown and roof has a pink edge on its left; the lodge's windows and the trail's lamps lie warm on it.
const PINK = "#ffcdb4";
const BLUE_SNOW = "#34408c";
const WARM = "#ffd6a4";
const PANE = { w: 13, long: 46, lean: 0.3, bars: 1, rows: 1, steps: stepsOf(WARM, 5, 0.74), spread: 7 };
/** The ground's surface everywhere: the snow at the top, the run, the snow at Midtstuen. */
const surface = (x: number) => (x < RIDE.from ? TOP_ROW * TILE : x < RIDE.to ? trackY(x) : END_ROW * TILE);
const FALLS: LevelDef["falls"] = {
  evening: {
    edges: {
      sky: { side: -1, top: true, lit: rgba("#ffe2cf", 0.6), soft: [rgba("#ffcfb8", 0.26), 4], shade: [[rgba("#5d5596", 0.22), 9], [rgba("#5d5596", 0.22), 4]] },
      far: { side: -1, top: true, lit: rgba("#ffd9c6", 0.62), soft: [rgba("#ffc4ac", 0.2), 2], shade: [[rgba("#3d3f80", 0.26), 7], [rgba("#33397c", 0.24), 3]] },
      mid: { side: -1, top: true, lit: rgba("#ffd9c6", 0.7), soft: [rgba("#ffc4ac", 0.22), 2], shade: [[rgba("#343a7c", 0.26), 7], [rgba("#2c3272", 0.26), 3]] },
      between: { side: -1, top: true, lit: rgba("#ffdccb", 0.8), soft: [rgba("#ffc4ac", 0.24), 2], shade: [[rgba("#2c3272", 0.28), 6], [rgba("#252a66", 0.26), 3]] },
      back: { side: -1, top: true, lit: rgba("#ffdccb", 0.62), soft: [rgba("#ffc4ac", 0.16), 3], shade: [[rgba("#2c3272", 0.2), 5], [rgba("#252a66", 0.22), 2]] }
    },
    him: { colour: "#ffd9c0", shade: BLUE_SNOW, side: -1, at: (_l, x, y) => Math.max(0.25, byWindow(x, y)) },
    most: {
      air: [["#ffe8dc", 0.87], ["#ffcdb4", 0.35], ["#ffd6a4", 0.34], ["#3b4590", 0.28]],
      wall: [["#ffd6a4", 0.36]],
      ground: [["#ffd6a4", 0.74], ["#ffdccb", 0.62], ["#34408c", 0.6], ["#ffcdb4", 0.46]]
    },
    air(l) {
      sun(l, { x: 0.28, up: 18, tall: 112, r: 8, colour: "#ffe0c4", glow: stepsOf("#ffcbb0", 6, 0.62, 0.06), wide: 96 });
      const g = l.stage.depth(0.8);
      const y = Math.round(l.him) + 6;
      // The valley's cold air under the spruces, so the light stands out between them.
      if (!l.keep?.has(0.4)) over(l.stage.depth(0.4), rgba("#3b4590", 0.28), y - 90, y + 60);
      lay(g, wash("run", "#ffc3a6", 0.3, 0.28, 150), 0, y - 150, 1, false);
      stand(g, { key: "run", colour: PINK, most: 0.42, lean: -0.85, h: 128, n: 7, span: 400, wide: [3, 13], from: [0.02, 0.32], to: [0.8, 1.05], seed: 41 }, -layerOrigin(0.9) + (l.lively ? Math.sin(l.t * 0.004) * 3 : 0), y);
      for (const w of lamps) if (w.kind === "lamp") lay(g, glow("lamp", 17, stepsOf(WARM, 4, 0.34), 1, 0.08), w.x + w.w / 2 - 17, w.y + w.h / 2 - 17, 1, false);
      if (l.lively) motes(g, l.t, 22, [255, 232, 220], 0.95, y - 110, y, 0.9, (x, r) => wave((x - 0.85 * r + view.camX) / 26, 9), 6);
    },
    wall(_l, g) {
      for (const w of windows) {
        const lamp = w.kind === "lamp";
        const r = lamp ? 24 : 19;
        if (!w.own && (lamp || w.h < 13)) lay(g, glow(lamp ? "trail" : "pane", r, stepsOf(WARM, 4, lamp ? 0.4 : 0.36), 1, 0.1), w.x + w.w / 2 - r - view.camX, w.y + w.h / 2 - r - view.camY, 1, !lamp);
      }
    },
    ground(l, g) {
      const snow = treeShade("snow", 480, 200, [rgba("#ffdccb", 0.62), rgba(PINK, 0.46), ...[0.16, 0.3, 0.42, 0.52, 0.6].map((a) => rgba(BLUE_SNOW, a))], 0.85, 17, 23);
      along(g, snow, surface, SEG, rgba(BLUE_SNOW, 0.6));
      // The lodge's windows, each laid out on the snow before it with its bar; the lodge's own shade between them.
      if (seen(FROGNER_X0 - 40, FROGNER_X1 + 60))
        for (let x = FROGNER_X0 + 14; x < FROGNER_X1 - 14; x += 34) lay(g, pane(PANE), x - 1 - paneLeft(PANE) - view.camX, TOP_ROW * TILE - view.camY, 1, false);
      // Under each of the trail's lamps its pool, down over the run's side, and the snow's own glints in it.
      const pool = sheet("trail's pool", 64, 26, stepsOf(WARM, 4, 0.62), (x, y) => {
        const d = Math.hypot((x - 32) / 32, (y + 0.5) / 26) + (wave(x / 5, 8) - 0.5) * 0.08;
        return d >= 1 ? 0 : Math.ceil((1 - d) * 4);
      });
      for (const c of TRAIL) {
        const x0 = c * TILE + 4 + LENS.dx + 1 - 32;
        if (!seen(x0, x0 + 64)) continue;
        // Two of the run's slices at a time, from the lower of the two: a pool's edge is too soft to show it.
        for (let k = 0; k < 64; k += 2 * SEG) {
          const y = Math.max(trackY(x0 + k) ?? 0, trackY(x0 + k + SEG) ?? 0);
          if (y === 0) continue;
          g.drawImage(pool, k, 0, 2 * SEG, 26, x0 + k - view.camX, y - view.camY, 2 * SEG, 26);
        }
      }
      glints(g, l, surface, "#fff4ea");
    }
  }
};

/** What his snowball goes by (order 140, `korketrekkerenHis.ts`): the run beside it, and where the flags stand. */
export const HIS_PLACES: Places = { ride: RIDE, gap: GAP, top: TOP_ROW * TILE, end: END_ROW * TILE, trackY, flags: [31, 70, 112, 146, 166, 205, 244].map((c) => c * TILE) };

export const KORKETREKKEREN: LevelDef = {
  id: "korketrekkeren",
  rune: 12,
  name: "Korketrekkeren",
  landmark: { nb: "Akebakken", en: "The sledge run" },
  place: { nb: "Frognerseteren", en: "Frognerseteren" },
  sky: "evening",
  looks: LOOKS,
  falls: FALLS,
  bed: "snow",
  places: [{ kind: "brook", x: 2886 }, { kind: "tit", x: 1526 }],
  // Frognerseteren's dragon heads kept clear of the bar on a phone on its side, from the start until he nears the sledge (order 95,
  // #149: they stood behind it); upright they are clear by themselves.
  above: { x0: 0, x1: RIDE.from - 4 * TILE, y: HEADS_Y - 20 },
  // The air in the snow: the far layers fade into a grey-white (order 22).
  air: "#e6ebef",
  map: MAP,
  legend: { solid: "#", oneWay: "=", water: "" },
  ramps: [],
  carriers: [],
  timed: [],
  cannons: [],
  enemies: ENEMIES,
  hazards: HAZARDS,
  grounds: GROUNDS,
  rules: RULES,
  floor: floorAt,
  signs: [
    {
      label: { nb: "Korketrekkeren", en: "Korketrekkeren" },
      lines: { nb: ["To kilometer ned til Midtstuen.", "Kjelken stopper der. Ikke før."], en: ["Two kilometres down to Midtstuen.", "The sledge stops there. Not before."] }
    },
    {
      label: { nb: "Kjelken", en: "The sledge" },
      warns: true,
      lines: { nb: ["På kjelken dukker du med pil ned.", "Skjoldet ligger i sekken til Midtstuen."], en: ["On the sledge, down ducks.", "The shield stays packed until Midtstuen."] },
      touch: { nb: ["På kjelken blir Skjold-knappen til Dukk.", "Skjoldet ligger i sekken til Midtstuen."], en: ["On the sledge, the Shield button turns into Duck.", "The shield stays packed until Midtstuen."] }
    },
    {
      label: { nb: "Midtstuen", en: "Midtstuen" },
      quiet: true,
      lines: { nb: ["Herfra går T-banen opp igjen.", "Kjelken må du dra selv."], en: ["The T-bane goes back up from here.", "The sledge you pull yourself."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  // The raven (order 155): the first flag, where he says nothing; the nose of the sledge that waits under it, where one last stands on one's own feet; three
  // of the flags down the run; the one at Midtstuen, and the shelter's roof by the rune.
  ravens: { quiet: true, perches: [{ flag: 0 }, { x: RIDE.from + 14, y: trackY(RIDE.from + 8)! - 4, talk: true, reach: 70, soon: 20, slips: true }, { flag: 1 }, { flag: 3 }, { flag: 5 }, { flag: 6 }, { x: 4164, y: END_ROW * TILE - 42 }] },
  art: {
    dressed: (his) => wornOnTheSlope(his, HIS_PLACES),
    hangs: { 0.12: (_, stands) => stands },
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): spruces and cabins in the snow.
    midground: { kinds: ["spruce", "spruce", "cabin", "spruce"], seed: 62, snow: true },
    // The near band along the foot of the view (order 81, `alive/band.ts`): snow-laden spruce boughs, stumps and banks of snow.
    band: { kinds: ["branch", "snowbank", "stump", "branch"], seed: 33, snow: true },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): spruces in the snow, the lit trail's lamps and a fence.
    between: { kinds: ["spruce", "lamp", "spruce", "fence"], seed: 83, snow: true, near: { kinds: ["spruce", "lamp"] } },
    // Order 86 (`alive/air.ts`): pink mist in the valley, the cabins smoking, a few flakes falling in the evening.
    air: { far: ["mist"], mid: ["smoke"], back: "flakes", near: "flakes", seed: 33, wind: 0.1 },
    far: (v) => farHills(v),
    mid: () => spruces(0.2, 160, 0.4),
    near: () => spruces(0.4, 140, 0.15),
    back(v) {
      frognerseteren(v);
      theRun();
      drawAnswers(ANSWERS, v, "back");
      gap();
      lanterns(v.t);
      midtstuen(v);
    },
    front(v) {
      // The near slope below the run: Loki's snowball, what it runs into and what it leaves (order 140).
      drawSlope(KORKETREKKEREN, v);
      // The trees at dusk: the light goes there, under the spruce, but for the lanterns. Order 63: under the spruce only, from over
      // the tallest of them behind the run (`DUSK_TOP`, its top edge soft) down to the view's foot; it hung from the view's top, and on
      // an upright phone (order 45) it was a dark curtain through the evening sky.
      for (let x = 192 * TILE; x < 240 * TILE; x += 4) {
        if (!seen(x, x + 4)) continue;
        const k = Math.min(1, (x - 192 * TILE) / 64, (240 * TILE - x) / 64);
        const top = behind(x) - DUSK_TOP;
        // Its top edge soft: twelve rows at half of it.
        R(x, top - 12, 4, 12, `rgba(20, 28, 60, ${(0.16 * k).toFixed(3)})`);
        R(x, top, 4, view.camY + view.h - top, `rgba(20, 28, 60, ${(0.32 * k).toFixed(3)})`);
      }
      trailLights();
      crossing(v.t);
      for (const h of BRANCHES) branchArt(h, h.x > 196 * TILE);
      // The sledge: waiting at the top, under him on the run, left at Midtstuen.
      const hx = v.him.x;
      const s = v.grounds as Ride | null;
      if (hx < RIDE.from) sledgeAt(RIDE.from + 8, trackY(RIDE.from + 8)!);
      else if (hx >= RIDE.to) sledgeAt(RIDE.to - 10, END_ROW * TILE);
      else {
        const feet = Math.round(v.him.y + PLAYER.h / 2);
        sledgeAt(Math.round(hx), feet + 1);
        if (s?.duck) lyingBack(Math.round(hx), feet + 1);
        // The speed lines behind him, off with reduced motion.
        if (!view.reduced && speedAt(hx) >= 1.5) for (let k = 0; k < 3; k++) R(Math.round(hx) - 16 - k * 7 - ((v.t * 3) % 7), feet - 4 - k * 4, 6, 1, mix(K.bank, WHITE, 0.5));
      }
    },
    edge: EDGE,
    ground: () => ({ top: K.bank, dot: K.runGroove, fill: K.slope, kind: "snow" }),
    // On an upright screen (order 45): the evening's high streaks lit from below, a plane's trail, small clouds far off over
    // the town, the air thick toward the horizon, crows; under the run's snow, stones, darkening into the hill.
    // Order 58: fair-weather clouds high over him, nearer than the far ones, lit from below by the low sun (`near`, `alive/upright.ts`).
    sky: (v, top) => skyBand(v, { streaks: 3, far: 3, trail: true, birds: "few", haze: 100, near: 2, seed: 8, looks: LOOKS, cirrus: 2, plane: true, low: 2, horizon: ROWS * TILE - 4 * TILE - 34 }, top),
    under: (_v, m) => (drifted("end"), packedRun(), underBand(m, UNDER), drifted("start")),
    tile(t, c, r, x, y, map) {
      if (t !== "#") return false;
      // Snow: a bright crust, drifts and footprints at the top, shading and a buried stone below.
      const top = !map.isSolid(c, r - 1);
      if (!top) {
        snowBody(c, r, x, y);
        return true;
      }
      // Its top from the textured set (order 26): a bright crust with sparkles, wind-packed layers, a blue shadow side.
      textured(CRUST, c, r, x, y, map, null);
      if (c % 5 === 2) R(x + 2, y - 3, 10, 3, K.bank);
      return true;
    },
    ledges: { "=": PORCH },
    enemy(e, v) {
      if (!e.alive) return false;
      if (e.def.look !== "sledger") return drawLook(e, v.t);
      sledgerArt(e, v);
      return true;
    },
    shot: (s, v) => drawLookShot(s, v.enemies[s.by]?.def.look)
  }
};

