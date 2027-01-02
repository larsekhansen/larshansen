import { box, column, layerWorldX, lit } from "@larshansen/pixelkit/backdrop";
import { carrierShown, orbitAngle, type CarrierDef, type Orbit, type Path } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import { stamp } from "@larshansen/pixelkit/kept";
import { R, layerOrigin, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { ENEMY, FACADE, FIRE, GLASS, INK, LAND, LAMP, METAL, PAINT, PALETTE, PLANTS, RIVER, ROOF, STONE, WHITE } from "@larshansen/pixelkit/palette";
import { STOVE_SMOKE, smoke } from "@larshansen/pixelkit/props";
import { rampHeight, type Ramp, type TileMap } from "@larshansen/pixelkit/tilemap";
import type { Zone } from "@larshansen/pixelkit/zone";
import { keepBoxes, leap, type Enemy, type EnemyDef } from "../game/enemies";
import { drawGulls } from "../render/backdrop";
import { tbaneDoor } from "../render/furniture";
import { drawLook } from "../render/looks";
import { glowing, plain } from "../render/sprite";
import { across, bow, cast, dapple, foot, lay, motes, onlyWater, over, rake, rgba, ripples, road, shafts, stand, stepsOf, sun, sunken, thrown, tops, wash, waters, wave, within, type Box, type Shafts } from "../alive/falling";
import { mapBuilder } from "./build";
// What he may play with on the way (order 134): registers itself.
import "./akerselvaChimes";
import { hisAkerselva } from "./akerselvaHis";
import type { LevelDef, View } from "./types";
import { spedX } from "../alive/depth";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { inTheGround, skyBand, underBand } from "../alive/upright";
import { NEON_B, glam } from "../alive/glamour";
import { EDGE, edgesAt, hash, tile as textured, type Grain } from "../alive/ground";
import { PIGEON, answers, drawAnswers, flock, plant, tufts } from "../alive/answers";
import { CONCRETE, WOOD, dot, painted, prop, tone, type Grid, type Stuff } from "../alive/props";
import { ashlar, brickwork, chimneyStack, pen, sash, voussoirs, woodenHouse, type Sash } from "../alive/building";
import { crown } from "../alive/crown";
import { ALDER, BIRCH_LEAF } from "../alive/craft";
import { quiet } from "../alive/ramp";

// Level 6, rune A: Akerselva. A summer's day, down the river from Nydalen to Vaterland, the only
// level that goes downhill all the way: three terraces, each a stretch of river with a fall at its
// end. Logs drift downstream and come round again; the falls push down into the water; the water
// wheel at Hjula takes him on at the bottom and off at the top; the ski pole's dash goes straight
// through a curtain of falling water. Runesmia, the smithy by the falls, is the door to the QR
// maker. Aamodt bru carries its sign about marching in step. Rune A on the far bank at Vaterland.
// New: zones (the falls), carriers on an orbit (the wheel), and the salmon, the first jumper.
//
//   #  earth and grass   K  rock   =  stone and plank ledges   -  the bridge decks   _  a grate
//   ~  the river   b  a bench   $  skilling   &  brown cheese   t  T-banen   q  Runesmia
//
// Sections: Nydalen (teach: the salmon, a fall over dry ground, the dash over a dry mill race, the
// first logs), Bjølsen (practise: logs between rocks, the first fall over its pool), Hjula (the
// wheel, the picture, the middle flag) and the curtain (twist: the dash through the falls, a cave
// behind them), and Vaterland (set piece: Aamodt bru, the last fall onto the logs, the last pool,
// the rune).

const COLS = 250;
const ROWS = 34;
/** The three terraces' ground, and the last pool's water line. */
export const T1 = 12;
export const T2 = 19;
export const T3 = 26;
export const POOL = 30;
const b = mapBuilder(COLS, ROWS);

// --- Nydalen ------------------------------------------------------------------------------------------
b.ground(0, 88, T1);
// The salmon's pool under the footbridge.
b.fill(13, 16, T1, T1 + 1, "~");
/** The footbridge over it, an arch on stilts. */
export const FOOTBRIDGE: Ramp = { points: [[12 * TILE, T1 * TILE], [14 * TILE, T1 * TILE - 24], [16 * TILE, T1 * TILE - 24], [18 * TILE, T1 * TILE]] };
// The dam's ledge, beside its spout, with a bench a little off the path.
b.run(22, 26, 10, "=");
// The dry mill race: five tiles across, two deep, a step out at the far end.
b.fill(35, 39, T1, T1 + 1, ".");
b.fill(40, 40, T1, T1, ".");

// --- Bjølsen: the river between rocks, logs on it ------------------------------------------------------
b.fill(61, 79, T1, T1 + 2, "~");
b.fill(66, 67, T1 - 1, T1 + 2, "K");
b.fill(74, 74, T1 - 1, T1 + 2, "K");
// The first fall, over the end of the terrace, into its pool; a rock to land on past it.
b.fill(89, 91, T1, ROWS - 1, ".");
b.fill(89, 91, T2, T2 + 2, "~");
b.ground(89, 91, T2 + 3);
b.ground(92, 93, 16, "K");

// --- Hjula: the wheel, the bridge over the tailrace, Runesmia ------------------------------------------
b.ground(94, 114, T2);
b.fill(115, 121, T2, T2 + 3, "~");
b.ground(115, 121, T2 + 4);
b.run(115, 121, 12, "-");
b.ground(122, 128, 12, "K");
b.ground(129, 141, T2);
// The mill's roof, reached by jumping off the wheel as a bucket starts down: a nook of skilling.
b.run(100, 106, 13, "^");

// --- The curtain: a gap with a fall through it, a cave behind ------------------------------------------
b.ground(142, 145, T3 + 3);
b.fill(142, 145, T3, T3 + 2, "~");
// The cave behind the falls: in through a grate in the path, out by a step; its floor runs under the curtain.
b.fill(137, 141, T2 + 1, T2 + 3, ".");
b.run(137, 138, T2, "_");
b.run(137, 138, T2 + 2, "=");
b.fill(142, 143, T2 + 4, ROWS - 1, "K");
b.ground(146, 152, T2);
b.ground(153, 154, T2 + 2, "K");
b.ground(155, 156, T2 + 4, "K");

// --- Vaterland: Aamodt bru, the last fall, the last pool ---------------------------------------------
b.ground(157, 171, T3);
b.fill(172, 186, T3 + 1, T3 + 3, "~");
b.ground(172, 186, T3 + 4);
b.run(172, 186, T3, "-");
b.ground(187, 193, T3);
b.fill(194, 238, POOL, POOL + 2, "~");
b.ground(194, 238, POOL + 3);
b.fill(204, 204, POOL - 1, POOL + 2, "K");
b.fill(214, 215, POOL - 2, POOL + 2, "K");
b.fill(226, 226, POOL - 1, POOL + 2, "K");
b.fill(232, 232, POOL - 1, POOL + 2, "K");
b.ground(239, COLS - 1, POOL - 1);
// The far bank rises to the stone with the rune.
b.ground(242, 243, POOL - 2, "K");
b.ground(244, 246, POOL - 4, "K");
b.ground(247, COLS - 1, POOL - 3);

// Marks: the start, the doors, signs, flags, benches, the rune, the bracteate, the cheese.
b.put(2, T1 - 1, "t").put(4, T1 - 1, "S").put(7, T1 - 1, "i");
b.put(24, 9, "b").put(32, T1 - 1, "i").put(58, T1 - 1, "f").put(86, T1 - 1, "f");
b.put(104, T2 - 1, "b").put(127, 11, "q").put(133, T2 - 1, "f").put(160, T3 - 1, "f");
b.put(108, T2 - 1, "i").put(169, T3 - 1, "i").put(189, T3 - 1, "f");
b.put(215, POOL - 3, "f").put(245, POOL - 6, "r").put(140, T2 + 3, "&").put(103, 7, "o");

// Skilling: the line over the footbridge, the dam's ledge and its spout, the dash over the race,
// up by the wasp, along the logs and rocks, over the first fall, the mill roof's nook, up the wheel,
// the bridge, the cave behind the curtain and the dash through it, Aamodt bru, the last pool.
const COINS: [number, number][] = [
  [9, 11], [10, 11],
  [14, 9], [15, 9],
  [22, 9], [26, 9], [27, 10], [28, 10],
  [36, 9], [37, 9], [38, 9],
  [46, 8], [47, 8], [48, 8], [49, 8],
  [62, 11], [64, 11], [66, 10], [67, 10],
  [70, 11], [72, 11], [74, 10], [77, 11],
  [83, 11], [84, 11],
  [90, 9], [92, 13],
  [101, 12], [102, 12], [104, 12], [105, 12],
  [114, 15], [115, 13],
  [117, 11], [119, 11],
  [139, 22], [141, 22],
  [144, 16], [145, 16],
  [153, 20], [155, 22],
  [174, 25], [176, 25], [182, 25], [184, 25],
  [198, 29], [208, 29], [210, 29],
  [221, 28], [222, 27], [223, 27], [224, 28],
  [229, 29], [235, 29],
  [240, 28], [244, 25], [246, 25]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

// --- Things that move ----------------------------------------------------------------------------------

/** Logs float with this much of them over the water. */
const FLOAT = 3;
const LOG_W = 2 * TILE;
const LOG_SPEED = 0.45;
/** Steps a log lies against the rock at the end of its stretch before it goes under: room for a late jump. */
const LOG_HOLD = 60;
/**
 * Logs on a stretch of river from column c0 to c1 (the log's left end, first to last), on water whose
 * top is at row `r`: each comes up out of the water, drifts downstream, lies a moment against the rock
 * at the end, sinks, and comes round again.
 */
function logs(c0: number, c1: number, r: number, n: number, wait: number, phase = 0): Path[] {
  const y = r * TILE - FLOAT;
  const one: Path = {
    kind: "path",
    points: [
      { x: c0 * TILE, y: y + 8 },
      { x: c0 * TILE, y },
      { x: c1 * TILE, y },
      { x: c1 * TILE, y: y + 10 }
    ],
    w: LOG_W,
    speed: LOG_SPEED,
    wait,
    stops: [{ at: 2, steps: LOG_HOLD }]
  };
  const period = logPeriod(c0, c1, wait);
  return Array.from({ length: n }, (_, i) => ({ ...one, offset: Math.round(((i + phase) * period) / n) }));
}

/** Steps in one round of a stretch's logs, for the salmon that leap on the same beat. */
const logPeriod = (c0: number, c1: number, wait: number) => Math.ceil((8 + (c1 - c0) * TILE + 10) / LOG_SPEED) + LOG_HOLD + wait;
export const LOG_PERIOD = { bjolsen: [logPeriod(61, 64, 40), logPeriod(68, 72, 40), logPeriod(75, 78, 40)], pool: [logPeriod(196, 202, 30), logPeriod(205, 212, 30), logPeriod(216, 220, 30), logPeriod(227, 230, 30), logPeriod(233, 237, 30)] };

/** The three stretches at Bjølsen. */
export const LOGS_BJOLSEN = [...logs(61, 64, T1, 2, 40), ...logs(68, 72, T1, 2, 40, 0.5), ...logs(75, 78, T1, 2, 40, 0.25)];
/** The last pool: under the third fall, then between the rocks. The third stretch ends short: the dash takes him on. */
export const LOGS_POOL = [...logs(196, 202, POOL, 2, 30), ...logs(205, 212, POOL, 2, 30, 0.5), ...logs(216, 220, POOL, 2, 30, 0.25), ...logs(227, 230, POOL, 2, 30), ...logs(233, 237, POOL, 2, 30, 0.5)];

/** The water wheel at Hjula: six buckets on a ring, turning against the clock (the river drives its bottom downstream). */
export const WHEEL = { cx: 112 * TILE, cy: T2 * TILE + 4 - 58, r: 58, period: -480, n: 6 };
export const BUCKETS: Orbit[] = Array.from({ length: WHEEL.n }, (_, i) => ({ kind: "orbit", cx: WHEEL.cx, cy: WHEEL.cy, r: WHEEL.r, w: 2 * TILE, period: WHEEL.period, turn: i / WHEEL.n }));

const CARRIERS: CarrierDef[] = [...LOGS_BJOLSEN, ...BUCKETS, ...LOGS_POOL];
export const FIRST_BUCKET = LOGS_BJOLSEN.length;
export const FIRST_POOL_LOG = FIRST_BUCKET + BUCKETS.length;

// --- The falls: zones that push down -------------------------------------------------------------------
const FALL = 0.7;
/** The dam's spout at Nydalen, over dry ground; the three falls; the mill race that falls past the wheel. */
export const SPOUT: Zone = { x: 27 * TILE, y: 7 * TILE, w: 2 * TILE, h: (T1 - 7) * TILE, push: { x: 0, y: FALL } };
export const FALL1: Zone = { x: 89 * TILE, y: T1 * TILE, w: 2 * TILE, h: (T2 - T1) * TILE, push: { x: 0, y: FALL } };
export const CURTAIN: Zone = { x: 143 * TILE, y: 13 * TILE, w: TILE, h: (T3 - 13) * TILE, push: { x: 0, y: FALL } };
export const FALL3: Zone = { x: 194 * TILE, y: T3 * TILE, w: 2 * TILE, h: (POOL - T3) * TILE, push: { x: 0, y: FALL } };
const ZONES = [SPOUT, FALL1, CURTAIN, FALL3];

/**
 * The salmon (the first jumper) leaps alone under the footbridge first, where it cannot reach him;
 * then among the logs, on the logs' own beat, so one log of each pair passes it while it is under.
 * Ducks and rats on the banks, wasps over them, a disposable grill left on the grass, a gull that
 * throws chips, a hedgehog by the path, a gull over the last pool.
 */
export const ENEMIES: EnemyDef[] = [
  { kind: "jumper", look: "salmon", c: 14, r: T1 + 1, rise: 40, period: 200 },
  { kind: "walker", look: "duck", c: 19, r: T1 - 1, range: 1 },
  { kind: "walker", look: "rat", c: 45, r: T1 - 1, range: 2 },
  { kind: "flyer", look: "wasp", c: 48, r: 6, range: 3, rise: 6, period: 150 },
  { kind: "spiky", look: "grill", c: 52, r: T1 - 1, speed: 0, w: 12, h: 12 },
  { kind: "jumper", look: "salmon", c: 70, r: T1 + 2, rise: 56, period: LOG_PERIOD.bjolsen[1], offset: 60 },
  { kind: "walker", look: "rat", c: 98, r: T2 - 1, range: 2 },
  { kind: "flyer", look: "wasp", c: 104, r: 14, range: 2, rise: 8, period: 140 },
  { kind: "spiky", look: "hedgehog", c: 151, r: T2 - 1, range: 1 },
  { kind: "walker", look: "rat", c: 183, r: T3 - 1, range: 2 },
  { kind: "jumper", look: "salmon", c: 209, r: POOL + 1, rise: 50, period: LOG_PERIOD.pool[1], offset: 40 },
  { kind: "flyer", look: "gull", c: 222, r: 25, range: 3, rise: 8, period: 160 },
  { kind: "jumper", look: "salmon", c: 229, r: POOL + 1, rise: 46, period: LOG_PERIOD.pool[3], offset: 90 }
];

export const AKERSELVA_RULES = { COLS, ROWS, CARRIERS, ZONES };

// --- The river's own creature: the salmon (drawn here, as no other level has it; the duck, which the lake has too, is in
// `render/looks.ts` since order 25) ---------------------------------------------------------------------------------

/**
 * The salmon, nose up (it turns as it leaps): a plum back lit along its ridge, pink flanks, a white belly shaded under,
 * spots, a pale gill line, the tail fin flicking between two frames on its own clock. 8 x 15.
 */
const SALMON_BODY = ["...pa...", "..mppa..", ".mMppaW.", ".mlepaW.", "mMpppaWw", "mlMppWWw", "mMpppWWw", "mmlpWWww", ".mMpWww.", ".mppWw..", "..mpw...", "..mpp..."];
const SALMON_TAILS = [["...mp...", ".mpp.pm.", "mp....pm"], ["..mp....", ".mp.pm..", "mp...pm."]];
const SALMON = SALMON_TAILS.map((tail) => [...SALMON_BODY, ...tail]);
const SALMON_INK: Record<string, string> = { m: ENEMY.plum, M: ENEMY.plumLight, p: ENEMY.pink, a: ENEMY.pale, W: ENEMY.white, w: ENEMY.whiteShade, l: ENEMY.line, e: ENEMY.eye, n: NEON_B };
/** Under the glamour (order 27): shades across its face, the arm in the level's second neon, the glint on the lens. */
const SALMON_GLAM = SALMON.map((rows) => rows.map((row, r) => (r === 3 ? ".nlleaW." : row)));

/**
 * A salmon leaping: nose up on the way out of the water, nose down on the way back, red, a lighter
 * side, the tail fin spread. `water`: the y of the surface, below which nothing of it shows.
 */
function drawSalmon(e: Enemy, t: number, water = Infinity) {
  const l = leap(e, t);
  const x = Math.round(e.x - 4);
  // Drawn fifteen rows tall, to its box's height (it keeps the box it had before order 18).
  const y = Math.round(e.y) - e.h;
  const rowAt = (r: number) => Math.round((r * e.h) / 15);
  // Before it leaps the water over it swells and breaks (order 38: it was a line of foam blinking on and off, which read as a
  // ring on the water): a hump of paler water ringed with foam, swelling and breaking on its own beat, its crest thrown up in
  // drops every other beat. Drawn plain, as the water's, not the fish's: no outline. With reduced motion (order 39) the water is
  // held broken at its fullest for the whole of the tell, there from its first step to its last and never blinking: the tell is
  // what is seen, not its movement.
  if (l.ripple)
    plain(() => {
      const cx = Math.round(e.x);
      const y = Math.min(water, Math.round(e.y));
      const swell = mix(P.foam, P.water, 0.45);
      if (view.reduced || Math.floor(t / 6) % 2) {
        R(cx - 7, y - 1, 3, 1, P.foam);
        R(cx - 4, y - 1, 8, 1, swell);
        R(cx + 4, y - 1, 3, 1, P.foam);
        R(cx - 3, y - 2, 6, 1, P.foam);
        R(cx - 1, y - 3, 2, 1, swell);
        R(cx - 5, y - 3, 1, 1, P.foam);
        R(cx + 4, y - 3, 1, 1, P.foam);
      } else {
        R(cx - 6, y - 1, 2, 1, P.foam);
        R(cx - 4, y - 1, 8, 1, swell);
        R(cx + 4, y - 1, 2, 1, P.foam);
        R(cx - 2, y - 2, 4, 1, P.foam);
      }
    });
  if (l.up <= 0) return;
  // After dark it glows in its back's plum (order 50): coming up out of the water, its pink flanks first, it glowed in the level's
  // first neon until its back showed.
  glowing(ENEMY.plum);
  // Past the top of its leap it turns over; at the top it lies level a moment, its nose the way it faces (order 23). Stomped, its
  // natural self is drawn nose down (order 77): it goes back into the river head first (it went tail first). `false &&` undoes it.
  const diving = e.beatenAt !== null && glam.mode === "bare";
  const falling = diving || leap(e, t + 1).up < l.up;
  // Its tail flicks on its own clock (reduced motion keeps it: it is how a leap reads); glammed, bare, or its marks alone.
  const k = Math.floor(t / 5) % 2;
  const glammed = SALMON_GLAM[k];
  const bare = SALMON[k];
  const map = glam.mode === "bare" ? bare : glam.mode === "glam" ? glammed : glammed.map((row, r) => [...row].map((ch, c) => (ch === bare[r][c] ? "." : ch)).join(""));
  const colors = SALMON_INK;
  if (!diving && Math.abs(leap(e, t + 3).up - leap(e, t - 3).up) <= 1)
    return map.forEach((row, r) =>
      [...row].forEach((ch, c) => {
        if (ch === ".") return;
        const yy = Math.round(e.y) - e.h + 7 - c;
        if (yy < water) R(Math.round(e.x) + (e.dir > 0 ? 7 - r : r - 7), yy, 1, 1, colors[ch]);
      })
    );
  map.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      if (ch === ".") return;
      const yy = y + rowAt(falling ? 14 - r : r);
      if (yy >= water) return;
      R(x + (e.dir > 0 ? c : 7 - c), yy, 1, 1, colors[ch]);
    })
  );
  // The splash it leaves where it broke the surface (order 38: two squares of foam, which read as rings): the water torn open
  // either side of it in foam that spreads as it rises, and drops thrown up and out, falling back.
  if (water < Infinity && l.up < 14 && !view.reduced)
    plain(() => {
      const cx = Math.round(e.x);
      const k = l.up;
      const out = k >> 2;
      R(cx - 8 - out, water - 1, 4, 1, P.foam);
      R(cx + 4 + out, water - 1, 4, 1, P.foam);
      R(cx - 5 - out, water - 2, 2, 1, mix(P.foam, P.water, 0.45));
      R(cx + 3 + out, water - 2, 2, 1, mix(P.foam, P.water, 0.45));
      // Drops: the two thrown highest a pair of pixels each, so they stand out from the river's own glints.
      for (const [dx, up, size] of [[-6, 1, 1], [6, 1, 1], [-4, 2, 2], [4, 2, 2]]) {
        const dy = 2 + Math.round(up * (k * 0.6 - k * k * 0.035));
        R(cx + Math.round(dx * (1 + k / 10)) - (dx < 0 ? size : 0), water - dy - size, size, size, P.foam);
      }
    });
}

// --- Art ------------------------------------------------------------------------------------------------
const P = PALETTE;
const at = (c: number, r: number) => (r >= 0 && r < ROWS && c >= 0 && c < COLS ? MAP[r][c] : ".");
/** The first row of ground (or rock) from the top in a column. */
function surfaceRow(c: number) {
  for (let r = 0; r < ROWS; r++) if (at(c, r) === "#" || at(c, r) === "K") return r;
  return ROWS;
}
/** The terrace a column belongs to, for what stands behind it. */
const terrace = (c: number) => (c < 92 ? T1 : c < 155 ? T2 : T3);

/**
 * Where a far layer puts something drawn at screen y `s` when the view is on the middle terrace: the
 * layers move up and down less than the river does, so the hills stay behind it all the way down.
 */
const REF = T2 * TILE - 120;
const sink = (s: number, k: number) => s + view.camY - k * (view.camY - REF);

/**
 * The hills north of the city, in summer green; and up the river from Nydalen, once, Grefsenkollen (order 44). No tower stands on
 * it (order 43 drew one, three or four to a screen).
 */
function farHills() {
  const base = sink(116, 0.16);
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.12);
    const h = 34 + 12 * Math.sin(wx * 0.0035 + 0.8) + 6 * Math.sin(wx * 0.011 + 2) + 2 * Math.sin(wx * 0.04);
    column(x, base - h, base + 400, LAND.farHills);
    const f = h - 10 + 3 * Math.sin(wx * 0.05);
    column(x, base - f, base + 400, mix(LAND.forest, LAND.farHills, 0.45));
    if ((Math.floor(wx / 2) * 7) % 9 === 0) column(x, base - f - 1, base - f + 1, mix(LAND.forestDark, LAND.farHills, 0.4));
  }
  drawFar(grefsenkollen(), layerX(110, 0.12), base + 4);
}

/** Grefsenkollen, seen up the river from Nydalen: a rounded hill wooded to its top, nearer and darker than the ridges, lit on its left, its crown of trees against the sky. */
const grefsenkollen = () =>
  farPiece("akerselva grefsenkollen", 140, 62, (b) => {
    const wood = mix(LAND.forestDark, LAND.forest, 0.35);
    // A broad rounded top, its long slope to the left (toward the river), steeper to the right; its edge the trees' crowns.
    const at = (x: number) => {
      const k = Math.min(1, Math.abs(x - 74) / (x < 74 ? 74 : 66));
      return 54 * Math.pow(1 - k * k, 1.3) + 2 * Math.sin(x * 0.21) * (1 - k);
    };
    for (let x = 0; x < 140; x++) {
      const crown = ((x * 7) % 5 === 0 ? 1 : 0) + ((x * 3) % 4 === 0 ? 1 : 0);
      const h = Math.round(at(x)) - 2 + crown;
      if (h < 1) continue;
      // Lit where its face turns up toward the light (the left), shaded where it falls away.
      const slope = at(x + 2) - at(x - 2);
      b.fill(x, 1, 1, h, slope > 2 ? lighter(wood, 0.1) : slope < -2 ? darker(wood, 0.08) : wood);
      b.dot(x, h, slope > 0 ? lighter(wood, 0.2) : darker(wood, 0.1));
      // The trees' crowns in darker clumps down its face.
      for (let u = h - 4 - (x % 3); u > 8; u -= 7 + ((x * 5) % 4)) if ((x * 11 + u) % 6 < 2) b.fill(x, 1, u - 1, u, darker(wood, 0.12));
    }
  });

/**
 * Where the river passes the two churches whose spires stand over its roofs (order 44), in world x, each once and in the river's
 * order: Sagene kirke by Hjula, then Paulus kirke at Grünerløkka, by Aamodt bru. Both are seen from the lower terraces, where the
 * town shows over the bank (from the upper ones the bank hides the town).
 */
const SAGENE = 2080;
const PAULUS = 2700;

/**
 * Sagene kirke on its rise above the river: red brick, a tall slim tower and its slim pointed spire, the nave's roof at its foot, trees
 * round it. Its spire is old copper (order 47, Lars: "Sagene church's spire: copper"): the green copper goes, hazed as a far thing
 * is, lit down its left edge, its right edge in shade.
 */
const sagene = () =>
  farPiece("akerselva sagene", 40, 98, (b) => {
    // The rise it stands on, grass and trees, lit on its left.
    const green = mix(PLANTS.leaves, LAND.farHills, 0.3);
    for (let x = 0; x < 40; x++) {
      const k = (x - 19) / 20;
      const h = Math.round(24 * Math.pow(Math.max(0, 1 - k * k), 0.5)) + ((x * 5) % 3 === 0 ? 1 : 0);
      if (h > 0) b.fill(x, 1, 1, h, k < -0.4 ? lighter(green, 0.12) : k > 0.5 ? darker(green, 0.1) : green);
      for (let u = h - 3; u > 3; u -= 6) if ((x * 7 + u) % 5 < 2) b.fill(x, 1, u - 1, u, darker(green, 0.15));
    }
    const brick = mix(RIVER.brick, LAND.farHills, 0.1);
    const at = (u: number) => u + 21;
    b.block(16, 16, at(1), at(16), brick);
    for (let k = 0; k < 6; k++) b.fill(16 + k, 18 - k * 2, at(17 + k), at(17 + k), k ? mix(ROOF.churchSlate, LAND.farHills, 0.2) : lighter(ROOF.churchSlate, 0.2));
    for (const x of [19, 24, 28]) b.pane(x, 1, at(6), at(11), darker(brick, 0.4));
    b.block(9, 7, at(1), at(44), brick);
    for (let u = 4; u < 44; u += 5) b.fill(10, 5, at(u), at(u), darker(brick, 0.08));
    b.fill(8, 9, at(44), at(45), lighter(brick, 0.15));
    b.fill(11, 3, at(36), at(41), darker(brick, 0.45));
    b.fill(12, 1, at(36), at(41), brick);
    b.pane(12, 1, at(24), at(27), darker(brick, 0.4));
    // Order 117 (#409 point 1): the clock under the belfry, and the spire rising from inside four corner pinnacles, copper-capped, as
    // Sagene kirke's does; the brick and the copper a little less hazed, so tower and spire read at a phone's size.
    b.fill(11, 3, at(30), at(32), mix(PAINT.trim, LAND.farHills, 0.2));
    b.dot(12, at(31), darker(brick, 0.3));
    const copper = mix(METAL.copper, LAND.farHills, 0.15);
    for (const x of [9, 15]) {
      b.fill(x, 1, at(45), at(48), x === 9 ? lighter(brick, 0.15) : brick);
      b.fill(x, 1, at(49), at(51), copper);
    }
    for (let u = 46; u <= 73; u++) {
      const w = Math.max(1, Math.round(5 - ((u - 46) * 4) / 27));
      const x0 = 10 + Math.floor((5 - w) / 2);
      b.fill(x0, w, at(u), at(u), copper);
      if (w > 1) b.dot(x0, at(u), mix(METAL.copperLight, LAND.farHills, 0.15));
      if (w > 2) b.dot(x0 + w - 1, at(u), mix(METAL.copperDark, LAND.farHills, 0.15));
    }
    b.fill(12, 1, at(74), at(76), darker(brick, 0.3));
    // Trees in front of the nave's foot and the tower's.
    for (const [cx, r] of [[6, 4], [30, 5], [36, 3]] as const) for (let dy = -r; dy <= r; dy++) {
      const half = Math.round(Math.sqrt(r * r - dy * dy));
      b.fill(cx - half, half * 2 + 1, 18 + r + dy, 18 + r + dy, dy > 1 ? darker(green, 0.12) : dy < -1 ? lighter(green, 0.1) : green);
    }
  });

/**
 * Paulus kirke at Grünerløkka: a broader brick tower with corner pinnacles and a clock, a pointed spire, the gable of the nave beside it.
 * Its spire is slate grey (order 47, Lars: "Paulus church's spire: slate grey"): the slate lit down its left edge, its right in shade.
 */
const paulus = () =>
  farPiece("akerselva paulus", 30, 66, (b) => {
    const brick = mix(RIVER.brickDark, LAND.farHills, 0.15);
    b.block(0, 13, 1, 18, brick);
    for (let k = 0; k < 7; k++) b.fill(k, 13 - k * 2, 19 + k, 19 + k, mix(ROOF.churchSlate, LAND.farHills, 0.2));
    b.pane(4, 2, 5, 12, darker(brick, 0.4));
    b.pane(8, 2, 5, 12, darker(brick, 0.4));
    b.block(14, 10, 1, 38, brick);
    for (let u = 6; u < 38; u += 6) b.fill(15, 8, u, u, darker(brick, 0.1));
    b.fill(17, 4, 28, 31, mix(PAINT.trim, LAND.farHills, 0.2));
    b.dot(19, 30, darker(brick, 0.3));
    b.fill(16, 2, 18, 24, darker(brick, 0.45));
    b.fill(20, 2, 18, 24, darker(brick, 0.45));
    for (const x of [13, 23]) b.fill(x, 2, 38, 42, lighter(brick, 0.12)), b.dot(x + (x < 20 ? 0 : 1), 43, lighter(brick, 0.12));
    const slate = mix(ROOF.churchSlate, LAND.farHills, 0.15);
    for (let u = 39; u <= 63; u++) {
      const w = Math.max(1, Math.round(8 - ((u - 39) * 7) / 24));
      const x0 = 15 + Math.floor((8 - w) / 2);
      b.fill(x0, w, u, u, u === 39 ? lighter(ROOF.churchSlate, 0.25) : slate);
      if (u > 39 && w > 2) b.dot(x0, u, lighter(slate, 0.22));
      if (u > 39 && w > 3) b.dot(x0 + w - 1, u, darker(slate, 0.15));
    }
    b.fill(19, 1, 64, 66, darker(brick, 0.3));
  });

/** The old mills and the new blocks along the river, between: brick, sawtooth roofs, chimneys, trees; the two churches' spires over them. */
function midTown(t: number) {
  const ground = sink(170, 0.26);
  for (const far of [true, false]) for (let i = 0; i < 48; i++) {
    // The churches stand among the nearer row (order 44), each once: what stands in front of them hides their feet.
    if (!far && i === 0) {
      // Order 117: Sagene kirke on its rise ten pixels higher, so its tower stands clear of the near bank and the trees' crowns.
      drawFar(sagene(), layerX(SAGENE, 0.2) - 12, ground - 8);
      drawFar(paulus(), layerX(PAULUS, 0.2) - 15, ground + 2);
    }
    // Every other one a little farther, slower, and drawn first (order 23: more speeds, split from what the layer has).
    if ((i % 2 === 1) !== far) continue;
    // Sparser than a street: groups of two with sky and trees between.
    if (i % 3 === 2) continue;
    const wx = i * 104 + ((i * 41) % 48);
    const x = spedX(far ? (wx * 0.2) / 0.16 : wx, far ? 0.16 : 0.2, 0.2);
    if (x < -50 || x > view.w + 10) continue;
    const w = 26 + ((i * 29) % 22);
    const h = 18 + ((i * 53) % 24);
    const kind = i % 4;
    const wall = kind === 0 ? mix(RIVER.brick, LAND.farHills, 0.35) : kind === 1 ? mix(PAINT.ochre, LAND.farHills, 0.4) : kind === 2 ? mix(RIVER.brickDark, LAND.farHills, 0.35) : mix(PAINT.trim, LAND.farHills, 0.35);
    box(x, ground - h, w, h + 60, wall);
    // Sawtooth roofs on the brick ones, flat tops with a cornice on the rest.
    if (kind === 0 || kind === 2) for (let k = 0; k < w - 4; k += 8) for (let j = 0; j < 5; j++) box(x + k + j, ground - h - 5 + j, 1, 5 - j, mix(ROOF.sawTooth, LAND.farHills, 0.3));
    else box(x - 1, ground - h, w + 2, 2, mix(wall, WHITE, 0.25));
    for (let y = ground - h + 5; y < ground - 3; y += 6) for (let k = x + 3; k < x + w - 3; k += 5) {
      box(k, y, 2, 3, mix(RIVER.millWindow, LAND.farHills, 0.3));
      lit(k, y, 2, 3);
    }
    if (i % 3 === 0) {
      box(x + w - 8, ground - h - 22, 4, 22, mix(RIVER.brickDark, LAND.farHills, 0.3));
      if (!view.reduced) for (let k = 0; k < 3; k++) box(x + w - 8 + ((t / 20 + k) % 3), ground - h - 26 - k * 4 - ((t / 6) % 4), 3, 2, `rgba(${FIRE.smoke}, ${0.5 - k * 0.12})`);
    }
    // Leafy trees in front of every other one.
    if (i % 2 === 1) for (let yy = -7; yy <= 7; yy++) {
      const half = Math.floor(Math.sqrt(49 - yy * yy));
      box(x - 6 - half, ground - 8 + yy, half * 2, 1, mix(yy < -2 ? PLANTS.leavesShine : PLANTS.leaves, LAND.farHills, 0.25));
    }
  }
}

/** One of the trees on the banks behind the path, as the near layer shows it for one camera (`bankTrees`). */
export interface BankTree {
  i: number;
  /** One of the farther half, at 0.3 of the camera (order 23); the others at 0.4. */
  far: boolean;
  /** Its trunk's left on the layer's canvas, and its crown's extent across it (`lo` to `hi`, the right one past). */
  x: number;
  lo: number;
  hi: number;
  /** The terrace (its ground's row) of the column where its layer shows it (order 63), and the street's under its trunk now. */
  own: number;
  under: number;
  /** The terrace it stands on: its own, or a lower one it stands behind the fall on (order 64). */
  foot: number;
}

const TREE_SPEED = { far: 0.3, near: 0.4 } as const;
/** The near layer's canvas goes at 0.4; a tree is drawn while its trunk is within this of the screen's edges. */
const TREE_CULL = 24;

/** A bank tree's size: its trunk's height, its crown's radius down and across, and whether it is a birch. */
const treeSize = (i: number) => {
  const birch = i % 3 === 0;
  const r = (birch ? 7 : 10) + ((i * 13) % 4);
  return { h: 22 + ((i * 37) % 34), r, rx: r + ((i * 7) % 3), birch };
};

/** Where `spedX` puts world x `u` drawn at `f` on the 0.4 layer's canvas, for a camera at `camXf` on a view `w` wide (pure, the same sum). */
function treeX(u: number, f: number, camXf: number, w: number, reduced: boolean) {
  const origin = (k: number) => (camXf + w / 2) * (reduced ? 1 : k) - w / 2;
  const o = origin(TREE_SPEED.near);
  return Math.round(u * (reduced ? 1 : f) - origin(f) + (o - Math.floor(o)));
}

/** A bank tree's place in its layer: the world x it is drawn for, and its speed (`i` past 90 is no tree). */
const TREES = Array.from({ length: 90 }, (_, i) => {
  const far = i % 2 === 1;
  const wx = i * 46 + ((i * 23) % 30) + (Math.floor(i / 5) % 2) * 20;
  return { far, f: far ? TREE_SPEED.far : TREE_SPEED.near, u: far ? (wx * 0.4) / 0.3 : wx, own: terrace(Math.max(0, Math.min(COLS - 1, Math.floor((far ? (wx * 0.4) / 0.3 : wx) / TILE)))) };
});

/**
 * For each bank tree, the lowest terrace the street under its trunk reaches while the tree is drawn at all, on a view `w` wide: the
 * camera as far on as it can be with the tree still drawn, where the street under it has come furthest down the river (the street goes
 * under a far layer's thing the way he walks, faster than the thing does), looked at over its last few pixels (the sums round). Worked
 * out once a view's width.
 */
const lowestOf = new Map<string, number[]>();
function lowestUnder(w: number, reduced: boolean): number[] {
  const key = `${w} ${reduced}`;
  let rows = lowestOf.get(key);
  if (rows) return rows;
  rows = TREES.map(({ u, f }) => {
    const fo = reduced ? 1 : f;
    const last = Math.min(COLS * TILE - w, u - w / 2 + (w / 2 + TREE_CULL + 2) / fo);
    let row = 0;
    for (let k = 0; k <= 96; k++) {
      const camXf = last - k / 8;
      if (camXf < 0) break;
      const x = treeX(u, f, camXf, w, reduced);
      if (x < -TREE_CULL || x > w + TREE_CULL) continue;
      row = Math.max(row, terrace(Math.max(0, Math.min(COLS - 1, Math.floor((Math.floor(camXf) + x) / TILE)))));
    }
    return row;
  });
  lowestOf.set(key, rows);
  return rows;
}

/**
 * The bank trees the near layer draws for a camera at `camXf` on a view `w` wide (order 64; pure, for the page and the frame test). Each
 * stands on the terrace where its layer shows it (order 63); but a tree that, while it is drawn, would come over a street a terrace lower
 * than its own (up the fall he has come down, where it stood on nothing and so was not drawn, and went from the screen between one frame
 * and the next as the fall's edge passed under it) stands on that lower terrace all the while instead: behind the fall's edge, the higher
 * terrace in front of it hides it until the edge has passed it, as depth has it (ADR 0047). So no tree comes or goes on the screen and
 * none stands on nothing.
 */
export function bankTrees(camXf: number, w: number, reduced: boolean): BankTree[] {
  const out: BankTree[] = [];
  const lowest = lowestUnder(w, reduced);
  for (const far of [true, false]) for (let i = 0; i < 90; i++) {
    const { u, f, own } = TREES[i];
    // Every other one a little farther, slower, and drawn first (order 23: more speeds, split from what the layer has).
    if (TREES[i].far !== far) continue;
    // Clumps of two or three, with clear gaps between them.
    if (i % 5 === 3 || i % 7 === 5) continue;
    const x = treeX(u, f, camXf, w, reduced);
    if (x < -TREE_CULL || x > w + TREE_CULL) continue;
    const under = terrace(Math.max(0, Math.min(COLS - 1, Math.floor((Math.floor(camXf) + x) / TILE))));
    const { rx } = treeSize(i);
    out.push({ i, far, x, lo: x + 1 - rx, hi: x + 1 + rx, own, under, foot: Math.max(own, lowest[i]) });
  }
  return out;
}

/**
 * Trees along the banks just behind the path, in clumps: birch and alder in summer leaf, their feet on the terrace behind (`bankTrees`
 * says where). Each a piece drawn once and copied (ADR 0036; order 64: drawn a row at a time, a tree was some thirty rectangles a frame).
 */
/** The boxes the bank trees' crowns fill on the screen, those that touch made one: light laid in them falls once everywhere. */
function crowns(): Box[] {
  const out: [number, number, number, number][] = [];
  for (const { i, lo, hi, foot } of bankTrees(view.camXf, view.w, view.reduced).sort((a, b) => a.lo - b.lo)) {
    const { h, r } = treeSize(i);
    const y = foot * TILE + 2 - h - 2 * r - view.camY;
    const last = out[out.length - 1];
    if (last && lo < last[2]) out[out.length - 1] = [last[0], Math.min(last[1], y), Math.max(last[2], hi), Math.max(last[3], y + 2 * r + 1)];
    else out.push([lo, y, hi, y + 2 * r + 1]);
  }
  return out;
}
function nearTrees() {
  for (const t of bankTrees(view.camXf, view.w, view.reduced)) {
    const { i, x } = t;
    const foot = t.foot * TILE - 2;
    const { h, r, rx, birch } = treeSize(i);
    // The piece: its crown's extent across, from its crown's top to its foot.
    const x0 = x + 1 - rx;
    const y0 = foot - h - 2 * r + 4;
    stamp(`ae-bank ${i}`, x0, y0 - view.camY, 2 * rx, foot - y0, () => {
      const at = (px: number, py: number, pw: number, ph: number, colour: string) => R(px - x0, py - y0, pw, ph, colour);
      at(x, foot - h, 2, h, birch ? mix(PLANTS.birchBark, LAND.farHills, 0.2) : mix(PLANTS.bark, LAND.farHills, 0.2));
      if (birch) for (let y = foot - h + 3; y < foot; y += 6) at(x, y, 1, 1, mix(PLANTS.birchMark, LAND.farHills, 0.3));
      // Order 88 (ADR 0070): its crown in clumps of leaves lit on their upper left (`alive/crown.ts`), in a ramp that shifts hue.
      const leaf = (birch ? BIRCH_LEAF : ALDER).map((c) => mix(c, LAND.farHills, 0.18));
      const cw = 2 * rx;
      const ch = 2 * r + 1;
      const g = crown(cw, ch, i * 7 + 3, { clump: birch ? 0.8 : 1 });
      for (let yy = 0; yy < ch; yy++)
        for (let xx = 0; xx < cw; xx++) {
          const t = g[yy * cw + xx];
          if (t >= 0) at(x0 + xx, y0 + yy, 1, 1, leaf[t]);
        }
    });
  }
}

/** The river behind the path where the path runs along its bank: a band of water, the far bank's grass and stones above it. */
function riverBehind(c0: number, c1: number, row: number, t: number) {
  const y = row * TILE;
  const x0 = c0 * TILE;
  const w = (c1 - c0 + 1) * TILE;
  R(x0, y - 18, w, 6, P.grass);
  R(x0, y - 18, w, 1, mix(P.grass, WHITE, 0.2));
  R(x0, y - 12, w, 2, RIVER.wetStone);
  R(x0, y - 10, w, 10, P.water);
  for (let x = x0; x < x0 + w; x += 2) if ((x * 7 + row) % 11 < 3) R(x, y - 13, 2, 1, RIVER.wetStoneLight);
  const tt = view.reduced ? 0 : t;
  for (let k = 0; k < w; k += 19) R(x0 + ((k + Math.floor(tt * 0.45)) % w), y - 8 + ((k * 3) % 5), 4, 1, mix(P.water, P.foam, 0.6));
  // Now and then a log goes by on it, the same way he goes.
  for (let k = 0; k < w; k += 230) {
    const lx = x0 + ((k + Math.floor(tt * 0.45) + row * 37) % w);
    if (lx + 20 > x0 + w) continue;
    R(lx, y - 9, 20, 3, RIVER.log);
    R(lx, y - 9, 20, 1, RIVER.logLight);
    R(lx + 18, y - 9, 2, 3, RIVER.logEnd);
  }
}


// --- The river's old industry (order 53) ----------------------------------------------------------------------------------------
// What stood in rectangles beside the wheel and the logs, which are drawn pixel by pixel, brought up to them as pieces of the props
// kit kept and copied while each is on the screen (they were drawn wherever he stood): old industry on the calm side of the theme
// (ADR 0058). Red brick in its courses over a plinth of cut stone, with arched iron windows of small panes under sandstone or brick
// arches; the chimneys banded in iron, black with soot at their crowns (`chimneyStack`); the dam's cut stone wet and mossed under its
// spout, its sluice of timber and iron; the silo's three concrete bins shaded as round, the lifts of their formwork and the weather's
// stains running down them; the smithy's stone and slate and its anvil; the bridges and the flume in wet timber on braced trestles;
// Aamodt bru's towers of cut stone and its chains link by link; Vaterland's wooden houses in painted boards under red tiles; the
// T-bane's glass at Nydalen in its steel frame with the sky in it. Every ledge is the map's and where it was; nothing new moves.

/** The mills' red brick: its deepest shade, the joints, the face, the light. */
// Order 88 (G36, ADR 0070): the mills stand right behind the lane, and their brick and tiles stood near the figures' saturation; they
// are quietened (their chroma down by a quarter, their light and hue kept), and their brick's ramp shifts hue as the ground's does.
export const MILL_BRICK: Stuff = { name: "mill brick", ramp: [mix(RIVER.brick, INK, 0.38), RIVER.brickLine, RIVER.brick, mix(RIVER.brick, WHITE, 0.16)].map((c) => quiet(c, 0.25)) };
/** Brick laid later in an old opening, a shade darker. */
const INFILL: Stuff = { name: "infill brick", ramp: [mix(RIVER.brickDark, INK, 0.35), mix(RIVER.brickDark, INK, 0.15), RIVER.brickDark, mix(RIVER.brickDark, RIVER.brick, 0.6)].map((c) => quiet(c, 0.25)) };
/** The sandstone of the arches, sills, bands and cornices. */
const SANDSTONE: Stuff = { name: "sandstone", ramp: [mix(RIVER.sandstone, INK, 0.4), mix(RIVER.sandstone, INK, 0.2), RIVER.sandstone, mix(RIVER.sandstone, WHITE, 0.3)] };
/** Cast iron: the windows' frames and bars, the chimneys' bands and soot, the sluice's posts, the chains. */
const IRON: Stuff = { name: "mill iron", ramp: [mix(METAL.castIron, INK, 0.3), METAL.castIron, mix(METAL.castIron, WHITE, 0.14), mix(METAL.castIron, WHITE, 0.26)] };
/** The mills' glass, dark with the sky's glint. */
const MILL_GLASS: Stuff = { name: "mill glass", ramp: [mix(RIVER.millWindow, INK, 0.3), RIVER.millWindow, mix(RIVER.millWindow, WHITE, 0.3)] };
/** Cut stone: the dam, the plinths, the smithy, the bridge's towers. */
const CUT_STONE: Stuff = { name: "cut stone", ramp: [mix(STONE.dark, INK, 0.25), STONE.dark, STONE.base, mix(STONE.light, WHITE, 0.2)] };
/** The silo's concrete (the old drawing's grey-white), its weather. */
const SILO_CONCRETE: Stuff = { name: "silo concrete", ramp: [mix(mix(PAINT.trim, STONE.base, 0.3), INK, 0.32), mix(mix(PAINT.trim, STONE.base, 0.3), INK, 0.16), mix(PAINT.trim, STONE.base, 0.3), mix(mix(PAINT.trim, STONE.base, 0.3), WHITE, 0.25)] };
/** Wet timber, the wheel's own oak: the flume, the bridges, the sluice, the gate. */
const TIMBER: Stuff = { name: "wet timber", ramp: [RIVER.wheelDark, RIVER.wheel, RIVER.wheelLight, mix(RIVER.wheelLight, WHITE, 0.12)] };
/** Red clay tiles, and slate. */
const AK_TILES: Stuff = { name: "red tiles", ramp: [mix(ROOF.red, INK, 0.35), mix(ROOF.red, INK, 0.15), ROOF.red, mix(ROOF.red, WHITE, 0.12)].map((c) => quiet(c, 0.25)) };
const AK_SLATE: Stuff = { name: "slate", ramp: [mix(ROOF.slate, INK, 0.4), mix(ROOF.slate, INK, 0.2), ROOF.slate, mix(ROOF.slate, WHITE, 0.12)] };
/** The workshop's sawtooth roof, in zinc. */
const ZINC: Stuff = { name: "zinc", ramp: [mix(ROOF.sawTooth, INK, 0.35), mix(ROOF.sawTooth, INK, 0.15), ROOF.sawTooth, mix(ROOF.sawTooth, WHITE, 0.2)] };
/** Nydalen's glass and its steel. */
const HALL_GLASS: Stuff = { name: "station glass", ramp: [mix(GLASS.foyer, INK, 0.2), GLASS.foyer, mix(GLASS.foyer, WHITE, 0.25), mix(GLASS.foyer, WHITE, 0.5)] };
const HALL_STEEL: Stuff = { name: "station steel", ramp: [mix(GLASS.foyerMullion, INK, 0.35), mix(GLASS.foyerMullion, INK, 0.15), GLASS.foyerMullion, mix(GLASS.foyerMullion, WHITE, 0.3)] };
/** Whether world x0..x1 is on the screen (as the kit's `seen`; kept here so this level's file takes no new import, as order 51 found). */
const seen = (x0: number, x1: number) => x1 > view.camX && x0 < view.camX + view.w;

/** Myrens verksted: a workshop hall in red brick behind the path under its sawtooth roof of zinc and north lights, arched iron windows in pairs, the great gate in its arch of sandstone, a board over it with no name. */
const VERK = { x: 41 * TILE, w: 13 * TILE, base: T1 * TILE - 18, top: T1 * TILE - 72 };
/** Its windows (their left edges), in pairs either side of the gate. */
const VERK_WINDOWS: number[] = [];
for (let k = VERK.x + 8; k + 16 < VERK.x + VERK.w - 4; k += 34) if (Math.abs(k - (VERK.x + VERK.w / 2 - 10)) >= 20) VERK_WINDOWS.push(k, k + 9);

function verkstedFront(g: Grid) {
  const { x, w, base, top } = VERK;
  const p = pen(g, x - 2, top - 12);
  const win: Sash = { frame: IRON, glass: MILL_GLASS, wall: MILL_BRICK };
  // The sawtooth roof: each tooth a slope of zinc rising to its ridge (its seams every four pixels, lit along its top) and, under the
  // ridge, the north light's steep face of glass in its iron bars.
  for (let k = 0; k < w; k += 26)
    for (let j = 0; j < 12; j++) {
      const ridge = x + k + 23;
      const from = ridge - (j + 1) * 2;
      for (let px = Math.max(x, from); px < ridge; px++) p.at(px, top - 12 + j, px < from + 2 ? tone(ZINC, 3) : (px - x) % 4 === 0 ? tone(ZINC, 1) : j === 11 ? tone(ZINC, 1) : tone(ZINC, 2));
      for (let i = 0; i < 3; i++) if (ridge + i < x + w) p.at(ridge + i, top - 12 + j, i === 2 || j % 4 === 3 ? tone(IRON, 1) : j < 2 ? tone(MILL_GLASS, 2) : tone(MILL_GLASS, 1));
    }
  // The wall: brick in courses over a plinth of cut stone; the cornice of sandstone on a corbel table of brick.
  brickwork(p, MILL_BRICK, x, top, w, base - 8 - top, 11, 3, 8);
  ashlar(p, CUT_STONE, x, base - 8, w, 8, 12, 4, 12);
  for (let px = x - 2; px < x + w + 2; px++) {
    p.at(px, top - 1, tone(SANDSTONE, 2));
    p.at(px, top, tone(SANDSTONE, 1));
    p.at(px, top + 1, tone(SANDSTONE, 0));
    if (px >= x && px < x + w) {
      p.at(px, top + 2, px % 5 === 0 ? tone(MILL_BRICK, 3) : px % 5 === 1 ? tone(MILL_BRICK, 2) : tone(MILL_BRICK, 0));
      p.at(px, top + 3, px % 5 < 2 ? tone(MILL_BRICK, 1) : tone(MILL_BRICK, 0));
    }
  }
  // The board over the gate, dark, the works' name on it in blocks of sandstone (no letters).
  p.run(x + 22, top + 5, 90, 6, tone(IRON, 0));
  p.run(x + 22, top + 5, 90, 1, tone(IRON, 2));
  for (let i = 0; i < 12; i++) p.run(x + 25 + i * 7, top + 7, i % 4 === 3 ? 3 : 4, 2, tone(SANDSTONE, 2));
  // The windows in pairs: iron frames of small panes, round-headed under sandstone arches, a sill of sandstone.
  for (const wx of VERK_WINDOWS) {
    sash(p, win, wx, top + 12, 7, 18, { arch: true, panes: 3, sill: false });
    voussoirs(p, SANDSTONE, wx, top + 12, 7);
    p.run(wx - 1, top + 30, 9, 1, tone(SANDSTONE, 3));
    p.run(wx - 1, top + 31, 9, 1, tone(MILL_BRICK, 0));
  }
  // The great gate: an arch of sandstone, a fanlight of iron bars in its head, two leaves of planks bound in iron, a wicket in the right.
  const gx = x + w / 2 - 12;
  const cy = top + 30;
  for (let y = top + 16; y < base; y++)
    for (let i = -3; i < 27; i++) {
      const px = gx + i;
      const d = Math.hypot(px + 0.5 - (gx + 12), y + 0.5 - cy);
      const head = y < cy;
      if (head && d > 14.6) continue;
      let c: string;
      if ((head && d > 12.2) || (!head && (i < 0 || i >= 24))) c = i < 12 ? (head && d > 13.6 ? tone(SANDSTONE, 2) : tone(SANDSTONE, 3)) : head && d > 13.6 ? tone(SANDSTONE, 0) : tone(SANDSTONE, 1);
      else if (head) {
        const a = Math.atan2(cy - y, px + 0.5 - (gx + 12));
        c = d < 2.5 || Math.abs(((a / Math.PI) * 6) % 1) < 0.16 || d > 11.2 ? tone(IRON, 1) : d > 9.5 ? tone(MILL_GLASS, 0) : tone(MILL_GLASS, 1);
      } else if (y === cy || y === cy + 1) c = tone(IRON, y === cy ? 2 : 0);
      else {
        const leaf = i < 12 ? i : i - 12;
        c = leaf === 0 ? tone(TIMBER, 3) : leaf === 11 ? tone(TIMBER, 0) : leaf % 4 === 3 ? tone(TIMBER, 0) : hash(gx + i, (y - top) >> 2, 3, 71) < 0.18 ? tone(TIMBER, 1) : tone(TIMBER, 2);
        if (y === cy + 6 || y === base - 7) c = tone(IRON, leaf % 6 === 2 ? 3 : 1);
        if (i >= 15 && i <= 22 && (y === base - 15 || ((i === 15 || i === 22) && y > base - 15))) c = tone(TIMBER, 0);
      }
      p.at(px, y, c);
    }
}

/** Myrens verksted: its piece while on the screen, its windows' upper panes lit after dark; its chimney. */
function verksted(t: number) {
  const { x, w, base, top } = VERK;
  if (seen(x - 4, x + w + 4)) {
    prop("workshop", [MILL_BRICK, SANDSTONE, IRON, MILL_GLASS, CUT_STONE, ZINC, TIMBER], "myrens", w + 4, base - top + 12, x - 2, top - 12, verkstedFront);
    for (const wx of VERK_WINDOWS) {
      light(wx + 1, top + 16, 2, 6);
      light(wx + 4, top + 16, 2, 6);
    }
  }
  chimney(x + w - 18, top - 64, top - 6, t);
}

/** A mill's chimney of the same brick (`chimneyStack`: its iron bands, its crown black with soot), and its smoke. */
function chimney(x: number, top: number, base: number, t: number) {
  if (seen(x - 2, x + 10)) chimneyStack("chimney", MILL_BRICK, IRON, x, top, base, 8);
  if (!view.reduced) smoke(x + 2, top - 2, t, STOVE_SMOKE);
}

/** Nydalen: the T-bane's glass hall in its steel frame, the sky in its panes and the hall behind them, its roof slab and its foot; the station's board. */
const NYD_W = 7 * TILE + 4;
function nydalenFront(g: Grid) {
  const gr = T1 * TILE;
  const p = pen(g, 0, gr - 74);
  const G = (i: number) => tone(HALL_GLASS, i);
  const S = (i: number) => tone(HALL_STEEL, i);
  // The glass: the sky's light toward its top and in a broad band across it, the hall darker toward its floor, its pillars and the
  // floor's edge behind.
  for (let y = gr - 70; y < gr - 4; y++)
    for (let x = 0; x < 7 * TILE; x++) {
      const v = (y - (gr - 70)) / 66;
      let c = v < 0.3 ? G(2) : v < 0.72 ? G(1) : G(0);
      if ((x + Math.round(y * 0.9)) % 56 < 9 && v < 0.85) c = v < 0.4 ? G(3) : G(2);
      if (((x >= 38 && x < 41) || (x >= 86 && x < 89)) && v > 0.35) c = G(0);
      if (y === gr - 14) c = G(0);
      p.at(x, y, c);
    }
  // The steel: mullions every twelve pixels lit on their left, transoms every sixteen rows.
  for (let y = gr - 55; y < gr - 4; y += 16)
    for (let x = 0; x < 7 * TILE; x++) {
      p.at(x, y, S(2));
      p.at(x, y + 1, S(0));
    }
  for (let x = 4; x < 7 * TILE; x += 12)
    for (let y = gr - 70; y < gr - 4; y++) {
      p.at(x, y, S(3));
      p.at(x + 1, y, S(1));
    }
  // The roof slab, its edge lit, the shadow under it; the foot of concrete.
  for (let x = 0; x < NYD_W; x++) {
    p.at(x, gr - 74, tone(CONCRETE, 2));
    p.at(x, gr - 73, tone(CONCRETE, 3));
    p.at(x, gr - 72, x === NYD_W - 1 ? tone(CONCRETE, 1) : tone(CONCRETE, 2));
    p.at(x, gr - 71, tone(CONCRETE, 0));
    if (x < 7 * TILE) for (let y = gr - 4; y < gr; y++) p.at(x, y, y === gr - 4 ? tone(CONCRETE, 2) : tone(CONCRETE, 1));
  }
  // The station's board: blue enamel, a white field, the name in blue (blocks, no letters), its edge.
  p.run(6, gr - 64, 40, 9, PAINT.tbane);
  p.run(6, gr - 56, 40, 1, mix(PAINT.tbane, INK, 0.55));
  p.run(45, gr - 64, 1, 9, mix(PAINT.tbane, INK, 0.55));
  p.run(8, gr - 62, 36, 5, WHITE);
  for (const [bx, bw] of [[11, 3], [15, 4], [21, 3], [25, 4], [31, 3], [35, 4]] as const) p.run(bx, gr - 61, bw, 3, PAINT.tbane);
}
function nydalen(v: View) {
  if (seen(-4, NYD_W + 4)) prop("station hall", [HALL_GLASS, HALL_STEEL, CONCRETE], "nydalen", NYD_W, 74, 0, T1 * TILE - 74, nydalenFront);
  tbaneDoor(v.doors.get("tbane"));
}



/** Nydalsdammen: a dam of big cut stones, wet and mossed where the water seeps under the spout, its crest of dressed stone with an iron railing and the pond just over it, a sluice gate of timber on iron posts with its wheel, the spout pouring over dry stones onto the path. */
const DAM = { x0: 22 * TILE, x1: 31 * TILE, top: 7 * TILE };
function damFront(g: Grid) {
  const { x0, x1, top } = DAM;
  const gr = T1 * TILE;
  const p = pen(g, x0 - 3, top - 15);
  const I = (i: number) => tone(IRON, i);
  const W = (i: number) => tone(TIMBER, i);
  ashlar(p, CUT_STONE, x0, top, x1 - x0, gr - top, 21, 8, 14, 26);
  // Where the water seeps through under the spout: wet streaks down the stone, moss in their upper reaches.
  for (let x = SPOUT.x - 14; x < SPOUT.x + SPOUT.w + 12; x++) {
    if (hash(x, 0, 2, 72) < 0.3) continue;
    const h = 10 + ((x * 13) % 23);
    for (let y = top + 4; y < top + 4 + h; y++) p.at(x, y, (x * 7) % 3 === 0 && y < top + h - 2 ? STONE.moss : y > top + h ? RIVER.wetStoneDark : mix(RIVER.wetStoneDark, STONE.base, 0.4));
  }
  // Moss in a few joints elsewhere.
  for (let x = x0 + 2; x < x1 - 2; x++) if (hash(x, 1, 2, 72) < 0.12) for (const y of [top + 15, top + 39, top + 55]) p.at(x, y, STONE.moss);
  // The crest of dressed stone, the pond over it, a railing of iron on it: posts with their caps, a top rail with a glint, a middle rail.
  for (let x = x0 - 3; x < x1 + 3; x++) {
    p.at(x, top - 7, hash(x, 2, 2, 72) < 0.15 ? mix(P.water, WHITE, 0.3) : P.water);
    p.at(x, top - 6, P.water);
    p.at(x, top - 5, mix(P.water, INK, 0.15));
    p.at(x, top - 4, tone(CUT_STONE, 2));
    p.at(x, top - 3, tone(CUT_STONE, 3));
    p.at(x, top - 2, x === x1 + 2 ? tone(CUT_STONE, 1) : tone(CUT_STONE, 2));
    p.at(x, top - 1, tone(CUT_STONE, 0));
  }
  for (let x = x0; x < x1; x++) {
    p.at(x, top - 14, (x - x0) % 9 === 4 ? I(3) : I(2));
    p.at(x, top - 13, I(0));
    p.at(x, top - 9, I(1));
  }
  for (let x = x0; x <= x1 - 1; x += 10) {
    for (let y = top - 14; y < top - 4; y++) p.at(x, y, I(2));
    p.at(x, top - 15, I(3));
  }
  // The sluice gate: a hatch of planks bound in iron between two iron posts, the crossbar, the spindle and its wheel.
  for (let y = top + 6; y < top + 36; y++)
    for (let i = 0; i < 22; i++) p.at(x0 + 6 + i, y, i % 5 === 4 ? W(0) : i === 0 ? W(3) : y > top + 31 ? W(0) : hash(i, y >> 2, 4, 72) < 0.18 ? W(1) : W(2));
  for (const sy of [top + 12, top + 28]) for (let i = 0; i < 22; i++) p.at(x0 + 6 + i, sy, i % 5 === 2 ? I(3) : I(1));
  for (const px of [x0 + 4, x0 + 27])
    for (let y = top - 2; y < top + 38; y++) {
      p.at(px, y, I(3));
      p.at(px + 1, y, I(2));
      p.at(px + 2, y, I(0));
    }
  p.run(x0 + 4, top - 6, 26, 1, I(3));
  p.run(x0 + 4, top - 5, 26, 1, I(1));
  p.run(x0 + 16, top - 10, 2, 4, I(2));
  for (let j = -3; j <= 3; j++)
    for (let i = -3; i <= 3; i++) {
      const d = Math.hypot(i, j);
      if ((d > 2.4 && d < 3.5) || (d < 0.8) || (Math.abs(i) < 0.5 && d < 3) || (Math.abs(j) < 0.5 && d < 3)) p.at(x0 + 17 + i, top - 12 + j, i + j < 0 ? I(3) : I(1));
    }
  // The spout's lip of dressed stone, and the stones where its water lands, wet.
  for (let x = SPOUT.x - 3; x < SPOUT.x + SPOUT.w + 3; x++) {
    p.at(x, SPOUT.y - 2, tone(CUT_STONE, 3));
    p.at(x, SPOUT.y - 1, tone(CUT_STONE, 2));
    p.at(x, SPOUT.y, tone(CUT_STONE, 2));
    p.at(x, SPOUT.y + 1, tone(CUT_STONE, 0));
  }
  for (const dx of [-8, -3, 30, 36])
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 6; i++) {
        if ((j === 0 && (i === 0 || i === 5)) || (j === 3 && (i === 0 || i === 5))) continue;
        p.at(SPOUT.x + dx + i, gr - 4 + j, j === 0 || (j === 1 && i < 2) ? RIVER.wetStoneLight : j === 3 ? RIVER.wetStoneDark : RIVER.wetStone);
      }
}
function dam(t: number) {
  const { x0, x1, top } = DAM;
  if (seen(x0 - 4, x1 + 4)) prop("dam", [CUT_STONE, IRON, TIMBER], "nydalsdammen", x1 - x0 + 6, T1 * TILE - top + 15, x0 - 3, top - 15, damFront);
  fallWater(SPOUT, t, T1 * TILE);
}


/** The dry mill race at Nydalen: its stone-lined back wall, a trickle along the bottom, an old board across. */
function dryRace() {
  const x0 = 35 * TILE;
  const x1 = 41 * TILE;
  const y0 = T1 * TILE;
  for (let y = y0; y < (T1 + 2) * TILE; y += 6)
    for (let x = x0 + (((y - y0) / 6) % 2) * 5; x < x1; x += 10) {
      R(Math.max(x0, x), y, Math.min(10, x1 - Math.max(x0, x)), 6, ((x + y) / 2) % 3 === 0 ? STONE.dark : mix(STONE.dark, INK, 0.2));
      R(Math.max(x0, x), y + 5, Math.min(10, x1 - Math.max(x0, x)), 1, STONE.mortar);
    }
  R(x0, (T1 + 2) * TILE - 3, 5 * TILE, 3, mix(P.water, STONE.dark, 0.3));
  for (let x = x0 + 4; x < x1; x += 13) R(x, (T1 + 2) * TILE - 3, 4, 1, P.foam);
  R(x0 + 30, y0 + 4, 3, 28, P.woodDark);
  for (let x = x0; x < x0 + 6 * TILE; x += 7) R(x, y0 + 2, 1, 3, STONE.moss);
}

/** The y of the water's surface in a column, for a salmon to come up through. */
function waterTop(x: number): number {
  const c = Math.floor(x / TILE);
  for (let r = 0; r < ROWS; r++) if (at(c, r) === "~") return r * TILE;
  return ROWS * TILE;
}

/** A waterfall in its zone: white water in streaks that run down, darker at the edges, a glint of sky. */
function fallWater(z: Zone, t: number, bottom = z.y + z.h) {
  const tt = view.reduced ? 0 : t;
  for (let x = z.x; x < z.x + z.w; x++) {
    const edge = x === z.x || x === z.x + z.w - 1;
    R(x, z.y, 1, bottom - z.y, edge ? RIVER.fallShade : RIVER.fall);
    // Streaks, running down at the speed of falling water.
    const k = (x * 7) % 5;
    for (let y = z.y + ((Math.floor(tt * 2.2) + k * 9) % 22); y < bottom; y += 22) R(x, y, 1, 6, k < 2 ? RIVER.fallDark : RIVER.fallShade);
  }
}

/** Where a fall hits the water: foam that boils, and spray thrown up. Drawn in front. */
function foam(z: Zone, y: number, t: number) {
  const tt = view.reduced ? 0 : t;
  R(z.x - 6, y - 2, z.w + 12, 4, RIVER.spray);
  R(z.x - 10, y + 1, z.w + 20, 2, P.foam);
  for (let i = 0; i < 8; i++) {
    const k = ((tt * 0.7 + i * 13) % 30) / 30;
    const dx = (i % 2 ? 1 : -1) * (4 + k * 16) + z.w / 2;
    R(z.x + dx, y - 4 - Math.sin(k * Math.PI) * 10, 2, 2, RIVER.spray);
  }
}

/** Bjølsen valsemølle on the far bank: the grain silo's three round bins of concrete with the lifts of their formwork and the weather's stains, the headhouse on them, the board with its name in blocks; the mill house beside them in brick under a hipped roof of tiles. */
const SILO = { x: 70 * TILE, g: T1 * TILE - 18 };
const SILO_WINDOWS = [SILO.x + 50, SILO.x + 62, SILO.x + 72];
function bjolsenFront(g: Grid) {
  const { x, g: gr } = SILO;
  const p = pen(g, x - 3, gr - 106);
  const C = (i: number) => tone(SILO_CONCRETE, i);
  // The bins: each a cylinder, lit a third from its left and in shade to its right, the seam dark where two meet; the formwork's
  // lifts every twelve rows; the weather's stains run down from the headhouse, and the splash darkens their feet.
  for (let k = 0; k < 3; k++) {
    const bx = x + k * 14;
    for (let i = 0; i < 14; i++) {
      const u = (i + 0.5) / 14;
      const stain = hash(bx + i, k, 5, 69) < 0.25 ? 6 + Math.floor(hash(bx + i, k, 6, 69) * 44) : hash(bx + i, k, 7, 69) < 0.3 ? 3 : 0;
      for (let j = 0; j < 96; j++) {
        let t = u < 0.1 ? 2 : u < 0.42 ? 3 : u < 0.7 ? 2 : u < 0.9 ? 1 : 0;
        if (j % 12 === 11 && t > 0) t--;
        if (j % 12 === 5 && (i === 4 || i === 10)) t = 0;
        if (j < stain && t > 0) t--;
        if (j > 86 && t > 0 && hash(bx + i, j, k, 70) < (j - 86) / 12) t--;
        p.at(bx + i, gr - 96 + j, C(t));
      }
    }
  }
  // The headhouse on top: concrete lit on its left, a row of small windows in iron, its coping.
  for (let j = 0; j < 8; j++) for (let i = 0; i < 46; i++) p.at(x - 2 + i, gr - 104 + j, i === 0 ? C(3) : i === 45 ? C(0) : j === 7 ? C(0) : C(2));
  p.run(x - 3, gr - 105, 48, 1, C(1));
  p.run(x - 3, gr - 106, 48, 1, C(2));
  for (let k = 0; k < 4; k++) sash(p, { frame: IRON, glass: MILL_GLASS, wall: SILO_CONCRETE }, x + 2 + k * 11, gr - 102, 6, 4, { mullion: false, sill: false });
  // The board with the mill's name, blocks and no letters.
  p.run(x + 6, gr - 70, 30, 7, tone(IRON, 0));
  p.run(x + 6, gr - 70, 30, 1, tone(IRON, 2));
  for (let k = 0; k < 5; k++) p.run(x + 9 + k * 5, gr - 68, 3, 3, C(3));
  // The mill house: brick, its hipped roof of tiles (the eaves widest, as a roof is), round-headed windows over and square ones under.
  brickwork(p, MILL_BRICK, x + 44, gr - 52, 36, 52, 31, 3, 8);
  for (let r = 0; r < 9; r++) {
    const a = x + 58 - r * 2;
    const b = x + 66 + r * 2;
    for (let px = a; px < b; px++) p.at(px, gr - 61 + r, px < a + 2 ? tone(AK_TILES, 3) : px >= b - 2 ? tone(AK_TILES, 0) : r % 2 === 1 ? tone(AK_TILES, 1) : (px + r) % 4 === 0 ? tone(AK_TILES, 3) : tone(AK_TILES, 2));
  }
  p.run(x + 42, gr - 52, 40, 1, tone(AK_TILES, 0));
  for (const wx of SILO_WINDOWS) {
    sash(p, { frame: IRON, glass: MILL_GLASS, wall: MILL_BRICK }, wx, gr - 44, 5, 11, { arch: true });
    voussoirs(p, SANDSTONE, wx, gr - 44, 5);
    sash(p, { frame: IRON, glass: MILL_GLASS, wall: MILL_BRICK }, wx, gr - 22, 5, 9, { transom: 4 });
    p.run(wx - 1, gr - 23, 7, 1, tone(SANDSTONE, 2));
  }
}
function bjolsen() {
  const { x, g: gr } = SILO;
  if (!seen(x - 4, x + 84)) return;
  prop("silo", [SILO_CONCRETE, IRON, MILL_GLASS, MILL_BRICK, AK_TILES, SANDSTONE], "bjolsen", 86, 106, x - 3, gr - 106, bjolsenFront);
  for (const wx of SILO_WINDOWS) {
    light(wx + 1, gr - 40, 1, 6);
    light(wx + 3, gr - 40, 1, 6);
    light(wx + 1, gr - 21, 1, 7);
    light(wx + 3, gr - 21, 1, 7);
  }
}

/** The first fall: over the end of the terrace, between wet rocks, into its pool. */
function fall1(t: number) {
  const c = 89;
  R(c * TILE - 2, T1 * TILE - 2, 3 * TILE + 4, 3, RIVER.wetStone);
  fallWater(FALL1, t);
  // The cliff it falls down, behind: wet rock streaked dark.
  for (let x = 89 * TILE + FALL1.w; x < 92 * TILE; x++) R(x, T1 * TILE, 1, (T2 - T1) * TILE, (x * 5) % 7 < 2 ? RIVER.wetStoneDark : RIVER.wetStone);
}

/** The water wheel at Hjula, the level's picture: an oak rim on eight spokes round an iron hub, turning; the buckets are the carriers, drawn by `bucket`. */
function wheel(t: number) {
  const { cx, cy, r } = WHEEL;
  const a0 = orbitAngle(BUCKETS[0], t);
  // The rim: two rings of planks, with the boards' joints turning with it.
  for (let k = 0; k < 360; k++) {
    const a = (k / 360) * Math.PI * 2;
    for (const [rr, col] of [
      [r + 8, RIVER.wheelDark],
      [r + 7, RIVER.wheel],
      [r + 6, RIVER.wheelLight],
      [r - 6, RIVER.wheelDark],
      [r - 7, RIVER.wheel]
    ] as const)
      R(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr), 1, 1, col);
  }
  // Paddles between the rings, at every sixteenth of a turn, going round.
  for (let k = 0; k < 16; k++) {
    const a = a0 + (k / 16) * Math.PI * 2;
    for (let rr = r - 6; rr <= r + 7; rr++) R(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr), 2, 2, RIVER.wheelDark);
  }
  // Eight spokes to the hub.
  for (let k = 0; k < 8; k++) {
    const a = a0 + (k / 8) * Math.PI * 2 + Math.PI / 16;
    for (let rr = 6; rr < r - 6; rr += 1) {
      const x = Math.round(cx + Math.cos(a) * rr);
      const y = Math.round(cy + Math.sin(a) * rr);
      R(x, y, 2, 2, rr % 9 === 0 ? RIVER.wheelDark : RIVER.wheel);
    }
  }
  nestingBox(a0 + BOX.at);
  spilt(a0 + BOX.at);
  // The hub and its axle on a stone pier.
  R(cx - 6, cy - 6, 12, 12, RIVER.hub);
  R(cx - 4, cy - 4, 8, 8, mix(RIVER.hub, WHITE, 0.25));
  R(cx - 1, cy - 1, 2, 2, INK);
  // Water running off the paddles on the way up the far side.
  if (!view.reduced)
    for (let k = 0; k < 6; k++) {
      const a = a0 + (k / 6) * Math.PI * 2;
      if (Math.cos(a) < 0.2 || Math.sin(a) > 0.6) continue;
      const x = Math.round(cx + Math.cos(a) * (r + 7));
      const y = Math.round(cy + Math.sin(a) * (r + 7));
      for (let d = 0; d < 3; d++) R(x + 1, y + 4 + ((t / 3 + d * 5 + k * 3) % 14), 1, 2, RIVER.fallShade);
    }
}

/**
 * Somebody has moved into the wheel (order 160, line 1's trail): there is a nesting box in it, a white one with a red roof, put up where it was dry and out of the wind that
 * day, and too small in the door for whoever it was: he has left his feathers in the hole. Then the wheel went round, as it always has done. It is inside the rim, between
 * two buckets, where nobody can stand and nothing is in the way, and goes by him for as long as he waits and rides: down, up, and over on its head. (It was a nest, and the
 * readers took a nest of sticks with feathers in it for the bird himself, tumbling: `tools/review/o160/after.md`.)
 */
const BOX = { at: Math.PI / 6, hole: 12.5, spills: 4 };
/** Its own colours: white boards, their seams and their shaded side; the red gable, lit along its boards; what is in the hole. */
const BOX_INK = { board: "#f8f2e4", seam: "#ddd2be", shade: "#c3b7a6", roof: "#b04a3c", dusk: "#8d3a33", top: "#e08a70", dark: "#17131a", line: "#54463f" };
/** His feathers, out of the hole: which way (from straight up, with the clock) and how far. Both hang out of it on one side, as out of a full drawer. */
const LEFT_IN_IT = [[2.05, 15], [2.75, 12]] as const;
/** What is at (u, v): from its middle along the rim, and up from its floor. */
function boxAt(u: number, v: number): string | null {
  const side = Math.abs(u);
  const w = v - BOX.hole;
  for (const [turn, long] of LEFT_IN_IT) {
    const along = u * Math.sin(turn) + w * Math.cos(turn);
    if (along > 1 && along < long && Math.abs(u * Math.cos(turn) - w * Math.sin(turn)) <= (along > long - 3 ? 0.6 : 1.5)) return BOX_INK.dark;
  }
  const fromHole = Math.hypot(u, w);
  if (fromHole < 4.4) return BOX_INK.dark;
  // The gable, all red, well out past the walls.
  const ridge = 34 - side * 1.1;
  if (v > 19 && v < ridge && side <= 13) return v >= ridge - 1.6 ? BOX_INK.top : v < 20 ? BOX_INK.line : u > 5 ? BOX_INK.dusk : BOX_INK.roof;
  if (side > 9.5 || v < 0 || v > 19) return null;
  if (side > 8.5 || v < 1) return BOX_INK.line;
  if (fromHole < 5.4) return BOX_INK.shade;
  return u > 5 ? BOX_INK.shade : Math.round(v) % 6 === 0 ? BOX_INK.seam : BOX_INK.board;
}
/** Turned as the wheel is, a pixel of the screen at a time, each row's own colours in runs. */
function nestingBox(a: number) {
  const { cx, cy, r } = WHEEL;
  const [ox, oy] = [Math.cos(a), Math.sin(a)];
  // Its floor is on the rim's inner ring, its roof toward the hub.
  const [fx, fy] = [cx + ox * (r - 8), cy + oy * (r - 8)];
  const [mx, my] = [Math.round(fx - ox * 14), Math.round(fy - oy * 14)];
  for (let y = my - 20; y <= my + 20; y++) {
    let [from, was]: [number, string | null] = [0, null];
    for (let x = mx - 20; x <= mx + 21; x++) {
      const [dx, dy] = [x - fx, y - fy];
      const c = x > mx + 20 ? null : boxAt(dx * oy - dy * ox, -(dx * ox + dy * oy));
      if (c === was) continue;
      if (was) R(from, y, x - from, 1, was);
      [from, was] = [x, c];
    }
  }
}
/** What falls out of it as it goes over on its head, every time round: a little straw, and a black feather that takes its time. By how far round it is, so it is the same each time. */
const STRAW = ["#e9d6a0", "#cbb078"];
function spilt(a: number) {
  if (view.reduced) return;
  // Steps since it was so far over that nothing stays in it: on its way up, a good bit before the top. (The wheel goes against the clock: the angle falls.)
  const over = -0.3 * Math.PI;
  const turn = Math.PI * 2;
  const age = ((((over - a) % turn) + turn) % turn) * (Math.abs(WHEEL.period) / turn);
  const top = { x: WHEEL.cx + Math.cos(over) * 42, y: WHEEL.cy + Math.sin(over) * 42 };
  for (let i = 0; i < BOX.spills; i++) {
    const k = age - i * 9;
    const light = i % 3 === 1;
    const y = light ? k * 0.55 : k * 0.5 + k * k * 0.006;
    if (k < 0 || top.y + y > WHEEL.cy + WHEEL.r) continue;
    const x = Math.round(top.x + i * 4 - 4 - k * 0.1 + Math.sin(k / (light ? 11 : 17) + i) * (light ? 6 : 2));
    const flat = Math.cos(k / 11 + i) > 0;
    if (light) R(x, Math.round(top.y + y), flat ? 6 : 3, flat ? 1 : 3, "#14121a"), R(x + (flat ? 6 : 1), Math.round(top.y + y) + (flat ? 0 : 3), flat ? 2 : 1, flat ? 1 : 2, "#e6e0ee");
    else R(x, Math.round(top.y + y), flat ? 4 : 1, flat ? 1 : 3, STRAW[i & 1]);
  }
}

/** A bucket on the wheel: a wooden trough on a pin, level as it goes round; its top is what he stands on. */
function bucket(at: { x: number; y: number }) {
  const { x, y } = at;
  R(x, y, 2 * TILE, 3, RIVER.wheelLight);
  R(x, y, 2 * TILE, 1, mix(RIVER.wheelLight, WHITE, 0.3));
  R(x + 1, y + 3, 2 * TILE - 2, 4, RIVER.wheel);
  R(x + 3, y + 7, 2 * TILE - 6, 2, RIVER.wheelDark);
  for (let k = 5; k < 2 * TILE - 2; k += 7) R(x + k, y + 3, 1, 4, RIVER.wheelDark);
  R(x + TILE - 1, y - 3, 2, 3, RIVER.hub);
  R(x + 2, y + 4, 2 * TILE - 4, 1, mix(P.water, P.foam, 0.4));
}

/**
 * Hjula veveri behind the wheel: red brick in courses over a plinth of cut stone, a sandstone band between its floors, two floors of
 * round-headed iron windows under sandstone arches (one bricked up long ago, one with the lamp on), a loading door of planks near the top
 * with its hoist beam, rope and block, ivy up the corner, its roof's slate edge under the map's ledge, a board with its name in blocks;
 * its chimney, the bracteate's perch.
 */
const HJ = { x0: 99 * TILE, x1: 108 * TILE, top: 13 * TILE + 4, g: T2 * TILE };
/** The loading door's left edge. */
const HJ_DOOR = HJ.x1 - 30;
/** Its windows, [x, y, what]: 0 glass, 1 bricked up, 2 the lamp on. None under the loading door. */
const HJ_WINDOWS: [number, number, number][] = [];
for (const y of [HJ.top + 12, HJ.top + 54])
  for (let x = HJ.x0 + 8; x + 10 < HJ.x1 - 4; x += 20) {
    if (y === HJ.top + 12 && x + 11 > HJ_DOOR - 2) continue;
    HJ_WINDOWS.push([x, y, HJ_WINDOWS.length === 2 ? 1 : HJ_WINDOWS.length === 4 ? 2 : 0]);
  }
function hjulaFront(g: Grid) {
  const { x0, x1, top, g: gr } = HJ;
  const p = pen(g, x0 - 3, top - 3);
  brickwork(p, MILL_BRICK, x0, top + 1, x1 - x0, gr - 10 - top - 1, 41, 4, 8);
  ashlar(p, CUT_STONE, x0, gr - 10, x1 - x0, 10, 42, 5, 12);
  for (let x = x0 - 2; x < x1 + 2; x++) {
    p.at(x, top + 44, tone(SANDSTONE, 3));
    p.at(x, top + 45, tone(SANDSTONE, 2));
    p.at(x, top + 46, tone(SANDSTONE, 0));
  }
  // The windows: iron frames of small panes, round-headed under arches of sandstone, sills; the bricked-up one filled with darker
  // brick set back in its reveal.
  for (const [x, y, what] of HJ_WINDOWS) {
    if (what === 1) {
      brickwork(p, INFILL, x + 1, y, 7, 20, 43, 4, 8, false);
      for (let j = 0; j < 20; j++) p.at(x, y + j, tone(MILL_BRICK, 0));
      p.run(x + 1, y, 7, 1, tone(INFILL, 0));
    } else sash(p, { frame: IRON, glass: MILL_GLASS, wall: MILL_BRICK }, x, y - 1, 9, 21, { arch: true, panes: 3, sill: false });
    voussoirs(p, SANDSTONE, x, y - 1, 9);
    p.run(x - 1, y + 20, 11, 1, tone(SANDSTONE, 3));
    p.run(x - 1, y + 21, 11, 1, tone(MILL_BRICK, 0));
  }
  // The loading door: planks bound in iron in a frame of sandstone under its lintel; the hoist beam over it, its rope and block.
  const lx = HJ_DOOR;
  p.run(lx - 1, top + 2, 16, 2, tone(SANDSTONE, 2));
  p.run(lx - 1, top + 2, 16, 1, tone(SANDSTONE, 3));
  for (let y = top + 4; y < top + 24; y++)
    for (let i = 0; i < 14; i++) p.at(lx + i, y, i === 0 ? tone(TIMBER, 3) : i === 13 ? tone(TIMBER, 0) : i % 3 === 0 ? tone(TIMBER, 0) : y === top + 8 || y === top + 19 ? tone(IRON, i % 4 === 1 ? 3 : 1) : hash(i, y >> 2, 5, 73) < 0.2 ? tone(TIMBER, 1) : tone(TIMBER, 2));
  for (let i = 0; i < 22; i++) {
    p.at(lx - 4 + i, top - 2, tone(TIMBER, 2));
    p.at(lx - 4 + i, top - 1, i === 21 ? tone(TIMBER, 1) : tone(TIMBER, 2));
    p.at(lx - 4 + i, top, tone(TIMBER, 0));
  }
  for (let y = top + 1; y < top + 31; y++) p.at(lx + 15, y, METAL.wire);
  p.run(lx + 13, top + 31, 5, 3, RIVER.hub);
  p.run(lx + 13, top + 31, 5, 1, mix(RIVER.hub, WHITE, 0.15));
  p.at(lx + 15, top + 34, METAL.wire);
  p.at(lx + 16, top + 35, METAL.wire);
  // The roof's slate edge, under the map's ledge (its top is the ledge's: nothing lit of its own).
  for (let x = x0 - 3; x < x1 + 3; x++) {
    p.at(x, top - 2, tone(AK_SLATE, 1));
    p.at(x, top - 1, tone(AK_SLATE, 1));
    p.at(x, top, tone(AK_SLATE, 0));
  }
  // The board on the front, its name in blocks of sandstone (no letters).
  p.run(x0 + 18, top + 35, 76, 8, tone(IRON, 0));
  p.run(x0 + 18, top + 35, 76, 1, tone(IRON, 2));
  for (let i = 0; i < 9; i++) p.run(x0 + 22 + i * 8, top + 37, 5, 3, tone(SANDSTONE, 2));
  // Ivy up the left corner, its leaves lit where they face the light.
  for (let y = top + 8; y < gr - 6; y++) {
    const w = 3 + Math.round(2 * Math.sin(y * 0.3)) + ((y * 7) % 5 === 0 ? 2 : 0);
    for (let i = 0; i < w; i++) p.at(x0 - 1 + i, y, (y * 3 + i) % 7 < 2 ? PLANTS.leavesShine : i === w - 1 || (y + i) % 5 === 0 ? PLANTS.hedgeDark : PLANTS.hedge);
  }
}
/**
 * What answers him (order 55, `alive/answers.ts`): the plants of the river's banks (broad-leaved weeds in the banks' greens, leaflets
 * catching the light) bend aside as he walks through them and spring back; and two pigeons on the sills of Hjula veveri's lower windows
 * fly off as he comes along the bank, and are back once he has long gone (the old mills' own birds; nothing glammed here is a pigeon).
 */
const BANK_PLANT = plant("plants on the river's banks", [{ dx: -3, h: 5, leaf: true }, { dx: 0, h: 7, leaf: true }, { dx: 3, h: 6, leaf: true }], [P.grassDark, PLANTS.leaves, PLANTS.leavesShine], "bank plants");
/** Tufts along the banks' grass between two columns, every so often by a hash of the place: only on grass with open air over it. */
const bankPlants = (c0: number, c1: number) => {
  const out: { x: number; y: number }[] = [];
  for (let x = c0 * TILE + 5; x < c1 * TILE; x += 26 + Math.floor(hash(x, 5, 55) * 30)) {
    const c = Math.floor(x / TILE);
    const r = surfaceRow(c);
    if (at(c, r) === "#" && at(c, r - 1) === ".") out.push({ x, y: r * TILE });
  }
  return out;
};
// The second on the last lower window's sill since order 56 (it sat over the bench's mark, 9.5 pixels from it).
const SILL_PIGEONS = flock("pigeons on Hjula's sills", PIGEON, [
  { x: HJ.x0 + 48 + 4, y: HJ.top + 54 + 20, facing: -1 },
  { x: HJ.x0 + 128 + 4, y: HJ.top + 54 + 20, facing: 1 }
]);
const BANKS = [
  tufts("plants on the banks by the dam", BANK_PLANT, bankPlants(4, 62)),
  tufts("plants on the banks by the mills", BANK_PLANT, bankPlants(62, 155)),
  tufts("plants on the banks down to Vaterland", BANK_PLANT, bankPlants(155, 250))
];
// Registered for the play's step (and the tests); drawn in two parts, the pigeons behind the wheel, the plants in front of the mills.
answers("akerselva", [SILL_PIGEONS, ...BANKS]);

function hjula(t: number) {
  const { x0, x1, top, g: gr } = HJ;
  if (seen(x0 - 4, x1 + 4)) {
    prop("weaving mill", [MILL_BRICK, INFILL, CUT_STONE, SANDSTONE, IRON, MILL_GLASS, TIMBER, AK_SLATE], "hjula", x1 - x0 + 6, gr - top + 3, x0 - 3, top - 3, hjulaFront);
    for (const [x, y, what] of HJ_WINDOWS) {
      if (what === 1) continue;
      // The lamp on behind one of them, by day too.
      if (what === 2) {
        R(x + 1, y + 4, 3, 9, LAMP);
        R(x + 5, y + 4, 3, 9, LAMP);
      }
      light(x + 1, y + 4, 3, 16);
      light(x + 5, y + 4, 3, 16);
    }
  }
  chimney(103 * TILE + 4, 8 * TILE + 6, 13 * TILE - 2, t);
}


/** The tailrace and its foam under the wheel, in front. */
function tailraceFoam(t: number) {
  const tt = view.reduced ? 0 : t;
  for (let k = 0; k < 7 * TILE; k += 5) R(115 * TILE + ((k + Math.floor(tt * 0.8)) % (7 * TILE)), T2 * TILE + 1 + (k % 3), 3, 1, P.foam);
  for (let k = 0; k < 6; k++) R(WHEEL.cx + 4 + k * 7 + ((tt / 5 + k) % 3), T2 * TILE - 2 - ((k * 5 + Math.floor(tt / 4)) % 4), 2, 1, RIVER.spray);
}

/** Runesmia: a smithy of cut stone on the rock by the wheel under a roof of slate, its chimney; its forge glowing in the door; an anvil on its block outside. */
const SMIA = { x: 124 * TILE + 4, g: 12 * TILE, w: 4 * TILE - 4 };
function runesmiaFront(g: Grid) {
  const { x, g: gr, w } = SMIA;
  const p = pen(g, x - 4, gr - 51);
  ashlar(p, CUT_STONE, x, gr - 40, w, 40, 51, 5, 9, 8);
  // The roof of slate in courses, its left verge lit, its right in shade, the ridge.
  for (let i = 0; i < 10; i++) {
    const a = x - 4 + i * 2;
    const b = a + w + 8 - i * 4;
    for (let px = a; px < b; px++) p.at(px, gr - 41 - i, i === 9 ? tone(AK_SLATE, 3) : px < a + 2 ? tone(AK_SLATE, 3) : px >= b - 2 ? tone(AK_SLATE, 0) : i % 2 === 0 && (px + i) % 6 === 0 ? tone(AK_SLATE, 1) : i === 0 ? tone(AK_SLATE, 1) : tone(AK_SLATE, 2));
  }
}
/** The anvil on its block outside: the block's end grain, the anvil's face lit, its waist, its horn to the left. 18 x 12. */
function anvilFront(g: Grid) {
  const p = pen(g, 0, 0);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) p.at(6 + i, 4 + j, i === 0 ? tone(TIMBER, 3) : i === 9 ? tone(TIMBER, 0) : j === 0 ? tone(TIMBER, 3) : (j + i) % 4 === 0 ? tone(TIMBER, 1) : tone(TIMBER, 2));
  for (let i = 0; i < 14; i++) {
    p.at(4 + i, 0, tone(IRON, 3));
    p.at(4 + i, 1, i === 13 ? tone(IRON, 0) : tone(IRON, 2));
  }
  for (let i = 3; i < 11; i++) p.at(4 + i, 2, tone(IRON, 1));
  for (let i = 5; i < 9; i++) p.at(4 + i, 3, tone(IRON, 0));
  p.run(0, 0, 4, 1, tone(IRON, 3));
  p.run(2, 1, 2, 1, tone(IRON, 1));
}
function runesmia(v: View) {
  const d = v.doors.get("qr");
  const { x, g: gr, w } = SMIA;
  if (seen(x - 6, x + w + 6)) prop("smithy", [CUT_STONE, AK_SLATE, TIMBER, IRON], "runesmia", w + 8, 51, x - 4, gr - 51, runesmiaFront);
  chimney(x + 6, gr - 64, gr - 46, v.t);
  if (d) {
    R(d.x - 2, d.bottom - d.h - 2, d.w + 4, d.h + 2, STONE.dark);
    R(d.x, d.bottom - d.h, d.w, d.h, d.open ? INK : mix(INK, RIVER.forge, 0.25));
    const flick = view.reduced ? 0 : Math.floor(v.t / 6) % 3;
    R(d.x + 3, d.bottom - 9 - flick, d.w - 6, 7 + flick, RIVER.forge);
    R(d.x + 5, d.bottom - 6, d.w - 10, 4, FIRE.core);
    light(d.x + 2, d.bottom - 12, d.w - 4, 10, "soft");
  }
  if (seen(x + 26, x + 48)) prop("anvil", [TIMBER, IRON], "runesmia", 18, 12, x + 28, gr - 12, anvilFront);
}

/** The footbridge over the tailrace: its deck is the map's ledge; a railing of posts with a top rail and a brace in each bay, on legs of wet timber braced down to the water. */
const FOOT = { x0: 115 * TILE, x1: 122 * TILE, y: 12 * TILE };
function footbridgeFront(g: Grid) {
  const { x0, x1, y } = FOOT;
  const p = pen(g, x0 - 1, y - 13);
  const W = (i: number) => tone(WOOD, i);
  const bottom = T2 * TILE;
  // The legs under it, wet toward the water, a waling across them and a brace between each two.
  const legs: number[] = [];
  for (let x = x0 + TILE; x < x1; x += 2 * TILE) legs.push(x);
  for (const lx of legs)
    for (let yy = y + 5; yy < bottom; yy++)
      for (let i = 0; i < 3; i++) {
        const wet = yy > bottom - 14;
        p.at(lx + i, yy, i === 0 ? (wet ? tone(TIMBER, 2) : W(3)) : i === 2 ? tone(TIMBER, 0) : wet ? tone(TIMBER, 1) : hash(lx, i, yy >> 2, 74) < 0.2 ? W(1) : W(2));
      }
  for (let k = 0; k + 1 < legs.length; k++) {
    const a = legs[k] + 3;
    const b = legs[k + 1];
    for (let x = a; x < b; x++) {
      p.at(x, y + 40, W(2));
      p.at(x, y + 41, tone(TIMBER, 0));
      const u = (x - a) / (b - a);
      p.at(x, Math.round(y + 44 + u * 40), W(1));
    }
  }
  // The railing: posts every two tiles lit on their left with a cap, a top rail with a glint now and then, a middle rail, a brace.
  const posts: number[] = [];
  for (let x = x0; x <= x1; x += 2 * TILE) posts.push(x);
  for (let k = 0; k + 1 < posts.length; k++)
    for (let x = posts[k] + 2; x < posts[k + 1]; x++) {
      const u = (x - posts[k] - 2) / (posts[k + 1] - posts[k] - 2);
      p.at(x, Math.round(y - 3 - u * 6), W(1));
    }
  for (let x = x0; x <= x1 + 1; x++) {
    p.at(x, y - 12, (x - x0) % 11 === 5 ? W(3) : W(2));
    p.at(x, y - 11, W(1));
    p.at(x, y - 6, W(1));
  }
  for (const x of posts)
    for (let yy = y - 13; yy < y; yy++) {
      p.at(x, yy, yy === y - 13 ? W(2) : W(3));
      p.at(x + 1, yy, yy === y - 13 ? W(2) : W(1));
    }
}
function footbridge() {
  const { x0, x1, y } = FOOT;
  if (seen(x0 - 4, x1 + 6)) prop("footbridge", [WOOD, TIMBER], "tailrace", x1 - x0 + 4, T2 * TILE - y + 13, x0 - 1, y - 13, footbridgeFront);
}


/** The arch of the footbridge in Nydalen, over the salmon's pool: planks along the ramp (its top where he walks, as it was), their joints, the stringer under them; a rail on posts; two stilts down into the pool. */
function archBridgeFront(g: Grid) {
  const a = FOOTBRIDGE.points[0][0];
  const b = FOOTBRIDGE.points[3][0];
  const p = pen(g, a - 1, T1 * TILE - 36);
  const W = (i: number) => tone(WOOD, i);
  const yAt = (x: number) => Math.round(rampHeight([FOOTBRIDGE], x) ?? 0);
  // Two stilts at the knees of the ramp, down into the pool.
  for (const sx of [FOOTBRIDGE.points[1][0] + 2, FOOTBRIDGE.points[2][0] - 4])
    for (let yy = yAt(sx) + 5; yy < T1 * TILE + 8; yy++) {
      p.at(sx, yy, W(3));
      p.at(sx + 1, yy, yy > T1 * TILE - 2 ? tone(TIMBER, 0) : W(1));
    }
  for (let x = a; x < b; x++) {
    const y = yAt(x);
    p.at(x, y, W(3));
    p.at(x, y + 1, x % 4 === 0 ? W(1) : W(2));
    p.at(x, y + 2, x % 4 === 0 ? W(1) : W(2));
    p.at(x, y + 3, W(0));
    p.at(x, y + 4, tone(TIMBER, 1));
    // The rail along it, a glint now and then; a middle rail; a post every eight pixels.
    p.at(x, y - 10, x % 13 === 6 ? W(3) : W(1));
    p.at(x, y - 5, W(1));
    if (x % 8 === 0) for (let yy = y - 10; yy < y; yy++) p.at(x, yy, W(0));
  }
}
function archBridge() {
  const a = FOOTBRIDGE.points[0][0];
  const b = FOOTBRIDGE.points[3][0];
  if (seen(a - 4, b + 4)) prop("arch bridge", [WOOD, TIMBER], "nydalen", b - a + 2, 44, a - 1, T1 * TILE - 36, archBridgeFront);
}


/** The flume that crosses high over the curtain: a channel of wet planks bound in iron with the water in it, on three trestles of splayed legs braced in an X, their feet on stones; spilling its water through the gap. */
const FLUME = { y: 13 * TILE - 6, x0: 131 * TILE, x1: CURTAIN.x + CURTAIN.w };
const TRESTLES = [FLUME.x0 + 20, FLUME.x0 + 92, FLUME.x1 - 30];
function flumeFront(g: Grid) {
  const { y, x0, x1 } = FLUME;
  const p = pen(g, x0, y - 2);
  const W = (i: number) => tone(TIMBER, i);
  const bottom = T2 * TILE;
  // The trestles first, under the channel.
  for (const x of TRESTLES) {
    const h = bottom - y - 7;
    for (let k = 0; k < h; k++) {
      const spread = Math.floor((k / h) * 8);
      for (const [lx, lit] of [[x - spread, true], [x + 10 + spread, false]] as const) {
        p.at(lx, y + 7 + k, lit ? W(3) : W(2));
        p.at(lx + 1, y + 7 + k, lit ? W(1) : W(0));
      }
    }
    // The X between its legs over its lower half, a tie at its middle, a cap under the channel; the feet on stones.
    const ym = y + 7 + Math.floor(h / 2);
    for (let k = 0; k < h - Math.floor(h / 2) - 3; k++) {
      const u = k / (h - Math.floor(h / 2) - 3);
      const half = 4 + u * 4;
      p.at(Math.round(x + 5 - half + u * 2 * half), ym + 2 + k, W(1));
      p.at(Math.round(x + 5 + half - u * 2 * half), ym + 2 + k, W(1));
    }
    for (let i = -3; i < 15; i++) {
      p.at(x + i, ym, W(2));
      p.at(x + i, ym + 1, W(0));
      p.at(x + i, y + 7, W(1));
      p.at(x + i, y + 8, W(0));
    }
    for (const fx of [x - 9, x + 17])
      for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) p.at(fx + i - 1, bottom - 3 + j, j === 0 ? tone(CUT_STONE, 3) : i === 4 ? tone(CUT_STONE, 0) : tone(CUT_STONE, 2));
  }
  // The channel: the water in it with foam, its lip, boards in two courses, an iron strap every sixteen pixels.
  for (let x = x0; x < x1; x++) {
    p.at(x, y - 2, hash(x >> 1, 0, 3, 75) < 0.18 ? P.foam : P.water);
    p.at(x, y - 1, mix(P.water, INK, 0.15));
    p.at(x, y, W(2));
    for (let j = 1; j < 7; j++) p.at(x, y + j, j === 3 ? W(0) : j === 6 ? W(0) : (x - x0) % 16 === 8 ? tone(IRON, j === 1 ? 3 : 1) : hash(x >> 2, j, 4, 75) < 0.2 ? W(1) : W(2));
  }
}
function flume(t: number) {
  const { y, x0, x1 } = FLUME;
  if (seen(x0 - 4, x1 + 4)) prop("flume", [TIMBER, IRON, CUT_STONE], "curtain", x1 - x0, T2 * TILE - y + 2, x0, y - 2, flumeFront);
  fallWater(CURTAIN, t);
}


/** Behind the curtain: the cave's wet back wall, so it reads as a hollow in the rock. */
function caveBack() {
  for (let x = 137 * TILE; x < 144 * TILE; x++) {
    const top = x < 142 * TILE ? (T2 + 1) * TILE : T2 * TILE;
    R(x, top, 1, (T2 + 4) * TILE - top, (x * 7) % 11 < 2 ? RIVER.wetStoneDark : mix(RIVER.wetStoneDark, INK, 0.3));
  }
}

/** Aamodt bru: a chain bridge of 1852, its two towers of cut stone with their arches and caps, the chains hanging between them link by link and anchored either side, the hangers down to a railing of cast iron along the deck (the map's ledge). One piece. */
const AAM = { left: 171 * TILE + 8, right: 187 * TILE + 8, top: 20 * TILE, deck: T3 * TILE };
function aamodtFront(g: Grid) {
  const { left, right, top, deck } = AAM;
  const p = pen(g, left - 36, top - 9);
  const I = (i: number) => tone(IRON, i);
  const chainY = (x: number) => {
    const k = (x - left) / (right - left);
    return top + 2 + (deck - top - 10) * 4 * k * (1 - k);
  };
  // The railing along the deck: a top rail with a glint, a lattice of diagonals, the bottom rail.
  for (let x = left + 7; x < right - 7; x++) {
    p.at(x, deck - 10, (x - left) % 12 === 6 ? I(3) : I(2));
    p.at(x, deck - 2, I(1));
    for (let j = 1; j < 8; j++) if ((x - left + j) % 8 === 0 || (x - left - j) % 8 === 0) p.at(x, deck - 10 + j, I(1));
  }
  // The hangers, each from the chain to the rail, a clamp where it meets the chain.
  for (let x = left; x <= right; x++)
    if ((x - left) % 12 === 6) {
      const cy = Math.round(chainY(x));
      for (let y = cy + 2; y < deck - 10; y++) p.at(x, y, I(1));
      p.at(x, cy + 2, I(3));
    }
  // The chains: links in turn lit and dark, two pixels deep; the backstays down to their anchors either side.
  for (let x = left; x <= right; x++) {
    const y = Math.round(chainY(x));
    p.at(x, y, (x - left) % 4 < 2 ? I(3) : I(2));
    p.at(x, y + 1, (x - left) % 4 < 2 ? I(1) : I(0));
  }
  for (const [x0, dir] of [[left - 7, -1], [right + 7, 1]] as const) {
    const fall = deck - 6 - top - 2;
    for (let j = 0; j <= fall; j++) {
      const x = x0 + dir * Math.round((j / fall) * 26);
      p.at(x, top + 2 + j, j % 4 < 2 ? I(3) : I(2));
      p.at(x + dir, top + 2 + j, I(0));
    }
    const ax = x0 + dir * 26;
    for (let j = 0; j < 5; j++) for (let i = -3; i < 4; i++) p.at(ax + i, deck - 5 + j, j === 0 ? tone(CUT_STONE, 3) : i === 3 ? tone(CUT_STONE, 0) : tone(CUT_STONE, 2));
  }
  // The towers: cut stone in courses with quoins, an arch through each (dark, its ring of voussoirs), a cornice and a pyramid cap, the
  // saddle of iron where the chain passes over.
  for (const x of [left, right]) {
    ashlar(p, CUT_STONE, x - 7, top, 14, deck - top, x, 6, 7);
    for (let y = top + 8; y < top + 31; y++)
      for (let i = -5; i < 5; i++) {
        const r = 4.5;
        const cy = top + 8 + r;
        if (y < cy && Math.hypot(i + 0.5, y + 0.5 - cy) > r + 0.5) continue;
        p.at(x + i, y, i === -5 || y === top + 30 ? mix(STONE.light, INK, 0.5) : mix(STONE.light, INK, 0.62));
      }
    voussoirs(p, CUT_STONE, x - 5, top + 8, 10);
    for (let i = -9; i < 9; i++) {
      p.at(x + i, top - 4, tone(CUT_STONE, 2));
      p.at(x + i, top - 3, tone(CUT_STONE, 3));
      p.at(x + i, top - 2, i === 8 ? tone(CUT_STONE, 0) : tone(CUT_STONE, 2));
      p.at(x + i, top - 1, tone(CUT_STONE, 0));
    }
    for (let r = 0; r < 5; r++) for (let i = -7 + r; i < 7 - r; i++) p.at(x + i, top - 5 - r, i < -5 + r ? tone(CUT_STONE, 3) : i >= 5 - r ? tone(CUT_STONE, 0) : tone(CUT_STONE, 2));
    p.run(x - 2, top - 9, 4, 1, I(2));
    p.run(x - 3, top + 1, 6, 2, I(1));
    p.run(x - 3, top + 1, 6, 1, I(3));
  }
}
function aamodt() {
  const { left, right, top, deck } = AAM;
  if (seen(left - 40, right + 40)) prop("chain bridge", [CUT_STONE, IRON], "aamodt", right - left + 72, deck - top + 9, left - 36, top - 9, aamodtFront);
}


/** The last fall's weir, and its water into the pool at Vaterland. */
function fall3(t: number) {
  R(193 * TILE, T3 * TILE - 3, TILE + 4, 4, STONE.light);
  fallWater(FALL3, t);
}

/** Vaterland's old wooden houses on the far bank, behind the stone the rune stands on: boards painted ochre, red and green on a footing of stone, white corner boards and frieze, framed windows of six panes, a roof of red tiles with its barge boards, a chimney. */
const VATERLAND: [number, number, string, string][] = [
  // The ochre a paler ochre (order 53): the old paint came within 2.2 of a coin's gold, and a coin stands in front of it.
  [239.5, 46, mix(PAINT.ochre, FACADE.blocks[4], 0.35), mix(PAINT.ochreLine, FACADE.blocks[4], 0.3)],
  // Order 88 (G36): the red house quietened behind the lane (it stood within a tenth of the figures' saturation).
  [243, 40, quiet(PAINT.red), quiet(PAINT.redLine)],
  [247, 52, PAINT.mint, PAINT.mintLine]
];
/** White paint on wood: corner boards, frieze, window frames. */
const TRIM_PAINT: Stuff = { name: "white trim", ramp: [mix(PAINT.trim, INK, 0.3), mix(PAINT.trim, INK, 0.16), mix(PAINT.trim, INK, 0.06), PAINT.trim] };
/** The houses' glass. */
const HOUSE_GLASS: Stuff = { name: "house glass", ramp: [mix(GLASS.farWindow, INK, 0.3), GLASS.farWindow, mix(GLASS.farWindow, WHITE, 0.3)] };
const VAT_ROOF = 15;
function vaterlandHouse(g: Grid, w: number, h: number, boards: Stuff, n: number) {
  woodenHouse(g, w, h, boards, n, { trim: TRIM_PAINT, glass: HOUSE_GLASS, tiles: AK_TILES, brick: MILL_BRICK, stone: CUT_STONE }, VAT_ROOF);
}
function vaterland() {
  VATERLAND.forEach(([c, h, wall, line], n) => {
    const x = c * TILE;
    const gr = surfaceRow(Math.floor(c)) * TILE;
    const w = 3 * TILE - 4;
    if (!seen(x - 6, x + w + 6)) return;
    const boards = painted(wall, line);
    prop("wooden house", [boards, TRIM_PAINT, HOUSE_GLASS, AK_TILES, MILL_BRICK, CUT_STONE], `vaterland ${n}`, w + 6, h + VAT_ROOF + 7, x - 3, gr - h - VAT_ROOF - 7, (g) => vaterlandHouse(g, w, h, boards, n));
    for (const wx of [x + 7, x + w - 15]) {
      light(wx, gr - h + 10, 3, 9);
      light(wx + 4, gr - h + 10, 3, 9);
    }
  });
}

/** Grass ground in summer: the front page's grass, a tuft or a flower now and then. */
function grassTop(c: number, x: number, y: number) {
  if ((c * 7) % 5 === 0) R(x + ((c * 3) % 11) + 2, y - 2, 1, 2, P.grassDark);
  if ((c * 11) % 13 === 0) {
    R(x + ((c * 5) % 9) + 3, y - 3, 1, 3, P.grassDark);
    R(x + ((c * 5) % 9) + 2, y - 4, 3, 1, (c % 2 ? PAINT.trim : LAMP));
  }
}

/** Rock (order 26, from the textured set): wet stone by the river in facets, the cracks between them dark, grass and leaves on its top, lichen on it, blue-dark where it is under water. */
const WET_ROCK: Grain = { name: "ak-rock", kind: "rock", ramp: [RIVER.wetStoneDark, mix(RIVER.wetStone, RIVER.wetStoneDark, 0.5), RIVER.wetStone, RIVER.wetStoneLight], band: [P.grassDark, PLANTS.leaves, P.grass], accent: { moss: STONE.moss } };
const SUNK_ROCK: Grain = { name: "ak-rock under", kind: "rock", ramp: [RIVER.wetStoneDark, mix(RIVER.wetStone, P.waterDeep, 0.5), mix(mix(RIVER.wetStone, RIVER.wetStoneLight, 0.5), P.waterDeep, 0.5), mix(RIVER.wetStoneLight, P.waterDeep, 0.5)] };
function rockTile(c: number, r: number, x: number, y: number, m: TileMap) {
  const water = (cc: number, rr: number) => m.tileAt(cc, rr) === "~";
  const under = (water(c - 1, r) && water(c - 1, r - 1)) || (water(c + 1, r) && water(c + 1, r - 1));
  textured(under ? SUNK_ROCK : WET_ROCK, c, r, x, y, m, null, edgesAt(m, c, r, null) & ~EDGE.WET);
  // The dark line where it meets the water, at the surface.
  if ((water(c - 1, r) && !water(c - 1, r - 1)) || (water(c + 1, r) && !water(c + 1, r - 1))) R(x, y + (m.isSolid(c, r - 1) ? 1 : 4), TILE, 2, RIVER.waterline);
}

/** Reeds and grass at the water's edges, in front. */
function reeds(t: number) {
  const sway = (k: number) => (view.reduced ? 0 : Math.round(Math.sin(t * 0.03 + k) * 1));
  for (const [c, row] of [[60, T1], [80, T1], [94, T2], [114, T2], [171, T3], [187, T3], [239, POOL - 1]] as const) {
    const x = c * TILE + (c % 2 ? 2 : 10);
    for (let k = 0; k < 5; k++) {
      const h = 8 + ((c + k * 3) % 6);
      R(x + k * 2 + sway(k), row * TILE - h, 1, h, RIVER.reed);
      if (k % 2 === 0) R(x + k * 2 + sway(k), row * TILE - h - 3, 1, 3, RIVER.reedTop);
    }
  }
}

/** A log's bark, darkest first: wet under, shaded, its face, lit along its top (order 32: the props kit's way, ADR 0051). */
const BARK: Stuff = { name: "log bark", ramp: [mix(RIVER.log, INK, 0.42), mix(RIVER.log, INK, 0.2), RIVER.log, RIVER.logLight] };
/** Its sawn ends: the rings, the wood between them, the cut face lit. */
const SAWN: Stuff = { name: "log end", ramp: [RIVER.logRing, mix(RIVER.logRing, RIVER.logEnd, 0.5), RIVER.logEnd] };

/**
 * A log of the river's timber, as the props kit draws a thing (order 32; ADR 0051): round, so lit along its top row and shaded
 * down to its wet underside; bark in long fissures along it with a knot or two; each end sawn, its face lit with a ring or two
 * and the bark's rim round it, the left end in the log's own shadow. Three logs a variant, by the carrier. Its top row is
 * where it was (the page paints it yellow: he stands on it), and so is its box; only what is above the water shows as it comes
 * up and goes under, and the foam round it as before.
 */
function drawLog(at: { x: number; y: number }, water: number, k: number) {
  const x = Math.round(at.x);
  const y = Math.round(at.y);
  const shown = Math.max(0, Math.min(6, water + FLOAT - at.y));
  if (shown <= 0) return;
  const rows = Math.ceil(shown);
  prop("log", [BARK, SAWN], `${k % 3}|${rows}`, 2 * TILE, rows, x, y, (g) => logPixels(g, k % 3, rows));
  R(x - 2, y + (rows < 6 ? rows : 5), 2 * TILE + 4, 1, P.foam);
}
function logPixels(g: Grid, k: number, rows: number) {
  const W = 2 * TILE;
  const B = (i: number) => tone(BARK, i);
  // Row by row from its top: lit, its upper side, its face, shaded, wet (under the foam when it floats).
  const SHADE = [3, 2, 2, 2, 1, 0];
  for (let r = 0; r < rows; r++)
    for (let c = 2; c < W - 2; c++) {
      let i = SHADE[r];
      // Fissures in the bark along the log, a few pixels long, darker; on its lit top, a lighter fleck now and then.
      if (r > 0 && r < 4 && hash(k, c >> 2, r, 7) < 0.22 && (c & 3) !== 0) i = Math.max(0, i - 1);
      if (r === 0 && hash(k, c, 0, 9) < 0.12) i = 2;
      dot(g, c, r, B(i));
    }
  // A knot or two: a dark eye in the bark with its lit lip.
  for (const kx of k === 0 ? [11] : k === 1 ? [7, 22] : [18]) {
    if (rows > 2) dot(g, kx, 2, B(0)), dot(g, kx + 1, 2, B(1)), dot(g, kx, 1, B(3));
  }
  // The sawn ends, two pixels each, as wide as before: the cut face lighter than the bark, its outer edge a shade darker, a ring
  // in it; the bark's rim over and under it.
  for (const [outer, inner, ring] of [[0, 1, 2], [W - 1, W - 2, 3]] as const)
    for (let r = 0; r < rows; r++) {
      const rim = r === 0 || r === 5;
      dot(g, outer, r, rim ? B(1) : tone(SAWN, 1));
      dot(g, inner, r, rim ? B(2) : r === ring ? tone(SAWN, 0) : tone(SAWN, 2));
    }
}

/** The flourish: the salmon run, leaping up the pool one after another, and a rainbow in the last fall's spray. */
function flourish(age: number) {
  const y = POOL * TILE;
  for (let i = 0; i < 10; i++) {
    const k = (age - i * 9) / 40;
    if (k < 0 || k > 1) continue;
    const x = (227 + (i % 5) * 2.2) * TILE + k * 24;
    const h = Math.sin(k * Math.PI) * 30;
    R(x, y - h - 6, 8, 4, CREATURE_SALMON);
    R(x + 6, y - h - 5, 3, 2, CREATURE_SALMON);
    R(x - 2, y - h - 7, 3, 2, mix(CREATURE_SALMON, INK, 0.2));
  }
  if (view.reduced || age < 20) return;
  const bands = ["#d9573a", "#f2a43a", "#f2d24a", "#6fb85a", "#4a7fd6"];
  const cx = 234 * TILE;
  bands.forEach((col, k) => {
    for (let a = 0; a < 40; a++) {
      const t = Math.PI * (0.15 + 0.7 * (a / 40));
      const rr = 30 - k * 2;
      R(Math.round(cx - Math.cos(t) * rr), Math.round(y - 4 - Math.sin(t) * rr), 2, 1, col);
    }
  });
}
const CREATURE_SALMON = "#d98b7a";

/** Its own sky (order 82, `docs/games/COLOUR.md`): a warm green afternoon by the falls: the sun in the west, the horizon green-gold, soft clouds. */
const LOOKS: LevelDef["looks"] = { day: { top: "#5f9fcf", band: ["#a8cdd0", 0.62], low: "#e6ebcd", sun: { x: 0.86, up: 64, colour: "#fff0b4" }, clouds: { kind: "puffs", n: 3, lit: "#fbf8e9", shade: "#d2d8c2", seed: 21 } } };

// Its light (order 124, ADR 0102): a high summer sun on the right, over the river's bends. It stands in shafts between the mills and goes on
// down into the water he crosses; the water throws it back up on the brick and the piers in a moving net; in the falls' spray hangs a bow.
const SUMMER = "#fff2cf";
const RIVER_SHADE = "#1f2a56";
const STRETCHES = [[8, 60, T1], [80, 88, T1], [94, 99, T2], [129, 136, T2], [146, 152, T2], [157, 170, T3], [188, 193, T3]] as const;
const OVER_BANKS = { colour: RIVER_SHADE, a: 0.5, gone: 0.6, deep: 17, long: 0.4, lean: -1.3 };
const RIVER_SUN: Shafts = { key: "river", colour: SUMMER, most: 0.86, lean: 0.72, h: 176, n: 10, span: 440, wide: [4, 18], from: [0.02, 0.4], to: [0.95, 1.3], seed: 64 };
const FALLS: LevelDef["falls"] = {
  day: {
    edges: {
      sky: { side: 1, top: true, lit: rgba("#fffdf0", 0.6), soft: [rgba("#fff4cc", 0.3), 5], shade: [[rgba("#7f9fb8", 0.2), 8], [rgba("#7894b4", 0.18), 3]] },
      far: { side: 1, top: true, lit: rgba("#fff6d4", 0.75), soft: [rgba("#fff0c0", 0.28), 3], shade: [[rgba("#23486a", 0.24), 9], [rgba("#1f3a62", 0.24), 4]] },
      mid: { side: 1, top: true, lit: rgba("#fff6d4", 0.75), soft: [rgba("#fff0c0", 0.28), 4], shade: [[rgba("#1f3a62", 0.26), 9], [rgba("#1f2f5a", 0.24), 4]] },
      between: { side: 1, top: true, lit: rgba("#fff6d4", 0.85), soft: [rgba("#fff0c0", 0.28), 3], shade: [[rgba("#1f2f5a", 0.28), 6], [rgba("#1c2850", 0.24), 3]] },
      back: { side: 1, top: true, lit: rgba("#fff6d4", 0.75), soft: [rgba("#fff0c0", 0.2), 4], shade: [[rgba("#1f2f5a", 0.24), 10], [rgba("#1c2850", 0.22), 4]] }
    },
    // In the cave behind the falls he stands in the river's own shade.
    him: { colour: "#fff2cf", shade: RIVER_SHADE, side: 1, at: (_l, x, y) => (x > 137 * TILE && x < 142 * TILE && y > (T2 + 0.5) * TILE ? -0.7 : 0.25) },
    most: {
      air: [["#fffadc", 0.88], ["#fff0c0", 0.32], ["#23566a", 0.36]],
      wall: [["#fff9e4", 0.75, { not: ["#5aa04a", "#7bb36e"] }], ["#fff2cf", 0.4], ["#b8e8f0", 0.34], ["#c0b8f0", 0.34], ["#c0e8d8", 0.34], ["#ffb0a0", 0.34, { not: ["#6b4a2f"] }]],
      ground: [["#fff2cf", 0.7], ["#fff9e4", 0.7], ["#1f2a56", 0.5]]
    },
    air(l) {
      sun(l, { x: 0.86, up: 64, tall: 92, r: 7, colour: "#fff6cc", glow: stepsOf("#fff4cc", 6, 0.72, 0.08), wide: 96 });
      const g = l.stage.depth(0.8);
      const y = Math.round(l.him) + 8;
      for (const f of [0.2, 0.4]) if (!l.keep?.has(f)) over(l.stage.depth(f), rgba("#23566a", f < 0.3 ? 0.26 : 0.36), y - 110, y + 90);
      lay(g, wash("river", "#fff0c0", 0.32, 0.86, 200), 0, y - 190, 1, false);
      // It is seen where it crosses the far bank's trees and mills, in the shade there, and not in the open sky.
      const o = -layerOrigin(0.9) + (l.lively ? Math.sin(l.t * 0.004) * 3 : 0);
      const mills = Math.round(sink(170, 0.26) - view.camY);
      if (!l.keep?.has(0.2)) within(l.stage.depth(0.2), shafts(RIVER_SUN), o, y - RIVER_SUN.h, [[0, mills - 48, view.w, mills + 10]]);
      if (!l.keep?.has(0.4)) stand(l.stage.depth(0.4), RIVER_SUN, o, y, crowns());
      if (l.lively) motes(g, l.t, 26, [255, 250, 220], 0.95, y - 140, y, 0.9, (x, r) => wave((x + 0.72 * r + view.camX) / 28, 9), 6);
    },
    wall(l, g) {
      cast(l, g, OVER_BANKS);
      const x = view.w * 0.86;
      for (const [c0, c1, row] of STRETCHES) {
        const y = row * TILE - 10 - view.camY;
        if (c1 * TILE + TILE < view.camX || c0 * TILE > view.camX + view.w || y > view.h) continue;
        g.save();
        g.beginPath();
        g.rect(c0 * TILE - view.camX, y, (c1 - c0 + 1) * TILE, 10);
        g.clip();
        road(g, l.t, x, y + 1, y + 10, [18, 30], [rgba(SUMMER, 0.4), rgba("#fff9e4", 0.75), "#ffffff"], 6, 1);
        g.restore();
      }
      // The net the river throws up on what stands over it.
      const net = [rgba("#fff6d8", 0.14), rgba("#fff9e4", 0.32)];
      ripples(l, g, net, 26);
      for (const z of ZONES) {
        const b = bow(46, 0.34);
        lay(g, b, z.x - 44 - view.camX, z.y + z.h - 52 - view.camY, 1, false);
      }
    },
    ground(l, g) {
      const seen = tops(l.map);
      foot(g, "banks", seen, RIVER_SHADE, [[12, 0.12], [26, 0.24], [48, 0.34], [84, 0.44]]);
      rake(g, l, tops(l.map, "K"), "piers", SUMMER, RIVER_SHADE, 1, 40, 150);
      const grass = tops(l.map, "#");
      const spots = dapple("banks", 256, 10, stepsOf(SUMMER, 3, 0.4), 34, 20);
      for (const s of grass) across(g, spots, -view.camX, s.y - view.camY, 1, false, Math.max(0, s.x0 - view.camX), Math.min(view.w, s.x1 - view.camX));
      thrown(g);
      const river = waters(l.map);
      sunken(l, g, "#fbf6d2", 0.4, 0.55, 46, river);
      onlyWater(g, river, 12, (y) => road(g, l.t, view.w * 0.86, y + 1, y + 18, [30, 54], [rgba(SUMMER, 0.4), rgba("#fff9e4", 0.7), "#ffffff"], 6, 1));
    }
  }
};

export const AKERSELVA: LevelDef = {
  id: "akerselva",
  closer: { down: [{ x0: 115 * TILE, x1: 116 * TILE, y: 12 * TILE, by: 0, short: 16 }, { x0: 127 * TILE, x1: 130 * TILE, y: 12 * TILE, by: 6, short: 28 }] },
  rune: 5,
  name: "Akerselva",
  landmark: { nb: "Nedover elva til Vaterland", en: "Down the river to Vaterland" },
  place: { nb: "Nedover elva fra Nydalen til Vaterland", en: "Down the river from Nydalen to Vaterland" },
  sky: "day",
  looks: LOOKS,
  falls: FALLS,
  bed: "river",
  places: [{ kind: "fall", x: 448, y: 192 }, { kind: "fall", x: 1440, y: 304 }, { kind: "fall", x: 2296, y: 368 }, { kind: "fall", x: 3120, y: 480 }],
  map: MAP,
  legend: { solid: "#K", oneWay: "=-_^", water: "~" },
  ramps: [FOOTBRIDGE],
  carriers: CARRIERS,
  // The raven's places (order 152): a light day. He calls at the first flag, where nobody answers; and in the last pool, past the end of the third stretch, he bathes, straight ahead of whoever
  // comes on the log. No stone under him: somebody would jump for it.
  ravens: {
    perches: [{ x: 520, y: 166 }, { flag: 0 }, { flag: 1 }, { flag: 2 }, { flag: 4 }, { x: 3582, y: POOL * TILE + 5, bathes: true }, { x: 3976, y: 335 }],
    call: 0
  },
  timed: [],
  cannons: [],
  // Every enemy here keeps the box it had before order 18: growing them cost the sloppy player more than 0.3 hearts a run.
  enemies: keepBoxes(ENEMIES),
  zones: ZONES,
  flourish: 120,
  // The view goes four rows under the ground, and six by the cave behind the curtain.
  floor: (x) => {
    const c = Math.max(0, Math.min(COLS - 1, Math.floor(x / TILE)));
    return Math.min(ROWS * TILE, (surfaceRow(c) + (c >= 134 && c <= 146 ? 7 : 4)) * TILE);
  },
  signs: [
    {
      label: { nb: "Akerselva", en: "Akerselva" },
      quiet: true,
      lines: { nb: ["Elva renner fra Maridalsvannet ned til fjorden.", "Tømmeret flyter samme vei. Det kan du også."], en: ["The river runs from Maridalsvannet down to the fjord.", "The timber floats the same way. So can you."] }
    },
    {
      label: { nb: "Skistaven", en: "The ski pole" },
      lines: { nb: ["Hopp, og trykk Shift eller X: et rykk rett fram.", "Det går gjennom en foss også."], en: ["Jump, then Shift or X: a dash straight on.", "It goes through a waterfall, too."] },
      touch: { nb: ["Hopp, og trykk Rykk: et rykk rett fram.", "Det går gjennom en foss også."], en: ["Jump, then press Dash: a dash straight on.", "It goes through a waterfall, too."] }
    },
    {
      label: { nb: "Hjula", en: "Hjula" },
      lines: { nb: ["Hjula veveri. Hjulet går rundt, som det alltid har gjort.", "Stå på nederst. Gå av øverst."], en: ["Hjula weaving mill. The wheel goes round, as it always has.", "On at the bottom. Off at the top."] }
    },
    {
      label: { nb: "Aamodt bru", en: "Aamodt bru" },
      quiet: true,
      lines: { nb: ["Denne bro bærer hundre mann.", "Men ikke i takt."], en: ["This bridge carries a hundred men.", "But not in step."] }
    }
  ],
  doors: [
    { id: "tbane", tile: "t", sign: "T-banen", href: "#kart" },
    { id: "qr", tile: "q", sign: "Runesmia", href: "/qr/" }
  ],
  art: {
    hangs: { 0.12: () => sink(0, 0.16), 0.2: () => sink(0, 0.26) },
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): the river's old brick mills, houses and trees.
    midground: { kinds: ["warehouse", "house", "tree", "birch", "warehouse"], seed: 55, walls: ["#9a4a3a", "#b0643f", "#c9a35a", "#8a5a48"] },
    // The near band along the foot of the view (order 81, `alive/band.ts`): rocks by the river, its ferns and long grass, the railing along the path.
    band: { kinds: ["rock", "fern", "grass", "railing", "rock"], seed: 21 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the river path's lamps, trees, birches and railing.
    between: { kinds: ["lamp", "trunk", "railing", "birch", "lamp"], seed: 76, near: { kinds: ["lamp", "trunk"] } },
    // Order 86 (`alive/air.ts`): the spray of the falls lying low, gulls along the river, seeds in the afternoon.
    air: { far: ["mist"], mid: ["gulls"], back: "seeds", near: "seeds", seed: 26, wind: 0.2 },
    // Gulls far up over the river, where the sky was empty (order 24; scenery, ADR 0039).
    far: (v) => {
      farHills();
      drawGulls(v.t, 10);
    },
    mid: (v) => midTown(v.t),
    near: () => nearTrees(),
    back(v) {
      riverBehind(8, 60, T1, v.t);
      riverBehind(80, 88, T1, v.t);
      riverBehind(94, 99, T2, v.t);
      riverBehind(129, 136, T2, v.t);
      riverBehind(146, 152, T2, v.t);
      riverBehind(157, 170, T3, v.t);
      riverBehind(188, 193, T3, v.t);
      nydalen(v);
      verksted(v.t);
      dam(v.t);
      dryRace();
      bjolsen();
      fall1(v.t);
      hjula(v.t);
      drawAnswers([SILL_PIGEONS], v, "back");
      wheel(v.t);
      runesmia(v);
      footbridge();
      caveBack();
      flume(v.t);
      aamodt();
      fall3(v.t);
      vaterland();
      archBridge();
      drawAnswers(BANKS, v, "back");
    },
    front(v) {
      foam(SPOUT, T1 * TILE, v.t);
      foam(FALL1, T2 * TILE, v.t);
      foam(CURTAIN, T3 * TILE, v.t);
      foam(FALL3, POOL * TILE, v.t);
      tailraceFoam(v.t);
      reeds(v.t);
    },
    edge: ["#f7f0d4", "#1c241f"],
    ground: () => ({ top: P.grass, dot: P.grassDark, fill: P.earth }),
    // On an upright screen (order 45): a summer day up the river: high streaks, small clouds far off over the town, the air thick
    // toward the horizon, a few birds; under the banks the birches' roots, stones, an old pipe from the mills, darkening.
    // Order 58: fair-weather clouds high over him, nearer than the far ones (`near`, `alive/upright.ts`).
    sky: (v, top) => skyBand(v, { streaks: 2, far: 4, birds: "few", haze: 100, near: 2, seed: 2, looks: LOOKS, cirrus: 2, gulls: 1, low: 2, horizon: ROWS * TILE - 4 * TILE - 34 }, top),
    under: (_v, m) => underBand(m, { letters: "#", from: 2, over: 110, dark: "#1a1410", most: 0.85, deep: { "#": [mix(P.earth, INK, 0.38)] }, pipe: { depth: 4, tones: [mix(P.ironDark, P.earth, 0.3), mix(P.iron, P.earth, 0.2), P.ironDark] }, things: inTheGround({ stone: mix(P.rock, P.earth, 0.3), root: mix(P.woodDark, INK, 0.25), every: 64 }) }),
    tile(t, c, r, x, y, m) {
      if (t === "K") {
        rockTile(c, r, x, y, m);
        return true;
      }
      if (t === "#" && !m.isSolid(c, r - 1) && m.tileAt(c, r - 1) !== "~") grassTop(c, x, y);
      return false;
    },
    ledges: {
      "=": { body: STONE.base, top: STONE.light, edge: STONE.mortar, joint: STONE.mortar },
      "-": { body: P.wood, top: mix(P.wood, WHITE, 0.25), edge: P.woodDark, joint: P.woodDark },
      _: { body: METAL.castIron, top: P.iron, edge: INK, joint: P.ironDark },
      "^": { body: ROOF.slate, top: mix(ROOF.slate, WHITE, 0.2), edge: INK, joint: ROOF.slate }
    },
    carrier(i, at, v) {
      const d = CARRIERS[i];
      if (d.kind === "orbit") bucket(at);
      else if (carrierShown(d, v.t)) drawLog(at, (i < FIRST_BUCKET ? T1 : POOL) * TILE, i);
    },
    enemy(e, v) {
      if (!e.alive) return false;
      if (e.def.look === "salmon") drawSalmon(e, v.t, waterTop(e.x));
      else return drawLook(e, v.t);
      return true;
    },
    flourish: (age) => flourish(age),
    // What Loki has the mills weave (order 133, `akerselvaHis.ts`).
    dressed: (his) => hisAkerselva(his, { flume: FLUME.y - 2, ground: [T1 * TILE, T2 * TILE, T3 * TILE, POOL * TILE] })
  }
};
