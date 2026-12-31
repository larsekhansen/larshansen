import { box } from "@larshansen/pixelkit/backdrop";
import { byColumn, across, farRow, glow, lay, over, rgba, rnd, sheet, stepsOf, tops, wave } from "../alive/falling";
import { flakes, hang, onto, under, washed } from "../alive/lamplight";
import { carrierAt, carrierShown, pathPeriod, pathSteps, stopAt, untilStop, type CarrierDef, type Path } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import { byLegs } from "@larshansen/pixelkit/legs";
import type { Hazard } from "@larshansen/pixelkit/hazard";
import { kept, keptStrips, seen, stamp } from "@larshansen/pixelkit/kept";
import { R, ctx, layerOrigin, layerX, light, mix, view, wdisc } from "@larshansen/pixelkit/paint";
import { ENEMY, INK, LAMP, METAL, PAINT, PALETTE, WHITE } from "@larshansen/pixelkit/palette";
import { dot, panelDoor, prop, tone, type Grid, type Stuff } from "../alive/props";
import * as METRO from "@larshansen/pixelkit/swatches/metro";
import { rampHeight, type TileMap } from "@larshansen/pixelkit/tilemap";
import { keepBoxes, leap, type Enemy, type EnemyDef } from "../game/enemies";
import { tbaneDoor } from "../render/furniture";
import { drawLook } from "../render/looks";
import { FOE_INK, RAT, SHADES, drawFoe, foeFrame, foeLooks, mark, seeing, type Looks } from "../alive/foes";
import { part, type Poses, type Upper } from "../alive/notice";
import { frame, stamp as stampAt } from "../alive/frames";
import { plain } from "../render/sprite";
import { mapBuilder } from "./build";
// What he may play with on the way (order 134): registers itself.
import { passengers } from "./stortingetChimes";
import { hisStortinget } from "./stortingetHis";
import type { LevelDef, Ravens, View } from "./types";
import { spedX } from "../alive/depth";
import { EDGE, edgesAt, tile as textured, type Grain } from "../alive/ground";

// Level 8, rune S: Stortinget. The T-bane station under the centre, where every line in the city
// passes through. No sky: tiled walls, the T roundel, lamps, the dark of the tunnels. Down the
// escalators (belts: one with him, one against him), along the platforms, where the third rail lies
// live in the open track, and onto the trains' roofs, which run on a timetable shown on the boards
// and are the only way through the tunnels. The kiosk on the platform is Quintle's door, locked with
// the front page's padlock until it is out. At the end, in the cavern where the lines cross, two
// trains pass: the lower one goes to the depot, so he changes roofs on the way. Rune S at the far
// end, past where passengers may go.
// New: belts (the escalators, a moving walkway), trains on a timetable that stop at the platforms,
// the departure boards, and the third rail, the first hazard.
//
//   #  floors   W  concrete and rock   E  the dark under an escalator   G  a ticket gate
//   Z  the signal cabinet   =  steel shelves
//   -  a grating over the track   v  the track bed (the tunnels: a fall)   b  a bench   $  skilling
//   &  brown cheese   t  T-banen   k  the kiosk (Quintle)
//
// Sections: the ticket hall and the escalators (teach: belts where nothing can go wrong); platform 1
// (the board, the first crossing of the track, the first train through the tunnel); platform 2 (the
// middle flag; twist: the walkway against him with umbrellas on it, and the track too wide for a
// jump, crossed with the dash); and the cavern (set piece: two trains passing, the roof change, the
// rune past the gate).

const COLS = 274;
const ROWS = 24;
/** The ticket hall's floor, the mezzanine's, the platforms', and platform 3's (higher). */
export const H = 7;
export const M = 12;
export const P = 18;
export const U = 16;
const b = mapBuilder(COLS, ROWS);

// --- The ticket hall and the escalators -----------------------------------------------------------------
b.ground(0, 33, H);
b.put(17, H - 1, "G").put(20, H - 1, "G");
// The sign over the gates, and a vent above it: a nook up under the vault.
b.run(22, 25, 4, "=");
b.run(28, 30, 2, "=");
/** Down to the mezzanine, with him; down to the platform, against him. */
export const ESC1 = b.slope(34, H, 44, M, "E");
b.ground(44, 49, M);
export const ESC2 = b.slope(50, M, 60, P, "E");

// --- Platform 1 -----------------------------------------------------------------------------------------
b.ground(60, 100, P);
b.fill(60, 100, 0, 9, "W");
b.run(63, 64, P, "-");
// The kiosk's roof, and the top of the departure board: the high way while he waits.
b.run(67, 71, 16, "=");
b.run(74, 77, 14, "=");
// An open crossing of the track, three tiles: the third rail at the bottom.
b.fill(79, 81, P, P, ".");

// --- The first tunnel -------------------------------------------------------------------------------------
b.fill(101, 127, P, P + 1, "v");
b.fill(101, 127, P + 2, ROWS - 1, "W");
b.fill(101, 127, 0, 14, "W");

// --- Platform 2 -----------------------------------------------------------------------------------------
b.ground(128, 175, P);
b.fill(128, 175, 0, 9, "W");
// The low beam where the tunnel opens: it sweeps him off a train's roof onto the platform.
b.fill(129, 130, 10, 15, "W");
// The track again, five tiles: a jump and the dash.
b.fill(153, 157, P, P, ".");
// A plinth with a bench on it, a little off the path, and a cable tray over it under the board: from
// there, down onto the roof of the train that stands at the end of the platform.
b.run(160, 162, 16, "=");
b.run(164, 167, 14, "=");

// --- The cavern, and platform 3 --------------------------------------------------------------------------
b.fill(176, 227, P, P + 1, "v");
b.fill(176, 227, P + 2, ROWS - 1, "W");
b.fill(176, 227, 0, 7, "W");
b.ground(228, COLS - 1, U);
b.fill(228, COLS - 1, 0, 9, "W");
b.put(237, U - 1, "G");
// Past the gate: a raised service walkway over the cable drums; steps down to the depot's siding,
// its third rail in the open, and up again; a step, and the signal cabinet.
b.run(247, 251, U - 2, "=");
b.fill(254, 263, U, U + 1, ".");
b.put(254, U + 1, "#").put(263, U + 1, "#");
b.fill(258, 260, P, P, ".");
b.put(267, U - 1, "W");
b.fill(269, 271, U - 3, U - 1, "Z");
// And behind them: off the roof of an express that goes by he can fly over the rune (he keeps its speed, order 148), and the steps are two
// px higher than he jumps.
b.put(272, U - 1, "W");

// Marks: the start, doors, signs, flags, benches, the rune, the bracteate, the cheese.
b.put(2, H - 1, "t").put(4, H - 1, "S").put(7, H - 1, "i");
b.put(61, P - 1, "i").put(66, P - 1, "b").put(70, P - 1, "k").put(84, P - 1, "f");
b.put(133, P - 1, "f").put(136, P - 1, "i").put(161, 15, "b").put(159, P - 1, "f").put(239, U - 1, "f");
b.put(270, U - 4, "r").put(200, 9, "o").put(29, 1, "&");

/** Steps down an escalator, just over its steps: for skilling along it. */
const along = (ramp: { points: [number, number][] }, c: number) => Math.floor(((rampHeight([ramp], c * TILE + 8) ?? 0) - 9) / TILE);
// Skilling: over the gates, on the sign and up the vent, down both escalators, over the trolley, the
// grating, the kiosk and the board, the crossing, the tunnel, over the scooter and the umbrellas, across
// the wide crossing, round the bench, along both trains' roofs, and over the gate at the end.
const COINS: [number, number][] = [
  [9, 6], [10, 6],
  [17, 4], [20, 4],
  [22, 3], [23, 3], [24, 3], [25, 3],
  [28, 1], [30, 1],
  ...[36, 38, 40, 42].map((c): [number, number] => [c, along(ESC1, c)]),
  [46, 10], [47, 9], [48, 10],
  ...[52, 54, 56, 58].map((c): [number, number] => [c, along(ESC2, c)]),
  [63, 17], [64, 17],
  [67, 15], [68, 15],
  [74, 13], [75, 13], [76, 13], [77, 13],
  [79, 16], [80, 15], [81, 16],
  [89, 17], [91, 17],
  [106, 15], [111, 15], [116, 15], [121, 15],
  [138, 16], [139, 15], [140, 16],
  [144, 15], [148, 15],
  [153, 16], [154, 16], [155, 16], [156, 16], [157, 16],
  [160, 15], [162, 15],
  // (One of them stood at 164 until order 148: he who jumps straight up off a train goes on with it now, and flew past it there.)
  [166, 13], [167, 13],
  [182, 15], [187, 15],
  [194, 13], [198, 13], [206, 13], [212, 13], [218, 13], [224, 13],
  [237, 13], [242, 15], [243, 15],
  [247, 13], [249, 13], [251, 13],
  [256, 16], [258, 16], [259, 15], [260, 16], [262, 16],
  [265, 14], [268, 12]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

// --- The escalators and the walkway: belts ---------------------------------------------------------------
/** How fast a belt runs: an escalator, the walkway. + is to the right. */
const BELT = { down: 0.6, up: -0.6, walkway: -0.5 };
/** The platforms' edge (`Art.edge`): the lamps' light, the bed's dark. */
const PLATFORM_EDGE = ["#f5f0e2", "#1a1c22"] as const;
const WALKWAY = { x0: 141 * TILE, x1: 151 * TILE, y: P * TILE };
const ESCALATORS = [
  { ramp: ESC1, belt: BELT.down },
  { ramp: ESC2, belt: BELT.up }
];
function surfaceAt(x: number, y: number) {
  for (const e of ESCALATORS) {
    const [, [x0], [x1]] = e.ramp.points;
    if (x < x0 || x > x1) continue;
    const h = rampHeight([e.ramp], x);
    if (h !== null && Math.abs(h - y) < 2) return { grip: 1, belt: e.belt };
  }
  if (x >= WALKWAY.x0 && x < WALKWAY.x1 && Math.abs(y - WALKWAY.y) < 0.5) return { grip: 1, belt: BELT.walkway };
  return null;
}

// --- The trains ---------------------------------------------------------------------------------------------
/** A train's roof over a platform: a jump up from it. Over platform 3 (the express's), the same. */
export const ROOF = P * TILE - 24;
export const HIGH = U * TILE - 24;
const CAR = 8 * TILE;
/** The tunnel mouths: where the local comes out (under the escalator), where the cavern begins, its far wall. */
const MOUTH = { local: 60 * TILE, cavern: 176 * TILE, far: COLS * TILE };
/** Where the local dips down to the depot, under the cavern's floor. */
const DIP = 202 * TILE;
/**
 * (Orders 100 and 101.) The local's run through the tunnel at speed: from where its back is in the tunnel, so whatever he does on platform 1
 * the local leaving it is where it was, to six pixels before the car's back passes the beam's face (129 tiles), so the beam sweeps him off
 * at the old speed. 432 px (24 times 18), so the run saves a whole number of steps (240 at 1.8 against 72 at 6: 168) and all after it is
 * where it was, 168 steps sooner.
 */
const TUNNEL_END = 87 * TILE + 666;
const TUNNEL_START = TUNNEL_END - 432;
const TUNNEL_SPEED = 6;
/** Steps a train stands at a platform. */
const STAND = 150;
/** The local: out from under the escalators, standing at platform 1, through the tunnel, standing at the end of platform 2, into the cavern and down to the depot. */
const LOCAL_LINE: Path = {
  kind: "path",
  points: [
    { x: 44 * TILE, y: ROOF },
    { x: 87 * TILE, y: ROOF },
    { x: TUNNEL_START, y: ROOF },
    { x: TUNNEL_END, y: ROOF },
    { x: 166 * TILE, y: ROOF },
    { x: DIP, y: ROOF },
    { x: 214 * TILE, y: ROOF + 64 }
  ],
  w: CAR,
  speed: 1.8,
  // (Orders 100 and 101.) Through the tunnel to past the beam at speed, so the ride is a ride and not a wait.
  own: byLegs([undefined, undefined, TUNNEL_SPEED]),
  wait: 23,
  stops: [
    { at: 1, steps: STAND },
    { at: 4, steps: STAND }
  ]
};
/**
 * (Order 101.) The local's round as it was before its run through the tunnel was quickened, 1,840 steps: kept, by a longer time away
 * at the depot, so every local comes to platform 1 when it did, and every one comes out of the tunnel the same steps sooner.
 */
const ROUND = pathPeriod({
  ...LOCAL_LINE,
  points: LOCAL_LINE.points.filter((q) => q.x !== TUNNEL_START && q.x !== TUNNEL_END),
  own: undefined,
  stops: [
    { at: 1, steps: STAND },
    { at: 2, steps: STAND }
  ]
});
LOCAL_LINE.wait = ROUND - pathSteps(LOCAL_LINE);
/** Five locals on the line, evenly spaced (and set three seconds into their round): never much more than five seconds to wait, even for one he can still get onto. */
export const LOCALS: Path[] = [0, 1, 2, 3, 4].map((i) => ({ ...LOCAL_LINE, offset: Math.round((i * pathPeriod(LOCAL_LINE)) / 5) + 180 }));
/** The express: down out of its own tunnel high in the cavern's wall, past the local, standing at platform 3, and on past the end. */
const EXPRESS_LINE: Path = {
  kind: "path",
  points: [
    { x: 168 * TILE, y: 136 },
    { x: 180 * TILE, y: HIGH },
    { x: 228 * TILE, y: HIGH },
    { x: (COLS + 2) * TILE, y: HIGH }
  ],
  w: CAR,
  speed: 2.6,
  wait: 0,
  stops: [{ at: 2, steps: STAND }]
};
EXPRESS_LINE.wait = pathPeriod(LOCAL_LINE) - pathPeriod(EXPRESS_LINE);
/**
 * Each express is timed to its local: it comes down behind the local that leaves platform 2, is level
 * by the time it catches up, and passes over it well before the local dips to the depot.
 */
const LEAVES_P2 = stopAt(LOCAL_LINE, 1).from + STAND;
const CATCH = { tau: 180, k: 96 };
export const EXPRESSES: Path[] = LOCALS.map((l) => ({ ...EXPRESS_LINE, offset: (l.offset ?? 0) + CATCH.k - (LEAVES_P2 + CATCH.tau) }));
const CARRIERS: CarrierDef[] = [...LOCALS, ...EXPRESSES];

/** Steps until the next local stands at platform 1 (stop 0) or at the end of platform 2 (stop 1); 0 while one does. */
export const nextLocal = (stop: number, t: number) => Math.min(...LOCALS.map((d) => untilStop(d, stop, t)));

// --- The third rail ----------------------------------------------------------------------------------------
/** Along the bottom of each open crossing of the track. */
export const HAZARDS: Hazard[] = [
  { x: 79 * TILE, y: (P + 1) * TILE - 4, w: 3 * TILE, h: 4 },
  { x: 153 * TILE, y: (P + 1) * TILE - 4, w: 5 * TILE, h: 4 },
  { x: 258 * TILE, y: (P + 1) * TILE - 4, w: 3 * TILE, h: 4 }
];

/**
 * Pigeons in the ticket hall, one flying under the vault; a shopping trolley on the mezzanine, alone; a
 * rat on platform 1 while he waits; rats that leap out of the track; a commuter's bicycle, umbrellas tumbling on
 * the walkway, a pigeon over it; a rat on platform 3.
 */
/**
 * (Order 101.) How many steps sooner he comes to all after the tunnel (the locals at platform 2 and the expresses after them too): the
 * phase it is given, so he meets it as he did.
 */
const SOONER = Math.round((TUNNEL_END - TUNNEL_START) / 1.8 - (TUNNEL_END - TUNNEL_START) / TUNNEL_SPEED);
export const ENEMIES: EnemyDef[] = [
  { kind: "walker", look: "pigeon", c: 12, r: H - 1, range: 2 },
  { kind: "flyer", look: "pigeonfly", c: 26, r: 3, range: 3, rise: 6, period: 170 },
  { kind: "walker", look: "pigeon", c: 30, r: H - 1, range: 1 },
  { kind: "walker", look: "trolley", c: 47, r: M - 1, range: 2, w: 12, h: 10, speed: 0.3 },
  { kind: "jumper", look: "trackrat", c: 80, r: P, rise: 30, period: 200 },
  { kind: "walker", look: "rat", c: 92, r: P - 1, range: 2 },
  // A commuter's bicycle where the e-scooter was (order 47: scooters are ridden above, not below), riding itself: drawn as the
  // bicycle, its box, speed and behaviour the scooter's, which the rules and run files name.
  { kind: "walker", look: "scooter", drawAs: "bicycle", c: 139, r: P - 1, range: 2, w: 14, h: 12, phase: SOONER },
  { kind: "spiky", look: "umbrella", c: 145, r: P - 1, range: 1, w: 12, h: 9, speed: 0.25, small: true, phase: SOONER },
  { kind: "jumper", look: "trackrat", c: 155, r: P, rise: 36, period: 180, offset: 90, phase: SOONER },
  { kind: "walker", look: "rat", c: 244, r: U - 1, range: 1, phase: SOONER },
  { kind: "jumper", look: "trackrat", c: 259, r: P, rise: 28, period: 190, offset: 40, phase: SOONER }
];

/**
 * A commuter's bicycle riding itself (order 47): 18 x 13, drawn for the scooter's kept box (14 x 12, `fit`), its bar a pixel over
 * the box's top, where he lands on it. A step-through frame lit along its tubes, a saddle, a rear rack with a pannier, a bell on
 * the bar, a wicker basket on the front with a lamp under it, mudguards' line over two spoked wheels that turn by the distance it
 * rolls (a spoke's light goes round each hub). Glammed, a neon strip along its top tube, streamers off its bar, a reflector in
 * the second neon; its own colours (its natural self) a bottle green frame, a brown saddle, a wicker basket, steel spokes.
 */
const BIKE_FRAME = [
  "............lla...",
  "..llll.......M....",
  "...ll.......MaYoY.",
  "....M......M.YoYo.",
  "mmmmMMMMMMMM.oYoY.",
  "mdddmM....M..oooo.",
  "mddd..M..m....m...",
  ".......Mm.....m...",
  ".......ll........."
];
/** A spoked wheel, 7 across: its tyre near-black, its spokes in the white's shade over the dark, its hub pale; the light goes round. */
const BIKE_WHEEL = [
  ["..lll..", ".ldwdl.", "lddwddl", "lwwawwl", "lddwddl", ".ldwdl.", "..lll.."],
  ["..lll..", ".lwddl.", "ldwddwl", "lddaddl", "lwddwdl", ".lddwl.", "..lll.."],
  ["..lll..", ".lddWl.", "lddddwl", "lddaddl", "lwddddl", ".lWddl.", "..lll.."],
  ["..lll..", ".ldWdl.", "lddWddl", "lWWaWWl", "lddWddl", ".ldWdl.", "..lll.."]
];
const BIKE_GLAM = [mark(["NNNNNNN"], 4, 4), mark(["N.", "nN", ".n"], 10, 0), mark(["n"], 0, 5)];
const bike = (name: string, k: number) => frame(name, FOE_INK, [BIKE_FRAME, 0, 0], [BIKE_WHEEL[k], 0, 6], [BIKE_WHEEL[(k + 2) % 4], 11, 6], ...BIKE_GLAM);
const BICYCLE: Looks = {
  w: 18,
  h: 13,
  fit: true,
  idle: [bike("bicycle, waiting", 0), bike("bicycle, its wheels a little on", 1)],
  move: [0, 1, 2, 3].map((k) => bike(`bicycle, rolling ${k + 1}`, k))
};
foeLooks({ bicycle: BICYCLE });

export const STORTINGET_RULES = { COLS, ROWS, CARRIERS, LOCAL_LINE, EXPRESS_LINE };

// --- Art --------------------------------------------------------------------------------------------------
const at = (c: number, r: number) => (r >= 0 && r < ROWS && c >= 0 && c < COLS ? MAP[r][c] : ".");
/** The floor in a column: the first floor tile from the top, or the track bed. */
function floorRow(c: number) {
  for (let r = 0; r < ROWS; r++) if ("#-v".includes(at(c, r)) && !"W".includes(at(c, r - 1))) return r;
  return ROWS;
}
/** The ceiling's underside in a column (world y), where there is one. */
function ceilingAt(c: number) {
  for (let r = 0; r < ROWS; r++) if (at(c, r) !== "W") return r * TILE;
  return 0;
}

/** A small repeatable number for a block of rock, so the rock looks the same on every visit. */
const hash = (a: number, b: number) => {
  const n = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return n - Math.floor(n);
};

/**
 * The part of world x0..x1 that is on the street's canvas, a pixel more each side: a loop over x draws only
 * there (order 21; what is off the screen is not drawn, ADR 0041). The pictures are the same.
 */
const onCanvas = (x0: number, x1: number): [number, number] => [Math.max(x0, view.camX - 1), Math.min(x1, view.camX + view.w + 1)];
/** The first of start, start + step, start + 2 step ... at or past `min`. */
const stepFrom = (start: number, step: number, min: number) => (min <= start ? start : start + Math.ceil((min - start) / step) * step);

/** Blasted rock in rough courses: blocks of a few shades with dark cracks between, drawn by `put` (world or layer pixels). */
function rockCourses(put: (x: number, y: number, w: number, h: number, c: string) => void, lx0: number, lx1: number, y0: number, y1: number, shades: string[], crack: string, seed = 0) {
  for (let y = Math.floor(y0 / 10) * 10; y < y1; y += 10) {
    const course = y / 10 + seed;
    const w = 18 + Math.floor(hash(course, 3) * 10);
    const shift = Math.floor(hash(course, 7) * w);
    for (let x = Math.floor((lx0 - shift) / w) * w + shift; x < lx1; x += w) {
      const k = hash(Math.floor(x / w), course);
      put(x, y, w, 10, shades[Math.floor(k * shades.length)]);
      put(x, y + 9, w, 1, crack);
      put(x, y, 1, 10, crack);
      if (k > 0.82) put(x + 4, y + 3, Math.floor(w / 3), 1, crack);
    }
  }
}

/** The far dark: the rock the station is cut into, in courses, and the lamps of other tunnels deep in it. */
function farDark() {
  const o = Math.floor(layerOrigin(0.12));
  box(0, view.camY, view.w, view.h, METRO.vault);
  // In blocks of the layer's own pixels, each drawn once and copied (order 21): the rock alone is thousands of
  // rectangles on a tall screen. A block's courses fill it to its edges, so the copies make the same picture.
  for (let by = Math.floor(view.camY / FAR_BLOCK) * FAR_BLOCK; by < view.camY + view.h; by += FAR_BLOCK)
    for (let bx = Math.floor(o / FAR_BLOCK) * FAR_BLOCK; bx < o + view.w; bx += FAR_BLOCK)
      stamp(`far rock ${bx} ${by}`, bx - o, by - view.camY, FAR_BLOCK, FAR_BLOCK, () =>
        rockCourses((x, y, w, h, c) => R(x - bx, y - by, w, h, c), bx, bx + FAR_BLOCK, by, by + FAR_BLOCK, [METRO.vault, FAR_ROCK, METRO.vaultLight], FAR_CRACK, 3)
      );
  for (let i = 0; i < 30; i++) {
    const x = layerX(i * 240 + ((i * 71) % 90), 0.12);
    if (x < -4 || x > view.w + 4) continue;
    const y = 120 + ((i * 37) % 140);
    box(x, y, 2, 2, mix(LAMP, METRO.vault, 0.4));
    box(x - 1, y + 2, 4, 1, mix(LAMP, METRO.vault, 0.75));
  }
}
const FAR_ROCK = mix(METRO.vault, METRO.vaultLight, 0.5);
const FAR_BLOCK = 128;
const FAR_CRACK = mix(METRO.vault, INK, 0.5);

/** Other platforms, far off across the rock: a lit band of tiles with a train in it, every line in the city. */
function farPlatforms() {
  for (let i = 0; i < 40; i++) {
    const wx = i * 150 + ((i * 37) % 60);
    const x = layerX(wx, 0.2);
    if (x < -90 || x > view.w + 10) continue;
    const c = Math.max(0, Math.min(COLS - 1, Math.floor(wx / TILE)));
    const y = floorRow(c) * TILE - 44 - ((i * 13) % 3) * 6;
    const fade = (col: string) => mix(col, METRO.vault, 0.55);
    box(x - 4, y - 8, 84, 36, fade(METRO.concreteDark));
    box(x, y - 4, 76, 26, fade(METRO.tile));
    box(x, y + 6, 76, 2, fade(METRO.band));
    box(x, y - 4, 76, 1, fade(LAMP));
    if (i % 2 === 0) {
      box(x + 6, y + 4, 52, 14, fade(METRO.train));
      box(x + 6, y + 7, 52, 4, fade(METRO.trainBand));
      for (let k = 8; k < 56; k += 6) box(x + k, y + 8, 3, 2, fade(LAMP));
    }
    box(x - 4, y + 22, 84, 3, fade(METRO.floor));
  }
}

/** Columns nearer, holding up the vault, from the rock above to the dark below: concrete, the roundel on those in the cavern. Not in the tunnels. */
function nearColumns() {
  for (const far of [true, false]) for (let i = 0; i < 40; i++) {
    // Every other one a little farther, slower, and drawn first (order 23: more speeds, split from what the layer has).
    if ((i % 2 === 1) !== far) continue;
    const wx = i * 190 + ((i * 53) % 40);
    const x = spedX(far ? (wx * 0.4) / 0.3 : wx, far ? 0.3 : 0.4, 0.4);
    if (x < -16 || x > view.w + 16) continue;
    const c = Math.floor((view.camX + x) / TILE);
    if ((c > 100 && c < 128) || c > 250) continue;
    const col = mix(METRO.concrete, METRO.vault, 0.35);
    box(x, view.camY, 10, view.h, col);
    box(x, view.camY, 2, view.h, mix(METRO.concrete, METRO.vault, 0.15));
    box(x + 8, view.camY, 2, view.h, mix(METRO.concreteDark, METRO.vault, 0.4));
    for (let y = Math.floor(view.camY / 24) * 24; y < view.camY + view.h; y += 24) box(x, y, 10, 1, mix(METRO.concreteDark, METRO.vault, 0.4));
    if (c >= 176 && c < 228) {
      const y = P * TILE - 112;
      box(x - 2, y, 14, 14, mix(PAINT.tbane, METRO.vault, 0.3));
      box(x, y + 2, 10, 10, mix(WHITE, METRO.vault, 0.3));
      box(x + 2, y + 4, 6, 2, mix(PAINT.tbane, METRO.vault, 0.3));
      box(x + 4, y + 6, 2, 5, mix(PAINT.tbane, METRO.vault, 0.3));
    }
  }
}

/** Cream tiles on a wall from y0 to y1, the blue band at `band`, a concrete cornice over them and a shadow at their foot. */
function tiles(x0: number, x1: number, y0: number, y1: number, band: number | null) {
  R(x0, y0, x1 - x0, y1 - y0, METRO.tile);
  for (let y = y0 + 7; y < y1; y += 8) R(x0, y, x1 - x0, 1, METRO.tileLine);
  const [a, b] = onCanvas(x0, x1);
  for (let y = y0; y < y1; y += 16) for (let x = stepFrom(x0 + 7, 8, a); x < b; x += 8) R(x, y, 1, 8, METRO.tileLine);
  for (let y = y0 + 8; y < y1; y += 16) for (let x = stepFrom(x0 + 3, 8, a); x < b; x += 8) R(x, y, 1, 8, METRO.tileLine);
  if (band !== null) {
    R(x0, band, x1 - x0, 6, BAND);
    R(x0, band, x1 - x0, 1, mix(BAND, WHITE, 0.3));
  }
  R(x0, y0 - 4, x1 - x0, 4, METRO.concrete);
  R(x0, y0 - 1, x1 - x0, 1, METRO.concreteDark);
  R(x0, y1 - 3, x1 - x0, 3, METRO.tileShade);
}

/**
 * Calm Oslo, loud glamour (order 48, ADR 0058): the station is honestly modern and stays so, but its signs are fewer and quieter, so
 * what the invaders put up reads as theirs. The T-bane's blue band along the walls, and the posters' blocks, a step toward the
 * tiles and the posters' cream: an old enamel's colours, not a lit advert's.
 */
const BAND = mix(METRO.band, METRO.tileShade, 0.35);
const quiet = (c: string) => mix(c, METRO.poster, 0.45);

/** The T roundel: a blue ring round a white disc with the blue T. */
function roundel(cx: number, cy: number, r = 7) {
  wdisc(cx, cy, r, PAINT.tbane);
  wdisc(cx, cy, r - 2, WHITE);
  R(cx - 2, cy - 2, 5, 1, PAINT.tbane);
  R(cx, cy - 1, 1, 4, PAINT.tbane);
}

/** A tube lamp on a ceiling or a wall, and the light it throws. */
function tube(x: number, y: number, w = 14) {
  R(x, y, w, 2, mix(LAMP, WHITE, 0.6));
  R(x - 1, y - 1, w + 2, 1, METRO.concreteDark);
  light(x, y, w, 2, "soft");
}

/** The ticket hall: a tiled wall under the rock vault, lamps on wires, ticket machines, the sign over the gates with the roundel, the way out. */
function hall(v: View) {
  if (!seen(-16, 34 * TILE + 16)) return;
  const g = H * TILE;
  tiles(0, 34 * TILE, g - 84, g, g - 36);
  for (const x of [40, 136, 232, 328, 424]) {
    R(x + 9, -40, 1, 52, METAL.wire);
    tube(x, 12, 18);
  }
  // Ticket machines: red boxes with a screen.
  for (const x of [9 * TILE, 10 * TILE + 6]) {
    R(x, g - 26, 12, 26, KIOSK_RED);
    R(x, g - 26, 12, 1, KIOSK_LIT);
    R(x + 2, g - 22, 8, 6, METRO.board);
    R(x + 3, g - 21, 6, 1, METRO.led);
    R(x + 4, g - 12, 4, 2, INK);
  }
  // The sign over the gates, under its shelf: blue, with the roundel and an arrow down.
  const sx = 22 * TILE;
  for (const x of [sx + 8, sx + 54]) R(x, -40, 1, 4 * TILE + 40, METAL.wire);
  R(sx + 2, 4 * TILE + 5, 4 * TILE - 4, 18, PAINT.tbane);
  roundel(sx + 14, 4 * TILE + 14, 6);
  R(sx + 30, 4 * TILE + 10, 22, 2, WHITE);
  R(sx + 30, 4 * TILE + 15, 16, 2, WHITE);
  for (let k = 0; k < 4; k++) R(sx + 56 - k, 4 * TILE + 10 + k, 2 + k * 2, 1, WHITE);
  // The vent up in the vault, a grille.
  R(28 * TILE - 4, 2 * TILE - 22, 3 * TILE + 8, 22, METRO.concreteDark);
  for (let x = 28 * TILE; x < 31 * TILE; x += 4) R(x, 2 * TILE - 20, 2, 18, METRO.vault);
  tbaneDoor(v.doors.get("tbane"));
}

/**
 * The escalator shafts: a sloping ceiling of lamps over each, steel sides, steps that move at the belt's speed. What never
 * changes (the truss, the glass balustrade, the handrail, the steps) is drawn once into kept strips and copied (order 31,
 * ADR 0036, 0041); the steps' ridges, the lamps (which light) and the comb plates are drawn every frame, after it, as before.
 */
function escalator(ramp: { points: [number, number][] }, belt: number, t: number) {
  const [, [x0, y0], [x1, y1]] = ramp.points;
  const tt = view.reduced ? 0 : t;
  if (!seen(x0 - 4, x1 + 4)) return;
  const at = (x: number) => Math.round(y0 + ((x - x0) / (x1 - x0)) * (y1 - y0));
  const top = Math.min(y0, y1) - 14;
  keptStrips(`st-escalator ${x0}`, x0, top, x1 + 1 - x0, Math.max(y0, y1) + 11 - top, () => {
    for (let x = x0; x <= x1; x++) {
      const y = at(x);
      // The truss under the steps, and the glass balustrade with the black handrail over them.
      R(x, y + 1, 1, 9, METRO.steel);
      R(x, y + 9, 1, 2, METRO.steelDark);
      R(x, y - 13, 1, 12, mix(METRO.tile, WHITE, 0.4));
      R(x, y - 14, 1, 2, METRO.handrail);
      // The steps: dark.
      R(x, y, 1, 2, METRO.steps);
    }
  });
  // Their ridges, moving the way the belt runs (a column's ridge is on a row nothing kept of its column covers).
  const [a, b] = onCanvas(x0, x1 + 1);
  for (let x = a; x < b; x++) if ((((x - Math.floor(tt * belt)) % 5) + 5) % 5 === 0) R(x, at(x) - 1, 1, 1, METRO.steelDark);
  // The lamps along the shaft's sloping ceiling.
  for (let x = x0 + 12; x < x1; x += 40) {
    const y = Math.round(y0 + ((x - x0) / (x1 - x0)) * (y1 - y0)) - 64;
    tube(x, y, 10);
  }
  // A comb plate at each end.
  for (const [x, y] of [[x0, y0], [x1, y1]] as const) R(x - 3, y, 6, 2, METRO.steelDark);
}

/** Where a shaft's back wall stands in a column: the ramp under it. */
const shaftRamp = (x: number) => Math.round(rampHeight([ESC1, ESC2], x) ?? M * TILE);
/** The shafts' back walls, from the concrete over the highest column to the ramp under the lowest. */
const SHAFT_TOP = Math.min(...Array.from({ length: 26 * TILE }, (_, i) => shaftRamp(34 * TILE + i) - 74));
const SHAFT_BOTTOM = Math.max(...Array.from({ length: 26 * TILE }, (_, i) => shaftRamp(34 * TILE + i)));

/**
 * The shafts' back walls: a band of tiles going down with the escalators, the rock above. They never change: drawn once into
 * kept strips and copied (order 31: about 3,600 rectangles a frame at 390 x 844 were these and the escalators, ADR 0036, 0041).
 */
function shaft() {
  if (!seen(34 * TILE, 60 * TILE)) return;
  keptStrips("st-shaft", 34 * TILE, SHAFT_TOP, 26 * TILE, SHAFT_BOTTOM - SHAFT_TOP, () => {
    for (let x = 34 * TILE; x < 60 * TILE; x++) {
      const ramp = shaftRamp(x);
      const top = ramp - 70;
      R(x, top - 4, 1, 4, METRO.concrete);
      R(x, top - 1, 1, 1, METRO.concreteDark);
      R(x, top, 1, ramp - top, x % 8 === 7 ? METRO.tileLine : METRO.tile);
      for (let y = top + ((8 - (top % 8)) % 8); y < ramp; y += 8) R(x, y, 1, 1, METRO.tileLine);
    }
  });
}

/** A platform's back wall: a band of tiles, the blue band with the station's name in white blocks, posters, roundels; the track's dark gap along its foot, where the trains stand. */
function platformWall(c0: number, c1: number, floor: number, seed: number) {
  const x0 = c0 * TILE;
  const x1 = (c1 + 1) * TILE;
  if (!seen(x0 - 8, x1 + 8)) return;
  const top = floor - 84;
  tiles(x0, x1, top, floor - 6, floor - 52);
  // The station's name in the band, once a screen and a half, in white (it was every 180 pixels: order 48 quietened the signs).
  for (let x = x0 + 40; x + 60 < x1; x += 360) stationName(x, floor - 51);
  // Posters in steel frames, half as many, their colours an old enamel's.
  for (let x = x0 + 110; x + 30 < x1; x += 320) {
    const k = (Math.floor(x / 160) + seed) % 3;
    R(x - 1, floor - 41, 30, 22, METRO.steelDark);
    R(x, floor - 40, 28, 20, METRO.poster);
    R(x + 3, floor - 37, 10 + k * 4, 8, quiet([TILE_RED, PAINT.tbane, PLANT_GREEN][k]));
    R(x + 3, floor - 26, 20, 2, quiet(INK));
    R(x + 3, floor - 23, 14, 1, quiet(INK));
  }
  // The T roundel once a screen and a half (it was every 120 pixels, three to a screen).
  for (let x = x0 + 30; x < x1; x += 360) roundel(x, floor - 70, 6);
  // The track, seen past the platform's edge: a dark gap with a rail in it.
  R(x0, floor - 6, x1 - x0, 6, METRO.bed);
  R(x0, floor - 3, x1 - x0, 1, METRO.rail);
  // The ceiling slab's lamps, where it has one, and the cable tray along under it on its brackets.
  const ceiling = ceilingAt(c0);
  if (ceiling > 0) {
    for (let x = x0 + 8; x < x1 - 14; x += 48) tube(x, ceiling + 2, 14);
    R(x0, ceiling + 9, x1 - x0, 2, METRO.steelDark);
    R(x0, ceiling + 8, x1 - x0, 1, TILE_RED);
    R(x0, ceiling + 7, x1 - x0, 1, mix(METRO.steelDark, INK, 0.3));
    for (let x = x0 + 4; x < x1; x += 32) R(x, ceiling, 1, 11, METRO.steelDark);
  }
}

/** The letters of the station's name, three or four pixels wide and five high. */
const GLYPHS: Record<string, string[]> = {
  S: ["###", "#..", "###", "..#", "###"],
  T: ["###", ".#.", ".#.", ".#.", ".#."],
  O: ["###", "#.#", "#.#", "#.#", "###"],
  R: ["##.", "#.#", "##.", "#.#", "#.#"],
  I: ["#", "#", "#", "#", "#"],
  N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
  G: ["###", "#..", "#.#", "#.#", "###"],
  E: ["###", "#..", "##.", "#..", "###"]
};
/** STORTINGET, in white on the blue band, as on every platform's wall. */
function stationName(x: number, y: number) {
  let at = x;
  for (const ch of "STORTINGET") {
    const g = GLYPHS[ch];
    g.forEach((row, ry) => [...row].forEach((on, rx) => on === "#" && R(at + rx, y + ry, 1, 1, WHITE)));
    at += g[0].length + 1;
  }
}
const PLANT_GREEN = PALETTE.grassDark;

/**
 * Stortinget's own reds (order 34; ADR 0044 amended, Lars: "Scenery in the kit's red: move it off the red too"). The kit's red
 * (his hat's) was 6.1 from the warning red, which is what hurts. The station's tile is a brick red-orange (the stripe along the
 * walls, the posters' blocks, the kiosk's sign); the kiosk and the ticket machines a deeper red-brown with a lit top; the signs
 * past the end (no entry, the buffer stop, the cabinet's lamp) the trains' shade of red. Each 10 or more off the warning red and
 * every role (`render/warning.test.ts`, `render/palette.test.ts`).
 */
const TILE_RED = "#9c3a30";
const KIOSK_RED = "#8a3329";
const KIOSK_LIT = "#aa4a3a";

/** The kiosk on platform 1: red, its shutter half down, magazines in the window; its door is Quintle's, padlocked until it is out. */
function kiosk(v: View) {
  const x = 67 * TILE;
  const d0 = v.doors.get("quintle");
  if (!seen(x - 4, x + 5 * TILE + 4) && !(d0 && seen(d0.x - 4, d0.x + d0.w + 4))) return;
  const g = P * TILE;
  const top = 16 * TILE + 4;
  R(x, top, 5 * TILE, g - top, KIOSK_RED);
  R(x, top, 5 * TILE, 2, KIOSK_LIT);
  // The window: magazines in rows, a fridge's glow.
  R(x + 4, top + 6, 30, 16, METRO.board);
  for (let k = 0; k < 7; k++) R(x + 6 + k * 4, top + 8 + (k % 2) * 7, 3, 6, [METRO.poster, PAINT.tbane, LAMP, WHITE, KIOSK_LIT, PLANT_GREEN, METRO.poster][k]);
  light(x + 4, top + 6, 30, 16, "soft");
  // The shutter, half down.
  R(x + 2, top + 3, 34, 4, METRO.steel);
  for (let k = 0; k < 4; k += 2) R(x + 2, top + 3 + k, 34, 1, METRO.steelDark);
  R(x + 38, top + 8, 12, 14, METRO.poster);
  R(x + 40, top + 10, 8, 3, TILE_RED);
  const d = v.doors.get("quintle");
  if (d) {
    R(d.x - 2, d.bottom - d.h - 2, d.w + 4, d.h + 2, KIOSK_LIT);
    panelDoor(d, PAINT.shopDoor, PAINT.shopDoorPanel);
  }
}

/** Seven-segment-ish digits, 3 x 5, for the boards. */
const DIGITS = ["111101101101111", "010110010010111", "111001111100111", "111001111001111", "101101111001001", "111100111001111", "111100111101111", "111001001001001", "111101111101111", "111101111001111"];
function digit(x: number, y: number, n: number, c: string) {
  const bits = DIGITS[n];
  for (let i = 0; i < 15; i++) if (bits[i] === "1") R(x + (i % 3), y + Math.floor(i / 3), 1, 1, c);
}

/** A departure board hanging from the ceiling: the line, its end (as a row of amber dashes), and the seconds to the next train; "the doors are closing" as it stands. */
function board(c: number, y: number, until: number, line: number, t: number) {
  const x = c * TILE;
  const top = ceilingAt(c);
  for (const hx of [x + 8, x + 52]) R(hx, top, 1, y - top, METAL.wire);
  R(x, y, 4 * TILE, 18, METRO.board);
  R(x, y, 4 * TILE, 1, METRO.steelDark);
  // The line's number in its roundel colour.
  R(x + 3, y + 3, 7, 7, PAINT.tbane);
  digit(x + 5, y + 4, line, WHITE);
  for (let k = 0; k < 9; k++) R(x + 13 + k * 3, y + 5, 2, 3, (k * 7 + line) % 5 === 0 ? METRO.ledDim : METRO.led);
  const s = Math.ceil(until / 60);
  if (until > 0) {
    if (s >= 10) digit(x + 48, y + 4, Math.floor(s / 10) % 10, METRO.led);
    digit(x + 52, y + 4, s % 10, METRO.led);
    R(x + 57, y + 7, 2, 2, METRO.led);
  } else if (view.reduced || Math.floor(t / 15) % 2 === 0) for (let k = 0; k < 4; k++) R(x + 44 + k * 4, y + 4, 3, 5, METRO.led);
  // The second row: a dim scroll of what is said on every platform (still, with reduced motion: order 30).
  for (let k = 0; k < 18; k++) R(x + 3 + k * 3, y + 12, 2, 2, (k + (view.reduced ? 0 : Math.floor(t / 8))) % 6 === 0 ? METRO.led : METRO.ledDim);
  light(x + 2, y + 2, 4 * TILE - 4, 14, "soft");
}

// --- The loudspeakers (order 152) ---------------------------------------------------------------------------------------------------------
// Two grey horns back to back on a bracket: on the first platform and over the track after it, and wherever the raven can say what he thinks of it. Nobody has heard them say anything, till somebody calls a name
// on the platform and what is in them answers. The word is his, as his name is on the board over it: in his colours, with his heart for a point.
const SPEAKERS = [{ x: 1446, y: 195, from: 190 }, { x: 1644, y: 178, from: 160 }, { x: 1836, y: 178, from: 160 }, { x: 2262, y: 195, from: 190 }, { x: 2542, y: 178, from: 162 }, { x: 2760, y: 178, from: 162 }, { x: 3866, y: 178, from: 162 }, { x: 4286, y: 178, from: 162 }] as const;
const HORNS = frame("two loudspeakers", { s: METRO.steelDark, S: METRO.steel, l: METRO.trainShade, d: METRO.concreteDark, k: METRO.vault }, [
  [
    "Sl...........lS",
    "SkSs...d...sSkS",
    "SkkSss.d.ssSkkS",
    "SkkkSssdssSkkkS",
    "SkkkssdddssskkS",
    "SkkSss.d.ssSkkS",
    "Ssss...d...sssS",
    "ss...........ss"
  ]
]);
/** «Æpir!», as his letters are: runs of light, x, y, how long, and which of its two syllables. */
export const WRONG = "Æpir!";
const LETTER: Record<string, readonly string[]> = {
  Æ: ["..#######", ".###.##..", ".##..##..", "##...####", "########.", "##...##..", "##...####"],
  p: [".....", ".....", "####.", "##.##", "##.##", "####.", "##...", "##..."],
  i: ["#.#", "###", ".#.", "...", ".##", ".##", ".##"],
  r: ["....", "....", "#.##", "###.", "##..", "##..", "##.."],
  "!": ["##", "##", "##", "##", "..", "##", "##"]
};
const ANSWER: { x: number; y: number; n: number; part: number }[] = [];
let answerW = 0;
for (const [k, ch] of [...WRONG].entries()) {
  LETTER[ch].forEach((row, y) => {
    for (let i = 0; i < row.length; i++) if (row[i] === "#") {
      let n = 1;
      while (row[i + n] === "#") n++;
      ANSWER.push({ x: answerW + i, y, n, part: k ? 1 : 0 });
      i += n;
    }
  });
  answerW += LETTER[ch][0].length + 1;
}
/** When it was last heard. */
const heard = { at: -1e9 };
/** Its sound has the shape of a voice in a bad loudspeaker: a click, a long low first syllable that slides, a short high second, and the horn's own ring after it. */
const wrong: NonNullable<NonNullable<Ravens["wrong"]>["hears"]> = (t, him, held) => {
  // While they talk the level's clock stands, and the word with it, whole and still.
  heard.at = held ? t - 41 : t;
  // The nearest whose word can be read in the picture: that is the one the raven turns to.
  const read = SPEAKERS.filter((s) => seen(s.x - 13 - answerW, s.x - 13 - answerW) && seen(s.x, s.x));
  const near = (read.length ? read : SPEAKERS).reduce((a, b) => (Math.abs(b.x - him) < Math.abs(a.x - him) ? b : a));
  return {
    x: near.x,
    parts: [
      ["n", 2600, 1800, 0.03, 0.05],
      ["t", "square", 196, 174, 0.27, 0.045, 0.04], ["t", "sawtooth", 590, 505, 0.25, 0.026, 0.05], ["n", 1500, 1150, 0.25, 0.022, 0.05],
      ["n", 3200, 900, 0.03, 0.05, 0.34],
      ["t", "square", 262, 330, 0.24, 0.045, 0.37], ["t", "sawtooth", 1050, 1290, 0.22, 0.02, 0.38], ["n", 2300, 2700, 0.22, 0.018, 0.38],
      ["t", "sine", 1980, 1930, 0.4, 0.008, 0.62]
    ]
  };
};
/** The word by each of them that is in the picture: it comes a syllable at a time, as it is heard, shakes a little as the horn does, and goes out as his lamps do. */
function speakers(t: number) {
  const age = t - heard.at;
  for (const s of SPEAKERS) {
    if (!seen(s.x - 60, s.x + 12)) continue;
    R(s.x, s.from, 1, s.y - s.from, METRO.steelDark);
    stampAt(HORNS, s.x - 7, s.y - 1);
    if (age < 0 || age > 78 || (age > 66 && age % 6 > 2 && !view.reduced)) continue;
    const jar = view.reduced || age > 40 ? 0 : (Math.floor(age / 3) % 2);
    const [x, y] = [s.x - 13 - answerW, s.y - 2 - jar];
    const now = ANSWER.filter((c) => age >= (c.part ? 21 : 2));
    for (const c of now) (R(x + c.x - 1, y + c.y, c.n + 2, 1, ENEMY.plumDark), R(x + c.x, y + c.y - 1, c.n, 3, ENEMY.plumDark));
    for (const c of now) R(x + c.x, y + c.y, c.n, 1, c.y < 3 ? ENEMY.pale : ENEMY.hotPink);
    // From the horn's mouth.
    for (let k = 0; k < 3; k++) if (age > 2 + k * 5 && age < 44) R(s.x - 10, y + 1 + k * 3, 2, 1, ENEMY.hotPink);
    light(x, y, answerW, 8, "soft");
  }
}

/** A tunnel's wall: blasted rock in courses, a cable tray, a small lamp every few metres. */
function tunnelWall(c0: number, c1: number) {
  if (!seen(c0 * TILE - 4, (c1 + 1) * TILE + 32)) return;
  const top = ceilingAt(c0);
  // Only the courses on the screen: their blocks stand where they always stand, wherever the drawing starts.
  const [a, b] = onCanvas(c0 * TILE, (c1 + 1) * TILE);
  rockCourses(R, a, b, top, P * TILE, [METRO.rock, METRO.rockLight, mix(METRO.rock, METRO.vault, 0.4)], METRO.vault, 11);
  for (let x = stepFrom(c0 * TILE, 6, a - 4); x < b; x += 6) R(x, top + 10, 4, 1, METRO.concreteDark);
  for (let x = c0 * TILE + 20; x < (c1 + 1) * TILE; x += 64) {
    R(x, top + 4, 3, 3, LAMP);
    light(x - 1, top + 3, 5, 5, "soft");
  }
}

/**
 * The cavern where the lines cross: open to the vault (the far layers show through it), great lamps
 * on wires, the express's track on a concrete shelf, the slot where the local goes down to the depot.
 */
function cavern() {
  const x0 = 176 * TILE;
  const x1 = 228 * TILE;
  if (!seen(x0 - 8, Math.max(x1, DIP + 14 * TILE, DIP + 84) + 8)) return;
  const top = 8 * TILE;
  // The express's tunnel mouth high in the wall, and its track down to the shelf.
  R(x0 - 2, 128, 26, 40, METRO.concreteDark);
  R(x0, 132, 22, 36, METRO.vault);
  const [a, b] = onCanvas(x0, x1);
  for (let x = a; x < b; x++) {
    const y = rampHeight([{ points: [[168 * TILE, 136], [180 * TILE, HIGH], [x1 + 400, HIGH]] }], x) ?? HIGH;
    const bed = Math.round(y) + 34;
    R(x, bed, 1, 5, METRO.concrete);
    R(x, bed, 1, 1, METRO.rail);
    R(x, bed + 5, 1, 1, METRO.concreteDark);
  }
  for (let x = 184 * TILE; x < x1; x += 64) {
    R(x, HIGH + 39, 6, P * TILE - HIGH - 39, METRO.concrete);
    R(x, HIGH + 39, 1, P * TILE - HIGH - 39, METRO.concreteDark);
  }
  // Big lamps hung from the vault.
  for (let x = x0 + 40; x < x1; x += 112) {
    R(x, top, 1, 18, METAL.wire);
    R(x - 6, top + 18, 13, 3, METRO.concreteDark);
    R(x - 4, top + 21, 9, 2, mix(LAMP, WHITE, 0.4));
    light(x - 4, top + 21, 9, 2, "lamp");
  }
  // The slot down to the depot, where the local goes.
  const [d0, d1] = onCanvas(DIP, DIP + 14 * TILE);
  for (let x = d0; x < d1; x++) {
    const k = (x - DIP) / (14 * TILE);
    R(x, P * TILE - 2, 1, 4 + Math.round(k * 10), METRO.vault);
  }
  // A sign on a post over it.
  R(DIP + 60, P * TILE - 44, 1, 44, METAL.wire);
  R(DIP + 40, P * TILE - 56, 44, 12, METRO.board);
  for (let k = 0; k < 9; k++) R(DIP + 44 + k * 4, P * TILE - 52, 3, 4, METRO.led);
}

const MAST = { x: 4364, y: U * TILE - 42 };
/** The gate past the end of platform 3, the cable drums under the service walkway, and the signal cabinet with its lamps, under the rune. */
function pastTheEnd(v: View) {
  if (!seen(237 * TILE - 8, 270 * TILE + 8)) return;
  const g = U * TILE;
  for (const x of [247 * TILE + 6, 249 * TILE + 10]) {
    wdisc(x + 8, g - 9, 9, P_WOOD);
    wdisc(x + 8, g - 9, 6, METRO.board);
    wdisc(x + 8, g - 9, 2, P_WOOD);
  }
  for (const x of [247 * TILE + 2, 251 * TILE + 12]) R(x, (U - 2) * TILE + 4, 2, 2 * TILE - 4, METRO.steelDark);
  // A no-entry sign on the gate's post.
  wdisc(237 * TILE + 8, g - 30, 6, TRAIN_STRIPE);
  R(237 * TILE + 3, g - 31, 11, 3, WHITE);
  R(237 * TILE + 7, g - 24, 2, 8, METRO.steelDark);
  // The cabinet's lamps blink green and red.
  const on = view.reduced || Math.floor(v.t / 30) % 2 === 0;
  R(269 * TILE + 6, (U - 3) * TILE + 6, 3, 3, on ? PLANT_GREEN : METRO.board);
  R(269 * TILE + 12, (U - 3) * TILE + 6, 3, 3, on ? METRO.board : TRAIN_STRIPE);
  // A signal by the rune (order 152), its hood broad enough for a bird.
  R(MAST.x + 1, MAST.y + 12, 3, g - MAST.y - 12, METRO.steelDark);
  R(MAST.x + 1, MAST.y + 12, 1, g - MAST.y - 12, METRO.steel);
  R(MAST.x - 2, MAST.y, 9, 13, METRO.board);
  R(MAST.x - 3, MAST.y, 11, 1, METRO.steel);
  R(MAST.x + 1, MAST.y + 3, 3, 3, on ? METRO.board : TRAIN_STRIPE);
  R(MAST.x + 1, MAST.y + 8, 3, 3, on ? PLANT_GREEN : METRO.board);
  // The siding's end: a buffer stop, red and white.
  R(263 * TILE - 6, P * TILE - 12, 6, 12, TRAIN_STRIPE);
  R(263 * TILE - 6, P * TILE - 8, 6, 2, WHITE);
}
const P_WOOD = PALETTE.woodDark;
const UNDER = mix(METRO.steelDark, METRO.concrete, 0.5);
const CASING: Grain = { name: "st-casing", kind: "steel", ramp: [METRO.concreteDark, mix(UNDER, METRO.concreteDark, 0.5), UNDER], accent: { rivet: METRO.steel } };

/** The platforms' stone, speckled, lit where it is open; concrete under (order 26, from the textured set). */
const FLOOR: Grain = { name: "st-floor", kind: "blocks", ramp: [METRO.floorDark, mix(METRO.floor, METRO.floorDark, 0.5), METRO.floor, METRO.floorLight], h: 16, w: 32, off: 16, flat: true };
const CONCRETE: Grain = { name: "st-concrete", kind: "concrete", ramp: [mix(METRO.concreteDark, INK, 0.3), METRO.concreteDark, METRO.concrete, mix(METRO.concrete, METRO.floor, 0.4)] };
/** Floors: stone with a speckle; where it meets the track, the yellow line and a dark lip; concrete under. */
function floorTile(c: number, r: number, x: number, y: number, m: TileMap) {
  const open = !m.isSolid(c, r - 1) && !m.isOneWay(c, r - 1);
  if (!open) {
    textured(CONCRETE, c, r, x, y, m, null, edgesAt(m, c, r, null) & ~(EDGE.TOP | EDGE.LEFT | EDGE.RIGHT));
    return;
  }
  textured(FLOOR, c, r, x, y, m, null, EDGE.TOP);
  R(x, y + 12, TILE, 4, METRO.concrete);
  R(x, y + 15, TILE, 1, METRO.concreteDark);
  // The edge to the track: a yellow line a little way in, and the lip.
  const track = (cc: number) => at(cc, r) === "." || at(cc, r) === "v" || at(cc, r) === "-";
  if (track(c + 1)) {
    R(x + TILE - 5, y + 4, 3, 1, METRO.edge);
    R(x + TILE - 1, y, 1, TILE, METRO.concreteDark);
  }
  if (track(c - 1)) {
    R(x + 2, y + 4, 3, 1, METRO.edge);
    R(x, y, 1, TILE, METRO.concreteDark);
  }
  // Along the platforms the yellow line runs at the front, where the trains stand behind (under the edge's two lines, order 146).
  if (r === P || r === U) R(x, y + 4, TILE, 1, mix(METRO.edge, METRO.floor, 0.35));
}

/** The track bed: ballast, sleepers, two running rails and the third rail beside them under its red cover. */
function bedTile(c: number, x: number, y: number, top: boolean, t: number) {
  R(x, y, TILE, TILE, top ? METRO.bed : METRO.vault);
  if (!top) return;
  for (let i = 0; i < TILE; i += 4) R(x + i, y + 9, 3, 2, METRO.sleeper);
  R(x, y + 8, TILE, 1, METRO.rail);
  R(x, y + 12, TILE, 1, METRO.rail);
  R(x, y + 4, TILE, 2, METRO.live);
  R(x, y + 6, TILE, 1, mix(METRO.live, INK, 0.5));
  for (let i = 1; i < TILE; i += 5) R(x + i, y + 13 + (i % 2), 2, 1, METRO.ballast);
  if (!view.reduced && (c * 7 + Math.floor(t / 4)) % 41 === 0) R(x + 6, y + 2, 2, 2, METRO.spark);
}

/** An open crossing's bottom (a floor tile under the trench): the rails and the third rail, live, sparking now and then. */
function trenchFloor(c: number, x: number, y: number, t: number, m: TileMap) {
  textured(CONCRETE, c, P + 1, x, y, m, null, 0);
  R(x, y, TILE, 5, METRO.bed);
  for (let i = 0; i < TILE; i += 4) R(x + i, y + 2, 3, 2, METRO.sleeper);
  R(x, y + 1, TILE, 1, METRO.rail);
  R(x, y - 4, TILE, 3, METRO.live);
  R(x, y - 1, TILE, 1, mix(METRO.live, INK, 0.5));
  for (let i = 0; i < TILE; i += 8) R(x + i + 2, y - 4, 2, 1, INK);
  if (!view.reduced && (c * 5 + Math.floor(t / 3)) % 23 < 2) {
    R(x + 5, y - 7, 1, 3, METRO.spark);
    R(x + 7, y - 9, 1, 3, WHITE);
    R(x + 9, y - 6, 1, 2, METRO.spark);
  }
}

/** Concrete: walls, ceilings, the mass under the escalators; a lamp line along a ceiling's underside. */
/** The bedrock over the halls: Oslo's shale in slanting layers of uneven thickness, offset where a fault runs through it. */
const SHALE = [mix(METRO.concrete, METRO.rock, 0.5), mix(METRO.concrete, METRO.rock, 0.42), mix(METRO.concrete, METRO.rock, 0.6), mix(METRO.concrete, METRO.rock, 0.47)];
const SHALE_LINE = mix(METRO.concreteDark, METRO.rock, 0.5);
/** Where a drill hole from the blasting is left in the rock, as a groove: one now and then, by column. */
const drilled = (c: number) => (c * 7) % 23 === 3;

/** A tile of rock: the layers slant across it, a world-wide pattern, never the same tile twice. */
function shaleTile(c: number, x: number, y: number) {
  kept(`shale ${x} ${y}`, x, y, TILE, TILE, () => shalePixels(c, x, y));
}

function shalePixels(c: number, x: number, y: number) {
  for (let yy = 0; yy < TILE; yy++)
    for (let xx = 0; xx < TILE; xx += 4) {
      const wx = x + xx;
      const fault = Math.floor(wx / 176);
      const u = y + yy + wx * 0.22 + hash(fault, 3) * 9 + 400;
      const layer = Math.floor(u / 9);
      // Some layers are split by a dark parting, most run into the next.
      const edge = u % 9 < 1 && hash(layer, 5) < 0.45;
      R(wx, y + yy, 4, 1, edge ? SHALE_LINE : SHALE[Math.floor(hash(layer, fault + 1) * SHALE.length)]);
    }
  if (drilled(c)) {
    // The half of a blast hole, a groove down the face.
    R(x + 6, y, 1, TILE, mix(SHALE[2], METRO.vault, 0.3));
    R(x + 7, y, 1, TILE, mix(SHALE[1], WHITE, 0.08));
  }
}

function concreteTile(c: number, r: number, x: number, y: number, m: TileMap) {
  // Over the halls and the tunnels, away from their faces, it is the rock itself.
  const face = !m.isSolid(c, r + 1) || !m.isSolid(c - 1, r) || !m.isSolid(c + 1, r) || !m.isSolid(c, r + 2);
  if (!face && r < P) return shaleTile(c, x, y);
  // Formwork, tie holes, a stain, pits: from the textured set (order 26); its underside dark over a hall or a tunnel.
  textured(CONCRETE, c, r, x, y, m, null, edgesAt(m, c, r, null) & ~EDGE.TOP & (at(c, r + 1) === "v" ? ~EDGE.UNDER : ~0));
  // The low beam where the tunnel opens: the warning stripes on its face.
  if ((c === 129 || c === 130) && !m.isSolid(c, r + 1) && at(c, r + 1) !== "v") for (let k = 0; k < TILE; k++) if (((k + (c - 129) * TILE) >> 2) % 2 === 0) R(x + k, y + TILE - 6, 1, 4, METRO.live);
}

/** A ticket gate (order 26): a steel post, lit on its top, rivets in it, with a glass flap. */
const GATE: Grain = { name: "st-gate", kind: "steel", ramp: [METRO.steelDark, mix(METRO.steel, METRO.steelDark, 0.5), METRO.steel], cols: [4, 11] };
function gateTile(c: number, r: number, x: number, y: number, m: TileMap) {
  textured(GATE, c, r, x, y, m, null, EDGE.TOP);
  R(x + 6, y + 3, 4, 3, METRO.board);
  R(x + 7, y + 4, 2, 1, PLANT_GREEN);
  R(x + 12, y + 4, 4, 7, mix(METRO.spark, WHITE, 0.4));
}

/** The signal cabinet (order 26): grey steel plates with their rivets, vents in its door. */
const CABINET: Grain = { name: "st-cabinet", kind: "steel", ramp: [mix(METRO.steelDark, INK, 0.35), mix(METRO.steelDark, INK, 0.2), METRO.steelDark, METRO.steel] };
function cabinetTile(c: number, r: number, x: number, y: number, m: TileMap) {
  textured(CABINET, c, r, x, y, m, null);
  for (let k = 5; k < TILE - 4; k += 3) R(x + 4, y + k, 8, 1, mix(METRO.steelDark, INK, 0.3));
}

/** The signs' red past the end of the platforms (order 33): a shade darker than the line's red, 12.3 off the warning red (`render/warning.test.ts`); it was the trains' stripe until order 52. */
const TRAIN_STRIPE = mix(METRO.trainStripe, INK, 0.18);

// --- The trains (order 52) ----------------------------------------------------------------------------------------------
// A livery of the game's own: a warm grey-white body, a band of dark bottle green round the windows and a stripe and skirt of it
// below, the roof's edge lit; each car's windows framed in the band, lit from inside (it is under the ground), each pane's top a
// shade darker; two pairs of sliding doors a car with their windows and the seam between the leaves; a gangway between the
// cars; bogies with their wheels; a rounded front with its windscreen and a headlamp. Over the front car's door a destination
// board in the green with its name in white: the local goes to the depot (as the sign on platform 2 says), the express on to
// EKEBERG, a station of the game's own line; no line's number, which would be wrong. One piece copied a frame, held to what
// shows of it over the platforms' edges, at the tunnel mouths and down into the slot: it was drawn a column at a time.

/** The body: its shadow, its shade, its face, its light. */
const TRAIN_BODY: Stuff = { name: "train body", ramp: [mix("#dcd8cc", INK, 0.3), mix("#dcd8cc", INK, 0.15), "#dcd8cc", mix("#dcd8cc", WHITE, 0.4)] };
/** The bottle green: the band round its windows, its stripe and its skirt, the board. */
const TRAIN_GREEN: Stuff = { name: "train green", ramp: [mix("#3f5a48", INK, 0.35), "#3f5a48", mix("#3f5a48", WHITE, 0.18)] };
/** Its windows, lit from inside, each pane's top a shade darker. */
const TRAIN_PANE = mix(LAMP, "#3f5a48", 0.25);
/** The board's letters, three wide and five high. */
const BOARD_GLYPHS: Record<string, string[]> = {
  D: ["##.", "#.#", "#.#", "#.#", "##."],
  E: ["###", "#..", "##.", "#..", "###"],
  P: ["##.", "#.#", "##.", "#..", "#.."],
  O: ["###", "#.#", "#.#", "#.#", "###"],
  T: ["###", ".#.", ".#.", ".#.", ".#."],
  K: ["#.#", "##.", "#..", "##.", "#.#"],
  B: ["##.", "#.#", "##.", "#.#", "##."],
  R: ["##.", "#.#", "##.", "#.#", "#.#"],
  G: [".##", "#..", "#.#", "#.#", ".##"]
};

/** A train's side, `CAR` x 36, with its board saying `to`. */
function trainPiece(g: Grid, to: string) {
  const B = (i: number) => tone(TRAIN_BODY, i);
  const Gr = (i: number) => tone(TRAIN_GREEN, i);
  for (let dx = 0; dx < CAR; dx++) {
    const seg = dx % 64;
    const car = seg === 0 || seg === 63;
    const door = (seg >= 14 && seg < 22) || (seg >= 42 && seg < 50);
    for (let r = 0; r < 30; r++) {
      let c: string | null;
      if (car) c = r >= 4 && r < 28 ? (r % 3 === 0 ? INK : METRO.trainBogie) : null;
      else if (r === 0) c = B(1);
      else if (r === 1) c = B(3);
      else if (r >= 26) c = r === 26 ? Gr(2) : r === 29 ? Gr(0) : Gr(1);
      else if (door && r >= 8) {
        // The doors: two leaves framed in the green, the seam between them, a tall window in each lit from inside.
        const leaf = seg < 32 ? seg - 14 : seg - 42;
        if (r === 8 || leaf === 0 || leaf === 7 || leaf === 3) c = Gr(0);
        else if (r >= 10 && r < 19 && (leaf === 1 || leaf === 2 || leaf === 5 || leaf === 6)) c = r === 10 ? TRAIN_PANE : LAMP;
        else c = leaf === 4 || leaf === 1 ? B(3) : B(2);
      } else if (r === 8 || r === 18) c = Gr(1);
      else if (r > 8 && r < 18) {
        // The band of windows: each pane framed in the green, lit, its top row darker.
        const k = (seg - 2) % 7;
        c = k < 2 || seg < 3 || seg > 60 ? Gr(1) : r === 9 ? Gr(0) : r === 10 ? TRAIN_PANE : LAMP;
      } else if (r === 21 || r === 22) c = Gr(1);
      else if (r === 23) c = Gr(0);
      else c = seg === 1 ? B(3) : seg === 62 ? B(1) : B(2);
      dot(g, dx, r, c);
    }
    // The bogies under each car's ends: a frame, two wheels, the axle boxes.
    if (seg >= 2 && seg < 14 || seg >= 50 && seg < 62) {
      const b = seg < 32 ? seg - 2 : seg - 50;
      dot(g, dx, 30, METRO.trainBogie);
      for (const wc of [3, 8]) {
        const d = Math.abs(b - wc);
        if (d <= 2) for (let r = 31; r < 36; r++) if (Math.abs(r - 33) + d <= 3) dot(g, dx, r, Math.abs(r - 33) + d <= 1 ? METRO.trainBogie : INK);
      }
    }
  }
  // The front: rounded at its top, its windscreen with a glint, the headlamp.
  for (let r = 0; r < 3; r++) for (let i = CAR - 3 + r; i < CAR; i++) dot(g, i, r, null);
  for (let r = 4; r < 16; r++) for (let i = CAR - 4; i < CAR - 1; i++) dot(g, i, r, r === 4 ? B(1) : r === 5 && i === CAR - 4 ? B(3) : Gr(0));
  dot(g, CAR - 3, 20, LAMP);
  dot(g, CAR - 2, 20, LAMP);
  dot(g, CAR - 3, 21, TRAIN_PANE);
  // The destination board over the front car's first door, clear of the roof's paint and the dark line under it.
  const letters = [...to];
  const w = letters.reduce((n, ch) => n + BOARD_GLYPHS[ch][0].length + 1, 1);
  const bx = 64 + 30 - Math.floor(w / 2);
  for (let r = 3; r < 10; r++) for (let i = 0; i < w; i++) dot(g, bx + i, r, r === 3 ? Gr(2) : Gr(0));
  let at = bx + 1;
  for (const ch of letters) {
    const gl = BOARD_GLYPHS[ch];
    gl.forEach((row, ry) => [...row].forEach((on, rx) => on === "#" && dot(g, at + rx, 4 + ry, WHITE)));
    at += gl[0].length + 1;
  }
}

/**
 * A train: two cars (see above); the roof is what he stands on. Where a platform runs in front of it, only what shows over the
 * platform's edge is drawn; it comes out of its tunnel mouth, and the local goes down into the slot.
 */
function train(at: { x: number; y: number }, to: string, clip: { x0: number; x1: number }, dipping: boolean, lit: boolean, inside?: (x: number, y: number) => void) {
  const x = Math.round(at.x);
  const y = Math.round(at.y);
  // What shows of it, as rectangles from its roof down to whatever stands in front of it, a run of columns at a time.
  const a = Math.max(x, clip.x0, view.camX - 1);
  const b = Math.min(x + CAR, clip.x1, view.camX + view.w + 1);
  if (b <= a) return;
  const bottomAt = (wx: number) => {
    const c = Math.floor(wx / TILE);
    const floor = "#-".includes(MAP[P][c]) ? P * TILE : MAP[U][c] === "#" ? U * TILE : Infinity;
    return Math.min(y + 36, floor, dipping ? P * TILE : Infinity);
  };
  const g = ctx();
  g.save();
  g.beginPath();
  for (let wx = a; wx < b; ) {
    const bottom = bottomAt(wx);
    let n = 1;
    while (wx + n < b && bottomAt(wx + n) === bottom) n++;
    if (bottom > y) g.rect(wx - view.camX, y - view.camY, n, bottom - y);
    wx += n;
  }
  g.clip();
  prop("train", [TRAIN_BODY, TRAIN_GREEN], to, CAR, 36, x, y, (gr) => trainPiece(gr, to));
  inside?.(x, y);
  g.restore();
  if (lit) light(a, y + 9, b - a, 9, "soft");
}

// Stortinget's own kinds, drawn as frames (order 24; way 3, ADR 0045).

/**
 * The rat out of the pit between the rails, 10 x 13, drawn for the box it keeps (order 25: its rising frame was a blob at
 * real size): rising, stretched out nose first, its forepaws reaching up either side of its head, its hind legs and tail
 * trailing; at the top of its leap Langkaia's rat level in the air; falling, turned over, nose down, its legs kicking.
 */
const RISING_BODY = [
  "....p.....",
  "...pmp....",
  "...emM....",
  "..pmmMp...",
  "p.dmmMM..p",
  "pp.dmmM.pp",
  "...dmmmM..",
  "...dmmmM..",
  "...dmmmm..",
  "...ddmmd..",
  "..p.dd.p..",
  ".pp..p.pp.",
  ".....p....",
  "......p..."
];
/** Its tail streaming behind it as it rises (order 26, section 3d: two pixels were a stub): eight more, curving, as long as its body. */
const RISING_TAIL = ["......p...", ".......p..", ".......p..", "......p...", ".....p....", ".....p....", "....p.....", "....p....."];
const RAT_RISING = frame("track rat, rising", FOE_INK, [RISING_BODY], [RISING_TAIL, 0, 14]);
/**
 * Falling, turned over, nose down: its tail flies out to the side from its rump, not over its head (where he lands on it
 * is its body's top, as the palette test holds).
 */
const FALLING_TAIL = [".pp.......", "...ppp....", "......pp..", "........pp"];
const RAT_FALLING = frame("track rat, falling", FOE_INK, [[...RISING_BODY].reverse()], [FALLING_TAIL, 6, 0]);
const RAT_KICKING = frame(
  "track rat, falling, kicking",
  FOE_INK,
  [
    [
      "......p...",
      ".....p....",
      "pp..p..pp.",
      ".p.dd.p...",
      "...dmmd...",
      "...dmmmm..",
      "...dmmmM..",
      "...dmmmM..",
      "p.dmmM..p.",
      "pp.dmmMMpp",
      "..pmmMp...",
      "...emM....",
      "...pmp....",
      "....p....."
    ]
  ],
  [[".p..pp...", "..pp..pp.", "........p"], 6, 0]
);
/**
 * Its snout poking up over the third rail's cover before it leaps (order 40: three dark stones on the red cover were all its tell,
 * small with motion or without): the top of its rising frame, its nose, its eye and its whiskers, the rest of it still in the pit;
 * sniffing, its nose down a pixel and up again.
 */
const TRACK_RAT_PEEK = { up: frame("track rat, peeking", FOE_INK, [RISING_BODY.slice(0, 6)]), down: frame("track rat, peeking, sniffing", FOE_INK, [RISING_BODY.slice(1, 6)]) };
const TRACK_RAT = { rising: RAT_RISING, top: RAT.move[2], falling: RAT_FALLING, kicking: RAT_KICKING };
function trackRat(e: Enemy, t: number) {
  const l = leap(e, t);
  const floor = (P + 1) * TILE;
  // Its tell: the ballast stirring between the rails, three stones kicked up on and off. With reduced motion (order 39) they are
  // held kicked up, as at one step of their stir (the middle one highest), for the whole of the tell: there from its first step to
  // its last, never blinking.
  // Order 115 (#168): the stones stay up the whole tell, kicked about with motion (they blinked off every other fifth of a second).
  if (l.ripple && view.reduced) plain(() => [-5, 0, 5].forEach((dx) => R(e.x + dx, floor - 2 - (dx === 0 ? 1 : 0), 2, 1, METRO.ballast)));
  else if (l.ripple) plain(() => [-5, 0, 5].forEach((dx) => R(e.x + dx, floor - 2 - ((t + dx) % 2), 2, 1, METRO.ballast)));
  // And (order 40) its snout over the cover, outlined as the rat is, for the whole of the tell: sniffing with motion, held up still
  // with reduced motion. Drawing only: it cannot be touched until it leaps, as before. Since order 115 (#168: the tell was small) its
  // whiskers too, spread over the cover, as its head comes up: six rows (five as it sniffs) where it showed four (three).
  if (l.ripple) {
    const f = view.reduced || Math.floor(t / 5) % 2 ? TRACK_RAT_PEEK.up : TRACK_RAT_PEEK.down;
    drawFoe({ ...e, y: floor - 4 }, f, 10, f === TRACK_RAT_PEEK.up ? 6 : 5, true);
  }
  if (l.up <= 0) return;
  const next = leap(e, t + 1).up;
  const top = Math.abs(next - l.up) <= 1 && Math.abs(leap(e, t + 3).up - leap(e, t - 3).up) <= 2;
  const f = top ? TRACK_RAT.top : next < l.up ? (Math.floor(t / 4) % 2 ? TRACK_RAT.kicking : TRACK_RAT.falling) : TRACK_RAT.rising;
  // Its head at its box's top (where he lands on it); the level rat at the top is the rat's own, 13 wide.
  if (top) drawFoe(e, f, 13, 11, true);
  else drawFoe(e, f, 10, 13, true);
}

/** A luggage trolley rolling by itself, 15 x 15: a plum cage lit along its rails, a suitcase and a bag in it, the handle up behind, two wheels turning by the distance it rolls. */
const TROLLEY_CAGE = [
  "OOO............",
  "Ol.............",
  ".l.............",
  ".lMMMMMMMMMMMMM",
  ".lm..OOOo....md",
  ".lmaaaaaaaaa.md",
  ".lmpplppppplpmd",
  ".lmpplppppplpmd",
  ".lmplllllllllmd",
  ".lmpplppppplpmd",
  ".ldddddddddddd.",
  "..d.........d.."
];
const TROLLEY_WHEEL = [["mMm", "mlm", ".m."], ["mmM", "mlm", ".m."], ["mmm", "mlM", ".m."], ["mmm", "Mlm", ".m."]];
/** Its glam (order 27): a neon strip glowing under its cage between its wheels, and a neon grip on its handle. */
const trolleyFrame = (name: string, k: number, dy = 0) =>
  frame(name, FOE_INK, [TROLLEY_CAGE.slice(0, 3), 0, 0], [TROLLEY_CAGE.slice(3), 0, 3 + dy], [TROLLEY_WHEEL[k], 2, 12], [TROLLEY_WHEEL[k], 10, 12], mark(["NNNNN"], 5, 12), mark(["nnN"], 0, 0));
const TROLLEY: Looks = {
  w: 15,
  h: 15,
  // Still, it rocks a little on its wheels.
  idle: [trolleyFrame("trolley, still", 0), trolleyFrame("trolley, rocking on its wheels", 1)],
  move: [0, 1, 2, 3].map((k) => trolleyFrame(`trolley, rolling ${k + 1}`, k))
};

/**
 * An umbrella blown along the platform, 15 x 12: its canopy up and spinning (its panels lit and shaded in turn, coming
 * round by the distance it is blown), then inside out with its ribs up like spikes. It hurts from above.
 */
const canopy = (phase: number) =>
  Array.from({ length: 5 }, (_, r) =>
    Array.from({ length: 15 }, (_, c) => {
      const half = Math.round(7.5 * Math.sqrt(Math.max(0, 1 - ((4.6 - r) / 5) ** 2)));
      if (Math.abs(c + 0.5 - 7.5) > half) return ".";
      if (r === 0) return c === 7 ? "a" : "C";
      const panel = Math.floor((c + phase) / 4) % 2;
      const side = c < 5 ? 0 : c < 10 ? 1 : 2;
      return panel ? ["C", "c", "c"][side] : ["c", "k", "k"][side];
    }).join("")
  );
const UMBRELLA_HANDLE = ["a...a..O..a...a", ".......O.......", ".......O.......", ".......O.......", ".......O.......", "......OOO......", "......O........"];
const UMBRELLA_OUT = [
  ".a...a...a...a.",
  ".a...a...a...a.",
  ".a...a...a...a.",
  ".a...a...a...a.",
  ".CcccckkkkkkkC.",
  ".CCccckkkkkkCk.",
  "..CcccckkkkkC..",
  "...cccckkkkk...",
  ".......O.......",
  ".......O.......",
  ".......OOOO...."
];
const umbrellaLooks = (ink: Record<string, string>): Looks => {
  const all = { ...FOE_INK, ...ink };
  // Its glam (order 27): a lightning bolt across its canopy, spinning with it.
  const up = (k: number) => frame(`umbrella, spinning ${k + 1}`, all, [canopy(k * 2), 0, 0], [UMBRELLA_HANDLE, 0, 5], mark(["...N", "NNN.", ".n.."], 4 + k * 3, 1));
  const out = (k: number) => frame(`umbrella, inside out${k ? ", flapping" : ""}`, all, [UMBRELLA_OUT, 0, 1 - k], [UMBRELLA_OUT.slice(8), 0, 9]);
  return { w: 15, h: 12, idle: [up(0), up(1)], move: [up(0), up(1), out(0), out(1)] };
};
const UMBRELLA = { plum: umbrellaLooks({ C: ENEMY.plumLight, c: ENEMY.plum, k: ENEMY.plumDark }), pink: umbrellaLooks({ C: ENEMY.pale, c: ENEMY.pink, k: ENEMY.plumLight }) };

/**
 * A pigeon flying through the hall, 17 wide (order 38, redrawn: order 25's was a lens with a beak, its wings two rows over its
 * back). A feral pigeon as they cross the station's hall: a plump body lit along its back, its breast orange, its neck's green
 * sheen, an eye, a fanned tail with its dark band; broad rounded wings with dark bars along the trailing edge and dark tips,
 * beating through four shapes on its own clock (raised tall over its back, level with the tip over its tail, pressed down,
 * half raised and bent at the wrist), its body sinking as they lift. Drawn from two rows over the box it keeps, so every
 * frame's top is within two pixels of the box's top while the raised wing stands tall.
 */
const PIGEON_BODY = [
  "...........MMm...",
  "Mm...MMMMMgGmemal",
  "lmmMMmmmmmoOmm...",
  "ldmmmmmmmooo.....",
  "l..dddmmdd......."
];
const PIGEON_WING: Record<string, readonly string[]> = {
  up: ["...ll............", "..llMM...........", "..ldMMM..........", "...ldmMM.........", "....ddmMMM.......", ".....ddmmMMM....."],
  level: ["", "", "", "....MMMMMMM......", "lldddmmmMMMM.....", ".llddddmmm.......", "...lldddd........", ".....ll.........."],
  down: ["", "", "", "", "", ".......ddmMMM....", "......ddmMMM.....", ".....lddmM.......", "....llddd........", "....lll.........."],
  high: ["", "ll...............", ".lldMM...........", "...ldmMM.........", ".....ddmMMM......"]
};
const PIGEON_LIFT: Record<string, number> = { up: 5, level: 3, down: 2, high: 4 };
const pigeonFrame = (name: string, wing: string, lift = PIGEON_LIFT[wing]) =>
  frame(name, FOE_INK, [PIGEON_BODY, 0, lift], [PIGEON_WING[wing].map((r) => r || "................."), 0, 0], mark(SHADES, 11, lift + 1));
/** What it shows when it has seen him (order 132): the pigeon's four moments, on the wing: its wings beat on, its head goes round after him. */
const HALL_BEAT = ["level", "up", "level", "down", "high"];
const HALL_BODY = [".......", "Mm...MMMMMg..", "lmmMMmmmmmoO.", "ldmmmmmmmooo.", "l..dddmmdd..."];
const HALL_FLUFFED = ["....M.M.M.M..", "Mm.MMMMMMMg..", "lmMMmmmmmmoO.", ".dmmmmmmmoooo", "l.m.dm.md.d.."];
const hallSeen = (head: readonly string[], x: number, y = -1, body: readonly string[] = HALL_BODY): Upper => (k) => {
  const wing = HALL_BEAT[k];
  const lift = k ? PIGEON_LIFT[wing] : 2;
  return [part(body, 0, lift), part(PIGEON_WING[wing]), part(head, x, lift + y), part(["nN"], x < 10 ? x + 4 : x + 1, lift + y, true)];
};
const HALL_AHEAD = [".MMMM", "MMeel", "MMWWlaa", "gMMMMa", ".ggg"];
const HALL_BEHIND = ["...MMMM", "..leeMM", "aalWWMM", ".aMMMMg", "...ggg"];
const PIGEON_FLYING_SEEN: Poses = {
  glow: "m",
  legs: () => [],
  level: hallSeen(HALL_AHEAD, 10),
  up: hallSeen([".MMMaa", "MMeela", "MMWWW", "gMMMM", ".ggg"], 10),
  over: hallSeen([".MaaM", "MelleM", "MWWWWM", "gMMMM", ".ggg"], 10),
  down: hallSeen([".MMMM", "MMMMMM", "MMWWWM", "gMeela", ".gg.aa"], 10),
  under: hallSeen([".MMMM", "MMMMMM", "MWWWWM", "gelleM", ".gaa"], 10),
  back: hallSeen(HALL_BEHIND, 8),
  backUp: hallSeen([".aaMMM", "..aleeMM", "...WWWMM", "...MMMMg", "....ggg"], 7),
  backDown: hallSeen(["...MMMM", "..MMMMMM", "..MWWWMM", "..aleeMg", ".aa.ggg"], 7),
  start: [hallSeen(["MWWWWM", "Melleaa", "MWWWWa", "gMMMM", ".ggg"], 10), hallSeen(HALL_AHEAD, 10)],
  startBack: [hallSeen(["..MWWWWM", ".aaelleM", "..aWWWWM", "...MMMMg", "....ggg"], 7), hallSeen(HALL_BEHIND, 8)],
  flinch: [hallSeen(["M.M.M", "MWWWWa", "Melleaa", "gWWWW", ".ggg"], 10, -1, HALL_FLUFFED), hallSeen(HALL_AHEAD, 10, -1, HALL_FLUFFED)],
  pleased: [hallSeen([".MMMMaa", "MMlMMa", "MlMlM", "gMMMM", ".ggg"], 10), hallSeen([".MMMM", "MMlMM", "MlMlMaa", "gMMMMa", ".ggg"], 10, 0)]
};
const PIGEON_FLYING: Looks = {
  w: 17,
  h: 11,
  seen: PIGEON_FLYING_SEEN,
  idle: [pigeonFrame("pigeon on the wing, gliding", "level", 2), pigeonFrame("pigeon on the wing, gliding, lower", "level")],
  move: [pigeonFrame("pigeon on the wing, wings up", "up"), pigeonFrame("pigeon on the wing, wings level", "level"), pigeonFrame("pigeon on the wing, wings down", "down"), pigeonFrame("pigeon on the wing, wings half up", "high")]
};
seeing({ "pigeon in the hall": PIGEON_FLYING });

/** The flourish: the lamps along platform 3 come on bright one after another, the cabinet's lamps all go green, and the board over the end spells the rune. */
function flourish(age: number) {
  const k = Math.min(1, age / 80);
  for (let i = 0; i < 12; i++) {
    if (i / 12 > k) break;
    const x = (229 + i * 3.6) * TILE;
    R(x, 10 * TILE + 2, 16, 3, WHITE);
    light(x - 8, U * TILE - 3, 32, 3, "pool");
  }
  for (let i = 0; i < 3; i++) R(269 * TILE + 4 + i * 6, (U - 3) * TILE + 6, 3, 3, PLANT_GREEN);
  // A board hung over the end: its lamps spell S.
  const bx = 262 * TILE;
  const by = 11 * TILE;
  R(bx + 10, 10 * TILE, 1, 16, METAL.wire);
  R(bx + 30, 10 * TILE, 1, 16, METAL.wire);
  R(bx, by, 40, 24, METRO.board);
  if (age > 20 || view.reduced) for (const [dx, dy] of [[24, 3], [20, 5], [16, 7], [20, 9], [24, 11], [20, 13], [16, 15], [12, 17]]) R(bx + dx - 2, by + dy + 1, 3, 2, METRO.led);
}

// --- The light (order 126, ADR 0104) ----------------------------------------------------------------------------------------------------
// Under the city it is always night: the dark is the rock's, blue and deep, and every light has its own reach in it. The tubes along a
// platform's ceiling each throw a clean cone down the tiles, every other one worn and weaker, and a pool on the floor; the rock between
// the tunnels' small lamps is black; the cavern has its great lamps' cones, open to the vault. A train is seen by its windows, that run
// over the platform with it, and by its headlamp on the wall and along the rail ahead of it. Far off between the pillars, a red signal.
const COLD = "#0e1430";
const TUBE = "#fff2cf";
const TUNGSTEN = "#ffe9b8";
const SIGNAL = "#ff3030";
const COLDS = [0.14, 0.27, 0.4, 0.53, 0.64].map((a) => rgba(COLD, a));
const TUBES = [0.12, 0.24, 0.36, 0.5].map((a) => rgba(TUBE, a));

/** The walls with lamps over them: from where to where, the lamps' row, the wall's own rows, and one round of the lamps. */
interface Lit7 {
  key: string;
  x0: number;
  x1: number;
  lamp: number;
  top: number;
  floor: number;
  round: number;
  lamps: readonly (readonly [number, number])[];
  half: number;
}
const platformLit = (key: string, c0: number, c1: number, floor: number): Lit7 => ({
  key,
  x0: c0 * TILE,
  x1: (c1 + 1) * TILE,
  lamp: ceilingAt(c0) + 4,
  top: floor - 88,
  floor,
  // Of the tubes every 48 pixels, every other one is worn.
  round: 192,
  lamps: [[15, 1], [63, 0.3], [111, 0.9], [159, 0.16]],
  half: 47
});
const LIT7: readonly Lit7[] = [
  { key: "hall", x0: 0, x1: 34 * TILE, lamp: 14, top: H * TILE - 88, floor: H * TILE, round: 192, lamps: [[49, 1], [145, 0.9]], half: 50 },
  platformLit("first", 60, 100, P * TILE),
  { key: "tunnel", x0: 101 * TILE, x1: 128 * TILE, lamp: ceilingAt(101) + 7, top: ceilingAt(101), floor: P * TILE, round: 128, lamps: [[21, 0.9], [85, 0.55]], half: 34 },
  platformLit("second", 128, 175, P * TILE),
  platformLit("third", 228, COLS - 1, U * TILE)
];
const CAVERN = { x0: 176 * TILE, x1: 228 * TILE, first: 176 * TILE + 40, gap: 112, y: 8 * TILE + 23 };

/** The lamps' light down a wall, and the cold between them. */
function onWall(g: CanvasRenderingContext2D, w: Lit7) {
  if (!seen(w.x0, w.x1)) return;
  const h = w.floor - 6 - w.lamp;
  const c = washed({ key: w.key, round: w.round, lamps: w.lamps, h, wall: w.top - w.lamp, half: w.half, light: TUBES, shade: w.key === "tunnel" ? COLDS : COLDS.slice(0, 4), foot: 30, held: 0 });
  across(g, c, w.x0 - view.camX, w.lamp - view.camY, 1, false, Math.max(0, w.x0 - view.camX), Math.min(view.w, w.x1 - view.camX));
}

/** The shafts' tiles under their sloping row of lamps. */
const LAMPS_OVER = [ESC1, ESC2].flatMap(({ points: [, [x0], [x1]] }) => Array.from({ length: Math.max(0, Math.ceil((x1 + 5 - x0 - 17) / 40)) }, (_, i) => ({ x: x0 + 17 + i * 40, a: i % 2 ? 0.35 : 1 })));
const shaftAt = byColumn((x) => ({ ramp: shaftRamp(34 * TILE + x), lamps: LAMPS_OVER.filter((q) => Math.abs(34 * TILE + x - q.x) < 35) }));
const shaftLight = () =>
  sheet("shaft light", 26 * TILE, SHAFT_BOTTOM - SHAFT_TOP, [...COLDS.slice(0, 4), ...TUBES], (x, y) => {
    const wx = 34 * TILE + x;
    const { ramp, lamps } = shaftAt(x);
    const l = (SHAFT_TOP + y - ramp + 64) / 64;
    if (l < -0.1 || l > 1) return 0;
    let b = 0;
    const reach = 4 + 30 * Math.max(0, l) ** 0.75;
    for (const q of lamps) {
      const u = Math.abs(wx - q.x) / reach;
      if (u < 1) b += q.a * Math.min(1, (1 - u) * 2.4) * (1.05 - 0.5 * l);
    }
    const k = b * 1.2 - 0.34 - 0.5 * (1 - l);
    return k > 0.1 ? 4 + Math.min(4, Math.ceil((k - 0.1) * 5)) : k > -0.02 ? 0 : Math.min(l > 0.6 ? 0 : 4, Math.ceil(-k * 4.6));
  });

/** The rock over the halls, seen as if the hill were cut through: lit from under at the slab's edge, each layer's lip in relief, the dark gathering upward. */
const OVER_H = 250;
const overAt = byColumn((x) => {
  const wx = 60 * TILE + x;
  const run = LIT7.find((w) => wx >= w.x0 && wx < w.x1);
  // The lamps' light turned back up on the slab's edge, a scallop over each.
  let near = 0;
  if (run) for (const [cx, gives] of run.lamps) {
    const d = Math.abs(((wx - run.x0 - cx + run.round * 1.5) % run.round) - run.round / 2);
    near = Math.max(near, gives * (1 - d / 46));
  }
  return { ceiling: ceilingAt(Math.floor(wx / TILE)), near, dip: hash(Math.floor(wx / 176), 3) * 9, sway: (wave(wx / 40, 7) - 0.5) * 26 };
});
const overHead = () =>
  sheet("over head", (COLS - 60) * TILE, OVER_H, [rgba(COLD, 0.18), rgba(COLD, 0.34), rgba(COLD, 0.48), rgba(COLD, 0.6), rgba(COLD, 0.7), rgba(TUBE, 0.1), rgba(TUBE, 0.2), rgba(TUBE, 0.32)], (x, y) => {
    const wx = 60 * TILE + x;
    const { ceiling, near, dip, sway } = overAt(x);
    const up = OVER_H - 1 - y;
    const wy = ceiling - 1 - up;
    if (up < 2) return near > 0.5 ? 8 : near > 0.1 ? 7 : 6;
    if (up < 3 + near * 13) return near > 0.6 && up < 8 ? 7 : 6;
    // The shale's own layers (`shalePixels`): a lip that takes the light from under, the hollow over it dark.
    const u = wy + wx * 0.22 + dip + 400;
    const layer = Math.floor(u / 9);
    const deep = Math.max(0, up - 26 + (hash(layer, 9) - 0.5) * 46 + sway) / 44;
    const k = Math.min(5, Math.ceil(deep));
    if (up > 34 && hash(layer, 5) < 0.45) {
      if (u % 9 >= 8 && up < 150) return Math.max(0, k - 2);
      if (u % 9 < 2) return Math.min(5, k + 1);
    }
    return k;
  });

/** Runs of columns from world x0 to x1 where `of(column)` is the same, as screen columns. */
function stretches(x0: number, x1: number, of: (c: number) => number, draw: (a: number, b: number, v: number) => void) {
  for (let x = x0; x < x1; ) {
    const v = of(Math.floor(x / TILE));
    let e = (Math.floor(x / TILE) + 1) * TILE;
    while (e < x1 && of(Math.floor(e / TILE)) === v) e += TILE;
    draw(Math.max(0, x - view.camX), Math.min(view.w, Math.min(e, x1) - view.camX), v);
    x = e;
  }
}
/** Where a column's mass begins: its floor, or the ground under its live rail. */
const massTop = (c: number) => {
  const r = floorRow(c);
  return (at(c, r) === "v" ? r + 2 : r) * TILE;
};
const massAt = byColumn((x) => H * TILE - shaftRamp(34 * TILE + x) - 11 + (wave(x / 13, 3) - 0.5) * 9);
const shaftMass = () =>
  sheet("shaft mass", 26 * TILE, 330, [rgba(COLD, 0.16), rgba(COLD, 0.3), rgba(COLD, 0.42), rgba(COLD, 0.54)], (x, y) => {
    const d = y + massAt(x);
    return d < 3 ? 0 : d < 20 ? 1 : d < 42 ? 2 : d < 70 ? 3 : 4;
  });

/** Where a floor ends at an open crossing or a drop: at its right (the column after it) or, less than nothing, at its left (its own column). */
const LIPS: readonly number[] = Array.from({ length: COLS - 1 }, (_, i) => i + 1).flatMap((c) => {
  const [a, b] = [massTop(c - 1), massTop(c)];
  return a < b ? [c] : a > b ? [-c] : [];
});
const CABINET_AT = { x0: 269 * TILE, x1: 272 * TILE, y: (U - 3) * TILE };

/** The lamps' pools on the floor under them, the platform's edge bright, and the dark of the mass under it. */
const floorAt = byColumn((x) => [(wave(x / 5, 8) - 0.5) * 0.07, (wave(x / 17, 3) - 0.5) * 10 + (wave(x / 5, 4) - 0.5) * 3]);
const floorLight = (w: Lit7) =>
  sheet(`floor light ${w.key}`, w.round, 96, [rgba(TUBE, 0.34), rgba(TUBE, 0.24), rgba(TUBE, 0.13), rgba(COLD, 0.16), rgba(COLD, 0.3), rgba(COLD, 0.42), rgba(COLD, 0.54)], (x, y) => {
    let b = 0;
    // (No pool reaches further down than 17 rows.)
    if (y < 17) for (const [cx, gives] of w.lamps) {
      const d = Math.abs(((x - cx + w.round * 1.5) % w.round) - w.round / 2);
      b = Math.max(b, (gives > 0.5 ? 1 : 0.6) * (1 - Math.hypot(d / (w.half * 0.95), y / 17)));
    }
    if (b > 0) b += floorAt(x)[0];
    if (b > 0.03) return b > 0.5 ? 1 : b > 0.26 ? 2 : 3;
    const deep = y + floorAt(x)[1];
    return deep < 8 ? 0 : deep < 20 ? 4 : deep < 40 ? 5 : deep < 66 ? 6 : 7;
  });
const cavernFloor: Lit7 = { key: "cavern", x0: CAVERN.x0, x1: CAVERN.x1, lamp: CAVERN.y, top: 0, floor: P * TILE, round: CAVERN.gap, lamps: [[40, 1]], half: 40 };

const patch = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c: string) => ((g.fillStyle = c), g.fillRect(Math.round(x), Math.round(y), w, h));
/** The trains in view: their left edge, their roof's row, and how much of them is out in the light. */
function trainsNow(t: number, draw: (x: number, y: number, a: number) => void) {
  for (const [i, d] of CARRIERS.entries()) {
    if (!carrierShown(d, t)) continue;
    const at = carrierAt(d, t);
    if (!seen(at.x - 20, at.x + CAR + 150)) continue;
    const clip = i < LOCALS.length ? MOUTH.local : MOUTH.cavern;
    if (at.x + CAR < clip || at.x + CAR > MOUTH.far) continue;
    draw(Math.round(at.x), Math.round(at.y), Math.min(1, (at.x + CAR - clip) / 60));
  }
}
const RUN = 132;
/** A train's headlamp down the wall ahead of it. */
const trainBeam = () =>
  sheet("train beam", RUN, 40, stepsOf(TUNGSTEN, 6, 0.6, 0.07), (x, y) => {
    const k = 1 - Math.abs(y - 21 - x * 0.03) / (3 + x * 0.11);
    return k <= 0 ? 0 : Math.ceil(Math.min(1, k * 1.7) * (1 - x / RUN) ** 0.85 * (0.85 + 0.3 * wave(x / 9 + y / 4, 6)) * 6 - 0.3);
  });
const railRun = () => sheet("rail run", RUN + 40, 1, stepsOf(TUNGSTEN, 6, 0.85, 0.12), (x) => Math.ceil((1 - x / (RUN + 40)) * 6));
/** Its row of windows on the platform before it. */
const paneRun = () =>
  sheet("train panes", CAR + 24, 22, stepsOf(TUNGSTEN, 4, 0.5, 0.12), (x, y) => {
    const u = x - 12 + y * 0.35;
    if (u < 3 || u >= CAR - 3 || (u > 62 && u < 67) || u % 9 < 2) return 0;
    return Math.ceil((1 - y / 22) ** 0.75 * 4);
  });

const FALLS: LevelDef["falls"] = {
  day: {
    edges: {
      far: { side: -1, lit: rgba(TUNGSTEN, 0.3), shade: [[rgba(COLD, 0.4), 4]] },
      mid: { side: -1, lit: rgba(TUNGSTEN, 0.42), soft: [rgba(TUNGSTEN, 0.12), 2], shade: [[rgba(COLD, 0.36), 6], [rgba(COLD, 0.3), 3]] },
      between: { side: -1, lit: rgba(TUNGSTEN, 0.34), shade: [[rgba(COLD, 0.34), 3]] }
    },
    him: {
      colour: TUBE,
      shade: COLD,
      side: 1,
      at(_l, x, y) {
        for (const w of [...LIT7, cavernFloor])
          if (x >= w.x0 && x < w.x1 && y > w.lamp && y < w.floor + 8) {
            let b = 0;
            for (const [cx, gives] of w.lamps) b = Math.max(b, gives * (1 - Math.abs(((x - w.x0 - cx + w.round * 1.5) % w.round) - w.round / 2) / (w.half + 6)));
            return b;
          }
        return 0;
      }
    },
    most: {
      air: [[COLD, 0.55], [TUNGSTEN, 0.4], [SIGNAL, 0.5]],
      wall: [[COLD, 0.64], [TUBE, 0.76], [TUNGSTEN, 0.85]],
      ground: [[COLD, 0.7], [TUBE, 0.6], [TUNGSTEN, 0.5]]
    },
    air(l) {
      if (!l.keep?.has(0.12)) {
        const g = l.stage.depth(0.12);
        over(g, rgba(COLD, 0.5));
        for (let i = 0; i < 30; i++) {
          const x = layerX(i * 240 + ((i * 71) % 90), 0.12);
          const y = 120 + ((i * 37) % 140);
          lay(g, glow("deep lamp", 9, stepsOf(TUNGSTEN, 5, 0.34, 0.05), 1, 0.02), x - 8, y - 8);
          patch(g, x, y, 2, 2, mix(TUNGSTEN, COLD, 0.2));
        }
      }
      if (!l.keep?.has(0.2)) {
        const g = l.stage.depth(0.2);
        for (let i = 0; i < 40; i++) {
          // The far platforms' own light in the dark round them.
          const wx = i * 150 + ((i * 37) % 60);
          const x = layerX(wx, 0.2);
          if (x < -150 || x > view.w + 70) continue;
          const y = farRow(floorRow(Math.max(0, Math.min(COLS - 1, Math.floor(wx / TILE)))) * TILE - 44 - ((i * 13) % 3) * 6, 0.2);
          lay(g, glow("far platform", 62, stepsOf(TUNGSTEN, 4, 0.2), 0.5, 0.2), x - 24, y - 24, 1, false);
        }
      }
      // On every fourth pillar a signal, red, and its light on the concrete by it.
      const s = l.stage.depth(0.4);
      if (!l.keep?.has(0.4))
        for (let i = 0; i < 40; i += 4) {
          const x = Math.round(layerX(i * 190 + ((i * 53) % 40), 0.4)) + 12;
          const c = Math.floor((view.camX + x) / TILE);
          if (x < -30 || x > view.w + 30 || (c > 100 && c < 128) || c > 250) continue;
          const y = Math.round(l.tall ? view.h * 0.3 : 44);
          lay(s, glow("signal", 15, stepsOf(SIGNAL, 6, 0.46, 0.04), 1, 0.05), x - 14, y - 14, 1, false);
          patch(s, x - 3, y - 5, 6, 12, "#0a0c18");
          patch(s, x - 1, y - 2, 3, 3, SIGNAL);
        }
    },
    wall(l, g) {
      if (seen(34 * TILE, 60 * TILE)) lay(g, shaftLight(), 34 * TILE - view.camX, SHAFT_TOP - view.camY);
      for (const w of LIT7) onWall(g, w);
      // The cavern's great lamps: cones of dusty light from the vault to the floor.
      for (let x = CAVERN.first; x < CAVERN.x1; x += CAVERN.gap) {
        if (!seen(x - 60, x + 60)) continue;
        const h = P * TILE - CAVERN.y;
        hang(g, under("cavern", 5, 56, h, stepsOf(TUNGSTEN, 7, 0.4, 0.04), 0.72), x - view.camX, CAVERN.y - view.camY, x > CAVERN.x1 - 56 ? 0.45 : 1);
        lay(g, glow("great lamp", 15, stepsOf(TUNGSTEN, 6, 0.44, 0.05), 1, 0.06), x - 15 - view.camX, CAVERN.y - 15 - view.camY, 1, false);
        if (l.lively) flakes(g, l.t * 0.35, Math.round(x) & 63, x - 50 - view.camX, CAVERN.y - view.camY, 100, h, 16, TUBE, (dx, dy) => (Math.abs(dx - 50) < 5 + (dy / h) ** 0.86 * 42 ? 0.75 - (dy / h) * 0.4 : 0));
      }
      // The trains' headlamps down the walls, and along the rail at their foot.
      trainsNow(l.v.t, (x, y, a) => {
        lay(g, trainBeam(), x + CAR - 2 - view.camX, y - 6 - view.camY, a, false);
        if (y === ROOF) lay(g, railRun(), x + CAR - view.camX, P * TILE - 3 - view.camY, a);
      });
      // Under each good lamp the wet rail shines.
      for (const w of LIT7) {
        if (w.key === "hall" || w.key === "tunnel" || !seen(w.x0, w.x1)) continue;
        const c = sheet(`rail ${w.key}`, w.round, 2, stepsOf(TUBE, 4, 0.5, 0.12), (x, y) => {
          let b = 0;
          for (const [cx, gives] of w.lamps) b = Math.max(b, gives * (1 - Math.abs(((x - cx + w.round * 1.5) % w.round) - w.round / 2) / 30));
          return b <= 0 || (y === 1 && rnd(x, 5) > b) ? 0 : Math.ceil(b * 4);
        });
        across(g, c, w.x0 - view.camX, w.floor - 3 - view.camY, 1, false, Math.max(0, w.x0 - view.camX), Math.min(view.w, w.x1 - view.camX));
      }
    },
    ground(l, g) {
      // The rock over the halls, as high as the view goes: a run of columns under one ceiling at a time.
      const [x0, x1] = onCanvas(0, COLS * TILE);
      stretches(x0, x1, ceilingAt, (a, b, ceiling) => {
        const y = ceiling - view.camY;
        if (ceiling <= 0 || y <= 0) return;
        across(g, overHead(), 60 * TILE - view.camX, y - OVER_H, 1, true, a, b);
        if (y > OVER_H) over(g, rgba(COLD, 0.7), 0, y - OVER_H, a, b);
      });
      // The floors and the mass under them. The live rail in a crossing is no floor: the light and the dark begin under it.
      for (const w of [...LIT7, cavernFloor]) {
        if (!seen(w.x0, w.x1)) continue;
        const c = floorLight(w);
        stretches(Math.max(x0, w.x0), Math.min(x1, w.x1), massTop, (a, b, top) => {
          const under = top > P * TILE;
          const y = top + (top === (P + 1) * TILE ? 5 : 0) - view.camY;
          if (y >= view.h) return;
          if (!under) across(g, c, w.x0 - view.camX, y, 1, true, a, b);
          else over(g, rgba(COLD, 0.42), y, Math.min(view.h, y + 66), a, b);
          const deep = y + (under ? 66 : 96);
          if (deep < view.h) over(g, rgba(COLD, 0.54), deep, view.h, a, b);
        });
      }
      // The lips of the platforms and of the crossings, and the cabinet under the rune, take the light on their edges.
      for (const c of LIPS) {
        const [x, y] = [c > 0 ? c * TILE - 1 : -c * TILE, massTop(c > 0 ? c - 1 : -c)];
        if (!seen(x - 8, x + 8)) continue;
        patch(g, (c > 0 ? x - 5 : x) - view.camX, y - view.camY, 6, 4, rgba(TUBE, 0.36));
        for (let k = 0; k < 3; k++) patch(g, x - view.camX, y + 4 + k * 7 - view.camY, 1, 7, rgba(TUBE, 0.5 - k * 0.16));
      }
      // The corner platform 3 begins at has its shade on the cavern's side, or the last great lamp hides it.
      if (seen(228 * TILE - 8, 228 * TILE)) patch(g, 228 * TILE - 7 - view.camX, U * TILE - 3 - view.camY, 7, 18, rgba(COLD, 0.45));
      if (seen(CABINET_AT.x0, CABINET_AT.x1)) {
        const { x0: a, x1: b, y } = CABINET_AT;
        // Its steel, near the tiles in tone, has its own shade on both sides, so its corners stand out from the lit wall.
        for (const [x, w, k] of [[a, 6, 0.5], [a + 6, 4, 0.22], [b - 10, 4, 0.22], [b - 6, 6, 0.5]] as const) patch(g, x - view.camX, y - view.camY, w, 3 * TILE, rgba(COLD, k));
        patch(g, a + 10 - view.camX, y - view.camY, b - a - 20, 1, rgba(TUBE, 0.6));
      }
      // Under the escalators the steel goes down into the dark.
      if (seen(34 * TILE, 60 * TILE)) lay(g, shaftMass(), 34 * TILE - view.camX, H * TILE - view.camY);
      const floors = tops(l.map, "#").filter((s) => s.y !== (P + 1) * TILE);
      // The trains' windows on the platform before them.
      trainsNow(l.v.t, (x, y, a) => {
        if (y === ROOF) onto(g, floors, paneRun(), x - 12 - view.camX, P * TILE + 2 - view.camY, a);
        else if (y === HIGH) onto(g, floors, paneRun(), x - 12 - view.camX, U * TILE + 2 - view.camY, a);
      });
    }
  }
};

export const STORTINGET: LevelDef = {
  id: "stortinget",
  closer: {},
  rune: 7,
  name: "Stortinget",
  landmark: { nb: "T-banestasjonen", en: "The T-bane station" },
  place: { nb: "T-banestasjonen under sentrum", en: "The T-bane station under the centre" },
  sky: "day",
  bed: "tunnel",
  places: [{ kind: "train", x: 1832, y: 288 }, { kind: "train", x: 2826, y: 288 }],
  map: MAP,
  legend: { solid: "#WGZE", oneWay: "=-", water: "v" },
  ramps: [ESC1, ESC2],
  carriers: CARRIERS,
  timed: [],
  cannons: [],
  // Every enemy here keeps the box it had before order 18: growing them cost the sloppy player more than 0.3 hearts a run.
  enemies: keepBoxes(ENEMIES),
  hazards: HAZARDS,
  surfaceAt,
  haze: [0, 0, 0],
  underground: true,
  falls: FALLS,
  flourish: 120,
  // The raven's places (order 152): on the ticket machine, on the flags of the platforms, on a departure board, on the sign over the depot's slot; and last on a signal by the rune.
  // He calls from the first flag, and the loudspeakers answer.
  ravens: {
    perches: [{ x: 150, y: H * TILE - 26 }, { flag: 0, talk: true }, { flag: 1, talk: true }, { x: 2680, y: 12 * TILE, talk: true, reach: 60 }, { x: DIP + 48, y: P * TILE - 56 }, { flag: 3, talk: true }, { x: MAST.x + 2, y: MAST.y }],
    call: 0,
    wrong: { x: SPEAKERS[0].x - 4, y: SPEAKERS[0].y + 16, hears: wrong }
  },
  floor: (x) => {
    const c = Math.max(0, Math.min(COLS - 1, Math.floor(x / TILE)));
    return Math.min(ROWS * TILE, (floorRow(c) + 2) * TILE + 8);
  },
  signs: [
    {
      label: { nb: "Stortinget", en: "Stortinget" },
      quiet: true,
      lines: { nb: ["Alle linjene i byen går gjennom denne stasjonen.", "Rulletrappene går ned. Én av dem går opp."], en: ["Every line in the city runs through this station.", "The escalators go down. One of them goes up."] }
    },
    {
      label: { nb: "Strømførende", en: "Live rail" },
      warns: true,
      lines: { nb: ["Ikke gå i sporet. Den røde skinna er strømførende.", "Tavla sier når neste tog står her."], en: ["Keep out of the track. The red rail is live.", "The board says when the next train stands here."] }
    },
    {
      label: { nb: "Dørene lukkes", en: "Doors closing" },
      lines: { nb: ["Dørene lukkes. Det sier de alltid.", "Toget i nedre spor går i depot. Bytt tak underveis."], en: ["Doors closing. They always say so.", "The lower train goes to the depot. Change roofs on the way."] }
    }
  ],
  doors: [
    { id: "tbane", tile: "t", sign: "T-banen", href: "#kart" },
    { id: "quintle", tile: "k", sign: "Quintle", href: "" }
  ],
  soon: { nb: "Quintle flytter inn når det er ute på Google Play", en: "Quintle moves in once it is out on Google Play" },
  art: {
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`), a farther row at 0.5 (order 103): the station's tiled pillars.
    midground: { kinds: ["pillar"], seed: 57, gap: 90, walls: ["#d8cfb8"], farther: { kinds: ["pillar"], gap: 120 } },
    // The near band along the foot of the view (order 81, `alive/band.ts`): the city's railings, bollards and benches.
    band: { kinds: ["railing", "bollard", "bench", "post"], seed: 28 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): columns and lamps by the Storting.
    between: { kinds: ["column", "lamp", "column"], seed: 78, gap: 70, near: { kinds: ["column"] } },
    // Order 86 (`alive/air.ts`): dust in the lamplight under the city.
    air: { back: "dust", near: "dust", seed: 28, wind: 0.02 },
    far: () => farDark(),
    mid: () => farPlatforms(),
    near: () => nearColumns(),
    back(v) {
      hall(v);
      shaft();
      platformWall(60, 100, P * TILE, 0);
      tunnelWall(101, 127);
      platformWall(128, 175, P * TILE, 1);
      cavern();
      platformWall(228, COLS - 1, U * TILE, 2);
      // The depot's siding, sunk below platform 3: its own tiled wall down to its floor, and a dark mouth where it goes in under the end.
      if (seen(254 * TILE, 264 * TILE)) tiles(254 * TILE, 264 * TILE, U * TILE - 6, P * TILE - 6, null);
      R(254 * TILE, P * TILE - 6, 10 * TILE, 6, METRO.bed);
      // The open crossings, and the one under the grating: dark down to the track.
      for (const [c0, c1] of [[63, 64], [79, 81], [153, 157], [258, 260]] as const) R(c0 * TILE, P * TILE, (c1 - c0 + 1) * TILE, TILE, METRO.vault);
      kiosk(v);
      pastTheEnd(v);
      escalator(ESC1, BELT.down, v.t);
      escalator(ESC2, BELT.up, v.t);
    },
    front(v) {
      speakers(v.t);
      board(74, 14 * TILE + 5, nextLocal(0, v.t), 1, v.t);
      board(167, 12 * TILE, nextLocal(1, v.t), 1, v.t);
      // The walkway's belt, moving against him.
      const tt = view.reduced ? 0 : v.t;
      const [a, b] = onCanvas(WALKWAY.x0, WALKWAY.x1);
      // (Order 146: the platform's edge goes on over it, unbroken, its marks marching in its lower row. The belt was in the dark of the bed behind it.)
      R(a, WALKWAY.y, b - a, 2, PLATFORM_EDGE[0]);
      for (let x = a - (((a - Math.floor(tt * BELT.walkway)) % 6) + 6) % 6; x < b; x += 6) if (x >= a) R(x, WALKWAY.y + 1, 3, 1, METRO.steps);
      R(WALKWAY.x0, WALKWAY.y - 12, WALKWAY.x1 - WALKWAY.x0, 2, METRO.handrail);
      for (const x of [WALKWAY.x0, WALKWAY.x1 - 2]) R(x, WALKWAY.y - 12, 2, 12, METRO.steel);
    },
    edge: PLATFORM_EDGE,
    ground: () => ({ top: METRO.floor, dot: METRO.floorDark, fill: METRO.concrete }),
    tile(t, c, r, x, y, m) {
      if (t === "#") {
        if (r === P + 1 && (m.tileAt(c, r - 1) === "-" || m.tileAt(c, r - 1) === ".")) trenchFloor(c, x, y, VIEW_T.t, m);
        else floorTile(c, r, x, y, m);
        return true;
      }
      if (t === "W") {
        concreteTile(c, r, x, y, m);
        return true;
      }
      // Under an escalator: the machinery's steel casing, panelled, with its rivets (order 26).
      if (t === "E") return textured(CASING, c, r, x, y, m, null, 0);
      if (t === "v") {
        bedTile(c, x, y, m.tileAt(c, r - 1) !== "v", VIEW_T.t);
        return true;
      }
      if (t === "G") {
        gateTile(c, r, x, y, m);
        return true;
      }
      if (t === "Z") {
        cabinetTile(c, r, x, y, m);
        return true;
      }
      if (t === "-") {
        R(x, y, TILE, 3, METRO.steelDark);
        for (let k = 1; k < TILE; k += 3) R(x + k, y + 1, 2, 1, METRO.vault);
        R(x, y, TILE, 1, METRO.steel);
        return true;
      }
      return false;
    },
    ledges: {
      "=": { body: METRO.steelDark, top: METRO.steel, edge: INK, joint: METRO.steps }
    },
    carrier(i, at, v) {
      const d = CARRIERS[i];
      if (!carrierShown(d, v.t)) return;
      const local = i < LOCALS.length;
      const clip = local ? { x0: MOUTH.local, x1: MOUTH.far } : { x0: MOUTH.cavern, x1: MOUTH.far };
      train(at, local ? "DEPOT" : "EKEBERG", clip, local && at.x + CAR > DIP, true, (x, y) => passengers(x, y, v.t, (t) => carrierAt(d, t)));
    },
    enemy(e, v) {
      if (!e.alive) return false;
      if (e.def.look === "trackrat") trackRat(e, v.t);
      else if (e.def.look === "trolley") drawFoe(e, foeFrame(e, v.t, TROLLEY), TROLLEY.w, TROLLEY.h);
      else if (e.def.look === "umbrella") {
        const l = e.def.c % 2 ? UMBRELLA.pink : UMBRELLA.plum;
        drawFoe(e, foeFrame(e, v.t, l), l.w, l.h);
      } else if (e.def.look === "pigeonfly") drawFoe(e, foeFrame(e, v.t, PIGEON_FLYING), PIGEON_FLYING.w, e.h + 2, true);
      else return drawLook(e, v.t);
      return true;
    },
    flourish: (age) => flourish(age),
    // Every train goes to Loki, or so its signs say (order 133, `stortingetHis.ts`).
    dressed: (his) => hisStortinget(his, { floor: P * TILE, upper: U * TILE, band: BAND, names: [[1000, 1360], [2088], [2448], [3688]] })
  }
};

/** The clock for the tiles' sparks, which the tile drawing is not given: kept up by `far`. */
const VIEW_T = { t: 0 };
const farArt = STORTINGET.art.far!;
STORTINGET.art.far = (v) => {
  VIEW_T.t = v.t;
  farArt(v);
};
void carrierAt;
