import { column, layerWorldX, lit } from "@larshansen/pixelkit/backdrop";
import type { CarrierDef, Lift } from "@larshansen/pixelkit/carrier";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { R, layerOrigin, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { ENEMY, INK, LAND, PAINT, PALETTE, PLANTS, STONE, WHITE } from "@larshansen/pixelkit/palette";
import type { Carrier } from "@larshansen/pixelkit/physics";
import type { LedgeLook } from "@larshansen/pixelkit/props";
import * as V from "@larshansen/pixelkit/swatches/park";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { leap, untilThrow, windingUp, type Enemy, type EnemyDef, type Shot } from "../game/enemies";
import type { Play } from "../game/play";
import { climbed } from "../render/backdrop";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { inTheGround, skyBand, underBand } from "../alive/upright";
import { tbaneDoor } from "../render/furniture";
import { drawLook } from "../render/looks";
import { clock } from "../alive/parts";
import { FOE_INK, drawFoe, foeFrame, mark, seeing, type Looks } from "../alive/foes";
import { noticeOf, part, seenFrame, type Poses } from "../alive/notice";
import { glam, glamFrame } from "../alive/glamour";
import { frame, paint, type Frame, type Piece } from "../alive/frames";
import { plain } from "../render/sprite";
import { mapBuilder } from "./build";
import type { BellLedge, LevelDef, LevelRules, View } from "./types";
import { heLooks, HIS_GROUPS, hisVigeland, inHisBand, type Places } from "./vigelandsparkenHis";
import { spedX } from "../alive/depth";
import { stamp } from "@larshansen/pixelkit/kept";
import { crown } from "../alive/crown";
import { LEAVES } from "../alive/craft";
import { rampOf } from "../alive/ramp";
import { tile as textured, type Grain } from "../alive/ground";
import { box as pbox, dot, lamp, pool, prop, sculpt, silhouette, tone, type Grid, type Stuff } from "../alive/props";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { across, cast, dapple, farRow, fields, foot, lay, leaves, motes, onlyWater, over, rgba, road, shafts, stand, stepsOf, sun, thrown, tops, wash, waters, wave, type Shafts } from "../alive/falling";
import { SPARROW, answers, drawAnswers, flock, shed } from "../alive/answers";

/** Whether world x0..x1 is on the screen (as the kit's `seen`; kept here so this level's file takes no new import, order 51). */
const seen = (x0: number, x1: number) => x1 > view.camX && x0 < view.camX + view.w;

// Level 12, rune I: Vigelandsparken, by day, eerie and funny. Its one idea: the statues move only while
// his back is turned. A statue walks toward him while he faces away from it, and is stone (harmless,
// and solid to stand on) while he faces it. Looking is his facing, nothing more; there is no timing.
//
//   #  gravel and lawn   G  granite: the bridge, the pergola, the walls, the plateau and its steps
//   =  the Monolith's figures, a stair of limbs   -  the fountain's bowl   ~  the pond, the basin
//   t  T-banen   b  bench   $  skilling   &  brown cheese
//
// Sections: the gate from Kirkeveien and the first statue alone on the lawn (the park is quiet); the
// bridge with its bronze figures, the Angry Boy stamping on his post until the loose slab over the
// broken span drops; the fountain, whose jets lift him to the giants' bowl; the rose garden with a
// statue at each end (watch the one ahead, and climb it); the courtyard where a statue has to be led
// to the wall by turning his back on it; the Monolith, climbed by its figures; the plateau, where the
// granite groups throw rings (the shield); and the rune in the Wheel of Life.

const COLS = 250;
const ROWS = 24;
/** The ground and the bridge's deck: the top of row 20. */
export const W = 20;
const FLOOR = W * TILE;
const b = mapBuilder(COLS, ROWS);
const water = (c0: number, c1: number) => b.fill(c0, c1, W, W + 1, "~").ground(c0, c1, W + 2);

// --- Kirkeveien, the gate, the lawn -----------------------------------------------------------------
b.ground(0, 34, W);
// --- The bridge over the pond: granite, broken in the middle where the slabs have shaken loose -------
b.ground(35, 82, W, "G");
water(56, 60);
// --- The fountain: its rim, the basin, the giants' bowl, the upper basin ------------------------------
b.ground(83, 88, W);
water(89, 103);
b.run(90, 101, W - 5, "-");
b.run(95, 97, W - 7, "-");
b.ground(104, 249, W);
// --- The rose garden's pergola, and the courtyard's far wall -----------------------------------------
b.fill(134, 137, W - 3, W - 1, "G");
b.fill(154, 158, W - 3, W - 1, "G");
// --- The Monolith: a stair of figures up its side, onto the plateau ------------------------------------
b.run(171, 174, W - 2, "=").run(176, 179, W - 4, "=").run(171, 174, W - 6, "=").run(176, 180, W - 8, "=");
b.fill(182, 212, W - 8, W - 1, "G");
// --- The plateau's steps down to the Wheel of Life, and its high plinth (a ledge on a beat the step up) ---
b.fill(213, 215, W - 6, W - 1, "G").fill(216, 218, W - 4, W - 1, "G").fill(219, 221, W - 2, W - 1, "G");
b.fill(235, COLS - 1, W - 3, W - 1, "G");

// Marks: the start, the door, signs, flags, benches, the rune, the bracteate, the cheese.
b.put(2, W - 1, "t").put(4, W - 1, "S");
b.put(9, W - 1, "i").put(51, W - 1, "i").put(168, W - 1, "i");
b.put(33, W - 1, "f").put(53, W - 1, "f").put(82, W - 1, "f").put(109, W - 1, "f").put(135, W - 4, "f").put(157, W - 4, "f").put(169, W - 1, "f").put(188, W - 9, "f").put(216, W - 5, "f");
b.put(112, W - 1, "b");
b.put(240, W - 4, "r").put(178, W - 13, "o").put(96, W - 8, "&");

// Skilling: along the path from the gate, over the first statue, along the bridge and over the broken
// span, up the jets and across the bowl, through the rose garden and over the pergola, the courtyard,
// up the Monolith's figures, across the plateau and down its steps to the wheel.
const COINS: [number, number][] = [
  [7, 19], [12, 19], [15, 19],
  [21, 17], [23, 16], [25, 17],
  [30, 19], [38, 19], [41, 19], [47, 19],
  [56, 17], [57, 16], [59, 16], [60, 17],
  [66, 19], [75, 19], [78, 19],
  [87, 14], [88, 13],
  [92, 14], [94, 14], [98, 14], [100, 14],
  [102, 17], [110, 19],
  [116, 19], [120, 19], [127, 19],
  [135, 15], [136, 15],
  [143, 19], [146, 19], [150, 19],
  [155, 15], [156, 15],
  [162, 19], [173, 17], [177, 15], [173, 13], [178, 11],
  [184, 11], [186, 11], [192, 11], [200, 11], [208, 11], [211, 11],
  [214, 13], [217, 15], [220, 17],
  [225, 19], [228, 19], [231, 19], [234, 19], [244, 16], [247, 16]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

// --- Things that move -------------------------------------------------------------------------------

/** A jet of the fountain: it rises to a stand at the top, and sinks back to the rim's height. */
const jet = (c: number, w: number, offset: number): Lift => ({ kind: "lift", x: c * TILE, w: w * TILE, bottom: FLOOR, top: FLOOR - 64, speed: 1, wait: 60, offset });
/**
 * The jet that springs from the near rim's edge and lifts whoever stands there up to the giants' bowl;
 * the wide jet under the bowl's far end, that catches him and sets him down by the far rim.
 */
export const JET_IN = jet(87, 2, 0);
export const JET_OUT = jet(101, 3, 124);
const CARRIERS: CarrierDef[] = [JET_IN, JET_OUT];

/** The Angry Boy's beat: he stamps for a second, then jumps and lands, and the loose slab drops for a while. */
export const BOY = { c: 63, period: 170 };
/**
 * The loose slab over the broken span: there from shortly after the boy lands until he jumps again
 * (his stamping included), shaking while he is in the air, and gone a while after he comes down.
 */
export const SLAB: BellLedge = { x: 57 * TILE, y: FLOOR, w: 3 * TILE, on: 90, warn: 30, off: 50, offset: 90, note: -1 };
/**
 * The step up to the Wheel of Life's plinth, a slab that comes and goes on its own beat (two seconds there,
 * a second shaking, two and a half gone): he waits at its foot between the statue behind him on the path and
 * the statue ahead of him on the plinth, and can face only one of them at a time.
 */
export const STEP: BellLedge = { x: 233 * TILE, y: FLOOR - 2 * TILE, w: 2 * TILE, on: 120, warn: 60, off: 150, offset: 40, note: -1 };

// --- The statues ------------------------------------------------------------------------------------

/** Statues are granite (`statue`) or, on the bridge, bronze (`bronze`): the same rule for both. */
export const isStatue = (e: { def: EnemyDef }) => e.def.look === "statue" || e.def.look === "bronze";

/** He looks at it: it is in front of him, or under him (his body over its body). */
export const watched = (e: Enemy, p: Play) => (e.x - (p.body.x + PLAYER.w / 2)) * p.body.facing > -(e.w / 2 + PLAYER.w / 2);

/**
 * One step of a statue. While he looks at it, it is stone: still, harmless, ground to stand on.
 * While his back is turned, it walks toward him, as far as its patrol, its ground and the walls allow.
 */
function statue(e: Enemy, p: Play) {
  e.calm = watched(e, p);
  if (e.calm) return;
  const map = p.map;
  const hx = p.body.x + PLAYER.w / 2;
  const dir = hx < e.x ? -1 : 1;
  e.dir = dir;
  const speed = e.def.speed ?? 0.5;
  const ahead = e.x + dir * (e.w / 2 + speed);
  const c = Math.floor(ahead / TILE);
  const r = Math.round(e.y / TILE);
  const ground = (map.isSolid(c, r) || map.isOneWay(c, r)) && !map.isSolid(c, r - 1);
  if (Math.abs(ahead - e.home) > (e.def.range ?? 0) * TILE || !ground || Math.abs(hx - e.x) < speed) return;
  e.x += dir * speed;
}

/** The statues as the reach search takes them: a step anywhere along their walk. */
const statueSpans = (defs: readonly EnemyDef[]): Carrier[] =>
  defs.filter((d) => d.look === "statue" || d.look === "bronze").map((d) => {
    const w = d.w ?? 10;
    const range = (d.range ?? 0) * TILE;
    return { x: d.c * TILE + TILE / 2 - range - w / 2, y: (d.r + 1) * TILE - (d.h ?? 16), w: 2 * range + w, dx: 0, dy: 0 };
  });

/**
 * The first statue alone on the lawn; two in bronze on the bridge; the Angry Boy on his post; one at
 * each end of the rose garden; one in the courtyard to be led; pigeons, crows; on the plateau two
 * granite groups that throw rings, and they face the way he comes; and two by the Wheel of Life, one on the
 * path and one on its plinth, either side of the step up that comes and goes.
 */
export const ENEMIES: EnemyDef[] = [
  { kind: "flyer", look: "crow", c: 16, r: W - 8, range: 3, rise: 5, period: 180 },
  { kind: "spiky", look: "statue", c: 23, r: W - 1, range: 6, speed: 0.8, w: 10, h: 16, small: true },
  { kind: "spiky", look: "bronze", c: 44, r: W - 1, range: 4, speed: 0.8, w: 10, h: 16, small: true },
  // The Angry Boy, high on his post at the far side of the broken span: he stamps, jumps and lands.
  { kind: "jumper", look: "boy", c: BOY.c, r: W - 4, rise: 18, period: BOY.period, w: 8, h: 12 },
  { kind: "spiky", look: "bronze", c: 71, r: W - 1, range: 4, speed: 0.8, w: 10, h: 16, small: true },
  { kind: "spiky", look: "statue", c: 124, r: W - 1, range: 3, speed: 0.8, w: 10, h: 16, small: true },
  { kind: "spiky", look: "statue", c: 133, r: W - 1, range: 1, speed: 0.8, w: 10, h: 16, small: true },
  { kind: "spiky", look: "statue", c: 146, r: W - 1, range: 7, speed: 0.8, w: 10, h: 16, small: true },
  { kind: "walker", look: "pigeon", c: 161, r: W - 1, range: 2 },
  { kind: "flyer", look: "crow", c: 165, r: W - 6, range: 2, rise: 6, period: 170 },
  { kind: "flyer", look: "crow", c: 187, r: W - 13, range: 3, rise: 5, period: 190 },
  // High on their pedestals over the plateau's path, facing the way he comes; their beats chosen (by a
  // search over every pair) so that a man who walks on across the plateau is hit about four times in five.
  { kind: "thrower", look: "ringer", c: 196, r: W - 12, period: 130, lead: true, faces: -1 },
  { kind: "thrower", look: "ringer", c: 205, r: W - 12, period: 130, offset: 100, lead: true, faces: -1 },
  // The way to the Wheel of Life: one on the path behind him as he waits for the step, one on the plinth ahead.
  { kind: "spiky", look: "statue", c: 227, r: W - 1, range: 5, speed: 0.8, w: 10, h: 16, small: true },
  { kind: "spiky", look: "statue", c: 239, r: W - 4, range: 3, speed: 0.8, w: 10, h: 16, small: true },
  { kind: "flyer", look: "crow", c: 229, r: W - 7, range: 3, rise: 6, period: 150 }
];

export const RULES: LevelRules = {
  // Order 99 (ADR 0081): a statue's touch is the step its body meets his, so it is his whole body it reaches, as before.
  whole: isStatue,
  enemy(e, p) {
    if (!isStatue(e)) return false;
    statue(e, p);
    return true;
  },
  // A statue he looks at is stone: in his way, as a wall is, and its top is ground.
  after(p) {
    const b = p.body;
    for (const e of p.enemies) {
      if (!e.alive || !e.calm || !isStatue(e)) continue;
      const x = e.x - e.w / 2;
      if (b.x + PLAYER.w > x && b.x < x + e.w && b.y + PLAYER.h > e.y - e.h + 2 && b.y < e.y) {
        b.x = b.x + PLAYER.w / 2 < e.x ? x - PLAYER.w : x + e.w;
        b.vx = 0;
      }
    }
  },
  ground: (p) => p.enemies.filter((e) => e.alive && e.calm && isStatue(e)).map((e) => ({ x: e.x - e.w / 2, y: e.y - e.h, w: e.w, dx: 0, dy: 0 })),
  everywhere: (def) => statueSpans(def.enemies ?? [])
};

export const VIGELAND_RULES = { COLS, ROWS, CARRIERS, SLAB, STEP };

// --- Art ----------------------------------------------------------------------------------------------
const P = PALETTE;

/**
 * Frogner behind the trees, far: apartment blocks in pale rows, a church spire once, the hills over them; and from the
 * Monolith's plateau (order 43) the ridge to the north-west with Holmenkollen's jump on its shoulder and the TV tower on
 * Tryvannshøgda further up, as they are seen from the park. After dusk a window lit here and there along the blocks.
 */
function farTown(lift: number) {
  const base = FLOOR - 30 - lift;
  drawFar(ridge(), layerX(3200, 0.12), base - 6);
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.12);
    const h = 10 + Math.round(4 * Math.sin(wx * 0.07) + 3 * Math.sin(wx * 0.19));
    column(x, base - h, base, mix(LAND.farHills, STONE.light, 0.45));
    if (Math.floor(wx) % 9 < 2 && Math.floor(wx / 37) % 2) column(x, base - h + 3, base - h + 4, mix(LAND.farHills, WHITE, 0.35));
    // A window lit here and there after dusk: one in about 24 of the layer's columns, the same ones every night.
    if (Math.round(wx * 0.12) % 24 === 7) lit(x, base - h + 3, 1, 1);
    // A church's spire over the blocks, once (it stood every 640 pixels before order 43).
    const k = Math.floor(wx) - 1400;
    if (k >= 0 && k < 4) column(x, base - h - 22 + Math.abs(k - 2) * 4, base - h, mix(STONE.dark, LAND.farHills, 0.4));
  }
}

/**
 * Order 114 (#152): the far hills behind the park are the ridge it looks up at (they were `drawOsloHills`, the far side of the fjord that
 * Langkaia looks over): Holmenkollåsen, wooded to its top and rising toward the north-west, the higher crest of Tryvannshøgda a shade
 * paler behind it, the villas of its lower slopes a pale fleck here and there among the trees. The jump and the TV tower stand on it
 * as before (`ridge`).
 */
function ridgeHills(lift: number) {
  const base = FLOOR - 20 - lift;
  const crest = mix(LAND.forest, LAND.farHills, 0.62);
  const wood = mix(LAND.forest, LAND.farHills, 0.42);
  const tops = mix(LAND.forestDark, LAND.farHills, 0.4);
  const villa = mix(PAINT.farWhite, LAND.farHills, 0.35);
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.12);
    const back = 36 + 7 * Math.sin(wx * 0.0031 + 0.6) + 3 * Math.sin(wx * 0.012);
    const h = 24 + 9 * Math.sin(wx * 0.0043 + 2.1) + 3 * Math.sin(wx * 0.017 + 0.3);
    column(x, base - back, base - h, crest);
    column(x, base - h, base + lift, wood);
    if ((Math.floor(wx / 2) * 7 + 5) % 11 === 0) column(x, base - h, base - h + 2, tops);
    if (Math.floor(wx) % 29 === 5 && h > 16) column(x, base - Math.round(h * 0.4), base - Math.round(h * 0.4) + 1, villa);
  }
}

/** Where the park's trees stand back round the Monolith's plateau, in world x. */
const PLATEAU = [2700, 3720] as const;

/**
 * The ridge to the north-west, forested: Holmenkollen's jump standing up out of the trees and the TV tower on the higher crest
 * above and behind it, a little to its right. The jump's hill opens toward the town (order 44), so from the park one looks up
 * into it: the inrun comes down steeply toward him from the tower and the landing hill's clearing fans out under it. The tower
 * is a thin mast with a thick collar near its top.
 */
const ridge = () =>
  farPiece("vigelandsparken ridge", 64, 42, (b) => {
    const wood = mix(LAND.forestDark, LAND.farHills, 0.3);
    for (let x = 0; x < 64; x++) {
      const h = Math.max(1, Math.round(6 + 7 * Math.sin((Math.PI * Math.min(x, 30)) / 60) + (x > 30 ? 10 * Math.sin((Math.PI * (x - 30)) / 64) : 0) - (x > 54 ? (x - 54) * 1.3 : 0)) + ((x * 5) % 7 === 0 ? 1 : 0));
      b.fill(x, 1, 1, h, x < 26 ? mix(wood, LAND.farHills, 0.15) : wood);
    }
    // The landing hill's clearing, fanning out toward the town under the knoll; then the inrun on its legs, steep as seen from
    // below, and the tower at its top.
    const grass = mix(LAND.forest, PAINT.trim, 0.45);
    for (let u = 2; u <= 12; u++) {
      const half = Math.round((13 - u) * 0.55);
      b.fill(23 - half, half * 2 + 2, u, u, u > 10 ? lighter(grass, 0.15) : grass);
    }
    for (let k = 0; k < 7; k++) {
      const u = 25 - Math.round(k * 1.6);
      b.fill(18 + k, 1, u - 1, u, PAINT.trim);
      b.dot(18 + k, u - 2, darker(STONE.light, 0.15));
      if (k % 2 === 1) b.fill(18 + k, 1, 12, u - 3, darker(STONE.light, 0.35));
    }
    b.fill(16, 2, 13, 26, PAINT.trim);
    b.fill(17, 1, 13, 25, darker(STONE.light, 0.1));
    b.fill(15, 4, 27, 27, lighter(STONE.light, 0.3));
    // The TV tower, on the higher crest: the shaft, the collar near its top, the mast over it.
    const concrete = mix(PAINT.trim, STONE.light, 0.45);
    b.fill(44, 2, 19, 36, concrete);
    b.fill(44, 1, 19, 36, lighter(concrete, 0.3));
    b.block(42, 6, 31, 34, lighter(concrete, 0.1));
    b.fill(42, 6, 31, 31, darker(concrete, 0.2));
    b.fill(45, 1, 37, 42, darker(concrete, 0.25));
  });

/** The limes' leaves (order 88, ADR 0070): five tones that shift hue round the park's lime. */
export const LIME = rampOf(V.lime, 2, 2, 7, LEAVES);
/** The park's tall trees behind the paths, round-crowned limes and maples in rows, now and then a lamp. */
function parkTrees(factor: number, foot: number, n: number, fade: number) {
  for (const far of [true, false]) for (let i = 0; i < n; i++) {
    // Every other one a little farther, slower, and drawn first (order 23: more speeds, split from what the layer has).
    if ((i % 2 === 1) !== far) continue;
    const wx = i * 44 + ((i * 29) % 21);
    // The Monolith's plateau is open granite: no trees behind it, and the view opens to the ridge (order 43). (A farther
    // row's tree stands where its spaced-out place puts it, a quarter on.)
    const at = far ? wx / 0.75 : wx;
    if (at > PLATEAU[0] && at < PLATEAU[1]) continue;
    const x = spedX(far ? (wx * factor) / (factor * 0.75) : wx, far ? (factor * 0.75) : factor, factor);
    if (x < -30 || x > view.w + 30) continue;
    const h = 22 + ((i * 13) % 14);
    const r = 11 + ((i * 7) % 5);
    // Order 88 (ADR 0070): its crown in clumps of leaves lit on their upper left (`alive/crown.ts`) in a ramp that shifts hue, the tree
    // drawn once and copied (it was some thirty rectangles a frame).
    const half = Math.floor(r * 1.15);
    const top = foot - h - 2 * r + 5;
    // (The farther of the two rows with less in it, G36: no shining leaves and no darkest shade, so the nearer reads in front.)
    stamp(`vg-lime ${fade} ${i}`, Math.round(x) + 1 - half, top - view.camY, 2 * half, foot - top, () => {
      R(half - 1, foot - h - top, 3, h, mix(PLANTS.bark, LAND.farHills, fade));
      const ramp = far ? [LIME[1], LIME[1], LIME[2], LIME[3], LIME[3]] : LIME;
      const leaf = ramp.map((c) => mix(c, LAND.farHills, far ? fade + 0.08 : fade));
      const g = crown(2 * half, 2 * r + 1, i * 5 + 1);
      for (let yy = 0; yy <= 2 * r; yy++) for (let xx = 0; xx < 2 * half; xx++) if (g[yy * 2 * half + xx] >= 0) R(xx, yy, 1, 1, leaf[g[yy * 2 * half + xx]]);
    });
  }
}

/** A figure in granite or bronze, 10 wide and 16 high, feet at (x, y): a pose for each, its arms and legs drawn plainly. */
function figure(x: number, y: number, pose: number, face: 1 | -1, stone: { base: string; light: string; shade: string }, walk = 0) {
  const f = face > 0;
  // Legs: apart and still, or a stride while it walks.
  const stride = walk ? [1, 2, -1, -2][Math.floor(walk / 6) % 4] : 0;
  R(x + 2 + stride, y - 6, 2, 6, stone.shade);
  R(x + 6 - stride, y - 6, 2, 6, stone.base);
  // The body, a little turned, lit from the left.
  R(x + 2, y - 12, 6, 6, stone.base);
  R(x + 2, y - 12, 1, 6, stone.light);
  R(x + 7, y - 12, 1, 6, stone.shade);
  // The head.
  R(x + 3, y - 16, 4, 4, stone.base);
  R(x + 3, y - 16, 1, 3, stone.light);
  R(f ? x + 6 : x + 3, y - 14, 1, 1, stone.shade);
  // Arms, by pose: raised, crossed, one reaching, hands on knees.
  switch (pose % 4) {
    case 0:
      R(x, y - 18, 2, 7, stone.base);
      R(x + 8, y - 18, 2, 7, stone.shade);
      break;
    case 1:
      R(x + 1, y - 10, 8, 2, stone.light);
      break;
    case 2:
      R(f ? x + 8 : x - 2, y - 13, 4, 2, stone.base);
      R(f ? x : x + 8, y - 11, 2, 5, stone.shade);
      break;
    default:
      R(x + 1, y - 11, 2, 5, stone.base);
      R(x + 7, y - 11, 2, 5, stone.shade);
  }
}


// --- Vigeland's figures on the bridge and the plateau, sculpted (order 114, #150) --------------------------------------------
// They were `figure` above: a post of rectangles with a knob for a head, drawn every frame. Now each is a silhouette lit from the
// top left by its own outline (`sculpt`), drawn once and copied: the bridge's bronzes are people in motion, one to a post (a man
// lifting a child over his head, a couple embracing, a man fending off the babies clinging to him, a woman with a child on her
// hip); the plateau's granite are groups on their plinths (a woman seated with her children, an old couple side by side, children
// climbing on one another, a couple). Granite is pale and weathered; bronze dark, green-brown in its creases.
const SCULPT_GRANITE: Stuff = { name: "vigeland granite", ramp: [V.graniteDark, V.graniteShade, V.granite, V.graniteLight] };
const SCULPT_BRONZE: Stuff = { name: "vigeland bronze", ramp: [mix(V.bronzeDark, V.patina, 0.3), mix(V.bronzeDark, V.patina, 0.12), V.bronze, mix(V.bronzeLight, V.patina, 0.3)] };
/** Letters as `sculpt` reads them: `o` the figure, lit and shaded by its outline; `x` a crease between two bodies. Facing right. */
const BRIDGE_FIGURES = [
  ["..oo.ooooo..", ".ooooooooo..", "..o......o..", "..o..oo..o..", "..o.oooo.o..", "..o.oooo.o..", "..oo.oo.oo..", "...oooooo...", "..oooooooo..", "...ooosoo...", "...oooooo...", "....oooo....", "...oooooo...", "...oooooo...", "...oo..oo...", "...oo..oo...", "..oo....oo..", "..oo....oo..", ".ooo....ooo."],
  ["...oo..oo...", "..oooooooo..", "..oooooooo..", "...oo..oo...", "..oooxoooo..", ".oooooooooo.", ".oooooooooo.", ".ooooxxoooo.", "..oooxooooo.", "..oooxoooo..", "...ooxooo...", "..oooxoooo..", "..oooxoooo..", "..oo.oo.oo..", "..oo.oo.oo..", "..oo.oo..o..", ".ooo.oo..oo."],
  [".oo.........", ".oo..oo.....", "..o.oooo..o.", "..ooooooooo.", "...ooooo.o..", "...oooooo...", "..ooooooo...", ".oo.ooooo...", ".oo.osooo...", "....ooooo...", "...oooooo...", "...oooooooo.", "..ooo..oooo.", "..oo....oo..", ".oo.....oo..", ".oo......oo.", "oo.......ooo"],
  ["...oo.......", "..oooo......", "..oooo......", "..oooo......", "..ooo..oo...", ".ooooooooo..", ".oooooooooo.", ".oooooooso..", "..ooooooo...", "..oooooo....", "...oooo.....", "..oooooo....", "..oooooo....", "..ooo.oo....", "..oo..oo....", "..oo...oo...", "..oo...oo...", ".ooo...ooo.."]
];
const PLATEAU_GROUPS = [
  ["..oo................", ".oooo...............", ".oooo...............", "..oo.........oo.....", ".oooo.......oooo....", "ooooooo.....oooo....", "oooooooo.....oo.....", "ooooo.ooo...oooo....", "oooooo.ooooooooo....", "ooooooooooooxooo....", ".oooooooooo.xoo.....", "........ooo.ooo.....", "........ooo.oo......", ".......oooo.ooo....."],
  ["....oo....oo........", "...oooo..oooo.......", "...oooo..oooo.......", "....oo....oo........", "...oooooooooo.......", "..oooooooooooo......", "..oooooxooooooo.....", "..ooooox.oooooooo...", "..oooooxoooooooooo..", "...ooooo.ooooooooo..", ".......ooo.....ooo..", ".......ooo.....ooo..", "......oooo....oooo.."],
  ["......oo....oo......", ".....oooo..oooo.....", ".oo..oooo..oooo.oo..", "oooo..oo....oo.oooo.", "oooo.oooo..oooooooo.", ".oooooooooooooooo...", "..ooooooxooooooo....", "..oooooxoooxoooooo..", ".ooooooxoooxoooooo..", ".oooo.ooooooo.oooo..", ".ooo..oooxooo..ooo..", ".oo..ooo...ooo..oo..", ".oo..oo.....oo..ooo."],
  ["....oo..oo..........", "...oooooooo.........", "...oooooooo.........", "....oo..oo..........", "...oooxoooo.........", "..oooooooooo........", "..oooooooooo........", "..ooooxxoooo........", "...oooxooooo........", "...oooxoooo.........", "....ooxooo..........", "...oooxoooo.........", "...oo.oo.oo.........", "..ooo.oo.ooo........"]
];
/** A sculpted figure or group, its feet at `foot`, `x` its left; mirrored to face left. One piece a shape and facing, copied. */
function sculpture(kind: string, rows: readonly string[], stuff: Stuff, key: string, x: number, foot: number, face: 1 | -1) {
  const drawn = face > 0 ? rows : rows.map((r) => [...r].reverse().join(""));
  prop(kind, [stuff], `${key} ${face}`, rows[0].length, rows.length, Math.round(x), foot - rows.length, (g) => sculpt(g, drawn, stuff));
}

/** The gate's granite (order 31): the park's own greys, darkest first. */
const GATE_GRANITE: Stuff = { name: "gate granite", ramp: [V.graniteDark, V.graniteShade, V.granite, V.graniteLight] };
/** A gate lantern's glass, lit after dark (it is registered as a lamp's light where it stands). */
const GATE_GLASS = mix(P.sail, WHITE, 0.3);

/**
 * A pillar of the main gate (order 31; ADR 0051): dressed granite in courses with their joints, lit on its left and shaded
 * on its right, a grain of specks, a moulded cap that overhangs it (no lit band along its top: nothing here is somewhere to
 * stand) with its shadow under it, and a darker foot where it stands in the gravel. 16 x 50, its shaft at `px`.
 */
function gatePillar(px: number) {
  prop("gate pillar", [GATE_GRANITE], "", 16, 50, px - 2, FLOOR - 50, (g) => {
    const G = (i: number) => tone(GATE_GRANITE, i);
    // The cap: three rows over all sixteen, a bevel of fourteen under it; lit at its left end only.
    pbox(g, 0, 0, 16, 2, G(2));
    pbox(g, 0, 2, 16, 1, G(1));
    pbox(g, 1, 3, 14, 1, G(1));
    dot(g, 0, 0, G(3));
    dot(g, 1, 0, G(3));
    dot(g, 0, 1, G(3));
    dot(g, 15, 1, G(1));
    // The shaft, x 2 to 13 from row 4 down: courses seven high, their joints, the vertical joints staggered.
    for (let y = 4; y < 50; y++)
      for (let x = 2; x < 14; x++) {
        const course = Math.floor((y - 4) / 7);
        const joint = (y - 4) % 7 === 6 || x === (course % 2 ? 8 : 5);
        let c = x === 2 ? G(3) : x === 13 ? G(1) : G(2);
        if (joint && x > 2) c = G(1);
        if (!joint && x > 3 && x < 12 && ((x * 7 + y * 13 + course) % 23 === 0)) c = G(1);
        if (!joint && x > 3 && x < 12 && ((x * 11 + y * 5) % 37 === 0)) c = G(3);
        dot(g, x, y, c);
      }
    // The shadow under the cap, and the foot.
    for (let x = 3; x < 14; x++) dot(g, x, 4, G(1));
    pbox(g, 2, 48, 12, 2, G(1));
    pbox(g, 3, 49, 11, 1, G(0));
  });
}

/**
 * A lantern on a pillar (order 31): the gates' wrought iron, a cage of four panes under a little roof with a finial, on a
 * collar; 8 x 13, standing on the pillar's cap. Its glass is where the old lantern's was, and lit after dark.
 */
function gateLantern(px: number) {
  prop("gate lantern", [BRIDGE_IRON], "", 8, 13, px + 2, FLOOR - 63, (g) => {
    const I = (i: number) => tone(BRIDGE_IRON, i);
    dot(g, 3, 0, I(3));
    dot(g, 4, 0, I(1));
    pbox(g, 2, 1, 4, 1, I(2));
    dot(g, 2, 1, I(3));
    pbox(g, 1, 2, 6, 1, I(1));
    dot(g, 1, 2, I(3));
    pbox(g, 0, 3, 8, 1, I(0));
    dot(g, 0, 3, I(2));
    for (let y = 4; y < 12; y++) {
      dot(g, 1, y, I(3));
      dot(g, 6, y, I(1));
    }
    pbox(g, 2, 4, 4, 1, I(1));
    pbox(g, 2, 5, 4, 6, GATE_GLASS);
    pbox(g, 3, 7, 2, 1, mix(GATE_GLASS, V.iron, 0.25));
    pbox(g, 2, 11, 4, 1, I(1));
    pbox(g, 2, 12, 4, 1, I(0));
    dot(g, 2, 12, I(2));
  });
  light(px + 4, FLOOR - 58, 4, 6, "lamp");
}

/** Kirkeveien and the main gate: granite pillars, the wrought-iron gates folded open, lanterns on top. */
function gate(v: View) {
  tbaneDoor(v.doors.get("tbane"));
  const x = 11 * TILE;
  for (const px of [x, x + 52]) {
    gatePillar(px);
    gateLantern(px);
  }
  // The gates folded back against the pillars: black bars, scrolls, gilt tips.
  for (const [gx, d] of [[x + 12, 1], [x + 40, -1]] as const) {
    for (let k = 0; k < 4; k++) {
      const bx = gx + d * k * 3 + (d < 0 ? -1 : 0);
      R(bx, FLOOR - 38, 1, 38, V.iron);
      R(bx, FLOOR - 40, 1, 2, V.ironTip);
    }
    R(Math.min(gx, gx + d * 9), FLOOR - 30, 10, 1, V.iron);
    R(Math.min(gx, gx + d * 9), FLOOR - 12, 10, 1, V.iron);
  }
  // The path's gravel border.
  R(0, FLOOR, 35 * TILE, 2, V.gravelDark);
}

/** The bridge's wrought iron. */
const BRIDGE_IRON: Stuff = { name: "bridge iron", ramp: [mix(V.iron, INK, 0.35), V.iron, mix(V.iron, WHITE, 0.07), mix(V.iron, WHITE, 0.12)] };

/** The bridge's lamps on its far parapet (x of each), as `bridge` places them: a lamp every third post, none by the broken span. */
const BRIDGE_LAMPS: number[] = [];
for (let px = 35 * TILE + 8, i = 0; px < 83 * TILE - 8; px += 36, i++) if (!(px > 55 * TILE && px < 61 * TILE) && i % 3 === 1) BRIDGE_LAMPS.push(px + 22);

/** The bridge: granite parapets with a bronze figure on every post, lamps between, the pond under it. */
function bridge() {
  const x0 = 35 * TILE;
  const x1 = 83 * TILE;
  // The pond, from bank to bank, under the bridge: the same water as in the broken span.
  R(x0 - 16, FLOOR + 6, x1 - x0 + 32, 80, P.water);
  R(x0 - 16, FLOOR + 40, x1 - x0 + 32, 46, "#2b6a8e"); // deep water, not his tunic's blue (order 18)
  for (let x = x0 - 16; x < x1 + 16; x += 7) R(x, FLOOR + 10 + ((x * 3) % 9), 4, 1, mix(P.water, WHITE, 0.25));
  // The far parapet behind the deck: a low granite wall, posts with figures, a lamp every few posts.
  R(x0, FLOOR - 14, x1 - x0, 14, V.graniteShade);
  R(x0, FLOOR - 14, x1 - x0, 2, V.graniteLight);
  for (let px = x0 + 8, i = 0; px < x1 - 8; px += 36, i++) {
    if (px > 55 * TILE && px < 61 * TILE) continue;
    R(px, FLOOR - 20, 8, 20, V.granite);
    R(px, FLOOR - 20, 8, 1, V.graniteLight);
    if (!inHisBand() && seen(px - 4, px + 14)) sculpture("bronze figure", BRIDGE_FIGURES[i % 4], SCULPT_BRONZE, `bridge ${i % 4}`, px - 2, FLOOR - 20, (i + (i >> 2)) % 2 ? 1 : -1);
    // The bridge's lanterns (order 28): wrought iron on the parapet, a ring foot, a round lantern under a cap.
    if (i % 3 === 1) lamp("park", px + 22, FLOOR - 14, 22, false, BRIDGE_IRON);
  }
  // The broken span: the parapet gone, the slabs' sockets showing, a fence of rope on posts either side.
  for (const ex of [56 * TILE - 2, 61 * TILE - 2]) {
    R(ex, FLOOR - 12, 4, 12, V.graniteDark);
    R(ex, FLOOR - 12, 4, 1, V.graniteLight);
  }
  // The rope (order 28): twisted, its strands catching the light every other pixel.
  for (let k = 0; k < 5 * TILE; k++) R(56 * TILE + k, FLOOR - 10 + Math.round(Math.sin((k / (5 * TILE)) * Math.PI) * 4), 1, 1, k % 3 === 1 ? mix(P.sailStripe, WHITE, 0.2) : k % 3 === 2 ? mix(P.sailStripe, INK, 0.25) : P.sailStripe);
  // The Angry Boy's post: tall granite, at the far side of the broken span.
  const bx = BOY.c * TILE + 2;
  R(bx, FLOOR - 48, 12, 48, V.granite);
  R(bx, FLOOR - 48, 12, 2, V.graniteLight);
  R(bx + 11, FLOOR - 46, 1, 46, V.graniteShade);
  for (let y = FLOOR - 40; y < FLOOR; y += 10) R(bx, y, 12, 1, V.graniteShade);
}

/** Granite (order 26): the bridge's deck, the walls, the plateau, in courses of dressed blocks lit on their tops; the lower courses of a tall wall in shade, the soil's damp creeping up the last. */
const GRANITES: Grain[] = [0, 1, 2, 3].map((d) => {
  const base = mix(V.granite, V.graniteDark, d * 0.16);
  return { name: `vg-granite ${d}`, kind: "blocks", ramp: [mix(V.graniteDark, INK, d * 0.1), mix(V.graniteShade, V.graniteDark, d * 0.25), base, mix(base, V.graniteLight, 0.6)], h: 16, w: 16, off: 8, kerb: [V.graniteLight, V.graniteLight, V.graniteShade] };
});
function granite(c: number, r: number, x: number, y: number, map: TileMap) {
  // Under the bridge's deck nothing is drawn but the pond and the arches.
  if (c >= 35 && c <= 82 && r > W) {
    if (r === W + 1) {
      R(x, y, TILE, 4, V.graniteShade);
      if (c % 6 === 2) R(x + 4, y, 8, 16, V.graniteDark);
    }
    return;
  }
  let down = 0;
  while (down < 8 && map.isSolid(c, r - down - 1)) down++;
  const g = GRANITES[Math.min(3, Math.round(down / 2.5))];
  textured(g, c, r, x, y, map, null);
  const base = g.ramp[2];
  // The plateau's face: a band of reliefs, figures in a row, a course down from the top.
  if (c >= 182 && c <= 212 && r === W - 6) figure(x + 3, y + 15, c, c % 2 ? 1 : -1, { base: mix(base, V.graniteShade, 0.6), light: base, shade: V.graniteDark });
  if (r === W - 1 && c >= 182) R(x, y + 12, TILE, 4, mix(base, V.limeDark, 0.35));
}

/** The park's ground (order 26, from the textured set): a gravel path on top, the lawn under its edge, then soil with stones and roots, darker deeper down. */
const PATH: Grain = { name: "vg-path", kind: "earth", ramp: [V.limeDark, mix(V.lime, V.limeDark, 0.5), V.lime, V.limeShine], band: [V.gravelDark, mix(V.gravel, V.gravelDark, 0.5), V.gravel, mix(V.gravel, WHITE, 0.4)], top: "gravel", under: "lawn" };
const SOILS: Grain[] = [1, 2, 3, 4].map((d) => {
  const soil = mix(P.earth, INK, Math.min(0.35, d * 0.08));
  return { name: `vg-soil ${d}`, kind: "earth", ramp: [mix(soil, INK, 0.3), mix(soil, INK, 0.15), soil, mix(soil, WHITE, 0.15)] };
});
function lawn(c: number, r: number, x: number, y: number, map: TileMap) {
  const depth = r - W;
  // The path's row is the path, under a wall too (the wall stands on it).
  const top = !map.isSolid(c, r - 1) || depth === 0;
  if (top) {
    textured(PATH, c, r, x, y, map, null, 1);
    if (c % 9 === 4) {
      R(x + 6, y + 7, 2, 2, c % 2 ? V.roseLight : WHITE);
      R(x + 7, y + 9, 1, 2, V.roseLeaf);
    }
    return;
  }
  textured(SOILS[Math.min(4, Math.max(1, depth)) - 1], c, r, x, y, map, null, 0, depth);
  if (depth === 1) for (let k = 0; k < 3; k++) R(x + ((c * 5 + k * 6) % 14), y + k * 4, 1, 3, mix(V.limeDark, P.earth, 0.5));
}

/** The loose slab over the broken span, shaking while the boy is in the air; its iron brackets stay. */
function slab(t: number) {
  const phase = timedPhase(t, SLAB);
  R(SLAB.x + 2, SLAB.y + 6, 3, 2, P.ironDark);
  R(SLAB.x + SLAB.w - 5, SLAB.y + 6, 3, 2, P.ironDark);
  if (phase === "off") return;
  const shake = phase === "warn" && !view.reduced ? (Math.floor(t / 3) % 2 ? 1 : -1) : 0;
  const x = SLAB.x + shake;
  R(x, SLAB.y, SLAB.w, 6, V.granite);
  R(x, SLAB.y, SLAB.w, 1, V.graniteLight);
  R(x, SLAB.y + 5, SLAB.w, 1, V.graniteDark);
  R(x + 15, SLAB.y + 1, 1, 4, V.graniteShade);
  if (phase === "warn") {
    // Cracks open along its edges, and grit falls.
    R(x + 4, SLAB.y + 2, 6, 1, V.graniteDark);
    R(x + 20, SLAB.y + 3, 7, 1, V.graniteDark);
    if (!view.reduced) for (let k = 0; k < 3; k++) R(x + 6 + k * 9, SLAB.y + 7 + ((t + k * 4) % 8), 1, 1, V.graniteShade);
  }
}

/**
 * The Angry Boy on his post (order 27, redrawn from the statue's real pose: Lars, "the called boy looks like a teddy? not a
 * boy at least"; his raised fists read as a bear's round ears). Seen from the front, 10 x 15: a chubby naked toddler in
 * bronze, in the enemy's orange lit at the top left and shaded in the plum's darkest, a fleck of verdigris (the poison
 * green) in the folds; a big round bald head with a scowl (heavy brows down to his nose, eyes under them) and his mouth open
 * in a howl; a short neck, round shoulders, a belly; his fists clenched down at his sides, always; stamping (his water's
 * ripple: his beat's last second) one foot up and then the other; in the air his knees up and his fists still down. Nothing
 * round over his head. Under the glamour a neon mohawk stands up off his crown; his natural self is the park's green-brown
 * bronze (`alive/natural.ts`).
 */
const make = (name: string, ...pieces: Piece[]) => frame(name, FOE_INK, ...pieces);
const at = (rows: readonly string[], dx = 0, dy = 0): Piece => [rows, dx, dy];
const BOY_HEAD = ["...OOoo...", "..OOOOood.", ".OllOolld.", ".OOeOoeod.", ".OOolllod.", "..OolaOd..", "...Oood..."];
const BOY_BODY = ["..OOOoodd.", "..OOooood.", "..OOoooodd", "..Ooooogd.", "...Oood..."];
const BOY_LEGS = {
  stand: ["...Oo.od..", "...Oo.od..", "...Og.od..", "..lll.lll."],
  left: ["...Oo.od..", "..OOd.od..", "..ll..od..", "......lll."],
  right: ["...Oo.od..", "...Oo.Ood.", "...Og..ll.", "..lll....."],
  tuck: ["...Oo.od..", "..OOd.Ood.", "..ll...ll.", ".........."]
};
/** His arms hang at his sides, his fists clenched at the ends of them: down, or (stamping) pumped a pixel out. */
const BOY_ARMS = {
  down: [at([".O", "O.", "O.", "Oo", "od"], 0, 7), at(["d.", ".d", ".d", "od", "dl"], 8, 7)],
  shake: [at([".O", "O.", "Oo", "od", ".."], 0, 7), at(["d.", ".d", "od", "dl", ".."], 8, 7)],
  out: [at([".O", "O.", "Oo", "od"], -1, 7), at(["d.", ".d", "od", "dl"], 9, 7)]
};
/** His glam: a neon mohawk standing up off the middle of his crown, one crest, two pixels high. */
const BOY_MOHAWK = (dy: number) => mark([".N", "NN", "nN"], 4, dy - 2);
const boyFrame = (name: string, legs: readonly string[], arms: Piece[], dy = 0) =>
  make(name, at(BOY_BODY, 0, 6 + dy), ...arms.map(([r, x, y]): Piece => [r, x, (y ?? 0) + dy]), at(BOY_HEAD, 0, dy), at(legs, 0, 11), BOY_MOHAWK(dy));
const BOY_FRAMES = {
  stand: boyFrame("the Angry Boy, standing", BOY_LEGS.stand, BOY_ARMS.down),
  breath: boyFrame("the Angry Boy, standing, breathing", BOY_LEGS.stand, BOY_ARMS.down, 1),
  stamp: [boyFrame("the Angry Boy, stamping 1", BOY_LEGS.left, BOY_ARMS.shake), boyFrame("the Angry Boy, stamping 2", BOY_LEGS.right, BOY_ARMS.shake, 1)],
  rising: boyFrame("the Angry Boy, leaping", BOY_LEGS.tuck, BOY_ARMS.out),
  falling: boyFrame("the Angry Boy, coming down", BOY_LEGS.stand, BOY_ARMS.out)
};

function angryBoy(e: Enemy, t: number) {
  const { up, ripple } = leap(e, t);
  // In the air: tucked going up, legs down coming down; on his post: stamping through the ripple (one frame with
  // reduced motion), or standing with a breath on his own clock.
  const F = BOY_FRAMES;
  const f = up > 0 ? (leap(e, t + 1).up >= up ? F.rising : F.falling) : ripple ? F.stamp[view.reduced ? 0 : Math.floor(t / 5) % 2] : Math.floor((clock.t + (e.def.offset ?? 0)) / 60) % 2 ? F.breath : F.stand;
  drawFoe(e, f, 10, 15);
  // Landed: dust off the post.
  if (!view.reduced && up === 0 && !ripple) {
    const since = ((t % BOY.period) + BOY.period) % BOY.period;
    const air = Math.round(2 * Math.sqrt((2 * 18) / 0.16));
    const x = Math.round(e.x - 5);
    const y = Math.round(e.y);
    if (since >= air && since < air + 12) plain(() => [0, 1, 2].forEach((k) => R(x - 3 + k * 7, y - 1 - (since - air) / 3, 1, 1, V.graniteLight)));
  }
}

/** The fountain: the basin's rim, six giants holding up the bowl, reliefs round the basin, its water. */
function fountain() {
  const x0 = 88 * TILE;
  const x1 = 104 * TILE;
  // The basin's wall, in reliefs, below the water line.
  R(x0, FLOOR + 6, x1 - x0, 60, V.graniteShade);
  for (let x = x0 + 6; x < x1 - 6; x += 22) figure(x, FLOOR + 30, x / 22, 1, { base: V.graniteDark, light: V.graniteShade, shade: mix(V.graniteDark, INK, 0.2) });
  // The giants, six of them, holding the bowl up over their heads (order 51: they were six grey bars round a stem; Vigeland's are bronze
  // men straining under it, and nothing else holds it up). Three poses, mirrored, each a piece kept and copied.
  const bx = 90 * TILE;
  const bw = 12 * TILE;
  // The bowl's underside, and the giants' hands pressed up against it.
  for (let i = 0; i < 6; i++) R(bx + i * 3, FLOOR - 76 + i, bw - i * 6, 1, mix(V.graniteShade, INK, 0.1 + i * 0.03));
  if (!inHisBand() && seen(bx, bx + bw)) for (let k = 0; k < 6; k++) giant(bx + 11 + k * 30, FLOOR - 72, k % 3, k < 3 ? 1 : -1);
  // The upper basin on its column, water spilling from it.
  R(95 * TILE + 18, FLOOR - 104, 12, 24, V.granite);
  if (!view.reduced) for (let k = 0; k < 4; k++) R(95 * TILE + 2 + k * 14, FLOOR - 108, 2, 30, V.jetShade);
}

/** The fountain's giants' bronze, gone green-brown with the weather (order 51; the bridge's lighter bronze came within 10 of a coin's copper). */
const PATINA: Stuff = { name: "patinated bronze", ramp: [mix(V.bronzeDark, INK, 0.3), V.bronzeDark, mix(V.bronze, "#7a8a78", 0.35), mix(V.bronzeLight, "#9aa890", 0.3)] };

/**
 * One of the fountain's giants, 20 x 76 from (x, y), its hands under the bowl (order 51): arms up, elbows out, the bowl's weight on its
 * palms; the head bowed between them; a broad chest and back, the waist, the hips; legs braced apart to the basin, knees bent. Three
 * poses (how wide it stands, which way it leans and bows), each also mirrored; drawn from its silhouette in the patinated bronze, lit
 * from the top left, with the creases under its chest and down its middle and its knees caught by the light.
 */
function giant(x: number, y: number, pose: number, face: 1 | -1) {
  prop("fountain giant", [PATINA], `${pose}${face}`, 20, 76, x, y, (g) => {
    const s = silhouette(20, 76);
    const stance = [3, 5, 2][pose];
    const lean = [0, 1, -1][pose];
    const bow = [2, 0, 3][pose];
    const elbow = [1, 2, 0][pose];
    const cx = 10;
    // The hands flat under the bowl, the forearms up, the upper arms out to the shoulders.
    s.rect(1, 0, 5, 2);
    s.rect(14, 0, 5, 2);
    s.limb(3, 2, 3 - elbow, 12, 3);
    s.limb(16, 2, 16 + elbow, 12, 3);
    s.limb(3 - elbow, 12, 5 + lean, 22, 4);
    s.limb(16 + elbow, 12, 14 + lean, 22, 4);
    // The trunk: the shoulders broad, narrowing to the waist, the hips.
    for (let r = 21; r < 48; r++) {
      const hw = r < 28 ? 7 : r < 42 ? 7 - Math.round(((r - 28) / 14) * 2) : 6;
      const c = cx + Math.round((lean * (r - 21)) / 27);
      s.rect(c - hw, r, hw * 2, 1);
    }
    // The head, bowed between the arms.
    s.oval(cx + lean, 18 + bow, 3, 3.5);
    // The legs, braced apart, the knees a little bent, and the feet.
    const hip = cx + lean;
    s.limb(hip - 3, 47, hip - 4 - stance, 60, 5);
    s.limb(hip - 4 - stance, 60, hip - 3 - stance, 73, 4);
    s.limb(hip + 3, 47, hip + 4 + stance, 60, 5);
    s.limb(hip + 4 + stance, 60, hip + 3 + stance, 73, 4);
    s.rect(hip - 6 - stance, 73, 5, 3);
    s.rect(hip + 2 + stance, 73, 5, 3);
    // The creases: the bowed head's shadow on the shoulders, down the middle of the trunk, between the legs; the chest and the knees lit.
    for (let dx = -3; dx <= 3; dx++) s.mark(cx + lean + dx, 18 + bow + Math.round(Math.sqrt(1 - (dx / 3.35) ** 2) * 3.85), "s");
    for (let r = 32; r < 45; r++) s.mark(cx + Math.round((lean * (r - 21)) / 27), r, "s");
    s.mark(cx + lean, 47, "x");
    for (let r = 26; r < 29; r++) s.mark(cx + lean - 4, r, "h"), s.mark(cx + lean - 3, r, "h");
    s.mark(hip - 5 - stance, 60, "h");
    s.mark(hip + 3 + stance, 60, "h");
    const rows = s.rows();
    sculpt(g, face > 0 ? rows : rows.map((r) => [...r].reverse().join("")), PATINA);
  });
}

/** A jet of the fountain: a column of water from the basin up to its top, foam on the stand. */
function jetArt(at: { x: number; y: number }, t: number) {
  const { x, y } = at;
  const w = 2 * TILE;
  for (let yy = y + 4; yy < FLOOR + 4; yy++) {
    const wob = view.reduced ? 0 : Math.round(Math.sin(yy * 0.4 + t * 0.3));
    // Its streaks run up with the water (still, with reduced motion: order 30).
    R(x + 4 + wob, yy, w - 8, 1, (yy + (view.reduced ? 0 : Math.floor(t / 2))) % 5 ? V.jet : V.jetShade);
  }
  // The stand at the top: foam he can stand on.
  R(x, y, w, 4, V.jet);
  R(x, y, w, 1, WHITE);
  R(x + 2, y + 4, w - 4, 1, V.jetShade);
  if (!view.reduced) for (let k = 0; k < 4; k++) R(x + 3 + k * 8, y - 2 - ((t + k * 3) % 4), 1, 1, WHITE);
}

/**
 * The rose garden (order 53): beds of roses in rows, each edged with clipped box and its earth dark between the bushes, the bushes in
 * leaf lit on their tops and shaded under, their roses open and in bud in two reds; the pergola of granite with roses over it; behind,
 * the courtyard's hedge clipped square, its leaves in clumps lit where they face the light, its face shaded toward its foot, its top
 * uneven with growth (no flat lit band: nothing to stand on there).
 */
const LEAF: Stuff = { name: "rose leaf", ramp: [mix(V.roseLeaf, INK, 0.35), mix(V.roseLeaf, INK, 0.15), V.roseLeaf, mix(V.roseLeaf, PLANTS.hedgeTop, 0.35)] };
const BLOOM: Stuff = { name: "roses", ramp: [mix(V.rose, INK, 0.3), V.rose, V.roseLight] };
const BOX: Stuff = { name: "clipped box", ramp: [mix(PLANTS.hedgeDark, INK, 0.28), PLANTS.hedgeDark, PLANTS.hedge, PLANTS.hedgeLight, mix(PLANTS.hedgeLight, PLANTS.hedgeTop, 0.4)] };
function roseBed(g: Grid) {
  // 14 x 9: the bushes over the bed's box edging.
  for (let x = 0; x < 14; x++) {
    dot(g, x, 8, tone(BOX, x === 0 ? 3 : x === 13 ? 0 : 1));
    dot(g, x, 7, tone(BOX, x === 0 ? 3 : (x * 3) % 5 === 0 ? 3 : 2));
  }
  for (const [cx, top] of [[3, 1], [7, 0], [11, 2]] as const)
    for (let y = top; y < 7; y++)
      for (let dx = -2; dx <= 2; dx++) {
        const r = Math.abs(dx) + (y === top ? 1 : 0);
        if (r > 2) continue;
        dot(g, cx + dx, y, y === top || dx === -2 ? tone(LEAF, 3) : y > 4 || dx === 2 ? tone(LEAF, 0) : (cx + dx + y) % 3 === 0 ? tone(LEAF, 1) : tone(LEAF, 2));
      }
  for (const [x, y, open] of [[2, 2, 1], [4, 3, 0], [7, 1, 1], [9, 3, 1], [11, 3, 0], [6, 4, 0]] as const) {
    dot(g, x, y, tone(BLOOM, 2));
    if (open) {
      dot(g, x + 1, y, tone(BLOOM, 1));
      dot(g, x, y + 1, tone(BLOOM, 0));
    }
  }
}
function hedgeFront(g: Grid, w: number) {
  // w x 26: the clipped hedge, its top uneven with growth.
  for (let x = 0; x < w; x++) {
    const tip = (x * 7) % 5 === 0 ? 0 : (x * 3) % 4 === 0 ? 1 : 2;
    for (let y = tip; y < 26; y++) {
      let i = y < 6 ? 3 : y < 16 ? 2 : y < 22 ? 1 : 0;
      // Clumps of leaves: lit at their top left, shaded under.
      const cx = (x + Math.floor(y / 5) * 3) % 7;
      const cy = y % 5;
      if (cy === 0 && cx < 4) i = Math.min(4, i + 1);
      else if (cy === 4 && cx > 2) i = Math.max(0, i - 1);
      if (y === tip) i = Math.min(4, i + 1);
      if (x === 0) i = Math.min(4, i + 1);
      else if (x === w - 1) i = 0;
      dot(g, x, y, tone(BOX, i));
    }
  }
}
function roseGarden() {
  for (let x = 114 * TILE; x < 134 * TILE; x += 14) if (seen(x - 2, x + 16)) prop("rose bed", [LEAF, BLOOM, BOX], "bed", 14, 9, x - 1, FLOOR - 9, roseBed);
  // The pergola's posts and its beams with roses, behind and over the granite wall he climbs.
  const px = 134 * TILE;
  for (const dx of [0, 52]) {
    R(px + dx, FLOOR - 74, 6, 26, V.granite);
    R(px + dx, FLOOR - 74, 1, 26, V.graniteLight);
    R(px + dx + 5, FLOOR - 74, 1, 26, V.graniteShade);
  }
  R(px - 6, FLOOR - 78, 70, 5, V.graniteShade);
  R(px - 6, FLOOR - 78, 70, 1, V.granite);
  for (let k = 0; k < 70; k += 3) R(px - 6 + k, FLOOR - 80 - (k % 2), 2, 2, k % 4 ? V.rose : V.roseLeaf);
  for (let k = 1; k < 70; k += 6) R(px - 6 + k, FLOOR - 73, 1, 3 + (k % 4), V.roseLeaf);
  // The courtyard's hedge, clipped, behind.
  if (seen(138 * TILE, 154 * TILE)) prop("hedge", [BOX], "courtyard", 16 * TILE, 26, 138 * TILE, FLOOR - 26, (g) => hedgeFront(g, 16 * TILE));
}

/**
 * What answers him (order 54, `alive/answers.ts`): a rose bed he walks past (every other one) lets three petals go, fluttering down
 * behind him onto the gravel, where they lie three seconds; in its lighter pinks (not its deep red, nor anything near the warning's); sparrows on the courtyard hedge's top lift off as he comes through and are back
 * once he has long gone. The hedge's top is uneven (`hedgeFront`): each sparrow stands on it where it is.
 */
// Order 55: a petal two pixels long, four off a bed, lying four seconds, the lighter of them the bed's own mid pink (one pixel of its
// lightest pinks on the gravel was not seen at a phone's size); still never the deep red nor anything near the warning's.
const PETALS = [mix(V.rose, V.roseLight, 0.55), V.roseLight] as const;
const hedgeTip = (x: number) => ((x * 7) % 5 === 0 ? 0 : (x * 3) % 4 === 0 ? 1 : 2);
const ANSWERS = answers("vigelandsparken", [
  // Every other bed, three petals each, lying three seconds: a rose garden's worth on the path cost fifty rectangles a frame.
  ...Array.from({ length: Math.ceil((134 * TILE - 114 * TILE) / 28) }, (_, k) => 114 * TILE + k * 28).map((x) => shed(`petals off the rose bed at ${x}`, x + 1, FLOOR - 8, 12, FLOOR, PETALS, { n: 4, reach: 6, sway: 1, rows: 4, fall: 0.16, drift: 0.35, rest: true, life: 240, size: 2 })),
  flock(
    "sparrows on the courtyard's hedge",
    SPARROW,
    // The third ten pixels left since order 56: it sat 12 pixels from the statue where it starts and 15.6 from a coin.
    [22, 60, 108, 172, 224].map((dx, i) => ({ x: 138 * TILE + dx, y: FLOOR - 26 + hedgeTip(dx), facing: (i % 2 ? -1 : 1) as 1 | -1 })),
    { reach: 44 }
  )
]);

/**
 * The Monolith (order 68; it was a column of granite in rows lit at its left, its figures 3 x 3 squares with a stroke under each, and under
 * each of the ledges up its side a bar with a square for a head). One piece of the props kit, copied: the column's outline, its height and
 * every ledge he stands on to the pixel, and in it a column of bodies climbing and holding on to one another, each with its head, its back,
 * its arms reaching up to the one above and its legs braced on the one below, rounded, lit from the top left where it stands proud of the
 * mass behind it and in shade where it turns away, the crevices between them dark; the bodies smaller toward the top, children at the tip;
 * under each ledge a figure lying out from the column with its head at the ledge's end and an arm hanging; its plinth and its three steps in
 * dressed granite, each step's tread lit and its riser jointed. In the park's granite (as the Wheel of Life, order 67). Still.
 */
const MONO_GRANITE: Stuff = { name: "monolith granite", ramp: [V.graniteDark, V.graniteShade, V.granite, V.graniteLight, mix(V.graniteLight, WHITE, 0.25)] };
/** The piece's box: from the first ledge's column to past the last, from the column's tip to the floor. */
const MONO = { x: 171 * TILE, y: FLOOR - 9 * TILE - 6, w: 10 * TILE, h: 9 * TILE + 6 };
/** The ledges up its side (the map's `=`), each with the figure lying under it. */
const MONO_LEDGES = [
  [171, 174, W - 2],
  [176, 179, W - 4],
  [171, 174, W - 6],
  [176, 180, W - 8]
] as const;
function monolithPiece(g: Grid) {
  const { w, h } = MONO;
  const cx = 175 * TILE + 8 - MONO.x;
  const top = 6;
  const floor = h;
  const T = (i: number) => tone(MONO_GRANITE, i);
  // The outline as it was drawn: the column, narrowing a little to its top; its rounded tip over it (which stood two rows clear of
  // the column, a cap in the air, since the level was built: joined now, the same width a row as the rows round it); the steps.
  const colHalf = (y: number) => Math.round(13 - (floor - y) / 60);
  const TIP = [5, 6, 7, 8, 9, 10];
  const inColumn = (x: number, y: number) => {
    if (y >= top && y < floor - 12) return x >= cx - colHalf(y) && x < cx + colHalf(y);
    if (y >= 0 && y < top) return x >= cx - TIP[y] && x < cx + TIP[y];
    return false;
  };
  // Each pixel's body: 0 the mass behind, a body's number, -1 outside. Bodies are laid back to front; a later one is in front.
  const id = new Int16Array(w * h).fill(-1);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inColumn(x, y)) id[y * w + x] = 0;
  let next = 1;
  /** A stroke from (x0, y0) to (x1, y1), `t` pixels thick across it. */
  const stroke = (s: ReturnType<typeof silhouette>, x0: number, y0: number, x1: number, y1: number, t: number) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let k = 0; k <= n; k++) {
      const x = x0 + ((x1 - x0) * k) / n;
      const y = y0 + ((y1 - y0) * k) / n;
      for (let a = 0; a < t; a++) for (let b = 0; b < t; b++) s.set(x - (t - 1) / 2 + a, y - (t - 1) / 2 + b);
    }
  };
  const lay = (draw: (s: ReturnType<typeof silhouette>) => void, within: (x: number, y: number) => boolean) => {
    const s = silhouette(w, h);
    draw(s);
    const n = next++;
    s.rows().forEach((row, y) => {
      for (let x = row.indexOf("o"); x >= 0 && x < w; x++) if (row[x] !== "." && within(x, y)) id[y * w + x] = n;
    });
  };
  const heads: [number, number][] = [];
  // The figures from the plinth up (order 114, #150: they were thick strokes, and read as cracks in a grey column): bodies drawn as a
  // sculptor would block them, each a head, shoulders, an arm reaching up to the one above, a bent leg pushing off the one below,
  // two a tier on alternate sides and the next tier over their shoulders, so the column is bodies to its tip with little of the
  // mass between showing. Each is its own body to the light (`id`), so the outline of every one is lit and shaded.
  const CLIMBERS = [
    [".......oo.", "......oo..", "..ooo.oo..", ".ooooooo..", ".oooooo...", "..oooooo..", "..ooooooo.", "...oooooo.", "...oooooo.", "....ooooo.", "....ooooo.", "...ooo.ooo", "..ooo...oo", "..oo.....o"],
    ["oo........", ".oo..ooo..", ".oo.ooooo.", "..oooooooo", "..ooooooo.", ".oooooooo.", ".ooooooo..", ".oooooo...", "..ooooo...", "..oooooo..", ".ooo..ooo.", ".oo....oo.", "oo......oo"],
    [".ooo......", "ooooo.....", "ooooo.oo..", ".oooooooo.", "..oooooo..", "..ooooooo.", "...oooooo.", "...oooooo.", "....oooooo", "....ooo.oo", "...ooo...o", "...oo....o"]
  ];
  const climber = (rows: readonly string[], ox: number, oy: number, flip: boolean) => {
    const n = next++;
    const lines = flip ? rows.map((r) => [...r].reverse().join("")) : rows;
    lines.forEach((row, r) =>
      [...row].forEach((ch, c) => {
        const x = ox + c;
        const y = oy + r;
        if (ch !== "." && x >= 0 && y >= 0 && x < w && y < h && inColumn(x, y)) id[y * w + x] = n;
      })
    );
    const hx = lines[1].indexOf("o");
    if (hx >= 0) heads.push([ox + hx + 1, oy + 1]);
  };
  for (let t = 0, y = floor - 30; y > 2; t++, y -= 8) {
    const half = colHalf(Math.max(top, y));
    const pair: [number, boolean][] = t % 2 === 0 ? [[-half - 1, false], [half - 9, true]] : [[-half + 3, true], [half - 13, false]];
    pair.forEach(([dx, flip], j) => {
      const b = CLIMBERS[(t * 2 + j) % 3];
      climber(b, cx + dx, y - b.length - (j ? 5 : 0), flip);
    });
  }
  // Under each ledge, a figure lying out from the column: its back under the ledge, its head at the ledge's end, an arm hanging.
  for (const [c0, c1, r] of MONO_LEDGES) {
    const left = c0 < 175;
    const y = r * TILE + 4 - MONO.y;
    const x0 = c0 * TILE - MONO.x;
    const x1 = (c1 + 1) * TILE - MONO.x;
    const end = left ? x0 + 4 : x1 - 5;
    const root = left ? cx - colHalf(y) + 3 : cx + colHalf(y) - 4;
    const d = left ? 1 : -1;
    const inBox = (x: number, yy: number) => yy >= y - 3 && yy < y + 12 && x >= Math.min(x0, root) - 1 && x <= Math.max(x1, root) + 1;
    lay((s) => {
      // Its back and hips along under the ledge, thickest at the shoulders; its head; an arm hanging over the end; a knee drawn up.
      for (let x = root; x !== end + d; x -= d) {
        const u = Math.abs(x - root) / Math.abs(end + d - root);
        const th = 3 + Math.round(Math.sin(u * Math.PI * 0.9) * 2);
        for (let j = 0; j < th; j++) s.set(x, y + 1 + j);
      }
      s.oval(end, y + 2.5, 2.6, 2.4);
      heads.push([end - 1, y + 1]);
      stroke(s, end + d * 6, y + 4, end + d * 7, y + 10, 2);
      stroke(s, root - d * 6, y + 5, root - d * 9, y + 9, 2);
      stroke(s, root - d * 9, y + 9, root - d * 13, y + 7, 2);
    }, inBox);
  }
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? -1 : id[y * w + x]);
  // The tones: a body lit where the pixel above or to its left is not its own, in shade where the one below or to its right is not; the
  // mass behind in shade, dark in the crevice under and to the right of a body; the column's right edge in shade, its left lit.
  for (let y = 0; y < h; y++)
    for (let x = g.from; x < g.to; x++) {
      const i = at(x, y);
      if (i < 0) continue;
      let c: number;
      if (i > 0) {
        const lit = at(x - 1, y) !== i || at(x, y - 1) !== i;
        const shade = at(x + 1, y) !== i || at(x, y + 1) !== i;
        c = lit && !shade ? 3 : shade && !lit ? 1 : lit && shade ? 2 : 2;
        if (at(x + 1, y) < 0) c = Math.min(c, 1);
      } else {
        // The mass behind: in deep shade between the bodies, a shade lighter down the column's lit side.
        c = at(x - 1, y) < 0 ? 2 : at(x - 2, y) < 0 || (at(x - 1, y) <= 0 && at(x, y - 1) <= 0) ? 1 : 0;
      }
      dot(g, x, y, T(c));
    }
  for (const [hx, hy] of heads) if (at(hx, hy) > 0) dot(g, hx, hy, T(4));
  // The plinth: a dressed block under the bodies, lit along its top, a joint down it.
  for (let y = floor - 18; y < floor - 12; y++)
    for (let x = cx - colHalf(y); x < cx + colHalf(y); x++) {
      const l = x - (cx - colHalf(y));
      dot(g, x, y, y === floor - 18 ? T(4) : l === 0 ? T(3) : x === cx + colHalf(y) - 1 || y === floor - 13 ? T(1) : (l + 3) % 9 === 0 ? T(1) : T(2));
    }
  // The three steps, dressed: each tread lit, its riser jointed, its end in shade.
  for (let k = 0; k < 3; k++) {
    const sx = cx - 36 + k * 6;
    const sw = 72 - k * 12;
    const sy = floor - 4 - k * 4;
    for (let y = sy; y < sy + 4; y++)
      for (let x = sx; x < sx + sw; x++) {
        const l = x - sx;
        let c = y === sy ? T(4) : l === 0 ? T(3) : l === sw - 1 ? T(1) : y === sy + 3 ? T(1) : (l + k * 5) % 12 === 0 ? T(1) : T(2);
        if (y === sy && l === sw - 1) c = T(3);
        dot(g, x, y, c);
      }
  }
}
function monolith() {
  if (!seen(MONO.x, MONO.x + MONO.w)) return;
  prop("monolith", [MONO_GRANITE], "", MONO.w, MONO.h, MONO.x, MONO.y, monolithPiece);
}

/** The plateau: its granite groups on plinths along the back, and the steps' shading. */
function plateau() {
  for (let x = 183 * TILE; x < 212 * TILE; x += 40) {
    R(x, FLOOR - 8 * TILE - 10, 22, 10, V.graniteShade);
    const k = (x - 183 * TILE) / 40;
    if (!(inHisBand() && HIS_GROUPS.has(k)) && seen(x - 2, x + 24)) sculpture("granite group", PLATEAU_GROUPS[k % 4], SCULPT_GRANITE, `plateau ${k % 4}`, x + 1, FLOOR - 8 * TILE - 10, k % 8 < 4 ? 1 : -1);
  }
}

/** The step up to the plinth: a granite slab on iron brackets, shaking before it goes, gone a while. */
function step(t: number) {
  const phase = timedPhase(t, STEP);
  R(STEP.x + 2, STEP.y + 6, 3, 2, P.ironDark);
  R(STEP.x + STEP.w - 5, STEP.y + 6, 3, 2, P.ironDark);
  if (phase === "off") return;
  const shake = phase === "warn" && !view.reduced ? (Math.floor(t / 3) % 2 ? 1 : -1) : 0;
  R(STEP.x + shake, STEP.y, STEP.w, 6, V.granite);
  R(STEP.x + shake, STEP.y, STEP.w, 1, V.graniteLight);
  R(STEP.x + shake, STEP.y + 5, STEP.w, 1, V.graniteDark);
  if (phase === "warn" && view.reduced) R(STEP.x, STEP.y + 2, STEP.w, 1, V.graniteShade);
}

/**
 * The Wheel of Life, round the rune at the level's end (order 67: it was eighteen squares of five pixels in two greys round a circle and
 * a dotted ring inside them, the plainest thing in a park whose fountain's giants, gate and bridge are drawn per pixel). Now one piece of
 * the props kit, sculpted (`silhouette`, `sculpt`) in the park's granite and lit from the top left by its own outline: a wreath of figures
 * holding on to one another head to foot round the ring, each head bulging out of it with the body bent along it, arms reaching to the
 * next, the creases between them in the granite's dark. Nothing on it is stood on; the rune stands inside it, as before. Still.
 */
const WHEEL_GRANITE: Stuff = { name: "wheel granite", ramp: [V.graniteDark, V.graniteShade, V.granite, V.graniteLight, mix(V.graniteLight, WHITE, 0.25)] };
const WHEEL_R = 30;
const WHEEL_BOX = 2 * WHEEL_R + 14;
function wheelPiece(g: Grid) {
  // Order 114 (#150): each figure is now its own body to the light, as the Monolith's are, so the ring reads as seven people holding
  // on to one another and not as one broken band: thicker, the hips and shoulders fullest, the head bulging out of the ring, the
  // legs two strands, an arm reaching over the gap to the next one's ankles; where a body lies over the next, the crease is dark.
  const B = WHEEL_BOX;
  const c = B / 2 - 0.5;
  const id = new Int16Array(B * B).fill(-1);
  const P2 = (a: number, r: number): [number, number] => [c + Math.cos(a) * r, c + Math.sin(a) * r];
  const heads: [number, number][] = [];
  const N = 7;
  const step = (Math.PI * 2) / N;
  for (let k = 0; k < N; k++) {
    const s = silhouette(B, B);
    const arc = (a0: number, a1: number, r: number, w0: number, w1: number) => {
      const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) * r));
      for (let i = 0; i < n; i++) {
        const [x0, y0] = P2(a0 + ((a1 - a0) * i) / n, r);
        const [x1, y1] = P2(a0 + ((a1 - a0) * (i + 1)) / n, r);
        const w = Math.round(w0 + ((w1 - w0) * i) / n);
        s.limb(x0, y0, x1, y1, w);
        s.limb(x0 - 0.5, y0, x1 - 0.5, y1, w);
      }
    };
    const a0 = k * step - Math.PI / 2 + 0.15;
    arc(a0, a0 + step * 0.24, WHEEL_R - 2, 2, 3);
    arc(a0 + 0.03, a0 + step * 0.24, WHEEL_R + 2, 2, 3);
    arc(a0 + step * 0.2, a0 + step * 0.42, WHEEL_R, 5, 6);
    arc(a0 + step * 0.42, a0 + step * 0.66, WHEEL_R + 0.5, 6, 7);
    const [hx, hy] = P2(a0 + step * 0.78, WHEEL_R + 2);
    s.oval(hx, hy, 3, 3);
    heads.push([Math.round(hx - 1), Math.round(hy - 2)]);
    arc(a0 + step * 0.6, a0 + step * 1.04, WHEEL_R + 4, 2, 2);
    s.rows().forEach((row, y) => [...row].forEach((ch, x) => ch !== "." && (id[y * B + x] = k + 1)));
  }
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= B || y >= B ? -1 : id[y * B + x]);
  for (let y = 0; y < B; y++)
    for (let x = 0; x < B; x++) {
      const i = at(x, y);
      if (i < 0) continue;
      const lit = at(x - 1, y) !== i || at(x, y - 1) !== i;
      const shade = at(x + 1, y) !== i || at(x, y + 1) !== i;
      let t = lit && !shade ? 3 : shade && !lit ? 1 : 2;
      if ((at(x + 1, y) > 0 && at(x + 1, y) !== i) || (at(x, y + 1) > 0 && at(x, y + 1) !== i)) t = 0;
      dot(g, x, y, tone(WHEEL_GRANITE, t));
    }
  for (const [x, y] of heads) if (at(x, y) > 0) dot(g, x, y, tone(WHEEL_GRANITE, 4));
}
function wheel(t: number) {
  const cx = 240 * TILE + 8;
  const cy = FLOOR - 4 * TILE - 2;
  if (inHisBand() || !seen(cx - WHEEL_BOX, cx + WHEEL_BOX)) return;
  prop("wheel of life", [WHEEL_GRANITE], "", WHEEL_BOX, WHEEL_BOX, Math.round(cx - WHEEL_BOX / 2), Math.round(cy - WHEEL_BOX / 2), wheelPiece);
  void t;
}

// --- The statues, the ring-throwers and their rings, drawn as frames (order 25; way 3, ADR 0045) -----------------
//
// A figure, 10 x 16 from its feet, facing right: a head lit at the top left, a body lit down its left and shaded down its
// right, in one of four poses by where it stands (arms raised, crossed, one reaching out, hanging). Watched, it is stone:
// granite with lichen on it, or bronze with verdigris in its shadows, in the park's own tones (it cannot hurt him, and
// the page outlines it in the calm pale). Walking, the same figure in the enemy's colours: granite plum with the poison
// green of lichen, bronze orange shaded in the plum's darkest with verdigris green in its folds; its eyes open, it leans
// into a stiff stride whose legs are never together (four frames, by the distance it covers), and dust rises at its feet.
// The moment it turns is the change of colour and outline, and the "!" over it, as before.

/** Letters: H highlight, L light, B base, S shade, D dark, X lichen or verdigris, E the eye (a dark socket in stone). */
// Order 114 (#150): a neck under the head, shoulders wider than the waist, the hips round, a knee in each leg, the hands at the arms'
// ends: it read as a post with a knob for a head, and now as one of the park's people at a phone's size.
const FIG_HEAD = ["...HLLB...", "..HLBBBS..", "..LBBBES..", "..LBBBBS..", "...LBBS...", "....LS...."];
const FIG_BODY = [".HLLBBBBS.", ".LBBBBBSS.", "..LBBXBS..", "..LBBBBS..", "...LBBS...", "..LBBBBS.."];
const FIG_LEG = { near: ["LBB", "LB.", "LB.", "LB.", "LBB"], far: ["BBS", "BS.", "BS.", "XS.", "BSD"] };
/** Its arms by pose: raised over its head, crossed, one reaching out in front (the other hanging), hanging at its sides. */
const FIG_ARMS: Piece[][] = [
  [at(["HL..", "LB..", ".L..", ".LB.", ".LB.", ".LB.", "..LB"], 0, -2), at([".S", "BS", "S.", "BS", "BS", "BS", "S."], 8, -2)],
  [at(["HLLLLLLB", "LBBBBBSS"], 1, 7)],
  [at(["HLLB", "BBSS"], 8, 6), at(["HL", "LB", "LB", "LB", "LB", "BS"], 0, 6)],
  [at(["HL", "LB", "LB", "LB", "LB", "BS"], 0, 6), at(["BS", "BS", "SX", "BS", "BS", "SD"], 8, 6)],
  // A ring-thrower winding up: one arm hanging, the other raised over its head with the ring.
  [at(["HL", "LB", "LB", "LB", "LB", "LB"], 0, 5), at(["HL", "LB", "LB", "LB", "BS", "BS"], 7, -1)]
];
/** Its legs walking: never together (stone walks stiffly), the near leg moved by the stride, the far the other way. */
const STRIDE = [1, 2, -1, -2];
const LICHEN = mix(V.granite, "#8f9a3a", 0.45);
/**
 * A woken figure's glam (order 27): shades, the arm in the level's second neon, the lens dark, the glint its open eye. A
 * ring-thrower's own (order 49): a feather boa, lime with magenta feathers (Loki's two), round its neck, one end down its front.
 */
const GLAM_INK = { N: FOE_INK.N, n: FOE_INK.n, l: ENEMY.line, e: ENEMY.eye, K: ENEMY.lime, M: ENEMY.magenta };
/**
 * The ring-throwers' boa (order 49): the granite figures that throw are the park's own sculpture woken, and their glammed and
 * natural selves differed in colour alone. Lime round the neck and across the shoulders, an end hanging down its back and the
 * other down its front, ragged as feathers are, a magenta feather at each end and at its throat.
 */
const BOA = [".KM...K...", "KKKKKKKK..", "KM....KK..", "K.....KM..", "M......K..", ".......M.."];
/** Winding up, it flings the boa's front end up along its throwing arm: the change of outline that is its tell grows with it. */
const BOA_FLUNG = [".........KM", ".........K.", ".........K.", ".........M.", ".KM...K....", "KKKKKKKK...", "KM.........", "K..........", "M.........."];
const MATERIAL = {
  granite: { H: mix(V.graniteLight, WHITE, 0.3), L: V.graniteLight, B: V.granite, S: V.graniteShade, D: V.graniteDark, X: LICHEN, E: V.graniteDark },
  bronze: { H: mix(V.bronzeLight, WHITE, 0.25), L: V.bronzeLight, B: V.bronze, S: V.bronzeDark, D: mix(V.bronzeDark, INK, 0.3), X: V.patina, E: mix(V.bronzeDark, INK, 0.3) },
  wokenGranite: { H: ENEMY.plumLight, L: ENEMY.plumLight, B: ENEMY.plum, S: ENEMY.plumDark, D: ENEMY.line, X: ENEMY.poison, E: ENEMY.eye, ...GLAM_INK },
  wokenBronze: { H: ENEMY.orangeLight, L: ENEMY.orangeLight, B: ENEMY.orange, S: ENEMY.plumDark, D: ENEMY.line, X: ENEMY.poison, E: ENEMY.eye, ...GLAM_INK }
};
type Material = keyof typeof MATERIAL;
/** A figure's frame: its material, its pose, its stride (0 standing), how far it leans forward, a breath down; a ring-thrower's boa. */
function figureFrame(m: Material, pose: number, stride: number, lean = 0, dy = 0, boa = false): Frame {
  const legs = stride === 0 ? [at(FIG_LEG.near, 2, 11), at(FIG_LEG.far, 6, 11)] : [at(FIG_LEG.far, 6 - stride, 11), at(FIG_LEG.near, 2 + stride, 11)];
  const glammed = m === "wokenGranite" || m === "wokenBronze" ? [mark(["nlle"], 2 + lean, 2 + dy), ...(boa ? [pose === 4 ? mark(BOA_FLUNG, lean, dy) : mark(BOA, lean, 4 + dy)] : [])] : [];
  return frame(`${m} figure, pose ${pose}${stride ? `, striding ${stride}` : ""}${dy ? ", breathing" : ""}`, MATERIAL[m], ...legs, at(FIG_BODY, lean, 5 + dy), ...FIG_ARMS[pose].map(([rows, x = 0, y = 0]) => at(rows, x + lean, y + dy)), at(FIG_HEAD, lean, dy), ...glammed);
}
/** Every figure the statues and ring-throwers show, made once: by material, pose, and stride (standing, or each step of four). */
const FIGURES = new Map<string, Frame>();
const figureOf = (m: Material, pose: number, stride: number, lean = 0, dy = 0, boa = false) => {
  const k = `${m} ${pose} ${stride} ${lean} ${dy} ${boa}`;
  let f = FIGURES.get(k);
  if (!f) FIGURES.set(k, (f = figureFrame(m, pose, stride, lean, dy, boa)));
  return f;
};

/**
 * A statue on the path. Watched, it is stone in its own tones, outlined in the calm pale (order 22; the page outlines it
 * so while it is calm). Walking, it is in the enemy's colours with its eyes open and dust at its feet, outlined in the
 * warning red: the change of outline is its tell. Its box is the one it had (its head is a step he stands on).
 */
function statueArt(e: Enemy, v: View) {
  const x = Math.round(e.x - 5);
  const y = Math.round(e.y);
  const bronze = e.def.look === "bronze";
  const pose = e.def.c % 4;
  if (e.calm) return glam.mode === "marks" ? undefined : paint(figureOf(bronze ? "bronze" : "granite", pose, 0), x, y - 16, e.dir, 10);
  // Walking: four frames by the distance it covers (one, with reduced motion), leaning a pixel into the stride; as the glamour stands.
  const k = view.reduced ? 0 : ((Math.floor((e.dir > 0 ? e.x : -e.x) / 3) % 4) + 4) % 4;
  const f = glamFrame(figureOf(bronze ? "wokenBronze" : "wokenGranite", pose, STRIDE[k], 1));
  if (f) paint(f, x, y - 16, e.dir, 10);
  if (!view.reduced) plain(() => R(x + (Math.floor(v.t / 4) % 2 ? 1 : 7), y - 1, 2, 1, V.gravelDark));
}

// Order 143: the ring-throwers have seen him (order 132). When its ring is gone one looks after him; then it finds the next, and before it throws it has a
// good look at him through it. The ring over its head is the wind-up's alone: this one is held to its eye.
const STONE_HEAD: Record<string, readonly string[]> = {
  level: ["...HLLB", "..HLBBBS", "..LBBeel", "..LBBeeS", "...LBBS", "....LS"],
  up: ["..HLLB", "..HLBBeel", "..LBBBeeS", "..LBBBBS", "...LBBS", "....LS"],
  down: ["", "...HLLB", "..HLBBBS", "..LBBeeS", "...LSeel"],
  under: ["", "....HLLB", "...HLBBBS", "...LBBeeS", "....LSeel"],
  back: ["...HLLB", "..HLLBBS", "..leeBBS", "..LeeBBS", "...LBBS", "....LS"],
  backUp: ["....HLLB", "..leeLBBS", "..LeeBBBS", "...LBBBBS", "...LBBS", "....LS"],
  backDown: ["", "...HLLB", "..HLLBBS", "..LeeBBS", "..leeBS"],
  wide: ["...HLLB", "..HLBBBS", "..LBeeee", "..LBelel", "...LBBS", "....LS"],
  shut: ["", "...HLLB", "..HLBBBS", "..LBlBlS", "...LBBS", "....LS"],
  smug: ["...HLLB", "..HLBBBS", "..LBlBlS", "..LBBBBS", "...Lllll", "....LS"]
};
const EYE_RING = [".XXXX.", "X....X", "X....X", "X....X", "X....X", ".XXXX."];
type StoneArms = "hang" | "ring" | "through it";
/** Its near arm hangs in all of them; the far one hangs, holds the next ring by its hip, or holds it to its eye. */
const STONE_ARMS: Record<StoneArms, Piece[]> = {
  hang: [at(["HL", "LB", "LB", "LB", "LB", "BS"], 0, 6), at(["BS", "BS", "SX", "BS", "BS", "SD"], 8, 6)],
  ring: [at(["HL", "LB", "LB", "LB", "LB", "BS"], 0, 6), at(["BS", "BS", "BS"], 8, 6), part([".XXX", "X..X", "X..X", ".XX"], 6, 9)],
  "through it": [at(["HL", "LB", "LB", "LB", "LB", "BS"], 0, 6), part(["BS", "BS"], 8, 6), part(EYE_RING, 4, 0)]
};
const stoneSeen = (arms: StoneArms, head: string): Piece[] => {
  // (The boa's feather at its throat gives way to eyes that look down, and the ring is held over it.)
  const boa = mark(/own|under/.test(head) || arms === "through it" ? [".KM.......", ...BOA.slice(1)] : BOA, 0, 4);
  return [at(FIG_BODY, 0, 5), part(STONE_HEAD[head], 0, 0), ...STONE_ARMS[arms], boa, ...(arms === "through it" ? [mark(EYE_RING.map((r) => r.replaceAll("X", "K")), 4, 0)] : [])];
};
const ringerPoses = (arms: StoneArms): Poses => ({
  legs: () => [at(FIG_LEG.near, 2, 11), at(FIG_LEG.far, 6, 11)],
  ...(Object.fromEntries((["level", "up", "down", "under", "back", "backUp", "backDown"] as const).map((h) => [h, stoneSeen(arms, h)])) as unknown as Pick<Poses, "level">),
  start: [stoneSeen("hang", "wide"), stoneSeen("hang", "level")],
  flinch: [stoneSeen("hang", "shut"), stoneSeen("hang", "level")],
  pleased: [stoneSeen("hang", "smug"), stoneSeen("hang", "shut")]
});
const RINGER_SEES = { hang: ringerPoses("hang"), ring: ringerPoses("ring") };
/** Looking at him through the ring: level, and down at the path, where he mostly is. */
const THROUGH = Object.fromEntries((["level", "down"] as const).map((h) => [h, frame(`ringer looks through it, ${h}`, MATERIAL.wokenGranite, at(FIG_LEG.near, 2, 11), at(FIG_LEG.far, 6, 11), ...stoneSeen("through it", "level").map((q, i): Piece => (i === 1 && h === "down" ? part(["...HLLB", "..HLBBBS", "..LBBeeS", "..LBBell", "...LBBS", "....LS"], 0, 0) : q)))])) as Record<"level" | "down", Frame>;
/** What it does with its seventy free steps: how many have gone when it has the next ring by its hip, and when it lifts it to its eye. */
export const RINGS = { looks: 24, finds: 40 };
const RINGER: Looks = { w: 10, h: 16, idle: [figureOf("wokenGranite", 3, 0, 0, 0, true), figureOf("wokenGranite", 3, 0, 0, 1, true)], move: [figureOf("wokenGranite", 3, 0, 0, 0, true)], windup: figureOf("wokenGranite", 4, 0, 0, 0, true), ink: MATERIAL.wokenGranite, seen: RINGER_SEES.hang };
seeing({ ringer: RINGER, "ringer, the next in its hand": { ...RINGER, seen: RINGER_SEES.ring } });
export function ringerFrameAt(e: Enemy, t: number): Frame {
  const own = foeFrame(e, t, RINGER);
  const n = noticeOf(e, t);
  if (own === RINGER.windup || !e.alive || n?.show !== "look") return own;
  const gone = (e.def.period ?? 130) - untilThrow(e, t);
  if (gone < RINGS.looks) return own;
  // (One who is past it, it follows with its head: a ring to its eye would be looking the other way.)
  if (gone < RINGS.finds || n.back) return seenFrame(e, t, RINGER_SEES.ring, MATERIAL.wokenGranite, "ringer, the next in its hand") ?? own;
  return THROUGH[n.way === "down" || n.way === "under" ? "down" : "level"];
}

/** A ring, 6 x 6, in the poison green, lit at its top left: seen flat, and turning edge on (its two frames in flight). */
const RING = [make("ring", at([".GGg..", "Gg..gg", "G....g", "g....l", "gg..ll", "..gll."])), make("ring, turning", at(["......", ".GGgg.", "Gg..gl", ".ggll.", "......", "......"]))];
function ring(x: number, y: number, k = 0) {
  paint(RING[k], x, y, 1, 6);
}

/**
 * A ring-thrower: a woken granite figure (its arms hanging) on its pedestal (the pedestal is stone, not outlined),
 * breathing between throws; winding up, its arm goes up with the ring over its head (order 19: a change of outline).
 */
function ringer(e: Enemy, t: number) {
  const x = Math.round(e.x - 5);
  const y = Math.round(e.y);
  // The pedestal, down to the plateau behind the path.
  plain(() => {
    R(x - 1, y, 12, FLOOR - 8 * TILE - y, V.graniteShade);
    R(x - 1, y, 1, FLOOR - 8 * TILE - y, V.graniteLight);
    for (let yy = y + 8; yy < FLOOR - 8 * TILE; yy += 12) R(x - 1, yy, 12, 1, V.graniteDark);
    R(x - 2, y - 2, 14, 2, V.graniteShade);
  });
  const up = windingUp(e, t);
  const f = glamFrame(ringerFrameAt(e, t));
  if (f) paint(f, x, y - 18, e.dir, 10);
  if (up) ring(e.dir > 0 ? x + 5 : x - 1, y - 24);
}

/** What his band stands on (order 139, `vigelandsparkenHis.ts`): the fountain's giants, the wheel, and when the Angry Boy comes down. */
const HIS_PLACES: Places = {
  floor: FLOOR,
  // He lands thirty steps after he leaps, and stamps through the last second of his beat.
  stamps: (t) => {
    const k = ((t % BOY.period) + BOY.period) % BOY.period;
    const air = Math.round(2 * Math.sqrt((2 * 18) / 0.16));
    return (k >= air && k < air + 8) || (k >= BOY.period - 60 && k % 20 < 5);
  },
  giants: 90 * TILE + 11,
  giant(x, pose, face) {
    giant(x, FLOOR - 72, pose, face);
    const lean = [0, 1, -1][pose];
    return { x: x + (face > 0 ? 10 + lean : 9 - lean), y: FLOOR - 72 + 18 + [2, 0, 3][pose] };
  },
  wheelBox: WHEEL_BOX,
  wheelPix() {
    const c = new Array<string | null>(WHEEL_BOX * WHEEL_BOX).fill(null);
    wheelPiece({ w: WHEEL_BOX, h: WHEEL_BOX, c, from: 0, to: WHEEL_BOX });
    return { w: WHEEL_BOX, h: WHEEL_BOX, c };
  },
  wheel: [240 * TILE + 8, FLOOR - 4 * TILE - 2]
};

const LIMBS: LedgeLook = { body: V.granite, top: V.graniteLight, edge: V.graniteShade, joint: V.graniteShade };
const BOWL: LedgeLook = { body: V.granite, top: V.graniteLight, edge: V.graniteDark, joint: V.graniteShade };

/** Its own sky (order 82, `docs/games/COLOUR.md`): a soft warm summer afternoon in the park: a soft blue going to a peach haze, many soft clouds. */
const LOOKS: LevelDef["looks"] = { day: { top: "#7cabd9", band: ["#c5d8e4", 0.55], low: "#f4e4cf", sun: { x: 0.78, up: 72, colour: "#fff0c8" }, clouds: { kind: "puffs", n: 5, lit: "#fdf7ef", shade: "#e0d6d6", seed: 17 } } };

// Its light (order 124, ADR 0102): the afternoon sun low over the crowns, a little to the right. Shafts come down between the limes, their
// leaves' shade lies moving on the gravel, the gate and the lamps are laid long over the path toward him, and every crown, pillar and
// granite figure has a warm edge on its right and a cool side on its left.
const SUN = "#fff1c2";
const SHADE = "#2b2a62";
const LONG = { colour: SHADE, a: 0.5, gone: 0.6, deep: 16, long: 0.42, lean: -1.25 };
/** The sun through the limes: as tall as the rows' highest crown. */
const PARK_SUN: Shafts = { key: "park", colour: SUN, most: 0.8, lean: 0.62, h: 84, n: 11, span: 420, wide: [3, 13], from: [0.03, 0.4], to: [1.2, 1.7], seed: 12 };
const FALLS: LevelDef["falls"] = {
  day: {
    edges: {
      sky: { side: 1, top: true, lit: rgba("#fffaf0", 0.6), soft: [rgba("#fff0c8", 0.3), 5], shade: [[rgba("#8f93c4", 0.16), 8], [rgba("#8489c0", 0.18), 3]] },
      far: { side: 1, top: true, lit: rgba("#fff3c0", 0.7), soft: [rgba("#ffeeb0", 0.34), 5], shade: [[rgba("#2f5260", 0.3), 14], [rgba("#2b4562", 0.26), 6]] },
      mid: { side: 1, top: true, lit: rgba("#fff6cf", 0.7), soft: [rgba("#ffefb8", 0.26), 4], shade: [[rgba("#33486a", 0.22), 9], [rgba("#2f3c66", 0.22), 4]] },
      between: { side: 1, top: true, lit: rgba("#fff6cf", 0.8), soft: [rgba("#ffefb8", 0.24), 3], shade: [[rgba("#2f3c66", 0.26), 7], [rgba("#2b2a62", 0.24), 3]] },
      back: { side: 1, top: true, lit: rgba("#fff6d6", 0.75), soft: [rgba("#fff0c0", 0.22), 3], shade: [[rgba("#3a3f74", 0.2), 6], [rgba("#2f3066", 0.24), 3]] }
    },
    him: { colour: "#fff2c4", shade: SHADE, side: 1, at: () => 0.25 },
    most: {
      air: [["#fff6ce", 0.89], ["#1f5648", 0.42], ["#ffe9b4", 0.18]],
      wall: [["#fff8de", 0.55], ["#fff1c2", 0.3]],
      ground: [["#2b2a62", 0.5], ["#fff8de", 0.5, { not: ["#79a85a"] }], ["#fff1c2", 0.44]]
    },
    air(l) {
      sun(l, { x: 0.78, up: 72, tall: 88, r: 6, colour: "#fff0c8", glow: stepsOf("#ffeec4", 6, 0.6, 0.07), wide: 92 });
      const g = l.stage.depth(0.8);
      const foot = farRow(FLOOR, 0.8);
      // Under the crowns it is cool and green: the farther rows of trees go down in it, so what comes through between them is light.
      for (const f of [0.2, 0.4]) if (!l.keep?.has(f)) over(l.stage.depth(f), rgba("#1f5648", f < 0.3 ? 0.2 : 0.42), foot - 96, foot);
      // The open gravel behind the trees: the sun lies on it in leaning fields between the crowns' shade.
      across(l.stage.g, fields("park", 384, 46, [rgba("#7f86b8", 0.3), rgba("#6d78b0", 0.52)], 0.62, 7, 0.62, 31), -layerOrigin(0.3), foot - 38);
      lay(g, wash("park", "#ffe9b4", 0.18, 0.78, 190), 0, foot - 190, 1, false);
      // It comes in at the crowns' gaps: over them only on the limes themselves, each begun at its own height, and whole between the trunks.
      // Nothing of it stands in the open sky.
      const x = -layerOrigin(0.9) + (l.lively ? Math.sin(l.t * 0.004) * 3 : 0);
      const under = (c: CanvasRenderingContext2D, y0: number, y1: number, draw: () => void) => {
        c.save();
        c.beginPath();
        c.rect(0, y0, view.w, y1 - y0);
        c.clip();
        draw();
        c.restore();
      };
      if (!l.keep?.has(0.4)) under(l.stage.depth(0.4), foot - PARK_SUN.h, foot - 34, () => across(l.stage.depth(0.4), shafts(PARK_SUN), x, foot - PARK_SUN.h, 1, true));
      under(g, foot - 34, foot, () => stand(g, PARK_SUN, x, foot));
      if (l.lively) motes(g, l.t, 26, [255, 246, 206], 0.95, foot - 130, foot - 6, 0.9, (x, y) => wave((x + 0.62 * y + view.camX) / 26, 9), 6);
    },
    wall(l, g) {
      // On the pond under the bridge the sun's road, and its light thrown up on the granite.
      cast(l, g, LONG);
      const x = view.w * 0.78;
      const y = FLOOR + 6 - view.camY;
      if (55 * TILE < view.camX + view.w && 105 * TILE > view.camX) {
        g.save();
        g.beginPath();
        g.rect(54 * TILE - view.camX, y, 51 * TILE, 80);
        g.clip();
        road(g, l.t, x, y + 10, y + 78, [14, 40], [rgba(SUN, 0.3), rgba("#fff8de", 0.55), rgba("#fffcee", 0.85)], 6, 2);
        g.restore();
      }
    },
    ground(l, g) {
      const seen = tops(l.map);
      foot(g, "park", seen, SHADE, [[13, 0.14], [24, 0.24], [44, 0.34], [70, 0.44]], 160, FLOOR);
      const lawns = tops(l.map, "#");
      const sway = l.lively ? Math.round(Math.sin(l.t * 0.012) * 1.4) : 0;
      const shadeSheet = leaves("limes", 256, 13, [rgba(SHADE, 0.26), rgba(SHADE, 0.4)], 21);
      const spots = dapple("limes", 256, 13, stepsOf(SUN, 3, 0.44), 33, 22);
      for (const s of lawns) {
        const a = s.x0 - view.camX;
        const b = s.x1 - view.camX;
        across(g, shadeSheet, sway - view.camX, s.y - view.camY, 1, false, Math.max(0, a), Math.min(view.w, b));
        across(g, spots, -sway - view.camX, s.y - view.camY, 1, false, Math.max(0, a), Math.min(view.w, b));
      }
      thrown(g);
      const pond = waters(l.map);
      onlyWater(g, pond, 27, (y) => road(g, l.t, view.w * 0.78, y + 2, y + 44, [12, 34], [rgba(SUN, 0.26), rgba("#fff8de", 0.5), rgba("#fffcee", 0.8)], 6, 2));
    }
  }
};

export const VIGELANDSPARKEN: LevelDef = {
  id: "vigelandsparken",
  closer: { down: [{ x0: 176 * TILE, x1: 183 * TILE, y: 12 * TILE, by: 0, short: 32 }] },
  rune: 11,
  name: "Vigelandsparken",
  short: "Vigeland",
  landmark: { nb: "Skulpturene", en: "The sculptures" },
  place: { nb: "Frognerparken", en: "Frogner Park" },
  sky: "day",
  // Order 86 (#255): its far view takes its own light, the warm gold of the afternoon.
  farLight: { day: "#e9d49c" },
  looks: LOOKS,
  falls: FALLS,
  bed: "park",
  places: [{ kind: "fountain", x: 1544, y: 304 }, { kind: "sparrow", x: 2330, y: 312 }],
  map: MAP,
  legend: { solid: "#G", oneWay: "=-", water: "~" },
  ramps: [],
  carriers: CARRIERS,
  timed: [SLAB, STEP],
  cannons: [],
  enemies: ENEMIES,
  rules: RULES,
  floor: () => (W + 4) * TILE,
  signs: [
    {
      label: { nb: "Vigelandsparken", en: "Vigelandsparken" },
      quiet: true,
      lines: { nb: ["Parken er stille i dag.", "Det er den alltid."], en: ["The park is quiet today.", "It always is."] }
    },
    {
      label: { nb: "Sinnataggen", en: "The Angry Boy" },
      quiet: true,
      lines: { nb: ["Sinnataggen har stampet her siden 1940.", "Broen holder. Stort sett."], en: ["The Angry Boy has stamped here since 1940.", "The bridge holds. Mostly."] }
    },
    {
      label: { nb: "Monolitten", en: "The Monolith" },
      lines: { nb: ["Hundre og tjueen figurer i én stein.", "De klatrer fortsatt."], en: ["A hundred and twenty-one figures in one stone.", "They are still climbing."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  // The raven (order 155): the first flag, where he says nothing; on the last of the bronzes before the broken span, where whoever plays must stand and wait for
  // the slab, with the Angry Boy on the other side; four of the flags; and the top of the Wheel of Life.
  ravens: { quiet: true, perches: [{ flag: 0 }, { x: 864, y: FLOOR - 60, lifts: { flag: 1, by: 9 }, talk: true, far: 50, high: true }, { flag: 2 }, { flag: 4 }, { flag: 5 }, { flag: 8 }, { x: 3848, y: 210 }] },
  art: {
    dressed: (his) => hisVigeland(his, HIS_PLACES),
    hangs: { 0.12: () => -climbed(ROWS * TILE, 9 * TILE) },
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): the park's trees and hedges.
    midground: { kinds: ["tree", "hedge", "tree", "birch", "hedge"], seed: 61 },
    // The near band along the foot of the view (order 81, `alive/band.ts`): the park's grass, railings and benches.
    band: { kinds: ["grass", "railing", "bench", "grass"], seed: 32 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the park's lamps, trees and railings.
    between: { kinds: ["lamp", "trunk", "trunk", "railing", "lamp"], seed: 82, near: { kinds: ["lamp", "trunk"] } },
    // Order 86 (`alive/air.ts`): pigeons over the park, seeds drifting in the warm afternoon.
    air: { far: ["pigeons"], back: "seeds", near: "seeds", seed: 32, wind: 0.15 },
    far: () => {
      // From the plateau and the Monolith's figures the far layer rises with the view (order 43, `climbed`): the ridge stays on
      // the horizon over the park's crowns, which do not rise.
      const lift = climbed(ROWS * TILE, 9 * TILE);
      ridgeHills(lift);
      farTown(lift);
    },
    mid: () => parkTrees(0.2, FLOOR - 14, 90, 0.35),
    near: () => parkTrees(0.4, FLOOR - 4, 70, 0.12),
    back(v) {
      heLooks(v);
      gate(v);
      bridge();
      fountain();
      roseGarden();
      drawAnswers(ANSWERS, v, "back");
      monolith();
      plateau();
      wheel(v.t);
      step(v.t);
    },
    front(v) {
      slab(v.t);
      // After dark the bridge's lamps light the deck under them (order 32, ADR 0054).
      for (const x of BRIDGE_LAMPS) pool(x + 1, FLOOR);
    },
    edge: ["#fbf4dc", "#2a2a22"],
    ground: (c) => (c < 35 || (c > 82 && c < 89) || c > 103 ? { top: V.gravel, dot: V.gravelDark, fill: mix(P.earth, INK, 0.35) } : { top: V.graniteLight, dot: V.graniteShade, fill: V.graniteShade }),
    // On an upright screen (order 45): a summer day over Frogner: high streaks, a plane's trail, small clouds far off, the air
    // thick toward the horizon, a few birds; under the park the trees' roots, stones, the fountain's old pipe, darkening.
    // Order 58: fair-weather clouds high over him, nearer than the far ones (`near`, `alive/upright.ts`).
    sky: (v, top) => skyBand(v, { streaks: 3, far: 4, trail: true, birds: "few", haze: 100, near: 3, seed: 5, looks: LOOKS, cirrus: 2, low: 2, horizon: ROWS * TILE - 4 * TILE - 34 }, top),
    under: (_v, m) => underBand(m, { letters: "#", from: 2, over: 110, dark: "#1a1510", most: 0.85, deep: { "#": [SOILS[3].ramp[0]] }, pipe: { depth: 3, tones: [mix(P.ironDark, P.earth, 0.3), mix(P.iron, P.earth, 0.2), P.ironDark] }, things: inTheGround({ stone: mix(STONE.base, P.earth, 0.3), root: mix(P.woodDark, INK, 0.25), every: 64 }) }),
    tile(t, c, r, x, y, map) {
      if (t === "#" && !map.isWater(c, r - 1) && !map.isWater(c, r - 2)) lawn(c, r, x, y, map);
      else if (t === "G") granite(c, r, x, y, map);
      else return false;
      return true;
    },
    ledges: { "=": LIMBS, "-": BOWL },
    carrier: (_i, at, v) => jetArt(at, v.t),
    timed: () => undefined,
    enemy(e, v) {
      if (!e.alive) return false;
      if (isStatue(e)) statueArt(e, v);
      else if (e.def.look === "boy") angryBoy(e, v.t);
      else if (e.def.look === "ringer") ringer(e, v.t);
      else return drawLook(e, v.t);
      return true;
    },
    shot: (s: Shot) => {
      ring(Math.round(s.x - 3), Math.round(s.y - 3), view.reduced ? 0 : Math.floor((s.x + s.y) / 6) & 1);
      return true;
    }
  }
};

