import { TILE } from "@larshansen/pixelkit/config";
import { drawCannon } from "@larshansen/pixelkit/launcherart";
import { R, layerX, light, mix, stoneWall, view } from "@larshansen/pixelkit/paint";
import { BRICK, ENEMY as E, FACADE, FIRE, GLASS, INK, LAND, METAL, PAINT, PALETTE, PLANTS, ROOF, SNOW, STONE, STONE_BACK, WHITE, type Stone } from "@larshansen/pixelkit/palette";
import { STONE_LEDGE, type LedgeLook } from "@larshansen/pixelkit/props";
import { bolts, stands } from "../game/answer";
import { keepBoxes, type Enemy, type EnemyDef } from "../game/enemies";
import { guardActs } from "../alive/answer";
import { climbed, drawFjord, drawGulls, drawOsloHills } from "../render/backdrop";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { skyBand } from "../alive/upright";
import { FOE_INK, SHADES, drawAct, drawFoe, foeFrame, glamFire, mark, seeing, type Looks } from "../alive/foes";
import type { Piece } from "../alive/frames";
import { part, type Poses } from "../alive/notice";
import { frame } from "../alive/frames";
import { flagFlying, flame } from "../alive/things";
import { CAST, dot, prop, tone, type Grid, type Stuff } from "../alive/props";
import { drawDent } from "../alive/dent";
import { hash } from "../alive/ground";
import { EIDER_DRAKE, EIDER_DUCK, JACKDAW, answers, drawAnswers, flock, grass, paddle, tufts } from "../alive/answers";
import { tbaneDoor } from "../render/furniture";
import { across, beam, cast, falling, farRow, foot, glow, lay, onlyWater, rake, rgba, rnd, road, sheet, stepsOf, sun, thrown, tops, wash, waters, wave } from "../alive/falling";
import { mapBuilder } from "./build";
import type { LevelDef, View } from "./types";

/** Whether world x0..x1 is on the screen (as the kit's `seen`; kept here so this level's file takes no new import, order 51). */
const seen = (x0: number, x1: number) => x1 > view.camX && x0 < view.camX + view.w;

// Level 2, rune A: Akershus festning, the fortress above the harbour. Its idea is the cannon.
//
// Teach: up the outer wall on stone ledges and ivy, past a brazier on the rampart (the first thing
// that hurts to land on, on its own), into the first cannon, which cannot miss, onto the gate tower
// and the first flag. Practise: the wall-walk over the inner ward with a guard on it, a cannon over
// the ward to a higher wall, another over the dry ditch; a fall only lands him in the ward or the
// ditch, with ledges back up, a bench by the well, and the well itself goes down to a cellar with the
// brown cheese. Twist: the moat, where a hoist goes up and down through the cannon's line of fire,
// and the saluting battery, three cannons in a row on piers in the harbour, each firing him into the
// next. Set piece: the keep, a climb inside past its guard, out on its top floor beside the copper
// spire, rune A. The bracteate is on the spire's tip.
//
//   Q  quay   W  fortress stone   #  grass and earth   K  the rock the fortress stands on   B  crate
//   _  stone ledge   =  ivy   -  copper   ^  the castle's slate roof   ~  water
//   c  a cannon facing right   f  a flag   b  a bench   e  a sheep   $  skilling   &  cheese   t T-banen

const COLS = 280;
const ROWS = 40;
/** The water line and the ward's ground; the rampart; the gate tower and the first wall-walk; the walls after; the keep's top floor and the battlements. */
const G = 35;
const RAMP = 26;
const GATE = 22;
const WALL = 20;
const TOP = 6;
/** The top of the turret over the moat. */
const TURRET = 14;
/** The keep's left and right walls, and the copper spire's column. */
const KEEP = [216, 231] as const;
/** The keep's floor inside: two steps down from the wall he comes in from. */
const KEEP_FLOOR = 22;
const SPIRE = 262;
const b = mapBuilder(COLS, ROWS);

// --- The quay and the outer wall --------------------------------------------------------------------------
b.fill(0, 3, G, G + 1, "~").ground(0, 3, G + 2);
b.ground(4, 29, G, "Q");
// A stack of cannonballs' crates on the quay: the first jump.
b.put(16, G - 1, "B").put(17, G - 1, "B").put(17, G - 2, "B").put(20, G - 1, "B");
b.ground(30, 45, RAMP, "W");
b.run(28, 29, RAMP + 1, "_").run(28, 29, RAMP + 3, "_").run(28, 29, RAMP + 5, "=").run(28, 29, RAMP + 7, "_");
b.run(46, 47, RAMP + 1, "_").run(46, 47, RAMP + 3, "_").run(46, 47, RAMP + 5, "_").run(46, 47, RAMP + 7, "_");
b.ground(46, 51, G);
b.ground(52, 56, GATE, "W");

// --- The inner ward: the wall-walk with gaps, the ward below, the well and its cellar ----------------------
b.ground(57, 133, G);
b.run(57, 58, GATE, "_").run(59, 61, GATE, "W").run(64, 68, GATE, "W").run(72, 84, GATE, "W");
for (let r = GATE + 1; r < G; r += 2) b.run(57, 58, r, "_");
// The well: a shaft down from the ward to a cellar, a ledge under the shaft to climb out by.
b.fill(67, 68, G, G, ".").fill(62, 70, G + 1, G + 2, ".");
b.run(67, 68, G + 2, "_");
// The wall-walk ends: down into the ward, and the second cannon on the ward's ground fires him up onto
// the higher wall, which has ledges up its face from the ward; its wall-walk on pillars over the ward,
// with two gaps; ledges up from the ward at its far end too.
b.run(98, 104, WALL, "W").run(107, 112, WALL, "W").run(116, 122, WALL, "W");
b.ground(98, 99, WALL, "W");
for (let r = WALL + 1; r < G; r += 2) b.run(96, 97, r, "_").run(123, 124, r, "_");
// The dry ditch, and the wall on its far side with ledges up its face; a turret on it, two ledges up its
// side, and the moat's cannon on its top.
b.ground(134, 144, WALL, "W");
for (let r = WALL + 1; r < G; r += 2) b.run(132, 133, r, "_");
b.ground(140, 144, TURRET, "W");
b.run(138, 139, WALL - 2, "_").run(138, 139, WALL - 4, "_");

// --- The moat with its hoist, the bastion, the harbour with two piers, the last wall ----------------------
b.fill(145, 156, G, G + 1, "~").ground(145, 156, G + 2);
b.ground(157, 164, WALL, "W");
b.fill(165, KEEP[0] - 1, G, G + 1, "~").ground(165, KEEP[0] - 1, G + 2);
b.ground(172, 173, WALL, "W").ground(181, 182, WALL, "W");
b.ground(190, 202, WALL, "W").ground(205, KEEP[0] - 1, WALL, "W");

// --- The keep: its base, the wall over its door, six ledges up inside, the top floor ---------------------
b.ground(KEEP[0], KEEP[1], KEEP_FLOOR, "W");
b.ground(KEEP[0], KEEP[0], WALL, "W");
b.fill(KEEP[0], KEEP[0], TOP + 1, WALL - 3, "W").fill(KEEP[1], KEEP[1], TOP + 1, KEEP_FLOOR - 1, "W");
for (let r = KEEP_FLOOR - 2, k = 0; r > TOP; r -= 2, k++) b.run(k % 2 ? 219 : 224, k % 2 ? 222 : 227, r, "_");
b.run(KEEP[0], KEEP[1], TOP, "_");
// --- The battlements east of the keep, over the castle's slate roofs, to the spire's turret ---------------
// Two of its towers stand too tall to jump: down through the gap before each onto the roof, under the
// walk, and up through the gap after it.
b.run(232, 234, TOP, "W").run(237, 240, TOP, "W").run(243, 246, TOP, "W").run(249, 252, TOP, "W").run(255, 266, TOP, "W");
b.fill(238, 239, TOP - 3, TOP - 1, "W").fill(250, 251, TOP - 3, TOP - 1, "W");
b.run(232, 266, TOP + 2, "^");
b.ground(232, 266, TOP + 3, "W");
b.run(SPIRE - 1, SPIRE, 2, "-");
// Beyond the turret, the hill, a step down from the battlements, so he can always walk back.
b.ground(267, COLS - 1, TOP + 1, "K");

// Marks: the start, doors, signs, flags, benches, cannons, the sheep, the rune, the bracteate, the cheese.
b.put(5, G - 1, "t").put(7, G - 1, "S").put(11, G - 1, "i");
b.put(42, RAMP - 1, "c").put(54, GATE - 1, "f");
b.put(88, G - 1, "b").put(75, G - 1, "e").put(91, G - 1, "c");
b.put(122, WALL - 1, "c").put(136, WALL - 1, "f").put(141, TURRET - 1, "i").put(143, TURRET - 1, "c");
b.put(159, WALL - 1, "f").put(161, WALL - 1, "i").put(163, WALL - 1, "c").put(172, WALL - 1, "c").put(181, WALL - 1, "c");
b.put(194, WALL - 1, "f").put(209, WALL - 2, "b").put(211, WALL - 1, "i");
// A flag in the first gap of the battlements, so a slip up here costs a short walk, not the keep again.
b.put(235, TOP + 1, "f");
b.run(208, 210, WALL - 1, "_");
b.put(SPIRE + 3, TOP - 2, "r").put(SPIRE - 1, 1, "o").put(63, G + 2, "&");

// Skilling: up the outer wall, over the brazier, along each cannon's arc, over the gaps and the guards,
// the ward and the ladder, the cellar, over the braziers, up the keep, the battlements, the spire's tip.
// Rows below are counted from the old map, four rows higher; `D` puts them where they are now.
const D = 4;
const LOW: [number, number][] = [
  [16, 28], [23, 27],
  [28, 28], [29, 26], [28, 24],

  [63, 16], [65, 15], [67, 15], [69, 16], [70, 15], [71, 16],
  [58, 22], [58, 26],
  [64, 33], [65, 33], [69, 33],
  [76, 15], [77, 14], [78, 15], [81, 15], [82, 14],
  [105, 14], [106, 14], [109, 13], [110, 12], [111, 13], [113, 14], [115, 14],
  [118, 14], [119, 13], [120, 14],
  [127, 8], [129, 7], [131, 7],
  [167, 10], [169, 10], [176, 10], [178, 10], [185, 9], [187, 9],
  [196, 15], [197, 15], [203, 14], [204, 14],
  [213, 14], [214, 13], [215, 14]
];
const COINS: [number, number][] = [
  ...LOW.map(([c, r]): [number, number] => [c, r + D]),
  [29, 26], [34, 24], [35, 23], [36, 24],
  [46, 18], [48, 17], [50, 17],
  [94, 23], [95, 20], [96, 18], [98, 17],
  [147, 5], [150, 3], [152, 5],
  [225, 19], [220, 17], [225, 15], [220, 13], [225, 11], [220, 9], [225, 7],
  [236, 7], [238, 7], [239, 7], [241, 5], [242, 5],
  [248, 7], [250, 7], [251, 7], [253, 5], [254, 5],
  [SPIRE, 1]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

const P = PALETTE;
const WATER = G * TILE;

/** Ivy on the wall: leaves you can climb, as a ledge you jump up through. */
const IVY: LedgeLook = { body: PLANTS.hedge, top: PLANTS.hedgeTop, edge: PLANTS.hedgeDark, joint: PLANTS.hedgeLight };
/** The castle's slate roof under the battlements: he can land on it, and walk under the merlons. */
const SLATE: LedgeLook = { body: ROOF.slate, top: mix(ROOF.slate, WHITE, 0.2), edge: INK, joint: ROOF.slate };
/** The tip of the copper spire: a little walk round its finial. */
const COPPER: LedgeLook = { body: METAL.copper, top: METAL.copperLight, edge: METAL.copperDark, joint: METAL.copperDark };

/** The hoist over the moat: up into the fourth cannon's line of fire and down into the water, solid underneath. */
export const HOIST = { kind: "lift" as const, x: 148 * TILE, top: 64, bottom: WATER + 10, w: 3 * TILE, speed: 3, wait: 45, under: 6 };

/**
 * The cannons, left to right: onto the gate tower; over the ward to the higher wall; over the ditch;
 * over the moat; and the saluting battery, three on piers, each firing him into the next.
 */
export const CANNONS = [
  { vx: 3.5, vy: 8 },
  { vx: 2.3, vy: 12 },
  { vx: 3.4, vy: 8 },
  { vx: 2.85, vy: 9 },
  { vx: 3.05, vy: 6 },
  { vx: 3.05, vy: 6 },
  { vx: 3.5, vy: 7 }
];
/** The saluting battery: which cannons, by their place in the list. */
export const BATTERY = [4, 5, 6];

// --- Enemies: a brazier on its own, guards on the walls, crows over the gaps, rats in the ward ------------
export const ENEMIES: EnemyDef[] = [
  { kind: "spiky", look: "brazier", c: 14, r: G - 1, speed: 0, w: 10, h: 12 },
  // Three of the seven guards halt, bang their heels and stand at attention for him (order 149, `game/answer.ts`): the first he meets, one on the gate
  // wall, and the one at his post on the long wall. The keep's does not: he would stand where he who misses the climb comes down.
  { kind: "walker", look: "guard", c: 23, r: G - 1, range: 2, speed: 0.3, w: 10, h: 14, answers: stands },
  { kind: "flyer", look: "crow", c: 66, r: GATE - 3, range: 1, rise: 6, period: 150 },
  { kind: "walker", look: "guard", c: 77, r: GATE - 1, range: 1, speed: 0.3, w: 10, h: 14 },
  { kind: "walker", look: "guard", c: 82, r: GATE - 1, range: 1, speed: 0.3, w: 10, h: 14, dir: -1, answers: stands },
  { kind: "walker", look: "rat", c: 103, r: G - 1, range: 3, answers: bolts },
  { kind: "walker", look: "guard", c: 110, r: WALL - 1, range: 1, speed: 0.3, w: 10, h: 14 },
  { kind: "spiky", look: "brazier", c: 58, r: GATE - 1, speed: 0, w: 10, h: 12 },
  { kind: "walker", look: "rat", c: 128, r: G - 1, range: 2, answers: bolts },
  // He stands his post between the flag and the end of the wall, clear of both: the leap over the water is its own problem.
  { kind: "walker", look: "guard", c: 198, r: WALL - 1, range: 0, speed: 0, w: 10, h: 14, answers: stands },
  // A tile on from the ledge he drops off (order 24): a jump for it pressed as he drops now comes after he lands.
  { kind: "spiky", look: "brazier", c: 214, r: WALL - 1, speed: 0, w: 10, h: 12 },
  { kind: "walker", look: "guard", c: 223, r: KEEP_FLOOR - 1, range: 2, speed: 0.3, w: 10, h: 14 },
  { kind: "walker", look: "guard", c: 229, r: TOP - 1, range: 1, speed: 0.3, w: 10, h: 14 },
  { kind: "flyer", look: "crow", c: 233, r: TOP - 2, range: 1, rise: 5, period: 140 },
  { kind: "spiky", look: "brazier", c: 259, r: TOP - 1, speed: 0, w: 10, h: 12 }
];

// --- Art --------------------------------------------------------------------------------------------------

function hoist(at: { x: number; y: number }) {
  // Order 51: the beam and its pulley block, the chains link by link and the platform of iron-bound timbers, each a piece kept and copied
  // (they were a plank of one brown, dotted lines and a box).
  const w = HOIST.w;
  // Drawn only while on the screen (a carrier is drawn wherever it is: order 49).
  if (!seen(at.x - 6, at.x + w + 6)) return;
  // Order 58: what holds the beam up. It hung in the air over the moat, which an upright screen shows from the beam to the water: two
  // posts of the same weathered oak stand in the moat either side of the platform's way, banded in iron, a knee brace at the top of each
  // under the beam and above where the platform stops, darker under the water and into the bed. Nothing crosses the platform's way.
  const top = HOIST.top - 25;
  const fh = WATER + 2 * TILE + 4 - top;
  prop("hoist", [OAK, IRON], "frame", w + 12, fh, at.x - 6, top, (g) => {
    const O = (i: number) => tone(OAK, i);
    const I = (i: number) => tone(IRON, i);
    const wet = (c: string, j: number) => (top + j >= WATER ? mix(c, INK, 0.4) : c);
    for (const x0 of [0, w + 8])
      for (let j = 0; j < fh; j++) {
        const band = j % 56;
        for (let i = 0; i < 4; i++) {
          let c = i === 0 ? O(3) : i === 3 ? O(0) : hash(x0 + i, j >> 3, 3, 76) < 0.2 ? O(1) : O(2);
          if (band === 20 || band === 21) c = i === 0 && band === 20 ? I(2) : band === 20 ? I(1) : I(0);
          dot(g, x0 + i, j, wet(c, j));
        }
      }
    // The knee braces, from each post's inner side up to the beam, inward.
    for (let k = 0; k < 9; k++) {
      dot(g, 4 + k, 10 - k, O(2)), dot(g, 4 + k, 11 - k, O(0));
      dot(g, w + 7 - k, 10 - k, O(2)), dot(g, w + 7 - k, 11 - k, O(0));
    }
  });
  prop("hoist", [OAK, IRON], "beam", w + 12, 10, at.x - 6, HOIST.top - 34, (g) => {
    const O = (i: number) => tone(OAK, i);
    const I = (i: number) => tone(IRON, i);
    for (let r = 6; r < 10; r++)
      for (let i = 0; i < w + 12; i++) dot(g, i, r, r === 6 ? O(3) : r === 9 ? O(0) : hash(i >> 2, r, 1, 74) < 0.2 ? O(1) : O(2));
    for (const bx of [3, w + 6]) for (let r = 6; r < 10; r++) dot(g, bx, r, I(1)), dot(g, bx + 1, r, r === 6 ? I(2) : I(0));
    // The pulley block: a wooden cheek, the iron sheave in it, its axle.
    const cx = (w + 12) / 2;
    for (let r = 0; r < 6; r++) for (let i = -3; i < 3; i++) dot(g, cx + i, r, i === -3 ? O(3) : i === 2 ? O(0) : O(2));
    for (const [i, r] of [[-1, 1], [0, 1], [-2, 2], [1, 2], [-2, 3], [1, 3], [-1, 4], [0, 4]] as const) dot(g, cx + i, r, I(1));
    dot(g, cx - 1, 2, I(2)), dot(g, cx, 3, I(0));
  });
  for (const cx of [at.x + 4, at.x + w - 6]) chain(cx, HOIST.top - 24, at.y);
  prop("hoist", [OAK, IRON], "platform", w, 6, at.x, at.y, (g) => {
    const O = (i: number) => tone(OAK, i);
    const I = (i: number) => tone(IRON, i);
    for (let r = 0; r < 6; r++)
      for (let i = 0; i < w; i++) dot(g, i, r, r === 0 ? O(3) : r === 5 ? O(0) : i % 12 === 0 ? O(0) : hash(i >> 2, r, 2, 75) < 0.15 ? O(1) : O(2));
    // Iron straps round the timbers, a bolt in each; a ring where each chain takes it.
    for (let sx = 6; sx < w; sx += 12) for (let r = 1; r < 6; r++) dot(g, sx, r, I(1)), dot(g, sx + 1, r, r === 2 ? I(2) : I(0));
    for (const rx of [4, w - 6]) dot(g, rx, 1, I(2)), dot(g, rx + 1, 1, I(1));
  });
}
/** The hoist's oak, weathered grey on its lit side (the wood's own brown came within 7 of a coin's copper), and its iron. */
const OAK: Stuff = { name: "oak", ramp: [mix(P.woodDark, INK, 0.3), P.woodDark, mix(P.woodDark, "#a7a195", 0.3), mix(P.woodDark, "#a7a195", 0.45)] };
const IRON: Stuff = { name: "iron", ramp: [mix(METAL.chain, INK, 0.3), METAL.chain, mix(METAL.chain, WHITE, 0.15)] };
/**
 * A chain from y0 down to y1: links face on and edge on in turn, each face lit on its left, in pieces 24 long and one for the rest
 * (kept and copied: a rectangle a link before).
 */
function chain(x: number, y0: number, y1: number) {
  let y = y0;
  for (; y + 24 <= y1; y += 24) chainPiece(x, y, 24);
  if (y1 - y > 0) chainPiece(x, y, y1 - y);
}
function chainPiece(x: number, y: number, len: number) {
  prop("hoist", [IRON], `chain ${len}`, 2, len, x, y, (g) => {
    for (let r = 0; r < len; r++) {
      const k = r % 6;
      if (k < 3) dot(g, 0, r, tone(IRON, k === 1 ? 0 : 2)), dot(g, 1, r, tone(IRON, k === 1 ? 0 : 1));
      else if (k < 5) dot(g, 0, r, tone(IRON, 1));
    }
  });
}

/** The castle's lime plaster, white on its lit side, a little grey in its render and under the eaves. */
const PLASTER: Stuff = { name: "plaster", ramp: [mix(PAINT.trim, INK, 0.18), mix(PAINT.trim, INK, 0.1), mix(PAINT.trim, INK, 0.05), PAINT.trim] };
/** Its dressed stone: the corners' quoins, the sills and lintels, the base course. */
const DRESSED: Stuff = { name: "dressed stone", ramp: [mix(PAINT.trim, INK, 0.4), mix(PAINT.trim, INK, 0.32), mix(PAINT.trim, INK, 0.24), mix(PAINT.trim, INK, 0.15)] };
/** Its roofs' slate. */
const SLATES: Stuff = { name: "slate", ramp: [mix(ROOF.slate, INK, 0.4), mix(ROOF.slate, INK, 0.2), ROOF.slate, mix(ROOF.slate, WHITE, 0.1)] };
const SNOWED: Stuff = { name: "snow", ramp: [SNOW.shade, SNOW.lying, mix(SNOW.lying, WHITE, 0.4)] };

/**
 * A building of the castle behind the walls (order 51: it was a white box with a grid of slits under an upside-down band of slate):
 * lime plaster with a little render in it, lit down its left, grey under the eaves; dressed stone at its corners in long and short
 * quoins, under each window a sill and over it a lintel, along its foot a base course; the windows' glass with a transom and a glint;
 * a steep hipped roof of slate in courses, its eaves wide and its hips lit on the left, dormers with little pitched roofs in it, and
 * snow on it under a winter sky. One piece a building, kept and copied; old stone below it, as before.
 */
function block(x: number, w: number, top: number, roof: number, plaster: number, snow: boolean) {
  const wallH = plaster - top;
  const W = w + 4;
  const windows: [number, number][] = [];
  for (let y = top + 8; y < plaster - 10; y += 18) for (let wx = x + 7; wx < x + w - 8; wx += 14) windows.push([wx - x, y - top]);
  const dormers: number[] = [];
  for (let dx = 12; dx < w - 12; dx += 28) dormers.push(dx);
  // Copied only while on the screen (the lights below are registered as before).
  if (seen(x - 2, x + w + 2)) prop("castle", snow ? [PLASTER, DRESSED, SLATES, SNOWED] : [PLASTER, DRESSED, SLATES], `${w}|${roof}|${wallH}|${snow ? "s" : ""}`, W, roof + wallH, x - 2, top - roof, (g) => {
    const P = (i: number) => tone(PLASTER, i);
    const D = (i: number) => tone(DRESSED, i);
    const S = (i: number) => tone(SLATES, i);
    // The roof: courses of slates three rows high, the joints offset course by course, from the wide eaves up to the ridge.
    for (let r = 0; r < roof; r++) {
      const up = roof - 1 - r;
      const inset = Math.floor(up * 0.6);
      for (let i = inset; i < W - inset; i++) {
        const course = Math.floor(up / 3);
        const sx = (i + (course % 2) * 3) % 6;
        let c = up % 3 === 0 ? S(1) : sx === 0 ? S(0) : hash(Math.floor((i + (course % 2) * 3) / 6), course, 3, 71) < 0.2 ? S(3) : S(2);
        if (i <= inset + 1) c = S(3);
        else if (i >= W - inset - 2) c = S(0);
        if (r === roof - 1) c = S(0);
        if (snow && (r === 0 || i - inset < 1 || W - inset - 1 - i < 1 || (r < roof - 1 && hash(i, r, 9, 72) < 0.08))) c = tone(SNOWED, r === 0 ? 2 : 1);
        dot(g, i, r, c);
      }
    }
    // The dormers, each a little gable of plaster with its window, under a pitched roof of its own.
    for (const dx of dormers) {
      const ox = dx + 2;
      for (let k = 0; k < 4; k++) for (let i = 3 - k; i <= 5 + k; i++) dot(g, ox - 1 + i, 2 + k, snow && k === 0 ? tone(SNOWED, 2) : i <= 3 - k + 1 ? S(3) : S(1));
      for (let j = 0; j < 6; j++) for (let i = 0; i < 7; i++) dot(g, ox + i, 6 + j, i === 0 ? P(3) : i === 6 ? P(0) : P(2));
      for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) dot(g, ox + 2 + i, 8 + j, GLASS.farWindow);
      dot(g, ox + 2, 8, mix(GLASS.farWindow, WHITE, 0.35));
    }
    // The wall.
    for (let y = 0; y < wallH; y++)
      for (let i = 0; i < w; i++) {
        const r = roof + y;
        const q = Math.floor(y / 5);
        const long = q % 2 === 0;
        const quoin = i < (long ? 5 : 3) || i >= w - (long ? 5 : 3);
        let c: string;
        if (y >= wallH - 3) c = y === wallH - 3 ? D(3) : y === wallH - 1 ? D(0) : D(2);
        else if (quoin) c = y % 5 === 4 ? D(0) : i === 0 ? D(3) : i === w - 1 ? D(1) : D(2);
        else if (y < 2) c = y === 0 ? P(0) : P(1);
        else {
          c = i < 9 ? P(3) : i > w - 10 ? P(1) : P(2);
          if (hash(i, y, 4, 73) < 0.06) c = P(1);
        }
        dot(g, i + 2, r, c);
      }
    // The windows: a lintel over each, the glass with a transom and a glint, the sill under it lit on its top, its shadow.
    for (const [wx, wy] of windows) {
      const ox = wx + 2;
      const oy = roof + wy;
      for (let i = -1; i < 5; i++) dot(g, ox + i, oy - 1, D(1));
      for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) dot(g, ox + i, oy + j, j === 3 ? P(3) : GLASS.farWindow);
      dot(g, ox, oy, mix(GLASS.farWindow, WHITE, 0.35));
      for (let i = -1; i < 5; i++) dot(g, ox + i, oy + 7, D(3)), dot(g, ox + i, oy + 8, P(0));
    }
  });
  for (const dx of dormers) light(x + dx + 2, top - roof + 8, 3, 4);
  for (const [wx, wy] of windows) light(x + wx, top + wy, 4, 7);
  stoneWall(x, plaster, w, WATER, STONE_BACK);
}

/**
 * The castle's round stair tower (order 51: a white bar with lines under a copper wedge): its plaster lit down its left third and
 * turning into shade on its right, the stair's small windows climbing it, its copper cap a cone in courses lit on its left, the finial.
 * Order 63: its plaster ends where its neighbours' does (`plaster`), and under it the fortress's stone goes on down, as theirs does; it
 * was plaster to the water, and on an upright phone (order 45) it stood in the ward as a white shaft from the grass past the walks.
 */
function stairTower(tx: number, top: number, plaster: number) {
  const h = plaster - top;
  if (seen(tx, tx + 24)) prop("castle", [PLASTER, CAP], `stair ${h}`, 24, h + 24, tx, top - 24, (g) => {
    for (let y = 0; y < 18; y++) {
      const half = Math.max(1, Math.round(y * 0.72));
      for (let i = 12 - half; i < 12 + half; i++) {
        const t = (i - (12 - half)) / (2 * half);
        dot(g, i, y + 6, tone(CAP, y % 4 === 0 ? 1 : t < 0.3 ? 3 : t > 0.75 ? 0 : 2));
      }
    }
    for (let y = 0; y < 6; y++) dot(g, 11, y, tone(CAP, y < 2 ? 3 : 1)), dot(g, 12, y, tone(CAP, 0));
    for (let y = 0; y < h; y++)
      for (let i = 0; i < 24; i++) {
        const t = i / 23;
        let c = t < 0.12 ? tone(PLASTER, 2) : t < 0.4 ? tone(PLASTER, 3) : t < 0.7 ? tone(PLASTER, 2) : t < 0.88 ? tone(PLASTER, 1) : tone(PLASTER, 0);
        if (y < 2) c = tone(PLASTER, 0);
        dot(g, i, y + 24, c);
      }
    for (const [wx, wy] of [[9, 12], [11, 34], [13, 56]] as const) {
      for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) dot(g, wx + i, 24 + wy + j, GLASS.farWindow);
      dot(g, wx, 24 + wy, mix(GLASS.farWindow, WHITE, 0.35));
      for (let i = -1; i < 6; i++) dot(g, wx + i, 24 + wy + 8, tone(PLASTER, 0));
    }
  });
  stoneWall(tx, plaster, 24, WATER, STONE_BACK);
  light(tx + 9, top + 12, 5, 8);
}
/** The stair tower's copper cap, gone green and grey (the copper's own green came within 8 of the paint's teal). */
const CAP: Stuff = { name: "copper", ramp: [mix(METAL.copperDark, "#5a5a50", 0.3), mix(METAL.copper, "#8c857a", 0.45), mix(METAL.copperLight, "#a8a195", 0.4)] };


/** Akershus slott behind the inner ward: white walls, steep dark roofs, a round stair tower with a copper cap. */
function castle(v: View) {
  const walk = GATE * TILE;
  block(60 * TILE, 7 * TILE, walk - 46, 18, walk + 20, v.sky.snow);
  block(69 * TILE + 8, 9 * TILE, walk - 60, 20, walk + 20, v.sky.snow);
  block(97 * TILE, 12 * TILE, WALL * TILE - 70, 22, WALL * TILE + 16, v.sky.snow);
  block(112 * TILE, 9 * TILE, WALL * TILE - 54, 18, WALL * TILE + 16, v.sky.snow);
  stairTower(79 * TILE + 6, walk - 112, walk + 20);
}

/** The wall-walk stands on stone pillars over the ward; where it has fallen in, so have they. */
function pillars() {
  for (const [c0, c1, row] of [
    [59, 61, GATE],
    [64, 68, GATE],
    [72, 84, GATE],
    [100, 104, WALL],
    [107, 112, WALL],
    [116, 122, WALL]
  ] as const)
    for (let x = c0 * TILE + 2; x < (c1 + 1) * TILE - 4; x += 3 * TILE)
      stoneWall(x, (row + 1) * TILE, 6, WATER, STONE_BACK);
}

/**
 * The copper spire on the keep's corner, from its top floor up to the tip, where it carries a little walk (the map's ledge). Order 68: it was
 * rows of copper lit at their left and shaded at their right, a paler row every ninth. Now one piece of the props kit: sheets of old copper
 * in their standing seams running up the cone to the tip, their cross seams staggered between the seams, the patina lit down the cone's left
 * and in shade down its right, darker streaks where the rain runs off each cross seam; a dormer with its window (lit after dark as before)
 * under a little cap of its own; the finial's rod and its ball over the tip. In snow (a sky that snows) the snow lies on the cross seams
 * of its lit side, as before. Its outline is the old one.
 */
const SPIRE_COPPER: Stuff = { name: "spire copper", ramp: ["#2c5a4f", METAL.copperDark, "#3e7565", METAL.copper, METAL.copperLight] };
const SPIRE_BOX = { x: SPIRE * TILE - 26, y: 2, w: 52, h: TOP * TILE - 2 };
function spirePiece(g: Grid, snow: boolean) {
  const C = (i: number) => tone(SPIRE_COPPER, i);
  const cx = SPIRE * TILE - SPIRE_BOX.x;
  const tip = 2 * TILE + 5 - SPIRE_BOX.y;
  const base = TOP * TILE - SPIRE_BOX.y;
  const SEAMS = [-0.72, -0.36, 0, 0.36, 0.72];
  for (let y = tip; y < base; y++) {
    const half = Math.round(2 + ((y - tip) / (base - tip)) * 22);
    const seams = SEAMS.map((u) => cx + Math.round(u * half));
    for (let x = cx - half; x < cx + half; x++) {
      const u = (x - cx + 0.5) / half;
      // The cone lit down its left, in shade down its right.
      let i = u < -0.55 ? 4 : u < -0.1 ? 3 : u < 0.5 ? 3 : 1;
      if (u >= 0.1 && u < 0.5) i = 2;
      // Which panel between the seams, and its cross seams, staggered.
      const panel = seams.filter((sx) => sx <= x).length;
      const cross = (y - tip + (panel % 2) * 3) % 7 === 0 && y - tip > 3;
      if (seams.includes(x)) i = u < 0 ? 4 : 2;
      else if (seams.includes(x - 1)) i = Math.max(0, i - 2);
      else if (cross) i = Math.max(0, i - 2);
      // Rain's streaks under a cross seam.
      else if (hash(x, panel, 5, 211) < 0.18 && (y - tip + (panel % 2) * 3) % 7 < 4) i = Math.max(1, i - 1);
      if (x === cx - half) i = 4;
      if (x === cx + half - 1) i = 0;
      if (snow && cross && u < 0) {
        dot(g, x, y, SNOW.lying);
        continue;
      }
      dot(g, x, y, C(i));
    }
  }
  // The dormer: its cheeks, its window's frame and glass, its cap.
  for (let y = base - 22; y < base - 11; y++)
    for (let x = cx - 5; x < cx + 5; x++) {
      const inGlass = x >= cx - 3 && x < cx + 3 && y >= base - 20 && y < base - 12;
      let c = inGlass ? (y === base - 20 || x === cx - 3 ? mix(GLASS.farWindow, INK, 0.3) : x === cx ? C(1) : GLASS.farWindow) : x === cx - 5 ? C(4) : x === cx + 4 ? C(0) : C(2);
      if (y === base - 12) c = x < cx - 3 || x >= cx + 3 ? C(2) : C(4);
      dot(g, x, y, c);
    }
  for (let k = 0; k < 4; k++) for (let x = cx - 6 + k; x < cx + 6 - k; x++) dot(g, x, base - 23 - k, x === cx - 6 + k ? C(4) : x >= cx + 4 - k ? C(0) : C(3));
  // The finial: its rod, a collar, the ball lit at its top left, a spike over it.
  for (let y = 4 - SPIRE_BOX.y; y < tip + 1; y++) dot(g, cx - 1, y, C(3)), dot(g, cx, y, C(1));
  for (const [x, y, i] of [[-2, 0, 4], [-1, 0, 4], [0, 0, 3], [1, 0, 2], [-2, 1, 3], [-1, 1, 3], [0, 1, 2], [1, 1, 1], [-1, 2, 2], [0, 2, 1]] as const) dot(g, cx + x, y, C(i));
  for (let x = cx - 2; x < cx + 2; x++) dot(g, x, tip - 4, C(x < cx ? 4 : 1));
}
function spire(v: View) {
  const cx = SPIRE * TILE;
  const base = TOP * TILE;
  if (seen(SPIRE_BOX.x, SPIRE_BOX.x + SPIRE_BOX.w)) prop("copper spire", [SPIRE_COPPER], v.sky.snow ? "snow" : "", SPIRE_BOX.w, SPIRE_BOX.h, SPIRE_BOX.x, SPIRE_BOX.y, (g) => spirePiece(g, v.sky.snow));
  light(cx - 3, base - 20, 6, 8);
}

/** Merlons along every wall top, so the walls read as a fortress; drawn behind him. */
function crenellations(tops: [number, number, number][]) {
  for (const [c0, c1, row] of tops)
    for (let x = c0 * TILE + 2; x < (c1 + 1) * TILE - 4; x += 10) {
      const y = row * TILE;
      R(x, y - 6, 6, 6, STONE.base);
      R(x, y - 6, 6, 1, STONE.light);
      R(x + 5, y - 5, 1, 5, STONE.dark);
    }
}

/**
 * What answers him (order 54, `alive/answers.ts`): jackdaws sitting on the merlons of three wall walks lift off as he comes along
 * the walk or lands near them, and come back once he has long gone; grass in the joints at the merlons' foot, and in the ward, bends
 * aside as he walks through it and springs back. A merlon's top is at its walk's row less six pixels (`crenellations`).
 */
const merlon = (c0: number, k: number) => c0 * TILE + 2 + k * 10 + 3;
const perch = (c0: number, row: number, ks: readonly number[], facing: readonly (1 | -1)[]) => ks.map((k, i) => ({ x: merlon(c0, k), y: row * TILE - 6, facing: facing[i % facing.length] }));
const WALK_GRASS = grass("grass on the walls and in the ward", [mix(P.grassDark, STONE.dark, 0.3), P.grassDark, mix(P.grass, STONE.light, 0.2)]);
/** Tufts every so often along a stretch of ground, by a hash of the place (none closer than 20 pixels). */
const tuftsAlong = (c0: number, c1: number, row: number) => {
  const out: { x: number; y: number }[] = [];
  for (let x = c0 * TILE + 8; x < c1 * TILE; x += 20 + Math.floor(hash(x, row, 54) * 30)) out.push({ x, y: row * TILE });
  return out;
};
const ANSWERS = answers("akershus", [
  // Order 65: the third a merlon further from the cannon at the wall's end (it stood 9 pixels from it; a tile since, as from a coin).
  flock("jackdaws on the outer wall", JACKDAW, perch(30, RAMP, [12, 14, 16], [-1, 1, -1])),
  // Order 56: each flock a tile or more from a coin and a guard where he starts (`alive/answers.test.ts`): the gate wall's on its first
  // merlons, before the guards' stretch; the inner wall's on its first stretch (its last, under two coins, ends in the cannon, which
  // would hide a bird); the long wall's where he lands, short of the flag's pole and the coin past it.
  flock("jackdaws on the wall by the gate", JACKDAW, perch(72, GATE, [1, 2, 3], [-1, -1, 1])),
  flock("jackdaws on the inner wall", JACKDAW, perch(98, WALL, [3, 5, 8], [1, -1, -1])),
  tufts("grass on the outer wall's walk", WALK_GRASS, tuftsAlong(31, 45, RAMP)),
  tufts("grass on the wall by the gate", WALK_GRASS, tuftsAlong(72, 85, GATE)),
  tufts("grass in the ward", WALK_GRASS, tuftsAlong(69, 98, G)),
  tufts("grass on the inner wall's walk", WALK_GRASS, tuftsAlong(98, 123, WALL)),
  // Order 55: the walls from the inner wall's end to the keep (columns 151 to 217), where order 54 left 67 columns quiet: a fourth flock
  // on the long wall he is fired onto, where he lands (they burst off as he comes down), clear of the guard who stands further along it;
  // grass on the three walks.
  flock("jackdaws on the wall before the keep", JACKDAW, perch(190, WALL, [1, 2, 4], [-1, 1, -1])),
  tufts("grass on the wall past the turret", WALK_GRASS, tuftsAlong(157, 165, WALL)),
  tufts("grass on the wall before the keep", WALK_GRASS, tuftsAlong(190, 203, WALL)),
  tufts("grass on the wall by the keep", WALK_GRASS, tuftsAlong(205, 216, WALL)),
  // Order 66: the harbour between the battery's two piers, which he crosses in the cannons' shots (order 66's quietest stretch here):
  // an eider drake and duck on the harbour's water between them, a little under the level of the piers' caps (the far water's line
  // comes down nearly to them at the shots' highest), who paddle off away from him as he comes by over them, never as far as a pier,
  // and back once he has long gone.
  paddle("eiders between the piers", [EIDER_DRAKE, EIDER_DUCK], [{ x: 176 * TILE + 6, y: WALL * TILE + 12, facing: -1, bird: 0 }, { x: 178 * TILE + 4, y: WALL * TILE + 12, facing: 1, bird: 1 }], { reach: 48, height: 8 * TILE, dist: 22 })
]);

/** Arrow slits, the old gate's arch in the outer wall, and ivy trailing down from its ledge. */
function wallDetails() {
  for (const [x, y] of [
    [35, 27],
    [38, 32],
    [43, 31],
    [54, 25],
    [54, 30],
    [98, 24],
    [98, 30],
    [136, 24],
    [142, 29],
    [160, 23],
    [194, 24],
    [200, 28],
    [210, 24],
    [222, 23],
    [228, 28]
  ] as const) {
    R(x * TILE + 7, y * TILE, 2, 9, INK);
    R(x * TILE + 6, y * TILE + 3, 4, 2, INK);
  }
  // The old gate, walled up: an arch of dressed stone.
  const gx = 37 * TILE;
  for (let dx = -14; dx <= 14; dx++) {
    const h = Math.round(Math.sqrt(196 - dx * dx));
    R(gx + dx, WATER - 30 - h, 1, 30 + h, mix(STONE.dark, INK, 0.3));
  }
  for (let dx = -16; dx <= 16; dx += 4) {
    const h = Math.round(Math.sqrt(Math.max(0, 256 - dx * dx)));
    R(gx + dx - 1, WATER - 32 - h, 3, 2, STONE.light);
  }
  outerWall();
  // Ivy hangs from its ledge down the wall.
  for (let i = 0; i < 9; i++) {
    const x = 28 * TILE + 2 + i * 3;
    const len = 6 + ((i * 7) % 11);
    for (let k = 0; k < len; k += 2) R(x + (k % 4 === 0 ? 0 : 1), (RAMP + 5) * TILE + 5 + k, 2, 2, k % 4 ? PLANTS.hedge : PLANTS.hedgeLight);
  }
  // The castle's east wing under the battlements: tall windows in its stone, lit after dark.
  for (let c = 233; c < 266; c += 3)
    for (const r of [10, 13]) {
      const x = c * TILE + 4;
      const y = r * TILE + 2;
      R(x - 1, y - 2, 8, 2, STONE.light);
      R(x, y, 6, 10, GLASS.farWindow);
      R(x + 3, y, 1, 10, STONE.base);
      light(x, y, 3, 10);
      light(x + 4, y, 2, 10);
    }
}

/**
 * The outer wall's face (columns 30 to 45), so it is a wall seven hundred years old and not a pattern:
 * a course of darker stone where it was raised later, damp and moss running down from the wall-walk,
 * iron ties holding it together, and a drainpipe from the wall-walk down to the quay.
 */
const DENT = { x: 542, y: 504 } as const;
function outerWall() {
  const x0 = 30 * TILE;
  const x1 = 46 * TILE;
  const top = RAMP * TILE;
  // The later courses: a band of darker, squarer stone, with a weathered top edge.
  const band = top + 3 * TILE + 6;
  for (let x = x0; x < x1; x++) {
    const ragged = ((x * 7) % 5 === 0 ? 1 : 0) + ((x * 13) % 11 === 0 ? 1 : 0);
    R(x, band - ragged, 1, 9 + ragged, (Math.floor((x + 3) / 9) % 2 ? STONE.dark : mix(STONE.dark, INK, 0.12)));
  }
  for (let x = x0 + 4; x < x1; x += 9) R(x, band, 1, 9, STONE.mortar);
  R(x0, band + 4, x1 - x0, 1, STONE.mortar);
  R(x0, band - 1, x1 - x0, 1, mix(STONE.light, STONE.dark, 0.4));
  // Damp running down from the top, where water stands on the wall-walk, and green where it stays.
  for (const [c, len] of [[31, 34], [34.5, 22], [36, 46], [40.5, 28], [44, 38]] as const) {
    const x = Math.round(c * TILE);
    for (let k = 0; k < len; k++) {
      const w = k < len * 0.6 ? 2 : 1;
      R(x + (k % 7 === 3 ? 1 : 0), top + 2 + k, w, 1, k < 6 ? STONE.moss : mix(STONE.dark, STONE.moss, 0.25));
    }
  }
  // Iron ties: the plates that hold the wall to its core, in a row under the band.
  for (const c of [32, 35, 39, 42]) {
    const x = c * TILE + 6;
    const y = band + 14;
    R(x - 3, y, 7, 1, P.ironDark);
    R(x, y - 3, 1, 7, P.ironDark);
    R(x - 1, y - 1, 3, 3, P.iron);
    R(x, y + 4, 1, 4, mix(STONE.dark, P.ironDark, 0.4));
  }
  // And what flew into it, once (order 151).
  drawDent(DENT.x, DENT.y);
  // A stone beside it that stands out from the course, as one does where something else was built on once.
  R(DENT.x - 47, DENT.y + 3, 15, 1, STONE.light);
  R(DENT.x - 47, DENT.y + 4, 15, 4, STONE.base);
  R(DENT.x - 46, DENT.y + 8, 13, 1, mix(STONE.dark, INK, 0.45));
  // The drainpipe: down from a hopper under the wall-walk to a spout over the quay, on its brackets.
  const px = 41 * TILE + 9;
  R(px - 2, top + 3, 6, 4, P.ironDark);
  R(px - 1, top + 3, 4, 1, P.iron);
  R(px, top + 7, 2, WATER - top - 13, P.ironDark);
  R(px, top + 7, 1, WATER - top - 13, P.iron);
  for (let y = top + 16; y < WATER - 10; y += 22) R(px - 1, y, 4, 2, P.ironDark);
  R(px, WATER - 6, 5, 2, P.ironDark);
  R(px + 3, WATER - 4, 2, 1, P.ironDark);
  R(px - 1, WATER - 4, 4, 4, mix(STONE.dark, STONE.moss, 0.35));
}

/**
 * The well in the ward (order 68; it was two blocks of stone, two bars for posts, a roof of stepped lines and a chain): the curb's dressed
 * stones each side of the shaft he drops through, a coping lit along its top; two oak posts lit down their left with their grain; the
 * windlass between them, its roller with the rope wound on it and the iron crank outside the right post; a little roof of slate over it,
 * its ridge and its barge boards; the rope down from the roller to a bucket hanging in the shaft's mouth. One piece, copied. The shaft and
 * the cellar's ledge are where they were; nothing on it is stood on.
 */
const WELL_STONE: Stuff = { name: "well stone", ramp: [STONE.mortar, STONE.dark, STONE.base, STONE.light] };
const WELL_OAK: Stuff = { name: "well oak", ramp: ["#45311f", P.woodDark, "#6e5c4c", "#8a7a68"] };
const WELL_SLATE: Stuff = { name: "well slate", ramp: [mix(ROOF.slate, INK, 0.3), ROOF.slate, mix(ROOF.slate, WHITE, 0.15), mix(ROOF.slate, WHITE, 0.3)] };
const WELL = { x: 67 * TILE - 8, w: 48, h: 44 };
function wellPiece(g: Grid) {
  const S = (i: number) => tone(WELL_STONE, i);
  const O = (i: number) => tone(WELL_OAK, i);
  const L = (i: number) => tone(WELL_SLATE, i);
  const h = WELL.h;
  // The curb each side of the shaft: two courses of dressed stones under a coping.
  for (const x0 of [3, 37]) {
    for (let y = h - 10; y < h; y++)
      for (let x = x0; x < x0 + 8; x++) {
        const c0 = y < h - 8;
        const course = Math.floor((y - (h - 8)) / 4);
        const joint = !c0 && ((y - (h - 8)) % 4 === 3 || (x - x0 + course * 3) % 6 === 5);
        dot(g, x, y, c0 ? (y === h - 10 ? S(3) : S(2)) : joint ? S(0) : x === x0 ? S(3) : x === x0 + 7 ? S(1) : S(2));
      }
  }
  // The posts: oak, lit down the left, a check in the grain, a peg near the top.
  for (const x0 of [6, 39]) for (let y = 12; y < h - 10; y++) dot(g, x0, y, O(3)), dot(g, x0 + 1, y, (y * 7 + x0) % 11 === 0 ? O(1) : O(2)), dot(g, x0 + 2, y, O(1));
  // The windlass: the roller between the posts, the rope wound on its middle, the crank outside the right post.
  for (let x = 9; x < 39; x++) {
    const rope = x >= 19 && x < 29;
    dot(g, x, 17, rope ? ((x + 0) % 2 ? O(3) : O(2)) : O(3));
    dot(g, x, 18, rope ? ((x + 1) % 2 ? O(3) : O(2)) : O(2));
    dot(g, x, 19, O(1));
  }
  for (const [x, y] of [[42, 18], [43, 18], [44, 18], [44, 19], [44, 20], [44, 21], [45, 21]] as const) dot(g, x, y, METAL.chain);
  // The rope down into the shaft's mouth, and the bucket on it: staves lit at the left, two iron hoops.
  for (let y = 20; y < h - 9; y++) dot(g, 24, y, O(2));
  for (let y = h - 9; y < h - 4; y++) for (let x = 21; x < 28; x++) dot(g, x, y, y === h - 8 || y === h - 5 ? METAL.chain : x === 21 ? O(3) : x === 27 ? O(1) : O(2));
  for (let x = 22; x < 27; x++) dot(g, x, h - 10, METAL.chain);
  // The roof: slate in courses from the eaves up to the ridge, lit down its left, a barge board along each verge.
  for (let k = 0; k < 10; k++) {
    const a = 2 + k * 2;
    const b = 45 - k * 2;
    if (a > b) break;
    for (let x = a; x <= b; x++) dot(g, x, 11 - k, k === 0 ? L(0) : x <= a + 1 ? L(3) : x >= b - 1 ? L(0) : (x + k * 2) % 5 === 0 ? L(1) : k % 2 ? L(2) : L(1));
  }
}
function well() {
  if (seen(WELL.x, WELL.x + WELL.w)) prop("well", [WELL_STONE, WELL_OAK, WELL_SLATE], "", WELL.w, WELL.h, WELL.x, WATER - WELL.h, wellPiece);
}

/** The cellar under the well: dark old stone round it, a barrel, and the shaft's light falling in. */
function cellar() {
  const x0 = 62 * TILE;
  const x1 = 71 * TILE;
  const y0 = (G + 1) * TILE;
  stoneWall(x0, y0, x1 - x0, y0 + 2 * TILE, INSIDE);
  R(67 * TILE, y0, 2 * TILE, 2 * TILE, mix(INSIDE.light, WHITE, 0.08));
  R(70 * TILE - 2, y0 + 2 * TILE - 12, 9, 12, P.woodDark);
  R(70 * TILE - 2, y0 + 2 * TILE - 9, 9, 1, METAL.chain);
  R(70 * TILE - 2, y0 + 2 * TILE - 4, 9, 1, METAL.chain);
}

/** A fire basket, 6 x 6, by tones of cast iron (3 lit, 0 the dark between its bars): rim, cage, bowl, stem, foot. */
const BASKET = ["333332", "302010", "201010", ".2110.", "..21..", ".3210."];

/** The inside of the keep: its stone in shadow, seen past its open front. */
const INSIDE: Stone = { base: mix(STONE_BACK.base, INK, 0.35), light: mix(STONE_BACK.light, INK, 0.35), dark: mix(STONE_BACK.dark, INK, 0.35), mortar: mix(STONE_BACK.mortar, INK, 0.35), moss: STONE_BACK.moss };
function keepInside(t: number) {
  stoneWall((KEEP[0] + 1) * TILE, (TOP + 1) * TILE, (KEEP[1] - KEEP[0] - 1) * TILE, KEEP_FLOOR * TILE, INSIDE);
  // Two fire baskets on the walls inside, lit: only to see by.
  for (const [x, y] of [
    [218 * TILE + 4, 16 * TILE + 6],
    [229 * TILE + 2, 11 * TILE + 6]
  ] as const) {
    // The basket's iron (order 28; order 40: it was a rim over a bowl): a rim lit on its left, a cage of bars with the dark of
    // the coals between them, its bowl, and the stem and the foot it stands on.
    prop("fire basket", [CAST], "", 6, 6, x, y + 4, (g) =>
      BASKET.forEach((row, k) => [...row].forEach((ch, i) => dot(g, i, k, ch === "." ? null : tone(CAST, Number(ch)))))
    );
    // Their flames flicker (order 24), still with reduced motion.
    flame(x + 3, y + 5, t, x);
    light(x, y, 6, 6, "soft");
  }
}

/** A stone pier in the harbour under one of the battery's cannons: courses of granite, weed at the water. */
function pier(c: number) {
  const x = c * TILE;
  R(x - 2, WALL * TILE, 2 * TILE + 4, 3, STONE.light);
  for (let k = 0; k < 2 * TILE; k += 7) R(x + k, WATER - 2, 3, 2, PLANTS.hedgeDark);
}

// The fortress's guard and brazier, drawn as frames (order 23; `src/alive/foes.ts`): a ramp to each material, an idle
// of two frames, a cycle of four; the brazier's flames are its cycle.
// Order 68: his coat was a block of one plum with a strap; now its front's edge down the middle, two buttons on it, its folds lit on the
// left and in shade under the arm, the strap's buckle, the skirt's hem in pleats. His box, his frames' count, his beat and his outline
// are as they were: only the coat's own pixels changed, glammed and natural (where the plum is the navy of his natural self).
const GUARD_TOP = [
  ".a...........",
  ".m.....GGGG..",
  ".m.MMMMMMG...",
  ".m.mmmmmmm...",
  ".m.ddmmmmd...",
  ".m.OOOOOOO...",
  ".m.OOOOOeO...",
  ".m.oOOOOOO...",
  ".m..oOOOO....",
  ".mMMmmmmmmM..",
  ".mMmmmmdWmmm.",
  ".mdmMmmdmmmd.",
  ".mdmMmmdWmmd.",
  ".mdllllWllld.",
  ".mdmMmmdmmmd.",
  "...ddmmddmd.."
];
const GUARD_LEGS = {
  stand: ["...ll..ll....", "...ll..ll....", "..mmm.mmm....", "..ddd.ddd...."],
  a: ["..ll....ll...", ".ll......ll..", ".mmm.....mmm.", ".ddd.....ddd."],
  b: ["....llll.....", "....llll.....", "...mmmmm.....", "...ddddd....."],
  c: ["...ll...ll...", "..ll.....ll..", "..mmm....mmm.", "..ddd....ddd."]
};
/** Its glam (order 27): shoulder pads squared out past its coat in neon, and shades under its cap. */
const guardFrame = (name: string, legs: string[], nod = 0) =>
  frame(name, FOE_INK, [GUARD_TOP.slice(0, 9), 0, nod], [GUARD_TOP.slice(9), 0, 9], [legs, 0, 16], mark(["NN......NN", "nN......Nn"], 2, 9), mark(SHADES, 5, 6 + nod));
/**
 * What he shows when he has seen him (order 132): his shades slide down his nose, his eyes over them; his head goes round after him while
 * he marches on. Startled, his cap hops. One beside him stomped: his head goes down between his shoulders. He has hit him: his chin up, his
 * eyes shut, a small nod to himself. Rows 1 to 8 of him: in the box his level keeps, rows 4 and 8 go under the next.
 */
const guardSeen = (head: readonly string[], shades: readonly [string, number, number], dy = 0, y = 1): Piece[] => [
  [GUARD_TOP.slice(0, 9).map((r) => r.slice(0, 3)), 0, 0],
  [GUARD_TOP.slice(9), 0, 9],
  part(head, 3, y + dy),
  mark(["NN......NN", "nN......Nn"], 2, 9 - (dy > 0 ? 1 : 0)),
  mark([shades[0]], shades[1], shades[2] + dy)
];
const GUARD_CAP = ["....GGGG", "MMMMMMG", "mmmmmmm", "ddmmmmd"];
const GUARD_CAP_BACK = ["GGGG...", "GMMMMMM", "mmmmmmm", "dmmmmdd"];
const GUARD_SEEN: Poses = {
  legs: (k) => [[[GUARD_LEGS.stand, GUARD_LEGS.a, GUARD_LEGS.b, GUARD_LEGS.c, GUARD_LEGS.b][k], 0, 16]],
  level: guardSeen([...GUARD_CAP, "OOOeelO", "OOOWWlOO", "oOOOOOO", ".oOOOO"], ["nlll", 6, 7]),
  up: guardSeen(["GGG", "MMMMmmG", "mmmmOelO", "mmOOWWWO", "dOOOWWWO", "OOOOOOO", "oOOOOO", ".oOOO"], ["nlll", 6, 6]),
  down: guardSeen(["....GGG", ".MMMMMGG", "MMmmmmmm", "mmmmmmmd", "ddOOOWWO", "OOOOOleO", ".oOOOOO", "..oOOO"], ["nlll", 7, 7]),
  back: guardSeen([...GUARD_CAP_BACK, "OleeOOO", "OlWWOOO", "OOOOOOo", ".OOOOo"], ["llln", 3, 7]),
  backUp: guardSeen(["....GGG", "GmmMMMM", "OleOmmmm", "OWWWOOmm", "OWWWOOOd", "OOOOOOO", ".OOOOOo", "..OOOo"], ["llln", 3, 6]),
  start: [guardSeen(["GGGG", "MMMMMMG", "mmmmmmm", "ddmmmmd", ".......", "OOWWWWO", "OOelleO", "oOWWWWO", "oOOOOO"], ["nlll", 6, 8], 0, 0), guardSeen([...GUARD_CAP, "OOOeelO", "OOOWWlOO", "oOOOOOO", ".oOOOO"], ["nlll", 6, 7])],
  startBack: [guardSeen(["...GGGG", "GMMMMMM", "mmmmmmm", "dmmmmdd", ".......", "OWWWWOO", "OelleOO", "OWWWWOo", ".OOOOOo"], ["llln", 3, 8], 0, 0), guardSeen([...GUARD_CAP_BACK, "OleeOOO", "OlWWOOO", "OOOOOOo", ".OOOOo"], ["llln", 3, 7])],
  flinch: [guardSeen([...GUARD_CAP, "OOelleO", "OOWWWWO"], ["nl", 3, 5], 2), guardSeen([...GUARD_CAP, "OOOeelO", "OOOWWlO", "oOOOOOO"], ["nlll", 6, 7], 1)],
  pleased: [guardSeen(["GGG", "MMMMmmG", "mmmmmmm", "mmOOlOO", "OOOlOlO", "OOOOOOO", "oOlWWWO", ".oOOO"], ["nl", 3, 5]), guardSeen([...GUARD_CAP, "OOOOlOO", "OOOlOlO", "oOlWWWO", ".oOOOO"], ["nl", 3, 5])]
};
const GUARD: Looks = {
  w: 13,
  h: 20,
  seen: GUARD_SEEN,
  idle: [guardFrame("guard, at ease", GUARD_LEGS.stand), guardFrame("guard, breathing", GUARD_LEGS.stand, 1)],
  move: [guardFrame("guard, marching 1", GUARD_LEGS.a), guardFrame("guard, marching 2", GUARD_LEGS.b, -1), guardFrame("guard, marching 3", GUARD_LEGS.c), guardFrame("guard, marching 4", GUARD_LEGS.b, -1)]
};
seeing({ "guard (Akershus)": GUARD });

const BRAZIER_BASE = [
  "ooooooooooooo",
  "lmllllmlllmll",
  "lmlllMmlllmll",
  "lmllllmlllmll",
  "lmllllmlllmll",
  ".lmlllmlllml.",
  "..lllllllll..",
  "...MMMMMMM...",
  "...mmmmmmm...",
  "...mmmmmmm...",
  "...ddddddd...",
  "..ddddddddd.."
];
const FLAMES = [
  ["......a......", "....O.Oa.....", "...OaOOOO.a..", "..OOOoOOoOO.."],
  ["....a........", "...aO..O.a...", "..OOOOaOOO...", "..oOoOOOoOO.."],
  ["........a....", "..a..O.aO....", "..OOOOaOOOO..", ".OOoOOOoOOo.."],
  ["......a......", "....aO.O.....", "..O.OOOOaO...", "..OOoOOoOOO.."]
];
/** Its fire under the glamour (order 27): magenta with lime tongues and tips, flickering in its frames, its coals' rim magenta. */
const brazierFrame = (k: number) => frame(`brazier, flames ${k + 1}`, FOE_INK, [glamFire(FLAMES[k]), 0, 0], [BRAZIER_BASE, 0, 4], [["XXXXXXXXXXXXX"], 0, 4]);
// After dark it glows in its fire's magenta, its own light (order 50): the iron's plum and the flames' magenta were the commonest in turn.
const BRAZIER: Looks = { w: 13, h: 16, idle: [0, 1, 2, 3].map(brazierFrame), move: [0, 1, 2, 3].map(brazierFrame), rate: 5, glow: FOE_INK.X };

/**
 * A brazier on its stone foot: an iron basket, coals, flames that flicker on its own clock. It hurts from above. 13 x 16. After
 * dark its fire is the glamour's and glows in its own neon, as every invader's does (`glows`); it gives no lamp's warm light
 * over it (order 32, ADR 0054: that light turned its magenta and lime to a muddy yellow).
 */
function brazier(e: Enemy, t: number) {
  drawFoe(e, foeFrame(e, t, BRAZIER), BRAZIER.w, BRAZIER.h, false, BRAZIER.glow);
}

/** The flourish: the flag runs up the keep's pole, and the saluting battery fires three times, puffs of square smoke over the walls. */
function flourish(age: number) {
  const px = (SPIRE + 4) * TILE + 6;
  R(px, TOP * TILE - 54, 1, 54, METAL.flagpole);
  R(px - 1, TOP * TILE - 56, 3, 2, METAL.brass);
  const k = Math.min(1, age / 60);
  flagFlying(px + 1, Math.round(TOP * TILE - 12 - 40 * k) - 1, age, 8);
  if (view.reduced) return;
  // The salute: three bangs, a ball of square smoke each over the battlements, swelling and thinning.
  for (let shot = 0; shot < 3; shot++) {
    const a = age - 4 - shot * 28;
    if (a < 0 || a > 70) continue;
    const cx = (258 + shot * 3) * TILE;
    const cy = TOP * TILE - 34 - shot * 10 - a * 0.25;
    const r = 4 + a * 0.35;
    const size = Math.max(2, Math.round(7 - a / 12));
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + shot;
      const rr = r * (i % 2 ? 0.6 : 1);
      R(Math.round(cx + Math.cos(ang) * rr - size / 2), Math.round(cy + Math.sin(ang) * rr * 0.7 - size / 2), size, size, i % 3 ? WHITE : mix(WHITE, STONE.light, 0.4));
    }
    if (a < 6) R(cx - 3, cy - 3, 6, 6, FIRE.glow);
  }
}

// --- The far view (order 43) ----------------------------------------------------------------------------
// From the walls, over the harbour: Bjørvika to the east, the way he came along the line (the Opera's white roof rising out of
// the water, the Barcode's slim towers behind it, MUNCH's bent top), Hovedøya low and wooded just off the fortress, and to the
// west, where the line goes on, Rådhuset's two brick towers by the water. Each once. The near layer rises with the far ones as
// the view climbs the walls (`climbed`), so they stay on the horizon.

/** How far the far layers rise as the view climbs the walls. */
const up = () => climbed(ROWS * TILE, ROWS * TILE);

/** Bjørvika from the fortress: the Opera's marble roof out of the water to its stage tower, the Barcode behind, MUNCH tall at its end. */
const bjorvika = () =>
  farPiece("akershus bjorvika", 112, 50, (b) => {
    // The Barcode's towers behind, light and dark, each with its own stripes.
    [[30, 5, 30], [36, 4, 36], [41, 5, 33], [47, 4, 40], [52, 5, 31], [58, 4, 37], [63, 5, 34], [69, 4, 29]].forEach(([x, w, h], k) => {
      const c = k % 3 === 1 ? mix(FACADE.stageDoor, STONE.light, 0.25) : k % 2 ? FACADE.aluminium : FACADE.libraryTop;
      b.block(x, w, 3, h, c);
      for (let u = 6; u < h - 1; u += 4) b.pane(x + 1, w - 2, u, u, k % 3 === 1 ? lighter(c, 0.25) : darker(c, 0.25));
    });
    // The Opera: the marble roof rising out of the water to its flat top, the walls under it, the foyer's glass, the stage tower.
    for (let x = 0; x < 78; x++) {
      const top = x < 34 ? 2 + Math.round(x * 0.36) : x < 72 ? 14 : 14 - (x - 71) * 2;
      b.fill(x, 1, 1, top, x < 40 ? FACADE.marbleWall : mix(FACADE.marbleWall, STONE.base, 0.15));
      b.dot(x, top, x < 34 ? FACADE.marble : lighter(FACADE.marble, 0.3));
      b.dot(x, top - 1, FACADE.marbleEdge);
    }
    for (let x = 36; x < 66; x++) b.fill(x, 1, 2, 10, x % 4 === 0 ? mix(GLASS.foyerMullion, STONE.base, 0.3) : GLASS.foyer);
    b.pane(37, 28, 4, 8, GLASS.foyer);
    b.block(46, 16, 15, 25, FACADE.stageTower);
    for (let u = 17; u < 25; u += 2) for (let x = 48 + (u % 4 === 1 ? 1 : 0); x < 60; x += 2) b.dot(x, u, FACADE.stageTowerDot);
    // MUNCH: the tall tower clad in aluminium, its top bent toward the fjord, a band of window near its top.
    for (let u = 1; u <= 46; u++) {
      const lean = u > 36 ? Math.round((u - 36) * 0.4) : 0;
      for (let k = 0; k < 11; k++) b.dot(86 + k + lean, u, k === 0 ? lighter(FACADE.aluminium, 0.25) : k === 10 ? FACADE.aluminiumLine : u % 3 === 0 ? FACADE.aluminiumLine : FACADE.aluminium);
    }
    b.pane(90, 7, 42, 43, FACADE.munchWindow);
  });

/** Rådhuset from the fortress: its two brick towers, the east one with its clock, the hall between, on the quay. */
const radhuset = () =>
  farPiece("akershus radhuset", 60, 44, (b) => {
    b.fill(0, 60, 1, 2, mix(STONE.base, INK, 0.2));
    b.block(14, 32, 3, 16, BRICK.red);
    for (let x = 17; x < 44; x += 3) b.pane(x, 1, 6, 12, darker(BRICK.red, 0.45));
    for (const [x0, w, top] of [[4, 12, 36], [44, 13, 41]] as const) {
      b.block(x0, w, 3, top, BRICK.red);
      for (let u = 6; u < top - 3; u += 3) b.dot(x0 + 1, u, BRICK.course);
      for (let x = x0 + 3; x < x0 + w - 2; x += 3) b.pane(x, 1, 8, top - 6, darker(BRICK.red, 0.45));
      b.fill(x0 - 1, w + 2, top + 1, top + 1, lighter(BRICK.red, 0.3));
    }
    // The clock on the east tower's face, toward the harbour.
    b.fill(48, 5, 31, 35, PAINT.trim);
    b.fill(49, 3, 30, 36, PAINT.trim);
    b.dot(50, 33, INK);
    b.dot(50, 34, INK);
    b.dot(51, 33, INK);
  });

/** Hovedøya just off the fortress: low and wooded, a pale rim of rock at the water. */
const hovedoya = () =>
  farPiece("akershus hovedoya", 96, 10, (b) => {
    for (let x = 0; x < 96; x++) {
      const t = (x - 47) / 48;
      const h = Math.max(1, Math.round(9 * Math.pow(Math.max(0, 1 - t * t), 0.7)) + (x > 6 && x < 90 && (x * 7) % 5 === 0 ? 1 : 0));
      b.fill(x, 1, 1, 1, x < 40 ? STONE.light : STONE.base);
      if (h > 1) b.fill(x, 1, 2, h, x < 38 ? LAND.island : darker(LAND.island, 0.15));
      if (h > 2 && x % 5 === 2) b.dot(x, h, lighter(LAND.island, x < 38 ? 0.2 : 0.08));
      if (h > 3 && x % 7 === 3) b.dot(x, h - 2, darker(LAND.island, 0.3));
    }
  });

// --- What he has dressed up here (order 129, ADR 0107) ----------------------------------------------------------------------------------------------
type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];

/** His shades across Rådhuset's two towers, over the water: one arm lets go, they swing from the clock tower by the other, and drop in the fjord. */
function shadesAcross(his: His) {
  const { once, stamp, PLAIN } = his;
  // The towers as `radhuset` draws them: 60 wide, the west one's top 36 rows up, the east one's 41, where the right arm hangs.
  const W = 62;
  const hinge = { x: 57, up: 38 };
  const lies = -5;
  const at = (deg: number) => once(`his shades across two towers ${deg}`, () => his.turn(his.shades(W, 17), deg, W - 3, 2, 150, 150, 75, 75));
  const STEP = 5;
  const degs = [lies, ...Array.from({ length: 19 }, (_, k) => lies - (k + 1) * STEP)];
  const near = (deg: number) => degs[his.clamp(Math.round((lies - deg) / STEP), 0, degs.length - 1)];
  return {
    ahead: degs.map((d) => () => at(d)),
    draw(x: number, y: number, age: number, t: number) {
      const px = x + hinge.x;
      const py = y - hinge.up;
      const calm = age >= PLAIN;
      if (age < 0) {
        stamp(at(lies), px - 75, py - 75);
        const k = view.reduced ? 99 : t % 190;
        if (k < 14) his.star(px - 44, py + 6, k, 7);
        return;
      }
      if (!calm && age < 110) {
        // A shiver; the left arm slides off its tower; down and back, and down, hanging by the other; a last look, and in.
        const k = age - 12;
        const swing = k < 0 ? lies + (age % 4 < 2 ? 0 : -STEP) : k < 14 ? lies - (k / 14) ** 2 * 88 : -70 - Math.cos((k - 14) / 6.5) * 26 * Math.exp(-(k - 14) / 24);
        const q = Math.max(0, k - 50);
        const done = his.under(y + 1);
        stamp(at(near(swing)), px - 75 + Math.round(q * 0.15), py - 75 + Math.round(q * q * 0.11));
        done();
        his.splash(px - 13, y + 1, k - 63, 16);
        his.splash(px - 6, y + 1, k - 69, 11);
        if (k > 34 && k < 48) his.star(px - 12, py + 30, k - 34, 5);
      }
      // The clock on the east tower has its lamp again, and the gulls their two roofs.
      his.glow(x + 49, y - 36, 3, 7, "window");
      his.gull(x + 10, y - 37, 1, calm ? PLAIN : age - 84, t);
      his.gull(x + 50, y - 42, -1, calm ? PLAIN : age - 104, t);
    }
  };
}
/** His curtain, the balcony's own, drawn. */
const STAGE = { x: 3682, y: KEEP_FLOOR * TILE } as const;
function stage(x: number, y: number) {
  const [w, h] = [26, 46];
  const left = x - w / 2;
  const top = y - h;
  for (let i = 0; i < w; i++) {
    const fold = [0, 1, 2, 3, 2, 1][(i < w / 2 ? i : w - 1 - i) % 6];
    R(left + i, top, 1, h - 2, ["#1c0f2a", E.plumDark, E.plum, E.plumLight][fold]);
    R(left + i, y - 2, 1, 2, fold ? E.lime : E.poison);
    const d = Math.round(Math.sin(((i % 10) / 9) * Math.PI) * 3);
    R(left + i, top, 1, 4 + d, i % 10 === 0 ? "#1c0f2a" : i % 10 < 4 ? E.plum : E.plumDark);
    R(left + i, top + 4 + d, 1, 1, E.lime);
  }
  R(left - 2, top - 2, w + 4, 2, "#c9a03c");
  R(left - 3, top - 3, 2, 4, "#ecd28a"), R(left + w + 1, top - 3, 2, 4, "#c9a03c");
}
function dressed(his: His) {
  const across = shadesAcross(his);
  // The near layer's own ground, as it climbs with the view.
  const shore = () => WATER - 3 - up();
  return [
    { name: "tights", flag: 0, at: 0.4, own: true, x: 856, y: shore, half: 150, ends: his.TIGHTS_ENDS, ahead: his.TIGHTS_PICTURES(1), draw: (x: number, y: number, age: number, t: number) => his.flagstaff(x, y, 116, 1, age, t) },
    { name: "lighthouse", flag: 1, at: 0.4, own: true, x: 2059, y: shore, half: 90, ends: his.DYNA_ENDS, ahead: his.DYNA_PICTURES, draw: his.lighthouse },
    { name: "boots", flag: 2, at: 0.4, own: true, x: 2771, y: shore, half: 60, ends: his.BOOTS_ENDS, ahead: his.BOOT_PICTURES, draw: (x: number, y: number, age: number, t: number) => his.boots(x, y, age, t) },
    // High on a tall lamp down on the quay, over the wall's top and the guard who walks there.
    { name: "boa", flag: 3, at: 0.4, own: true, x: 3280, y: shore, half: 240, ends: his.BOA_ENDS, draw: (x: number, y: number, age: number, t: number) => his.boa(x, y, 104, age, t, 62) },
    { name: "towers", flag: 4, at: 0.4, x: 3900, y: shore, half: 80, ends: 170, ahead: across.ahead, draw: across.draw },
    // In the keep, in the corner past the last of the light: a stage no wider than he is (order 151). The chair before it is the raven's to draw.
    { name: "stage", flag: 4, at: 1, late: true, x: STAGE.x, y: STAGE.y, half: 24, ends: 1, draw: stage }
  ] as const;
}

/** Its own sky (order 82, `docs/games/COLOUR.md`): a cold clear morning on the walls: the sun low in the east, a gold-white horizon, a few high streaks. */
const LOOKS: LevelDef["looks"] = { day: { top: "#6b9fd8", band: ["#f0dcc0", 0.34], low: "#eceee6", sun: { x: 0.18, up: 46, colour: "#fff4d2" }, clouds: { kind: "streaks", n: 4, lit: "#fbf4e6", shade: "#d3dbe6", seed: 3 } } };

// Its light (order 124, ADR 0102): an early sun low over the fjord, far to the left. It lies along the walls from that side, gold on each
// edge it meets and breaking up over the stones; the merlons' shade goes long over the walk; in the keep it comes in at the slits.
const GOLD = "#ffeec2";
const VIOLET = "#2e2c60";
const FIRELIGHT = "#ffc890";
const TEETH = { colour: VIOLET, a: 0.56, gone: 0.6, deep: 20, long: 1.5, lean: 1.3 };
/** The fires and the slits' beams are inside the keep: the castle's wooden doors and gate are not. */
const KEEP_ONLY = { not: ["#6b4a2f", "#52362a", "#47271c"] };
const FALLS: LevelDef["falls"] = {
  day: {
    edges: {
      sky: { side: -1, top: true, lit: rgba("#fffaf0", 0.6), soft: [rgba("#fff0c8", 0.3), 5], shade: [[rgba("#8f93c4", 0.18), 8], [rgba("#8489c0", 0.18), 3]] },
      far: { side: -1, top: true, lit: rgba("#fff4d6", 0.7), soft: [rgba("#ffe9b8", 0.24), 3], shade: [[rgba("#3f4a86", 0.2), 8], [rgba("#38407c", 0.2), 4]] },
      mid: { side: -1, top: true, lit: rgba("#fff4d6", 0.75), soft: [rgba("#ffe9b8", 0.26), 4], shade: [[rgba("#38407c", 0.22), 8], [rgba("#322f66", 0.2), 4]] },
      between: { side: -1, top: true, lit: rgba("#fff4d6", 0.85), soft: [rgba("#ffe9b8", 0.26), 2], shade: [[rgba("#322f66", 0.26), 5], [rgba("#2a2758", 0.24), 2]] },
      back: { side: -1, top: true, lit: rgba("#fff4d6", 0.75), soft: [rgba("#ffe9b8", 0.2), 4], shade: [[rgba("#322f66", 0.22), 8], [rgba("#2a2758", 0.22), 3]] }
    },
    him: {
      colour: "#fff0c4",
      shade: "#141030",
      side: -1,
      // Out in the sun; in the keep it is dark, but for the slits' beams.
      at(_l, x, y) {
        const u = x - (KEEP[0] + 1) * TILE;
        if (u < 0 || x > KEEP[1] * TILE || y < TOP * TILE || y > KEEP_FLOOR * TILE) return 0.5;
        return SLITS.some(([r, run, down]) => u < run && Math.abs(y - r * TILE - 5 - (u / run) * down) < 13) ? 1 : -0.7;
      }
    },
    most: {
      air: [["#fff8e4", 0.72], ["#ffe6b0", 0.42]],
      wall: [["#fff6dc", 0.7], ["#ffc890", 0.46, KEEP_ONLY], ["#141030", 0.4], ["#ffe9bc", 0.3, KEEP_ONLY]],
      ground: [["#ffeec2", 0.7], ["#2e2c60", 0.56], ["#fff8e4", 0.55]]
    },
    air(l) {
      const at = sun(l, { x: 0.18, up: 46, tall: 116, r: 8, colour: "#fff6dc", glow: stepsOf("#fff0c6", 6, 0.75, 0.08), wide: 104 });
      const fjord = farRow(WATER - 18, 0.2) - up();
      if (!l.keep?.has(0.2)) {
        const g = l.stage.depth(0.2);
        lay(g, wash("fjord", "#ffe6b0", 0.42, 0.18, 120), 0, fjord - 96, 1, true);
        road(g, l.t, at.x, fjord + 1, Math.min(view.h, l.him + 230), [9, 66], [rgba(GOLD, 0.42), rgba("#fff8e4", 0.72), "#fffdf4"], 4, 2);
      }
    },
    wall(l, g) {
      cast(l, g, TEETH);
      const x0 = (KEEP[0] + 1) * TILE - view.camX;
      const x1 = KEEP[1] * TILE - view.camX;
      if (x0 >= view.w || x1 <= 0) return;
      // In the keep: dark but for what the slits let in, and the two fires.
      const dim = sheet("the keep", (KEEP[1] - KEEP[0] - 1) * TILE, (KEEP_FLOOR - TOP - 1) * TILE, [0.12, 0.26, 0.4].map((a) => rgba("#141030", a)), (x, y) => {
        const e = Math.hypot((x - 40) / 200, (y - 60) / 190) + (wave((x + y) / 19, 4) - 0.5) * 0.06;
        return Math.max(0, Math.min(3, Math.floor(e * 4.4 - 0.7)));
      });
      const y0 = (TOP + 1) * TILE - view.camY;
      lay(g, dim, x0, y0);
      for (const [r, run, down] of SLITS) lay(g, beam("slit", run, down, 11, [...stepsOf("#ffe9bc", 3, 0.3), rgba("#ffefcc", 0.42), rgba("#fff4da", 0.62)]), x0, r * TILE - view.camY);
      for (const [x, y] of [[218 * TILE + 7, 16 * TILE + 8], [229 * TILE + 5, 11 * TILE + 8]]) {
        const r = 40 + (l.lively && Math.sin(l.t * 0.05 + x) > 0.4 ? 2 : 0);
        lay(g, glow("fire", r, stepsOf(FIRELIGHT, 5, 0.46), 1, 0.06), x - r - view.camX, y - r - view.camY);
      }
      if (l.lively)
        for (const [r, run, down] of SLITS)
          for (let i = 0; i < 12; i++) {
            const u = (rnd(i, r) + l.t * 0.0003 * (0.5 + rnd(i, r + 1))) % 1;
            const y = r * TILE + u * down + 1 + rnd(i, r + 2) * 10 + Math.sin(l.t * 0.02 + i) * 1.5;
            g.fillStyle = rgba("#fff6dc", 0.35 + 0.35 * Math.sin(l.t * 0.03 + i * 2));
            g.fillRect(Math.round(x0 + u * run), Math.round(y - view.camY), 1, 1);
          }
    },
    ground(l, g) {
      wallDetails();
      const seen = tops(l.map);
      foot(g, "walls", seen, VIOLET, [[12, 0.1], [34, 0.18], [66, 0.26], [110, 0.34]]);
      rake(g, l, seen, "walls", GOLD, VIOLET, -1, 72, 208, (x) => x < KEEP[0] * TILE || x > (KEEP[1] + 1) * TILE);
      const walk = sheet("walk", 96, 7, [rgba(GOLD, 0.26), rgba(GOLD, 0.5)], (x, y) => (y < 2 ? 2 : y < 4 + wave(x / 5, 2) * 3 ? 1 : 0));
      for (const s of seen) across(g, walk, -view.camX, s.y - view.camY, 1, false, Math.max(0, s.x0 - view.camX), Math.min(view.w, s.x1 - view.camX));
      thrown(g);
      const moat = waters(l.map);
      onlyWater(g, moat, 27, (y) => road(g, l.t, view.w * 0.18, y + 2, y + 44, [14, 40], [rgba(GOLD, 0.3), rgba("#fff8e4", 0.55), rgba("#fffdf4", 0.85)], 6, 2));
    }
  }
};
/** The slits in the keep's west wall that the sun comes in at: the row, how far across the room it reaches, and how far down. */
const SLITS = [[8, 150, 58], [12, 118, 46], [16, 178, 62]] as const;

export const AKERSHUS: LevelDef = {
  id: "akershus",
  rune: 1,
  name: "Akershus festning",
  short: "Akershus",
  landmark: { nb: "Festningen over havna", en: "The fortress above the harbour" },
  place: { nb: "Festningen over havna", en: "The fortress above the harbour" },
  sky: "day",
  // Order 86 (#255): its far view takes its own light, the morning's lilac shade under the gold sky (a warmer gold drew its brick roofs
  // within 10 of a coin's copper).
  farLight: { day: "#c8b8d8" },
  looks: LOOKS,
  falls: FALLS,
  bed: "harbour",
  places: [{ kind: "eider", x: 2837, y: 560 }],
  map: MAP,
  legend: { solid: "QWBK#", oneWay: "_=-^", water: "~" },
  ramps: [],
  carriers: [HOIST],
  timed: [],
  cannons: CANNONS,
  // Every enemy here keeps the box it had before order 18: growing them cost the sloppy player more than 0.3 hearts a run.
  enemies: keepBoxes(ENEMIES),
  flourish: 140,
  flourishLook: 30,
  // The raven's places (order 151): first beside what is in the wall. The chair stands in the keep.
  ravens: {
    perches: [
      { x: DENT.x - 40, y: DENT.y + 3, stares: 1 },
      { flag: 0 },
      { x: 1126, y: 275 },
      { flag: 1 },
      { flag: 2 },
      { flag: 3 },
      { x: 4268, y: 90 }
    ],
    call: 0,
    chair: { x: 3654, y: KEEP_FLOOR * TILE, faces: 1 }
  },
  signs: [
    {
      label: { nb: "Porten", en: "The gate" },
      lines: { nb: ["Påbegynt i 1299. Aldri tatt ved beleiring.", "Du må gjerne prøve."], en: ["Begun in 1299. Never taken by siege.", "You are welcome to try."] }
    },
    {
      label: { nb: "Vollgrava", en: "The moat" },
      warns: true,
      lines: { nb: ["Heisen går opp og ned.", "Kanonen tar ikke hensyn til det."], en: ["The hoist goes up and down.", "The cannon does not take that into account."] }
    },
    {
      label: { nb: "Saluttbatteriet", en: "The saluting battery" },
      warns: true,
      lines: { nb: ["Tre kanoner på rad, hver skyter deg inn i den neste.", "Ikke len deg bakover."], en: ["Three cannons in a row, each firing you into the next.", "Do not lean back."] }
    },
    {
      label: { nb: "Tårnet", en: "The keep" },
      lines: { nb: ["Vaktskifte hver time.", "Han der inne har ikke fått beskjed."], en: ["The guard changes every hour.", "The one inside was not told."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  art: {
    hangs: { 0.12: () => -up(), 0.2: () => -up(), 0.4: () => -up() },
    dressed,
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`), a farther row at 0.5 (order 103): the fortress's towers and walls, and trees on its banks.
    midground: { kinds: ["tower", "wall", "tree", "wall", "tree"], seed: 51, farther: { kinds: ["tower", "ship", "wall", "ship"] } },
    // The near band along the foot of the view (order 81, `alive/band.ts`): the fortress's fallen stones and the grass on its banks.
    band: { kinds: ["rock", "grass", "rock", "post"], seed: 22 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the ramparts' trees, lamps, a parapet and a flag, mooring posts and a mast in the moat.
    between: { kinds: ["trunk", "post", "lamp", "mast", "wall", "post", "flag"], seed: 72, gap: 80, near: { kinds: ["post", "post", "lamp"] } },
    // Order 86 (`alive/air.ts`): a gold morning mist along the fjord, jackdaws round the tower, dust in the low sun.
    air: { far: ["mist"], mid: ["crows"], back: "dust", near: "dust", seed: 22, wind: 0.15 },
    // The saluting battery's iron cannons, the kit's (order 42: the first script steps them and leaves their drawing here).
    cannon: (_i, l, loadedAt, firedAt, v) => drawCannon(l, v.t, loadedAt, firedAt),
    // On the walls and the battery the hills stay on the horizon and the fjord spreads under them (order 20).
    far: (v) => drawOsloHills(v.sky, WATER, up()),
    mid(v) {
      drawFjord(v.t, WATER, up());
      drawFar(hovedoya(), layerX(1300, 0.2), WATER - 15 - up());
    },
    near(v) {
      // Bjørvika to the east (the start of the walls), Rådhuset to the west (their end), each once.
      drawFar(bjorvika(), layerX(500, 0.4), WATER - 3 - up());
      drawFar(radhuset(), layerX(3900, 0.4), WATER - 3 - up());
      drawGulls(v.t, GATE * TILE - 140);
    },
    back(v: View) {
      castle(v);
      pillars();
      keepInside(v.t);
      spire(v);
      well();
      cellar();
      for (const c of [172, 181]) pier(c);
      crenellations([
        [30, 45, RAMP],
        [52, 56, GATE],
        [59, 61, GATE],
        [64, 68, GATE],
        [72, 84, GATE],
        [98, 104, WALL],
        [107, 112, WALL],
        [116, 122, WALL],
        [134, 139, WALL],
        [140, 144, TURRET],
        [157, 164, WALL],
        [190, 202, WALL],
        [205, 215, WALL],
        [KEEP[0], KEEP[1], TOP],
        [232, 234, TOP],
        [237, 240, TOP],
        [243, 246, TOP],
        [249, 252, TOP],
        [255, 266, TOP],
        [238, 239, TOP - 3],
        [250, 251, TOP - 3]
      ]);
      drawAnswers(ANSWERS, v, "back");
      tbaneDoor(v.doors.get("tbane"));
    },
    // By day its walls' details lie under the light on them, which draws them first (`FALLS`).
    front(v) {
      if (!falling.on || v.sky.phase !== "day") wallDetails();
    },
    edge: ["#f7ecd2", "#23212a"],
    ground: () => ({ top: P.grass, dot: P.grassDark, fill: P.earth }),
    // On an upright screen (order 45): a fair day over the fjord: high streaks, small clouds far off, the air thick toward the
    // horizon, a few gulls. Under him the walls he climbs, which are the level's own.
    // Order 58: fair-weather clouds high over him, nearer than the far ones (`near`, `alive/upright.ts`).
    sky: (v, top) => skyBand(v, { streaks: 2, far: 2, birds: "few", haze: 100, near: 2, seed: 7, looks: LOOKS, cirrus: 2, gulls: 1, low: 2, horizon: ROWS * TILE - 4 * TILE - 34 }, top),
    ledges: { _: STONE_LEDGE, "=": IVY, "-": COPPER, "^": SLATE },
    carrier: (_i, at) => hoist(at),
    enemy(e, v) {
      if (!e.alive) return false;
      if (e.def.look === "guard") {
        // At what he does because of him (order 149), his head following him; or as ever.
        GUARD.acts = (o, t) => guardActs(o, t, v.him.x);
        if (!drawAct(e, v.t, GUARD)) drawFoe(e, foeFrame(e, v.t, GUARD), GUARD.w, GUARD.h);
      }
      else if (e.def.look === "brazier") brazier(e, v.t);
      else return false;
      return true;
    },
    flourish: (age) => flourish(age)
  }
};
