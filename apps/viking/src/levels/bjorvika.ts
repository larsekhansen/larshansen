import { box, column, layerWorldX } from "@larshansen/pixelkit/backdrop";
import { airFoot, airUnder, farStatue, ferry, hisBjorvika, eveningLights, sunX } from "./bjorvikaHis";
import type { CarrierDef, Lift, Travel } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import type { Hazard } from "@larshansen/pixelkit/hazard";
import { R, layerOrigin, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { ENEMY, INK, PAINT, STAND, WHITE } from "@larshansen/pixelkit/palette";
import type { LedgeLook } from "@larshansen/pixelkit/props";
import * as S from "@larshansen/pixelkit/swatches/site";
import { EDGE, edgesAt, tile as textured, type Grain } from "../alive/ground";
import { skyBand } from "../alive/upright";
import { GULL, answers, drawAnswers, flock } from "../alive/answers";
import { box as pbox, dot, prop, tone, type Stuff } from "../alive/props";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { pulseAge, pulsePhase, type Pulse } from "@larshansen/pixelkit/timed";
import type { Zone } from "@larshansen/pixelkit/zone";
import { keepBoxes, untilThrow, type Enemy, type EnemyDef, type Shot } from "../game/enemies";
import { tbaneDoor } from "../render/furniture";
import { FOE_INK, SHADES, drawFoe, foeFrame, foeLooks, mark, seeing, type Looks } from "../alive/foes";
import { NOTICE, noticeOf, part, seenFrame, type Poses } from "../alive/notice";
import { frame, paint, type Frame, type Piece } from "../alive/frames";
import { plane } from "../alive/depth";
import { across, cast, cover, farAt, foot, glow, lamps, lay, onlyWater, pools, rgba, rnd, road, sheet, stepsOf, sun, thrown, tops, wash, waters, wave, type Lit } from "../alive/falling";
import { RISE } from "../alive/midground";
import { mapBuilder } from "./build";
import type { LevelDef, View } from "./types";

// Level 15, rune N: Bjørvika, in the evening, high up. Its one idea: crane hooks that carry him, and
// he chooses when to let go. A hook travels on a beat between two landings, slow at each end; standing
// on its block he rides, and stepping or jumping off is his to choose, so the skill is the moment, and
// every landing over the drop is four tiles wide or more. Ekeberg's gusts come back on the open floors.
//
//   #  the quay's granite   U  concrete: the towers, their floors and slabs   I  a steel girder
//   N  the safety net   =  scaffold boards, a beam, the crane's rungs   ~  the dock far below
//   t  T-banen   b  bench   $  skilling   &  brown cheese
//
// Sections: the quay at street level, the Opera's white slope far off and a sign; the site gate and the
// hoist up the first tower's face; its open floors, rebar and a welder whose sparks fall on a beat; the
// first hook, over a bay in the floor with a net under it, where a miss costs nothing; two hooks between
// three towers over the drop; a floor with shafts, loose sheets of steel sliding over them, and gusts;
// the riveters' girder (the shield); the site hut on the roof with its bench; the jib's girder out from the
// roof, with two more riveters over its far end (the shield twice); the long traverse of three hooks under
// the top crane's jib, on beats of their own and in a gust, a flag before it; and up the crane to the rune
// at its cab, the fjord and the town below at dusk.

const COLS = 272;
const ROWS = 32;
/** The quay; the first tower's open floor; the upper slab, the towers' tops and the girder; the roof. */
export const G = 26;
export const F1 = 18;
export const F2 = 14;
export const ROOF = 10;
/** The dock's water, far below the drops. */
const DOCK = 29;
const b = mapBuilder(COLS, ROWS);
const dock = (c0: number, c1: number) => b.fill(c0, c1, DOCK, ROWS - 1, "~");

// --- The quay ----------------------------------------------------------------------------------------
b.ground(0, 35, G);
// --- The first tower: finished floors to F1, its open floor, the bay with the net, the upper slab --------
b.ground(36, 97, F1, "U");
/** The bay in the first tower's floor that the first hook crosses: open down to the net. */
export const BAY = [75, 83] as const;
b.fill(BAY[0], BAY[1], F1, F1 + 2, ".").run(BAY[0], BAY[1], F1 + 3, "N");
b.run(BAY[0], BAY[0] + 1, F1 + 1, "=");
// The welder's beam over the floor; the step up and the upper slab.
b.run(52, 57, F2, "=");
b.run(87, 88, F2 + 2, "=").run(90, 97, F2, "U");
// --- Two towers across the drop ------------------------------------------------------------------------
dock(98, 107);
b.ground(108, 117, F2, "U");
dock(118, 127);
// --- The third tower: a floor with three shafts, sheets over them, the gusts ---------------------------
b.ground(128, 171, F2, "U");
/** The shafts in the third tower's floor, by their first column; each five tiles across. */
export const SHAFTS = [140, 151, 162];
for (const c of SHAFTS) b.fill(c, c + 4, F2, ROWS - 1, ".");
// --- The girder, the riveters' platform, the roof -------------------------------------------------------
b.run(172, 191, F2, "I");
dock(172, 191);
b.ground(192, 199, F2, "U").ground(200, 215, ROOF, "U");
b.run(197, 199, ROOF + 2, "=");
// --- The jib's girder out from the roof, the riveters' baskets over its far end -----------------------------------
/** The second girder: out from the roof's end to the traverse, at the roof's height. */
export const GIRDER_2 = [216, 231] as const;
b.run(GIRDER_2[0], GIRDER_2[1], ROOF, "I");
dock(GIRDER_2[0], GIRDER_2[1]);
// --- The traverse, and the top crane ----------------------------------------------------------------------
dock(232, 255);
b.ground(256, COLS - 1, ROOF, "U");
b.run(261, 264, ROOF - 2, "=").run(261, 264, ROOF - 4, "=").run(258, 268, ROOF - 6, "=");

/** The bracteate's column: high over the second hook of the traverse. */
export const BRACTEATE = 244;
// Marks: the start, the door, signs, flags, the bench, the rune, the bracteate, the cheese.
b.put(2, G - 1, "t").put(4, G - 1, "S");
b.put(7, G - 1, "i").put(31, G - 1, "i").put(91, F2 - 1, "i");
b.put(20, G - 1, "f").put(40, F1 - 1, "f").put(70, F1 - 1, "f").put(93, F2 - 1, "f").put(138, F2 - 1, "f").put(170, F2 - 1, "f");
b.put(213, ROOF - 1, "f").put(GIRDER_2[1], ROOF - 1, "f").put(259, ROOF - 1, "f");
b.put(207, ROOF - 1, "b");
b.put(265, ROOF - 7, "r").put(BRACTEATE, 3, "o").put(82, F1 + 2, "&");

// Skilling: along the quay, up the hoist, along the open floor and over the rebar, in the bay and over
// the first hook, along each hook's ride over the drop, over the sheets, along the girder, on the roof,
// along the traverse, up the crane.
const COINS: [number, number][] = [
  [9, 25], [12, 24], [16, 25], [24, 25], [27, 24],
  [34, 22], [35, 20],
  [38, 17], [44, 17], [46, 15], [47, 15], [53, 17], [58, 17], [62, 17], [67, 17],
  [76, 15], [79, 15], [82, 15], [78, 20], [80, 20],
  [89, 15], [95, 13],
  [100, 12], [103, 12], [106, 12], [112, 13],
  [120, 12], [123, 12], [126, 12],
  [131, 13], [142, 12], [144, 12], [148, 13], [153, 12], [155, 12], [159, 13], [164, 12], [166, 12],
  [175, 13], [180, 13], [185, 13], [189, 13],
  [196, 13], [198, 11], [203, 9], [209, 9],
  [219, 9], [223, 9], [227, 9],
  [233, 8], [236, 8], [242, 8], [245, 8], [252, 8], [254, 8],
  [262, 7], [263, 5], [260, 3]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

// --- What moves -----------------------------------------------------------------------------------------

/** The hoist up the first tower's face, from the quay to its open floor: never much over four seconds away. */
export const HOIST: Lift = { kind: "lift", x: 34 * TILE, w: 2 * TILE, bottom: G * TILE, top: F1 * TILE, speed: 1.2, wait: 50 };

/**
 * A crane hook: its block two tiles wide, level with the landings, there and back on its beat over the
 * gap between them, slow at each end. At the near end it comes to a tile from the landing's edge, so on is
 * a hop at the moment he picks; at the far end it comes right up to the next landing (or to a tile from the
 * next hook), and off is a step. `c0` and `c1` are the gap's first column and the landing's beyond it.
 */
const hook = (c0: number, c1: number, row: number, period: number, offset: number): Travel => ({
  kind: "travel",
  from: { x: (c0 + 1) * TILE, y: row * TILE },
  to: { x: (c1 - 2) * TILE, y: row * TILE },
  w: 2 * TILE,
  period,
  offset
});
/** The first hook, over the bay and its net: from the floor's end to the floor beyond it. */
export const HOOK_1 = hook(75, 84, F1, 300, 257);
/** Across the drop: from the upper slab to the second tower, and from it to the third. */
export const HOOK_2 = hook(98, 108, F2, 300, 230);
export const HOOK_3 = hook(118, 128, F2, 300, 229);
/**
 * The traverse under the top crane's jib: three hooks in a row, a tile apart where they meet, not on one
 * beat: the middle one swings twice as quick as the other two, so it waits at an end for half as long, and
 * he must be on his way to it as it comes in; it meets each of the others on every other swing. (Each
 * meets the next every four seconds; the offsets are set so the scripted route meets each hook as it comes.)
 */
const TRAVERSE = 240;
export const HOOK_5 = hook(232, 240, ROOF, TRAVERSE, 49);
export const HOOK_6 = hook(240, 248, ROOF, TRAVERSE / 2, 49);
export const HOOK_7 = hook(248, 256, ROOF, TRAVERSE, 109);
export const HOOKS = [HOOK_1, HOOK_2, HOOK_3, HOOK_5, HOOK_6, HOOK_7];

/** Loose sheets of steel over the shafts, sliding across in the wind: flush with the floor, a tile and a quarter wide, from one side of the shaft to the other. */
const SHEET_PERIOD = 120;
export const SHEETS: Travel[] = SHAFTS.map((c, i) => ({ kind: "travel", from: { x: c * TILE, y: F2 * TILE }, to: { x: (c + 5) * TILE - 20, y: F2 * TILE }, w: 20, period: SHEET_PERIOD, offset: [25, 1, 98][i] }));

export const CARRIERS: CarrierDef[] = [HOIST, HOOK_1, HOOK_2, HOOK_3, ...SHEETS, HOOK_5, HOOK_6, HOOK_7];

/** The gusts over the shafts' floor, against him: four seconds still, a second of dust, a second of wind; three of the sheets' rounds to each. */
export const GUST_BEAT: Pulse = { rest: 240, warn: 60, live: 60, offset: 271 };
/**
 * And over the traverse, against him on the hooks: five seconds still, a second of dust, a second of wind,
 * on a beat that is not the hooks', so a meeting of two hooks sometimes falls in it and must be let go by.
 */
export const TRAVERSE_GUST: Pulse = { rest: 300, warn: 60, live: 60, offset: 260 };
export const GUSTS: Zone[] = [
  { x: 139 * TILE, y: 9 * TILE, w: 33 * TILE, h: (F2 - 9) * TILE, push: { x: -0.65, y: 0 }, beat: GUST_BEAT },
  { x: 232 * TILE, y: (ROOF - 5) * TILE, w: 24 * TILE, h: 5 * TILE, push: { x: -0.5, y: 0 }, beat: TRAVERSE_GUST }
];

/** The rebar sticking up out of the open floor; the welder's sparks falling past the beam onto it, on a beat. */
export const REBAR: Hazard = { x: 46 * TILE + 4, y: F1 * TILE - 6, w: 10, h: 6 };
export const REBAR_2: Hazard = { x: 68 * TILE + 4, y: F1 * TILE - 6, w: 10, h: 6 };
/** On the third tower, two tiles in from the edge: where he comes down if he jumps off the hook instead of stepping off at its end. */
export const REBAR_3: Hazard = { x: 130 * TILE + 5, y: F2 * TILE - 6, w: 16, h: 6 };
export const SPARKS: Hazard = { x: 55 * TILE + 2, y: (F2 + 1) * TILE, w: 12, h: (F1 - F2 - 1) * TILE, beat: { rest: 150, warn: 60, live: 60, offset: 126 } };
export const HAZARDS: Hazard[] = [REBAR, REBAR_2, REBAR_3, SPARKS];

/**
 * A crow over the quay, a forklift and a rat by the gate; a forklift and a rat on the open floor (order 47: the site's own); a pigeon on
 * the second tower, each away from where the hooks come and go (the third tower's landing has rebar
 * instead, where a man who jumps off the hook comes down); a pigeon on
 * the girder; the two riveters in their boom lifts' baskets over its far end
 * (further back, out of his reach from the girder), who throw their bolts straight down along it at where a
 * man coming will be, and not at one nearly under them (four tiles: from nearer, a bolt would come down too
 * steeply for the shield) or past them; two more in baskets hung from the jib over the second girder's far end; a
 * pigeon by the top crane.
 */
export const ENEMIES: EnemyDef[] = [
  { kind: "flyer", look: "crow", c: 10, r: G - 4, range: 3, rise: 8, period: 160 },
  { kind: "walker", look: "pigeon", drawAs: "forklift", c: 14, r: G - 1, range: 2 },
  { kind: "walker", look: "rat", c: 27, r: G - 1, range: 2 },
  { kind: "walker", look: "pigeon", drawAs: "forklift", c: 59, r: F1 - 1, range: 1 },
  { kind: "walker", look: "rat", c: 64, r: F1 - 1, range: 2 },
  { kind: "walker", look: "pigeon", c: 112.5, r: F2 - 1, range: 1 },
  { kind: "walker", look: "pigeon", c: 178, r: F2 - 1, range: 2 },
  { kind: "walker", look: "pigeon", c: 184, r: F2 - 1, range: 2, dir: -1 },
  { kind: "thrower", look: "riveter", c: 193, r: ROOF, period: 120, straight: true, lead: true, faces: -1, reach: 10, blind: 4 },
  { kind: "thrower", look: "riveter", c: 196, r: ROOF, period: 120, offset: 60, straight: true, lead: true, faces: -1, reach: 10, blind: 4 },
  // The jib's girder: two more in its hung baskets, far apart on their beats, so a man raises the shield, walks
  // on, and raises it again.
  { kind: "thrower", look: "riveter", c: 226, r: ROOF - 4, period: 120, straight: true, lead: true, faces: -1, reach: 12, blind: 4 },
  { kind: "thrower", look: "riveter", c: 229, r: ROOF - 4, period: 120, offset: 60, straight: true, lead: true, faces: -1, reach: 12, blind: 4 },
  { kind: "walker", look: "pigeon", c: 268, r: ROOF - 1, range: 1 }
];

/**
 * A small forklift driving itself (order 47, Lars: "Enemies of the place's own ... yes, draw them"): two of the six pigeons, the
 * one at the gate and the one on the first floor, are the site's own, drawn as the forklift (`drawAs`) in the pigeon's kept box
 * (10 x 8), speed and walk, which the rules and the run files go on naming it by. 13 x 9, drawn for that box (`fit`): its roof
 * over the cab a pixel over the box's top, where he lands on it. Facing right: the mast in front with its forks low, the cab's
 * frame round a seat behind glass, a beacon on the roof, the body and its counterweight behind, a big front wheel and a small
 * back one that turn. Glammed, a neon strip along its side and the beacon in neon; its natural self a site's orange forklift
 * with a grey mast and black tyres.
 */
const LIFT_BODY = ["..llYYllll.wl", "..lWWWWWWl.wl", "..lWWWddWl.wl", "..lWWWddWl.wl", "MMMMMMMMMMMwl", "MmmmmmmmmMmwl", "dmmmmmmmmmmwl"];
const LIFT_WHEELS = [
  [".lll....llll.", "lwaw...lwawl.", ".lll....llll."],
  [".lll....llll.", "lawl...lawwl.", ".lll....llll."],
  [".lll....llll.", "lwal...lwwal.", ".lll....llll."],
  [".lll....llll.", "lwwa...lawwl.", ".lll....llll."]
];
const LIFT_FORKS = ["...........ww", "...........ll"];
const LIFT_GLAM = [mark(["NN"], 4, 0), mark(["nNnNnNnN"], 1, 4)];
const forklift = (name: string, w: number) => frame(name, FOE_INK, [LIFT_BODY, 0, 0], [LIFT_WHEELS[w], 0, 6], [LIFT_FORKS, 0, 7], ...LIFT_GLAM);
const FORKLIFT: Looks = {
  w: 13,
  h: 9,
  fit: true,
  idle: [forklift("forklift, waiting", 0), forklift("forklift, idling", 1)],
  move: [0, 1, 2, 3].map((k) => forklift(`forklift, driving ${k + 1}`, k))
};
foeLooks({ forklift: FORKLIFT });

export const BJORVIKA_RULES = { COLS, ROWS };

// --- Art ----------------------------------------------------------------------------------------------------

/** The camera's top while he stands on the quay, about: the far layers are placed for it, and sink a little as he climbs. */
const CAM_Q = G * TILE - 112;
/** World y for something at screen y `s` with the camera on the quay: as he climbs, the view below opens. */
const fy = (s: number) => s + view.camY + (CAM_Q - view.camY) * 0.16;
/**
 * The horizon for what stands on the sky's own canvas. By `fy` it trembled a pixel as the camera came to rest, for the camera and the climb are
 * rounded in different frames: here neither is, and the row gives way only when it is well past the half.
 */
const shore = () => {
  const y = 96 + (CAM_Q - view.camYf - (view.reduced ? 0 : 0.88 * RISE.now - Math.round(0.88 * RISE.now))) * 0.16;
  if (Math.abs(y - shoreRow) > 0.8) shoreRow = Math.round(y);
  return view.camY + shoreRow;
};
let shoreRow = 96;

/** The far shore across the fjord, low hills, lights coming on; the fjord below to the bottom, deeper further down, its glints and the town's lights on it. */
function far(v: View) {
  const horizon = fy(96);
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.12);
    const h = 10 + Math.round(6 * Math.sin(wx * 0.004 + 1) + 3 * Math.sin(wx * 0.017));
    column(x, horizon - h, horizon, S.shoreDark);
    column(x, horizon - h, horizon - h + 1, mix(S.shore, WHITE, 0.08));
    if (Math.floor(wx) % 23 === 0) light(x + view.camX, Math.round(horizon - h + 4 + (Math.floor(wx) % 5)), 1, 1);
  }
  // The fjord as a plane running away from him (order 23): strips from the horizon down, each a little faster than the
  // one above and drifting a little faster, taller and darker the nearer they are; deep below them.
  plane({ layer: 0.12, top: horizon, bottom: horizon + 120, from: 0.12, to: 0.42, tones: [mix(S.fjord, S.fjordLight, 0.15), S.fjord, mix(S.fjord, S.fjordDeep, 0.6), S.fjordDeep], glint: S.fjordLight, drift: 0.1, strip: 2, near: 9 }, v.t);
  box(0, horizon + 120, view.w, 280, S.fjordDeep);
  // The light of the far shore's windows on it.
  for (let x = 0; x < view.w; x++) if (Math.floor(layerWorldX(x, 0.12)) % 23 === 0) for (let k = 0; k < 4; k++) light(x + view.camX, Math.round(horizon + 2 + k * 3), 1, 1, "soft");
  // An island, a ferry going out with its lights on, a sailing boat.
  const isle = layerX(900, 0.12);
  for (let k = -20; k <= 20; k++) column(isle + k, horizon + 8 - Math.round(4 * (1 - (k / 20) ** 2)), horizon + 9, S.shore);
  const ferry = layerX(300, 0.12) + (view.reduced ? 0 : Math.floor(v.t / 30) % 90);
  for (let k = 0; k < 9; k++) column(ferry + k, horizon + 30, horizon + 34, k === 8 ? S.fjordLight : WHITE);
  light(ferry + view.camX + 1, Math.round(horizon + 31), 6, 1);
  for (let k = 1; k < 12; k++) column(ferry - k * 2, horizon + 33 + (k % 2), horizon + 34 + (k % 2), S.fjordLight);
  const sail = layerX(1700, 0.12);
  column(sail, horizon + 52, horizon + 54, WHITE);
  for (let k = 0; k < 6; k++) column(sail + 1, horizon + 46 + k, horizon + 47 + k, mix(WHITE, S.fjord, k * 0.1));
}

/** The new town along the water: rows of lit blocks at the waterline, the Barcode's slim towers, the museum's leaning top, the Opera's white slope far off. */
function mid() {
  const base = fy(108);
  const f = 0.2;
  // Blocks along the water, below the towers: flat roofs, lit windows, their lights on the water.
  for (let x = -((view.camX >> 3) % 9); x < view.w; ) {
    const wx = layerWorldX(x, f);
    const n = Math.floor(wx / 11);
    const w = 7 + (n % 5);
    const h = 8 + ((n * 7) % 9);
    const wall = n % 3 === 0 ? S.townLight : mix(S.town, S.townLight, 0.4);
    for (let k = 0; k < w; k++) column(x + k, base + 14 - h, base + 16, wall);
    column(x, base + 14 - h, base + 15 - h, mix(wall, WHITE, 0.2));
    for (let y = base + 16 - h; y < base + 12; y += 4) if ((n + y) % 3) light(x + 2 + view.camX, y, w - 4, 1, "soft");
    x += w + 1;
  }
  // The Opera, far off at the start, as on the front page: its white marble roof rising out of the water in
  // a long slope to the flat top, the marble walls under it with their seams, the glass foyer under the high
  // part, lit, and the stage tower over it in its dotted cladding.
  const ox = layerX(4 * TILE, f);
  const roof = (k: number) => (k < 64 ? Math.round(k * 0.42) : 27);
  for (let k = 0; k < 96; k++) {
    const top = base + 2 - roof(k);
    column(ox + k, top, top + 2, S.opera);
    column(ox + k, top + 2, top + 3, S.operaShade);
    if (k < 48) column(ox + k, top + 3, base + 6, k % 8 === 0 ? mix(S.operaShade, S.town, 0.35) : mix(S.opera, S.operaShade, 0.55));
    else {
      // The foyer's glass, its mullions, and the light inside.
      column(ox + k, top + 3, base + 6, k % 4 === 0 ? mix(S.operaShade, S.town, 0.5) : mix(S.glass, S.glassLight, (k % 4) * 0.2));
      if (k % 4 === 2) light(ox + k + view.camX, top + 5, 1, base + 4 - top - 5, "soft");
    }
  }
  for (let k = 0; k < 22; k++) {
    const x = ox + 58 + k;
    column(x, base - 25 - 18, base - 25, k % 2 ? mix(S.opera, S.operaShade, 0.6) : S.operaShade);
    column(x, base - 25 - 18, base - 25 - 17, S.opera);
    for (let y = base - 41; y < base - 26; y += 3) if ((k + y) % 2) column(x, y, y + 1, mix(S.operaShade, S.town, 0.4));
  }
  // The Barcode: a row of slim towers of different heights, stripes of window, lit.
  for (let i = 0; i < 12; i++) {
    const x = layerX(60 * TILE + i * 70, f);
    if (x < -30 || x > view.w + 30) continue;
    const w = 14 + ((i * 7) % 9);
    const h = 40 + ((i * 13) % 26);
    for (let k = 0; k < w; k++) column(x + k, base - h, base, k % 4 === 0 ? S.town : mix(S.town, S.townLight, ((i + k) % 3) * 0.25));
    for (let y = base - h + 4; y < base - 2; y += 5) if ((i + y) % 3) light(x + 2 + view.camX, y, w - 4, 1, "soft");
  }
  // The museum by the water: tall, its top leaning out over the fjord.
  const mx = layerX(200 * TILE, f);
  for (let k = 0; k < 22; k++) column(mx + k, base - 70 + (k > 14 ? 0 : Math.max(0, 6 - k)), base, mix(S.town, INK, 0.12));
  for (let k = 0; k < 10; k++) column(mx + 22 + k, base - 70 + k, base - 56 + k, mix(S.town, INK, 0.12));
  for (let y = base - 60; y < base - 4; y += 9) light(mx + 4 + view.camX, y, 14, 1, "soft");
  // Other cranes over the town, small with distance, a red light at each jib's tip.
  for (let i = 0; i < 7; i++) {
    const x = layerX(i * 740 + 400, f);
    if (x < -40 || x > view.w + 40) continue;
    const h = 46 + ((i * 17) % 20);
    const c = mix(S.craneDark, S.town, 0.45);
    for (let y = base - h; y < base; y += 2) column(x + ((y >> 1) % 2), y, y + 1, c);
    column(x - 24, base - h - 2, base - h, c);
    for (let k = -24; k < 12; k++) column(x + k, base - h - 2, base - h - 1, c);
    light(x - 24 + view.camX, Math.round(base - h - 3), 1, 1, "lamp", "#ff5a44");
  }
}

/** Nearer and lower: the roofs of the blocks round the site, seen from above as he climbs, lit. */
function near() {
  const top = fy(146);
  for (let x = -((view.camX >> 2) % 13); x < view.w; ) {
    const wx = layerWorldX(x, 0.4);
    const n = Math.floor(wx / 23);
    const w = 18 + (n % 4) * 5;
    const h = (n * 13) % 22;
    const wall = mix(S.glass, S.shore, 0.35 + (n % 3) * 0.1);
    for (let k = 0; k < w; k++) column(x + k, top + h, top + 400, wall);
    column(x, top + h, top + h + 2, mix(S.concrete, S.shore, 0.5));
    for (let y = top + h + 6; y < top + h + 80; y += 7) for (let k = 3; k < w - 3; k += 5) if ((n + k + y) % 4 === 0) light(x + k + view.camX, y, 2, 3);
    x += w + 3;
  }
}

/** A tower's face below its open floors: floors of glass at dusk, a slab every three rows, some windows lit. */
function facade(c: number, r: number, x: number, y: number, top: number, map: TileMap) {
  const depth = r - top;
  if (depth < 2) {
    // The slab under the open floor and the floor below it, not glazed yet: board-marked concrete, tie holes, formwork left on (order 26: from the textured set).
    textured(CONCRETE, c, r, x, y, map, null, edgesAt(map, c, r, null) & (EDGE.LEFT | EDGE.RIGHT));
    if (depth === 1) R(x, y, TILE, 1, mix(S.concrete, S.concreteDark, 0.5));
    if ((c + depth) % 3 === 0) {
      R(x + 4, y + 2, 8, 6, S.formwork);
      R(x + 4, y + 2, 8, 1, mix(S.formwork, WHITE, 0.3));
      R(x + 4, y + 7, 8, 1, S.formworkDark);
    }
    return;
  }
  textured(GLAZED, c, r, x, y, map, null, 0);
  if (depth % 3 === 2) {
    R(x, y, TILE, 3, S.concreteDark);
    return;
  }
  if ((c * 7 + r * 3) % 5 === 0) light(x + 1, y + 3, 5, 9, "soft");
  if ((c * 3 + r * 5) % 7 === 0) light(x + 9, y + 3, 6, 9, "window");
}

/** Concrete (order 26): a slab's top at an open edge, the formwork's boards in its face, tie holes; rebar sticking out where the next floor will join. */
const CONCRETE: Grain = { name: "bj-concrete", kind: "concrete", ramp: [S.concreteDeep, S.concreteDark, S.concrete, S.concreteLight], kerb: [S.concreteLight, S.concreteLight, mix(S.concrete, WHITE, 0.15)] };
const GLAZED: Grain = { name: "bj-glass", kind: "blocks", ramp: [S.glassDark, S.glassDark, S.glass, mix(S.glass, S.glassLight, 0.4)], h: 16, w: 8, off: 0, flat: true, smooth: true };
function concrete(c: number, r: number, x: number, y: number, map: TileMap) {
  const top = !map.isSolid(c, r - 1);
  if (!top) {
    // Its body: which tower, and how far down.
    let t = r;
    while (t > 0 && map.tileAt(c, t - 1) === "U") t--;
    return facade(c, r, x, y, t, map);
  }
  textured(CONCRETE, c, r, x, y, map, null, edgesAt(map, c, r, null) & ~(EDGE.FOOT | EDGE.UNDER));
  if (!map.isSolid(c - 1, r)) {
    R(x - 3, y + 6, 3, 1, S.rebar);
    R(x - 3, y + 10, 3, 1, S.rebar);
  }
  if (!map.isSolid(c + 1, r)) {
    R(x + TILE, y + 6, 3, 1, S.rebar);
    R(x + TILE, y + 10, 3, 1, S.rebar);
  }
}

/** Inside the tower where its floor is open: the bay over the net, the shafts going down. Dark concrete, a column, rebar. */
function interiors() {
  const room = (x0: number, x1: number, y0: number, y1: number) => {
    R(x0, y0, x1 - x0, y1 - y0, S.concreteDeep);
    for (let x = x0 + 6; x < x1; x += 22) R(x, y0, 3, y1 - y0, mix(S.concreteDeep, S.concrete, 0.25));
    for (let y = y0 + 14; y < y1; y += 48) R(x0, y, x1 - x0, 2, mix(S.concreteDeep, INK, 0.3));
    R(x0, y0, x1 - x0, 2, mix(S.concreteDeep, INK, 0.4));
  };
  room(BAY[0] * TILE, (BAY[1] + 1) * TILE, F1 * TILE, (F1 + 4) * TILE);
  for (const c of SHAFTS) room(c * TILE, (c + 5) * TILE, F2 * TILE, ROWS * TILE + 400);
}

/** The quay's granite (order 26, from the textured set): big slabs, a joint between each, worn lighter on top, lit on their tops. */
const GRANITE: Grain = { name: "bj-granite", kind: "blocks", ramp: [S.graniteDark, mix(S.granite, S.graniteDark, 0.5), S.granite, S.graniteLight], h: 16, w: 32, off: 16, kerb: [S.graniteLight, S.graniteLight, mix(S.granite, WHITE, 0.12)] };
function granite(c: number, r: number, x: number, y: number, map: TileMap) {
  textured(GRANITE, c, r, x, y, map, null);
}

/** A steel girder in red primer (order 26): its flanges lit, its web in shade, the bolts along it. */
const GIRDER: Grain = { name: "bj-girder", kind: "girder", ramp: [S.steelDark, S.steel, S.steelLight] };
function girder(c: number, x: number, y: number, map: TileMap) {
  textured(GIRDER, c, Math.floor(y / TILE), x, y, map, null, 0);
}

/** The safety net under the bay: orange mesh, sagging a little in the middle. */
function net(c: number, x: number, y: number) {
  const sag = c === BAY[0] || c === BAY[1] ? 0 : 1;
  for (let k = 0; k < TILE; k += 4) {
    R(x + k, y + sag, 1, 6, S.net);
    R(x + k + 2, y + sag, 1, 6, S.netDark);
  }
  R(x, y + sag, TILE, 1, S.net);
  R(x, y + 3 + sag, TILE, 1, S.netDark);
  R(x, y + 6 + sag, TILE, 1, S.net);
}

/** A crane's lattice: two chords and the zigzag between them, upright (a mast) or across (a jib). */
function lattice(x: number, y: number, len: number, across: boolean, color: string) {
  const dark = mix(color, INK, 0.35);
  if (across) {
    R(x, y, len, 1, color);
    R(x, y + 5, len, 1, color);
    for (let k = 0; k < len; k += 6) {
      for (let i = 0; i < 5; i++) R(x + k + i, y + 1 + i, 1, 1, dark);
      R(x + k, y + 1, 1, 4, color);
    }
    return;
  }
  R(x, y, 1, len, color);
  R(x + 7, y, 1, len, color);
  for (let k = 0; k < len; k += 6) {
    for (let i = 0; i < 6; i++) R(x + 1 + i, y + k + i, 1, 1, dark);
    R(x + 1, y + k, 6, 1, color);
  }
}

/** The cranes over the site, by their masts: where each stands, how high its jib is, how far it reaches either way. */
const CRANES = [
  { mast: 66, foot: F1, jib: 3, from: 60, to: 112 },
  { mast: 134, foot: F2, jib: 3, from: 113, to: 172 },
  { mast: 262, foot: ROOF, jib: 1, from: 205, to: 271 }
];

function crane(k: (typeof CRANES)[number], t: number) {
  const x = k.mast * TILE;
  const top = k.jib * TILE;
  lattice(x, top + 6, k.foot * TILE - top - 6, false, S.crane);
  lattice(k.from * TILE, top, (k.to - k.from) * TILE, true, S.crane);
  // The tower top over the jib, its stays, the counterweight on the short side.
  R(x + 1, top - 10, 6, 10, S.crane);
  for (let i = 0; i < 40; i++) R(x + 4 - i, top - 10 + Math.round(i * 0.25), 1, 1, S.cable);
  for (let i = 0; i < 40; i++) R(x + 4 + i, top - 10 + Math.round(i * 0.25), 1, 1, S.cable);
  const cw = k.to * TILE - 18;
  R(cw, top + 6, 14, 10, S.concreteDark);
  R(cw, top + 6, 14, 1, S.concrete);
  // A red light at the jib's tip, blinking.
  const on = view.reduced || Math.floor(t / 40) % 2 === 0;
  if (on) light(k.from * TILE + 1, top - 2, 2, 2, "lamp", "#ff5a44");
}

/** A hook's block, its sheave, the hook under it, and its cable up to the trolley on the jib. */
function hookArt(x: number, y: number, jib: number) {
  R(x + 15, jib + 6, 2, y - jib - 6, S.cable);
  R(x + 11, jib + 5, 10, 3, S.craneDark);
  // The block he rides: painted as a crane's block is, yellow with black stripes (order 22: where the way is a
  // thing that is not a platform, the yellow says he can go there); its standing top drawn by the page.
  R(x, y, 2 * TILE, 8, STAND.top);
  for (let k = 0; k < 2 * TILE + 4; k += 6) for (let i = 0; i < 5; i++) if (k - i >= 0 && k - i < 2 * TILE) R(x + k - i, y + 2 + i, Math.min(2, 2 * TILE - k + i), 1, STAND.mark);
  R(x, y + 7, 2 * TILE, 1, STAND.under);
  R(x + 12, y - 4, 8, 4, S.craneDark);
  R(x + 14, y - 3, 4, 2, S.cable);
  // The hook below the block.
  R(x + 15, y + 8, 3, 5, INK);
  R(x + 13, y + 13, 7, 2, INK);
  R(x + 12, y + 10, 2, 4, INK);
}

/** The hoist's cage: a yellow frame and mesh, its rack up the tower's face. */
function hoistArt(x: number, y: number) {
  R(x, y, 2 * TILE, 3, S.crane);
  R(x, y, 2 * TILE, 1, S.craneLight);
  R(x, y - 26, 2, 26, S.craneDark);
  R(x + 2 * TILE - 2, y - 26, 2, 26, S.craneDark);
  R(x, y - 26, 2 * TILE, 2, S.crane);
  for (let k = 4; k < 2 * TILE - 2; k += 4) R(x + k, y - 24, 1, 24, mix(S.fence, S.shore, 0.45));
  R(x + 6, y - 20, 18, 6, mix(S.glass, S.glassLight, 0.3));
}

/** A loose sheet of steel over a shaft: corrugated, its edge lifting a little in the wind. */
function sheetArt(x: number, y: number, w: number) {
  R(x, y, w, 4, S.sheet);
  R(x, y, w, 1, S.sheetLight);
  for (let k = 2; k < w; k += 4) R(x + k, y + 1, 1, 3, S.sheetDark);
  R(x, y + 4, w, 1, S.sheetDark);
}

/** The welder on his beam: kneeling, his mask down, his torch at the steel; sparks falling below on the beat. */
/**
 * The welder on the next floor's beam, crouched at his work (order 25: drawn as a frame, as people are): a hard hat lit at
 * its crown, his mask down with the light on its glass, overalls lit across the shoulders and shaded down his back, the
 * torch in his glove; the sparks fall from it on their beat (a hazard, with a second's warning).
 */
const WELDER = frame("the welder", { H: mix(S.hardhat, WHITE, 0.35), h: S.hardhat, k: INK, K: "#9fd0ff", O: mix(S.overalls, WHITE, 0.2), o: S.overalls, d: mix(S.overalls, INK, 0.3), g: "#c9b79a", t: "#8a8f96", l: INK }, [
  [
    "..HHh......",
    ".HHHhh.....",
    ".hkKkk.....",
    "..kkkk.....",
    ".OOoooo....",
    "OOooooogttt",
    "Oooooodd...",
    ".ooooddd...",
    ".Oooodd....",
    "OOoooooo...",
    "Ooodddoo...",
    ".ll...ll...",
    "lll...lll.."
  ]
]);
function welder(t: number) {
  const x = 54 * TILE + 6;
  const y = F2 * TILE;
  paint(WELDER, x - 1, y - 13, 1, 11);
  const phase = pulsePhase(t, SPARKS.beat!);
  const { age } = pulseAge(t, SPARKS.beat!);
  const flick = view.reduced ? 1 : Math.floor(t / 3) % 2;
  // Its sparks hurt, so under the glamour they are its fire (order 27): magenta and lime, as the brazier's.
  if (phase !== "rest" || flick) light(x + 10, y - 6, 2, 2, "lamp", phase === "rest" ? "#9fd0ff" : ENEMY.magenta);
  if (phase === "rest") return;
  if (phase === "warn") {
    // Order 41: the warning was three sparks a pixel wide dripping off the beam (18 pixels, the fifth smallest tell in the game). Now
    // the torch flares, a cross of sparks round its tip, and the curtain starts already: eight sparks off the beam's edge, three
    // pixels long, falling no further than a third of the way and further as the second goes, held where they are with reduced motion.
    light(x + 7, y - 6, 8, 2, "lamp", ENEMY.lime);
    light(x + 10, y - 9, 2, 8, "lamp", ENEMY.lime);
    light(x + 10, y - 6, 2, 2, "lamp", ENEMY.magenta);
    const reach = 12 + Math.floor((age / SPARKS.beat!.warn) * 10);
    for (let i = 0; i < 8; i++) light(SPARKS.x + ((i * 5) % SPARKS.w), SPARKS.y + (view.reduced ? (i * 7) % 16 : (age * 2 + i * 9) % reach), 1, 3, "lamp", i % 3 ? ENEMY.lime : ENEMY.magenta);
    return;
  }
  // Live: a curtain of them to the floor below.
  const n = 12;
  for (let i = 0; i < n; i++) {
    const fall = view.reduced ? (i * 11) % 44 : (age * 3 + i * 17) % 44;
    const sx = SPARKS.x + ((i * 5) % SPARKS.w);
    light(sx, SPARKS.y + fall, 1, 2, "lamp", i % 3 ? ENEMY.lime : ENEMY.magenta);
  }
}

/** The rebar: rusty bars sticking up out of the slab, a few with orange caps. */
function rebarArt() {
  for (const { x, y, w, h } of [REBAR, REBAR_2, REBAR_3])
    for (let k = 1; k < w; k += 3) {
      R(x + k, y + (k % 2), 1, h - (k % 2), S.rebar);
      if (k % 6 === 1) R(x + k - 1, y - 1, 3, 2, S.rebarCap);
    }
}

/**
 * What answers him (order 56, `alive/answers.ts`): a gull sitting on the site fence's top rail past the gate (at the fence's end, clear of
 * the sign's board) lifts off as he comes through, and is back once he has long gone: the harbour's own gull, as at Langkaia, one station
 * along the quay (order 55 gave Bjørvika none). On the quay, no gust's dust or a welder's sparks to be taken for (the site's warnings are up
 * on its floors); a tile and more from the coins by the gate and from the rat under the fence's other end (`alive/answers.test.ts`).
 */
// Order 65: a pixel further along, so no pixel of it is behind the board's corner on a phone (where the board is widest).
const ANSWERS = answers("bjorvika", [flock("a gull on the site fence", GULL, [{ x: 541, y: G * TILE - 28, facing: -1 }], { reach: 40, height: 4 * TILE })]);

/** The fence round the site at the quay, the gate open in it, its sign. */
function siteFence() {
  const y = G * TILE;
  for (let c = 26; c < 34; c++) {
    if (c === 30 || c === 31) continue;
    // A mesh panel of the site's fence (order 28): its frame of tube lit on the left and top, the mesh's wires, a
    // concrete foot under each joint.
    prop("site fence", [FENCE], "", TILE, 28, c * TILE, y - 28, (g) => {
      const F = (i: number) => tone(FENCE, i);
      for (let k = 0; k < TILE; k++) {
        dot(g, k, 0, k % 7 === 2 ? F(3) : F(2));
        for (let j = 1; j < 26; j++) dot(g, k, j, k % 3 === 0 ? F(1) : j % 7 === 0 ? mix(S.fence, S.shore, 0.25) : null);
      }
      for (let j = 0; j < 26; j++) {
        dot(g, 0, j, F(3));
        dot(g, TILE - 1, j, F(0));
      }
      for (let k = 0; k < TILE; k++) for (const j of [26, 27]) dot(g, k, j, j === 26 && k > 2 && k < TILE - 2 ? S.graniteDark : k < 3 || k > TILE - 4 ? S.graniteDark : null);
      pbox(g, 0, 26, 4, 2, mix(S.graniteDark, WHITE, 0.15));
    });
  }
  // Its sign's stripes orange and black, not yellow: yellow is the paint on what he stands on (order 22).
  R(29 * TILE, y - 18, 2 * TILE, 4, S.net);
  for (let k = 0; k < 2 * TILE; k += 4) R(29 * TILE + k, y - 18, 2, 4, S.stripe);
}

/** The site fence's galvanised mesh, and the hut's blue steel. */
const FENCE: Stuff = { name: "site fence", ramp: [mix(S.fence, INK, 0.35), mix(S.fence, INK, 0.15), S.fence, mix(S.fence, WHITE, 0.3)] };
const HUT: Stuff = { name: "site hut", ramp: [mix(S.hutDark, INK, 0.3), S.hutDark, S.hut, S.hutLight] };

/** The site hut on the roof: a blue container, its door open, a lit window, the bench inside. */
function hut() {
  const x0 = 202 * TILE;
  const x1 = 210 * TILE;
  const y = ROOF * TILE;
  // The container's corrugated steel (order 28): each rib lit on its left and shaded on its right, a corner casting at each
  // end, its top rail lit; a streak of rust under the roof's edge now and then.
  prop("container", [HUT], "", x1 - x0, 44, x0, y - 44, (g) => {
    const H = (i: number) => tone(HUT, i);
    for (let j = 0; j < 44; j++)
      for (let k = 0; k < x1 - x0; k++) {
        const rib = (k - 2) % 4;
        let c = j < 2 ? H(3) : rib === 0 ? H(1) : rib === 1 ? H(3) : H(2);
        if (k < 3 || k >= x1 - x0 - 3) c = j % 40 < 4 && j > 1 ? H(0) : k === 0 ? H(3) : H(1);
        dot(g, k, j, c);
      }
  });
  R(x0 + 30, y - 34, x1 - x0 - 60, 34, mix(S.hutDark, INK, 0.45));
  light(x1 - 22, y - 34, 12, 8, "window");
  R(x0 - 2, y - 46, x1 - x0 + 4, 3, S.hutDark);
}

const RIGGED = mix(S.hardhat, S.concreteDeep, 0.35);
const RIG = [mix(RIGGED, INK, 0.45), mix(RIGGED, INK, 0.2), RIGGED, mix(RIGGED, WHITE, 0.25)];
const CAGE = [mix(S.steelDark, INK, 0.35), S.steelDark, S.steel];
const RIGS: Stuff = { name: "boom lift", ramp: RIG };
const CAGES: Stuff = { name: "basket", ramp: CAGE };
/**
 * What a riveter stands in (order 149, #508): a basket of his own, `x` its middle, `y` under his feet. They stood on a level beam until then,
 * which looked like a floor and was none: he fell through it. A basket is 28 wide, its sides
 * lean out and its tray comes to a point, so it has no edge to walk along.
 */
function basket(x: number, y: number) {
  prop("container", [CAGES], "basket", 28, 15, x - 14, y - 10, (g) => {
    for (let j = 0; j < 15; j++) {
      // Its sides lean in to the tray, a bar round it half way up, and the tray under him.
      const lean = j < 10 ? j >> 2 : 2 + (j - 10);
      for (let k = lean; k < 28 - lean; k++) {
        if (j >= 10) dot(g, k, j, k < lean + 2 ? CAGE[2] : CAGE[(k + j) % 6 < 3 ? 1 : 0]);
        else if (k < lean + 2) dot(g, k, j, CAGE[k === lean ? 2 : 1]);
        else if (k >= 26 - lean) dot(g, k, j, CAGE[0]);
        else if (j === 4) dot(g, k, j, CAGE[1]);
      }
    }
  });
}
/** A boom lift with a basket: its machine on the floor at `at`, its arm up in two lengths. */
function boomLift(at: number, floor: number, x: number, y: number) {
  const left = Math.min(at, x) - 40;
  const w = Math.abs(at - x) + 80;
  const top = y - 2;
  prop("container", [RIGS], `lift ${at < x}`, w, floor - top, left, top, (g) => {
    const arm = (x0: number, y0: number, x1: number, y1: number, thick: number) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
      for (let i = 0; i <= n; i++)
        for (let k = 0; k < thick; k++) dot(g, Math.round(x0 + ((x1 - x0) * i) / n) + k - left, Math.round(y0 + ((y1 - y0) * i) / n) - top, RIG[k === 0 ? 3 : k === thick - 1 ? 0 : 2]);
    };
    const knee = at + Math.sign(at - x) * 20;
    const half = Math.round((floor + y) / 2) - 2;
    arm(at, floor - 14, knee, half, 5);
    arm(knee, half, x, y + 3, 4);
    // Its machine: a low body on two wheels.
    for (let j = 0; j < 9; j++) for (let k = j < 2 ? 3 : 0; k < 26; k++) dot(g, at - 11 + k - left, floor - 14 + j - top, RIG[j < 2 ? 3 : j > 6 ? 0 : k > 20 ? 1 : 2]);
    for (const c of [-6, 8]) for (let j = -4; j < 4; j++) for (let k = -4; k < 4; k++) if ((j + 0.5) ** 2 + (k + 0.5) ** 2 < 15) dot(g, at + c + k + 1 - left, floor - 4 + j - top, Math.abs(j + 0.5) + Math.abs(k + 0.5) < 2.5 ? RIG[1] : mix(S.steelDark, INK, 0.5));
  });
  basket(x, y);
}

/** The riveters' kit on the floor: a box of bolts, a compressor, its hose; and what they stand in over it, further back. */
function crewKit() {
  const y = F2 * TILE;
  boomLift(191 * TILE, y, 193 * TILE + 8, (ROOF + 1) * TILE);
  boomLift(199 * TILE, y, 196 * TILE + 8, (ROOF + 1) * TILE);
  R(192 * TILE + 4, y - 8, 10, 8, S.formworkDark);
  R(192 * TILE + 5, y - 9, 8, 2, S.bolt);
  R(198 * TILE, y - 10, 14, 10, PAINT.red);
  R(198 * TILE, y - 10, 14, 2, mix(PAINT.red, WHITE, 0.3));
  for (let k = 0; k < 20; k++) R(196 * TILE + k, y - 2 - Math.round(Math.sin(k * 0.4) * 1.5), 1, 1, INK);
  // Over the second girder's far end two more, each in a basket hung from the jib in its slings.
  const cy = (ROOF - 3) * TILE;
  for (const c of [226, 229]) {
    const x = c * TILE + 8;
    for (let k = 0; k < 13; k++) R(x - 14 + k, cy - 12 - k * 2, 1, 2, S.cable), R(x + 13 - k, cy - 12 - k * 2, 1, 2, S.cable);
    R(x - 1, TILE + 4, 2, cy - 36 - TILE - 4, S.cable);
    basket(x, cy);
  }
}

/** The top crane's cab, its windows lit, the walkway in front of it. */
function cab() {
  const x = 264 * TILE;
  const y = (ROOF - 6) * TILE;
  R(x, y - 34, 3 * TILE, 34, S.hardhat);
  R(x, y - 34, 3 * TILE, 2, WHITE);
  R(x + 3, y - 28, 3 * TILE - 6, 12, S.glass);
  light(x + 4, y - 27, 3 * TILE - 8, 10, "soft");
  R(x - 2, y - 36, 3 * TILE + 4, 3, S.craneDark);
}

/** The wind over the shafts: streaks of dust and a scrap of paper or two, thin as it warns, thick while it pushes. */
function gust(z: Zone, t: number) {
  const phase = pulsePhase(t, z.beat!);
  if (phase === "rest") return;
  // Order 41, as Ekeberg's gust in order 40: more of the dust from its first step (it was ten streaks, sixteen now and more as the
  // second goes) and a scrap of paper in every fourth, lit on its windward edge; thick while it pushes, as before.
  const { age, of } = pulseAge(t, z.beat!);
  const n = phase === "warn" ? 16 + Math.floor((age / of) * 8) : 26;
  const tt = view.reduced ? 0 : t;
  for (let i = 0; i < n; i++) {
    const x = z.x + z.w - ((i * 97 + tt * (phase === "warn" ? 3 : 5)) % z.w);
    const y = z.y + ((i * 37) % z.h);
    R(Math.round(x), y, i % 5 === 0 ? 3 : 6, 1, mix(S.concreteLight, WHITE, 0.3));
    if (i % (phase === "warn" ? 4 : 7) === 0) {
      R(Math.round(x) - 2, y - 1, 2, 2, S.fence);
      if (phase === "warn") R(Math.round(x) - 2, y - 1, 1, 2, mix(S.fence, WHITE, 0.6));
    }
  }
}

// The riveters and their bolts, drawn as frames (order 25; way 3, ADR 0045). Every enemy here keeps the box it had before
// order 18, so a riveter is drawn pixel by pixel for that box (`fit`), not squashed to it.
/**
 * A riveter on the girder, 11 x 14: a white hard hat lit at its crown with its brim, a face with an eye, an orange vest
 * lit across the shoulders with its hi-vis stripes, a bolt in his fist at his side, plum trousers and black boots; he
 * breathes between throws. Winding up, his arm goes up with the bolt over his head (order 19: a change of outline).
 */
const RIVETER_BODY = [
  "...WWWW....",
  "..WWWWWw...",
  ".wwwwwwww..",
  "...OOOel...",
  "...OOOOO...",
  "..OOoooo...",
  ".OoGGGGGo..",
  ".oooooooo..",
  ".ooGGGGGo..",
  "..ddddddd..",
  "..dm..dm...",
  "..dm..dm...",
  "..dm..dm...",
  ".lll.lll..."
];
const RIVETER_ARM = { down: ["Oo.", "oo.", "oo.", "aMm", ".d."], up: ["MMm", "dd.", ".a.", ".o.", ".o.", ".o.", "Oo.", "oo."] };
/** Its glam (order 27): shades under the hard hat, and leg warmers over its boots. */
const riveterFrame = (name: string, arm: Piece, dy = 0) => frame(name, FOE_INK, [RIVETER_BODY, 0, dy], arm, mark(SHADES, 3, 3 + dy), mark(["Nn..Nn", "nN..nN"], 2, 11 + dy));
// Order 142: they have seen him (order 132), and there are two of them: while one winds up the other has his sixty steps, and one sees what he does with
// them. He looks after the bolt he threw; he digs in his bag for the next, his nose in it; and he weighs it, looking at him. Whose bolt the shield has
// just stopped has an opinion of that. Hands low in all of it: the raised arm is the wind-up's alone.
type Hands = "plain" | "digs" | "digs more" | "weighs" | "weighs it up" | "cross";
const HANDS: Record<Hands, Piece[]> = {
  plain: [part(RIVETER_ARM.down, 8, 5)],
  digs: [part(["ddddd", "dmmmd", "dYYYd", "ddddd"], 0, 8), part(["oO", "Oo", ".o"], 1, 6)],
  "digs more": [part(["ddddd", "dmmmd", "dYYYd", "ddddd"], 0, 8), part(["oO", ".O", "oo"], 1, 5)],
  weighs: [part([".oo", "ooa", ".aa"], 7, 6), part(["MM", "Mm"], 9, 5)],
  "weighs it up": [part([".oo", "ooa", ".aa"], 7, 6), part(["MM", "Mm"], 9, 3)],
  cross: [part(["Oo", ".o", "oa"], 8, 6), part(["Oo", "o.", "ao"], 0, 6)]
};
const HELMET = ["...WWWW", "..WWWWWw", ".wwwwwwww"];
const HELMET_BACK = ["...WWWW", "..wWWWWW", ".wwwwwwww"];
/** A head over the rest of him; the shades pushed up on the helmet, or he would have no eyes. */
const riveterSeen = (hands: Hands, head: readonly string[], shades: readonly [string, number, number], dy = 0): Piece[] => [
  part(RIVETER_BODY.slice(5, 9), 0, 5),
  ...HANDS[hands],
  part(head, 0, dy),
  mark([shades[0]], shades[1], shades[2] + dy),
  mark(["Nn..Nn", "nN..nN"], 2, 11)
];
type Own = (head: readonly string[], shades: readonly [string, number, number], dy?: number) => Piece[];
const looks = (own: Own, level: Piece[], back: Piece[]) => ({
  level,
  up: own(["..WWWW", ".WWWWWwOO", ".wwwwOOWl", "..wOOOOWW", "...OOOOO"], ["nlle", 1, 1]),
  down: own(["....WWWW", "...WWWWWw", "..wwwwwwww", "...OOOOWW", "...OOOOWl", "....OOOO"], ["nlle", 4, 1]),
  under: own(["", "....WWWW", "...WWWWWw", "..wwwwwwww", "....OOOWW", "....OOOlW"], ["nlle", 4, 2]),
  back,
  backUp: own(["....WWWW", ".OwWWWWWW", ".lWOwwwww", ".WWOOOOw", "...OOOO"], ["elln", 4, 1]),
  backDown: own(["..WWWW", ".wWWWWW", ".wwwwwwww", ".WWOOOO", ".lWOOOO", "..OOOO"], ["elln", 2, 1])
});
const riveterPoses = (hands: Hands): Poses => {
  // (A start, a flinch and being pleased are over before he has a bolt in his hand again: they have the plain arms in every set.)
  const own = (head: readonly string[], shades: readonly [string, number, number], dy = 0) => riveterSeen(hands, head, shades, dy);
  const LEVEL = own([...HELMET, "...OOOWW", "...OOOWl", "...OOOO"], ["nlle", 3, 1]);
  const BACK = own([...HELMET_BACK, "..WWOOO", "..lWOOO", "...OOOO"], ["elln", 3, 1]);
  if (hands !== "plain") return { ...riveterPoses("plain"), ...looks(own, LEVEL, BACK) };
  return {
    glow: "o",
    legs: () => [part(RIVETER_BODY.slice(9), 0, 9), mark(["Nn..Nn", "nN..nN"], 2, 11)],
    ...looks(own, LEVEL, BACK),
    // The start: all eyes.
    start: [own(["...WWWW", "..WWWWWw", ".wwwwwwww", "..OOWWWW", "..OOWlWl", "...OOOO"], ["nlle", 3, 1]), LEVEL],
    startBack: [own(["...WWWW", "..wWWWWW", ".wwwwwwww", "..WWWWOO", "..lWlWOO", "...OOOO"], ["elln", 3, 1]), BACK],
    flinch: [own(["", "...WWWW", "..WWWWWw", ".wwwwwwww", ".wOOlOlO"], ["nlle", 3, 2]), LEVEL],
    pleased: [own([...HELMET, "...OlOl", "...OOOOO", "...OWWO"], ["nlle", 3, 1]), own(["", ...HELMET, "...OlOl", "...OWWO"], ["nlle", 3, 2])]
  };
};
const SEES = Object.fromEntries((Object.keys(HANDS) as Hands[]).map((h) => [h, riveterPoses(h)])) as Record<Hands, Poses>;
/** His nose in the bag: he looks at nobody, whoever has come. And his helmet thrown back: that one was good. */
const DIGGING = (["digs", "digs more"] as const).map((h) => frame(`riveter ${h}`, FOE_INK, part(RIVETER_BODY.slice(9), 0, 9), ...riveterSeen(h, ["", "..WWWW", ".wWWWWW", "wwwwwwww", ".OOlOOO", ".OOOOO"], ["elln", 2, 2])));
const CROSS = [0, 1].map((k) => frame(`riveter cross ${k}`, FOE_INK, part(RIVETER_BODY.slice(9), 0, 9), ...riveterSeen("cross", k ? ["..WWWW", ".WWWWWw", ".wwwwOOO", "..wOOlOl", "...OOlll", "...OOOO"] : [...HELMET, "...OlOl", "...OOll", "...OOOO"], ["nlle", k ? 1 : 3, 1])));
const RIVETER: Looks = {
  w: 11,
  h: 14,
  idle: [riveterFrame("riveter", [RIVETER_ARM.down, 8, 5]), riveterFrame("riveter, breathing", [RIVETER_ARM.down, 8, 6], 1)],
  move: [riveterFrame("riveter", [RIVETER_ARM.down, 8, 5])],
  windup: riveterFrame("riveter, a bolt raised", [RIVETER_ARM.up, -1, -3]),
  seen: SEES.plain
};
seeing({ riveter: RIVETER, ...Object.fromEntries((["weighs", "weighs it up"] as const).map((h) => [`riveter ${h}`, { ...RIVETER, seen: SEES[h] }])) });
/** When the shield stopped each thrower's bolt, as the bolt was last drawn: drawing only, and forgotten when the clock starts again. */
const stopped = new Map<number, number>();
/** What he does with the sixty steps before he raises the next: how many of them have gone. */
export const RIVETS = { looks: 20, digs: 42, cross: 30 };
export function riveterFrameAt(e: Enemy, t: number, stoppedAt?: number): Frame {
  const own = foeFrame(e, t, RIVETER);
  if (!NOTICE.on || !e.alive || own === RIVETER.windup) return own;
  const n = noticeOf(e, t);
  if (!n || n.show !== "look") return own;
  const gone = (e.def.period ?? 120) - untilThrow(e, t);
  if (stoppedAt !== undefined && t >= stoppedAt && t - stoppedAt < RIVETS.cross) return CROSS[view.reduced ? 0 : Math.floor((t - stoppedAt) / 10) % 2];
  if (gone < RIVETS.looks) return own;
  if (gone < RIVETS.digs) return DIGGING[view.reduced ? 0 : Math.floor(gone / 7) % 2];
  const hands = !view.reduced && Math.floor(gone / 6) % 2 ? "weighs it up" : "weighs";
  return seenFrame(e, t, SEES[hands], FOE_INK, `riveter ${hands}`) ?? own;
}
function riveter(e: Enemy, t: number, by: number) {
  if ((stopped.get(by) ?? 0) > t) stopped.delete(by);
  drawFoe(e, riveterFrameAt(e, t, stopped.get(by)), RIVETER.w, RIVETER.h, true);
}

/**
 * A bolt in flight, 7 x 4 (order 52: its head and thread had run together into a blob): its hex head two wide and four high, lit
 * at its top left, the shank five long with its thread lit along its crests, the tip; turning end over end in two frames, the head
 * on top when it stands.
 */
const BOLT = [frame("bolt", FOE_INK, [["Mm.....", "MmMdMdm", "mmdmdmd", "md....."]]), frame("bolt, turning", FOE_INK, [["MMmm", "mmmd", ".Md.", ".dm.", ".Md.", ".dm.", ".d.."]])];
function boltArt(s: Shot, t: number) {
  const k = view.reduced ? 0 : Math.floor(t / 4) % 2;
  paint(BOLT[k], Math.round(s.x) - (k ? 2 : 3), Math.round(s.y) - (k ? 3 : 2), s.vx < 0 ? -1 : 1, k ? 4 : 7);
}

const BOARDS: LedgeLook = { body: S.formwork, top: mix(S.formwork, WHITE, 0.3), edge: S.formworkDark, joint: S.formworkDark };

/** Its own sky (order 82, `docs/games/COLOUR.md`): the harbour's last orange light: the sun on the water, a red band, long dark streaks. */
const LOOKS: LevelDef["looks"] = { evening: { top: "#26305c", band: ["#9c4f62", 0.55], low: "#f4c48e", sun: { x: 0.7, up: 10, colour: "#ffb35e" }, clouds: { kind: "streaks", n: 4, lit: "#f8c8a2", shade: "#504a6c", seed: 9 } } };

// Its light (order 124, ADR 0102): the last of the sun, huge and low on the right. The glass under him holds it, broken from pane to pane
// and following him as a reflection does; the cranes, the posts and the fence lie long to the left over the concrete; on the fjord its road.
const LAST = "#ffcf9c";
const NIGHTFALL = "#241c4e";
const LAMPLIGHT = "#ffc684";
const SITE_SHADE = { colour: NIGHTFALL, a: 0.56, gone: 0.5, deep: 30, long: 0.5, lean: -1.5 };
/** The sun in the glass: the panes round its column take it, the nearer the hotter, each hung a little otherwise so it breaks between them. */
function sunInGlass(l: Lit, g: CanvasRenderingContext2D, at: number) {
  const steps = [rgba("#ff9c78", 0.34), rgba("#ffb488", 0.52), rgba("#ffcf9c", 0.72), rgba("#ffe9c8", 0.92)];
  const c0 = Math.floor((view.camX + at - 56) / TILE);
  const c1 = Math.floor((view.camX + at + 56) / TILE);
  const r1 = Math.min(l.map.rows + 8, Math.floor((view.camY + view.h) / TILE));
  for (let c = Math.max(0, c0); c <= c1; c++) {
    let top = -1;
    for (let r = Math.max(0, Math.floor(view.camY / TILE) - 12); r <= r1; r++) {
      if (r < l.map.rows && l.map.tileAt(c, r) !== "U") {
        top = -1;
        continue;
      }
      if (top < 0) top = r;
      const depth = r - top;
      if (depth < 2 || depth % 3 === 2) continue;
      for (const k of [0, 1]) {
        const x = c * TILE + k * 8 - view.camX;
        const y = r * TILE - view.camY;
        const off = Math.abs(x + 4 - at + (rnd(c * 2 + k, r) - 0.5) * 22);
        const s = 3.6 - off / (9 + depth * 1.1) - depth * 0.05;
        if (s <= 0) continue;
        // Each pane holds a slanting piece of it, its frame left dark.
        g.fillStyle = steps[Math.min(3, Math.floor(s))];
        const cut = Math.floor(rnd(c * 2 + k, r + 50) * 6);
        g.fillRect(x + 1, y + 1 + cut, 6, 14 - cut);
        if (cut > 1) g.fillRect(x + 4, y + 1, 3, cut);
      }
    }
  }
}
const FALLS: LevelDef["falls"] = {
  evening: {
    edges: {
      sky: { side: 1, top: false, lit: rgba("#ffe6c4", 0.6), soft: [rgba("#ffcf9c", 0.26), 5], shade: [[rgba("#6b3f74", 0.2), 9], [rgba("#5f3a72", 0.2), 4]] },
      far: { side: 1, top: true, lit: rgba("#ffd9b0", 0.7), soft: [rgba("#ffb68c", 0.22), 3], shade: [[rgba("#33265e", 0.24), 7], [rgba("#2c2058", 0.24), 3]] },
      mid: { side: 1, top: true, lit: rgba("#ffd9b0", 0.75), soft: [rgba("#ffb68c", 0.28), 5], shade: [[rgba("#2c2058", 0.3), 12], [rgba("#261c50", 0.24), 5]] },
      between: { side: 1, top: true, lit: rgba("#ffd9b0", 0.85), soft: [rgba("#ffb68c", 0.28), 2], shade: [[rgba("#261c50", 0.3), 5], [rgba("#201848", 0.24), 2]] },
      back: { side: 1, top: true, lit: rgba("#ffd9b0", 0.85), soft: [rgba("#ffb68c", 0.24), 4], shade: [[rgba("#261c50", 0.26), 10], [rgba("#201848", 0.24), 4]] }
    },
    // Down in an open shaft the sun is over him.
    him: { colour: "#ffd0a0", shade: NIGHTFALL, side: 1, at: (_l, x, y) => (y > (F2 + 3) * TILE && SHAFTS.some((c) => x > c * TILE && x < (c + 5) * TILE) ? -0.7 : 0.55) },
    most: {
      air: [["#ffe2bc", 0.78], ["#ffcf9c", 0.5], ["#ffb98a", 0.34], ["#241c4e", 0.62]],
      wall: [["#241c4e", 0.44], ["#ffcf9c", 0.42]],
      ground: [["#ffe9c8", 0.92], ["#ffcf9c", 0.72], ["#241c4e", 0.56], ["#ffb488", 0.52], ["#ff9c78", 0.36]]
    },
    air(l) {
      const at = sun(l, { x: sunX(), up: 10, tall: 112, r: 13, colour: "#ffd9a8", glow: stepsOf("#ffcf98", 6, 0.66, 0.07), wide: 112 });
      // Before the sun and behind the hills, on the sky's own canvas: the statue that is up already (order 142).
      farStatue(BJORVIKA, l.stage.g, at, farAt(l, 0.12, shore));
      if (!l.keep?.has(0.12)) {
        const y = farAt(l, 0.12, () => fy(96));
        // The towers stand on their heads in the still water, and the farther down the more of them is the evening's.
        const deep = sheet("deep", 96, 340, stepsOf(NIGHTFALL, 6, 0.62), (x, r) => Math.min(6, Math.max(0, Math.floor((r + (wave(x / 5 + (r >> 1) * 3.1, 4) - 0.5) * 26) / 44))));
        if (y + 30 < view.h) across(l.stage.depth(0.12), deep, -layerOrigin(0.12), y + 30, 1, true);
        if (y < view.h) road(l.stage.depth(0.12), l.t, at.x, y + 2, Math.min(view.h, y + 118), [9, 46], [rgba(LAST, 0.5), rgba("#ffe2bc", 0.78), "#fff2dc"], 4, 2);
        ferry(l.stage.depth(0.12), y + 16);
      }
      const g = l.stage.depth(0.8);
      const y = Math.round(airFoot(l.him, ROOF * TILE)) + 6;
      lay(g, wash("site", "#ffb98a", 0.34, 0.7, 140), 0, y - 136, 1, false);
      airUnder(g, y + 4, "#ffb98a", 0.34, 0.7);
      for (const w of lamps) if (w.kind === "lamp") lay(g, glow("lamp", 19, stepsOf(LAMPLIGHT, 4, 0.36), 1, 0.08), w.x + w.w / 2 - 19, w.y + w.h / 2 - 19, 1, false);
    },
    wall(l, g) {
      cast(l, g, SITE_SHADE);
      // Into the open shafts the sun comes from the right, down to where the wall's edge cuts it off, a post's shade in it here and there.
      const shaft = sheet("shaft", 5 * TILE, 150, [rgba(LAST, 0.22), rgba(LAST, 0.42), rgba(NIGHTFALL, 0.26), rgba(NIGHTFALL, 0.44)], (x, y) => {
        const e = y - 8 - (80 - x) * 0.85;
        if (e < 0) return (x + Math.floor(y * 0.8)) % 27 < 4 ? 0 : e > -7 ? 1 : 2;
        return e < 5 ? 0 : e < 40 ? 3 : 4;
      });
      for (const c of SHAFTS) lay(g, shaft, c * TILE - view.camX, F2 * TILE + 2 - view.camY);
    },
    ground(l, g) {
      const seen = tops(l.map);
      foot(g, "site", seen, NIGHTFALL, [[7, 0.12], [20, 0.22], [44, 0.32], [90, 0.42]]);
      const last = sheet("last light", 128, 7, [rgba(LAST, 0.24), rgba(LAST, 0.5)], (x, y) => (y < 1 + wave(x / 6, 4) * 2 ? 2 : y < 3 + wave(x / 9, 6) * 4 ? 1 : 0));
      cover(g, last, seen);
      thrown(g);
      sunInGlass(l, g, view.w * 0.7);
      pools(g, seen, lamps, stepsOf(LAMPLIGHT, 4, 0.36));
      const dock = waters(l.map);
      onlyWater(g, dock, 40, (y) => road(g, l.t, view.w * 0.7, y + 1, y + 44, [18, 44], [rgba("#ff9c78", 0.36), rgba(LAST, 0.6), rgba("#ffe9c8", 0.9)], 6, 2));
    }
  }
};

export const BJORVIKA: LevelDef = {
  id: "bjorvika",
  rune: 14,
  name: "Bjørvika",
  landmark: { nb: "Kranene", en: "The cranes" },
  place: { nb: "Bjørvika", en: "Bjørvika" },
  sky: "evening",
  looks: LOOKS,
  falls: FALLS,
  bed: "harbour",
  places: [{ kind: "gull", x: 541, y: 368 }, { kind: "horn", x: 670, y: 288 }],
  map: MAP,
  legend: { solid: "#UI", oneWay: "=N", water: "~" },
  ramps: [],
  carriers: CARRIERS,
  // The hooks come in to a landing at each end of their swing, and sound so (order 20).
  landings: HOOKS.map((h) => CARRIERS.indexOf(h)),
  timed: [],
  cannons: [],
  // Every enemy here keeps the box it had before order 18: growing them cost the sloppy player more than 0.3 hearts a run.
  enemies: keepBoxes(ENEMIES),
  zones: GUSTS,
  hazards: HAZARDS,
  floor: (x) => (x < 36 * TILE ? (G + 3) * TILE : (DOCK + 2) * TILE),
  signs: [
    {
      label: { nb: "Bjørvika", en: "Bjørvika" },
      quiet: true,
      lines: { nb: ["Operaen, biblioteket, Munch.", "Og kraner. Mest kraner."], en: ["The Opera, the library, Munch.", "And cranes. Mostly cranes."] }
    },
    {
      label: { nb: "Byggeplass", en: "Building site" },
      lines: { nb: ["Adgang forbudt for uvedkommende.", "Hjelm påbudt. Den har du."], en: ["No admittance.", "Helmet required. You have one."] }
    },
    {
      label: { nb: "Kroken", en: "The hook" },
      lines: { nb: ["Kroken går fram og tilbake.", "Når du går av, bestemmer du."], en: ["The hook goes there and back.", "When you get off is up to you."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  // On the hut's roof he looks out over the town, and says it to that (order 156).
  ravens: { quiet: true, sock: { x: 206 * TILE + 4, y: ROOF * TILE - 46 }, raft: { x: 1650, y: 302, at: 0.5 }, perches: [{ flag: 0 }, { flag: 2 }, { x: 108 * TILE + 7, y: F2 * TILE, stays: -1 }, { flag: 4 }, { x: 209 * TILE + 6, y: ROOF * TILE - 46, talk: true, out: 1, reach: 60 }, { flag: 7 }, { x: 266 * TILE + 8, y: (ROOF - 6) * TILE - 36 }] },
  art: {
    hangs: { 0.12: () => fy(0), 0.2: () => fy(0), 0.4: () => fy(0) },
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): the harbour's new blocks, cranes, ships and sheds.
    // (While the level is dressed one block of it is not there, before the robe, and one stands a little to the right, clear of the shades, order 142.)
    midground: { kinds: ["block", "crane", "ship", "warehouse", "block"], seed: 64, walls: ["#d8d4cc", "#9aa7ad", "#b8b2a4", "#7f8a92"], stage: [[960, 1030], [2207, 2262, 11]] },
    // The near band along the foot of the view (order 81, `alive/band.ts`): the harbour's bollards and rocks, the building site's fence.
    band: { kinds: ["bollard", "rock", "barrier", "kelp"], seed: 34 },
    dressed: (his) => hisBjorvika(his, { quay: G * TILE, open: F1 * TILE, upper: F2 * TILE, roof: ROOF * TILE, jib: 3 * TILE + 8, flags: [20, 40, 70, 93, 138, 170, 213, 231, 259].map((c) => c * TILE + 8) }),
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the quay's lamps, the site's fence, masts and bollards.
    between: { kinds: ["lamp", "fence", "mast", "bollard", "lamp"], seed: 85, gap: 80, near: { kinds: ["bollard", "lamp"] } },
    // Order 86 (`alive/air.ts`): gulls over the harbour, a ship's funnel smoking, the building site's dust in the last light.
    air: { far: ["gulls"], mid: ["smoke"], back: "dust", near: "dust", seed: 35, wind: 0.3 },
    far: (v) => far(v),
    mid: () => mid(),
    near: () => near(),
    back(v) {
      tbaneDoor(v.doors.get("tbane"));
      interiors();
      siteFence();
      drawAnswers(ANSWERS, v, "back");
      // The hoist's rack up the first tower's face.
      R(36 * TILE - 3, F1 * TILE, 3, (G - F1) * TILE, S.craneDark);
      for (let y = F1 * TILE; y < G * TILE; y += 4) R(36 * TILE - 3, y, 3, 1, S.cable);
      // The open floor's columns, to the height of the next floor, formwork on top.
      for (const c of [44, 62, 72, 86]) {
        R(c * TILE + 4, F2 * TILE + 4, 8, (F1 - F2) * TILE - 4, S.concrete);
        R(c * TILE + 4, F2 * TILE + 4, 2, (F1 - F2) * TILE - 4, S.concreteLight);
        R(c * TILE + 3, F2 * TILE, 10, 4, S.formwork);
      }
      for (const k of CRANES) crane(k, v.t);
      welder(v.t);
      hut();
      crewKit();
      cab();
    },
    front(v) {
      rebarArt();
      for (const z of GUSTS) gust(z, v.t);
      eveningLights();
    },
    edge: ["#ffeedd", "#241c2c"],
    ground: () => ({ top: S.graniteLight, dot: S.graniteDark, fill: S.granite }),
    // On an upright screen (order 46): the evening over the building site: high streaks lit from below, a plane's trail, small
    // clouds far off over the fjord, the air thick toward the horizon, a few crows. Under him the new blocks' façades fill the
    // screen with their windows (order 45): left as they are.
    // Order 58: fair-weather clouds high over him, nearer than the far ones, lit from below by the low sun (`near`, `alive/upright.ts`).
    sky: (v, top) => skyBand(v, { streaks: 3, far: 3, trail: true, birds: "few", haze: 100, near: 2, seed: 9, looks: LOOKS, windows: 34, glow: "#5a4868", cirrus: 2, gulls: 2, plane: true, low: 2, horizon: ROWS * TILE - 4 * TILE - 34 }, top),
    tile(t, c, r, x, y, map) {
      if (t === "#") granite(c, r, x, y, map);
      else if (t === "U") concrete(c, r, x, y, map);
      else if (t === "I") girder(c, x, y, map);
      else if (t === "N") net(c, x, y);
      else return false;
      return true;
    },
    ledges: { "=": BOARDS },
    carrier(i, at, v) {
      const d = CARRIERS[i];
      if (d === HOIST) return hoistArt(at.x, at.y);
      if (SHEETS.includes(d as Travel)) return sheetArt(at.x, at.y, d.w);
      const c = CRANES.find((k) => at.x >= k.from * TILE - 32 && at.x <= k.to * TILE) ?? CRANES[0];
      hookArt(at.x, at.y, c.jib * TILE);
      void v;
    },
    enemy(e, v) {
      if (!e.alive || e.def.look !== "riveter") return false;
      riveter(e, v.t, v.enemies.indexOf(e));
      return true;
    },
    shot(s, v) {
      if (s.spent !== undefined) stopped.set(s.by, s.spent);
      boltArt(s, v.t);
      return true;
    }
  }
};
