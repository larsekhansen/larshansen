import { box, column, layerWorldX, lit } from "@larshansen/pixelkit/backdrop";
import { pathSteps, type CarrierDef, type Path, type Travel } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import { byLegs } from "@larshansen/pixelkit/legs";
import { drawDrum } from "@larshansen/pixelkit/launcherart";
import { R, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { CAST, box as pbox, dot, lamp, prop, railing, tone, type Grid, type Stuff } from "../alive/props";
import { ashlar, balustrade, brickwork, capital, columnBase, cornice, gable, hood, pediment, pen, plaster as render, sash, shaft, statue, voussoirs, type Sash } from "../alive/building";
import { BRICK, FACADE, FLAG, GLASS, GROUND, INK, LAND, MASONRY, METAL, PAINT, PALETTE, PARADE, PLANTS, ROOF, SKIN, STONE, SWEATER, WHITE } from "@larshansen/pixelkit/palette";
import { ledge, type LedgeLook } from "@larshansen/pixelkit/props";
import type { Sky } from "@larshansen/pixelkit/oslo";
import { rampHeight, type TileMap } from "@larshansen/pixelkit/tilemap";
import { timedPhase, type TimedLedge } from "@larshansen/pixelkit/timed";
import { keepBoxes, sizeOf, type Enemy, type EnemyDef } from "../game/enemies";
import { climbed, drawGulls } from "../render/backdrop";
/** Birds far off over the city: small, dark, as quiet as the far layer they fly in (scenery, ADR 0039). */
const FAR_BIRD = "#4c5462";
import { tbaneDoor } from "../render/furniture";
import { DRESS, custom, drawProp, hash, tile as textured, type Grain } from "../alive/ground";
import { FOE_INK, drawFoe, foeFrame, foeLooks, mark, type Looks } from "../alive/foes";
import { turnsAs } from "../alive/parts";
import { frame, stamp as copied } from "../alive/frames";
import { HAND_WAVES, crowdFlag, flagFlying, handFlag, liftedFlag, person } from "../alive/things";
import { PIGEON, answers, cheer, cheerAt, clearOf, drawAnswers, flock } from "../alive/answers";
import { across, cast, cover, fields, foot, lay, onlyWater, over, rgba, ripples, road, sheet, stepsOf, sun, sunken, thrown, tops, wash, waters, wave } from "../alive/falling";
import { mapBuilder } from "./build";
import { hisSlottet } from "./slottetHis";
import type { LevelDef, View } from "./types";
import { spedX } from "../alive/depth";
import { stamp } from "@larshansen/pixelkit/kept";
import { crown } from "../alive/crown";
import { ALDER, BIRCH_LEAF } from "../alive/craft";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { inTheGround, skyBand, underBand } from "../alive/upright";

// Level 4, rune S: Slottet. 17 May, Karl Johan, uphill all the way from Egertorget to the palace.
// The children's parade walks up the street with its banners; stand on a banner's crossbar and it
// carries him along over the crowd, over Spikersuppa's pond and over the roadworks. The band's bass
// drum throws him up to the high banner. At the top the King's Guard march back and forth across
// the square, and their hats lift him to the palace's terrace; up the front to the balcony, and rune
// S above it. Pigeons on the ground, gulls in the air, one e-scooter. The breather after the towers.
//
//   #  the street and the ground   U  ground under a slope   P  the palace's stone terrace
//   =  stone cornices and balconies   _  an iron grate, a park lawn's edge   -  the palace's eaves
//   ~  Spikersuppa   d  the bass drum   b  a bench   $  skilling   &  brown cheese   t  T-banen
//
// Sections: Egertorget (teach: the first banners, over plain street), Spikersuppa (practise: over
// the pond), Nationaltheatret and the University (twist: the drum and the high banner over the
// roadworks), Slottsparken and the palace (set piece: the Guard, the front, the balcony).

const COLS = 252;
const ROWS = 30;
const b = mapBuilder(COLS, ROWS);

// The street, as flat stretches; slopes join them.
b.ground(0, 32, 26);
b.ground(41, 74, 25);
b.ground(87, 139, 23);
b.ground(150, 179, 22);
b.ground(196, COLS - 1, 19);
const SLOPES = [b.slope(33, 26, 41, 25, "U"), b.slope(75, 25, 87, 23, "U"), b.slope(140, 23, 150, 22, "U"), b.slope(180, 22, 196, 19, "U")];

// Spikersuppa, two tiles deep.
b.fill(52, 58, 25, 26, "~");
// The roadworks: two digs with no bottom.
const DIG1 = [95, 101] as const;
const DIG2 = [116, 121] as const;
b.fill(DIG1[0], DIG1[1], 23, ROWS - 1, ".");
b.fill(DIG2[0], DIG2[1], 23, ROWS - 1, ".");
// A manhole with its lid off, down to a chamber under the street, out by a grate, which lies over the whole of the ledge down there (order 151): it lay
// to the right of it, under the street's own slab every jump stopped after two pixels, and whoever fell in stayed there (`out.test.ts`).
b.fill(131, 138, 24, 26, ".");
b.put(133, 23, ".");
b.run(134, 137, 23, "_");
b.run(134, 137, 25, "_");
// The Grand Hotel: its balcony, two window cornices and the roof.
b.run(41, 45, 20, "=");
b.run(38, 40, 18, "=");
b.run(42, 44, 16, "=");
b.run(34, 47, 14, "-");
// A lawn a little above the path in Slottsparken, with a bench on it.
b.run(164, 168, 20, ":");
// The palace: its terrace (carried on to the edge of the map, so the street beside it is no slot to
// fall into), two cornices, the balcony, the eaves.
b.fill(212, COLS - 1, 16, 18, "P");
b.run(222, 225, 14, "=");
b.run(234, 237, 14, "=");
b.run(227, 232, 12, "=");
b.run(213, 247, 7, "-");

// Marks: start, doors, signs, flags, benches, drums, the rune and the bracteate.
b.put(2, 25, "t").put(4, 25, "S").put(7, 25, "i");
b.put(47, 24, "f").put(43, 24, "d").put(63, 24, "i").put(70, 24, "b");
b.put(89, 22, "f").put(102, 22, "i").put(104, 22, "f").put(109, 22, "d");
b.put(153, 21, "f").put(166, 19, "b").put(176, 21, "i").put(198, 18, "f");
b.put(229, 10, "r").put(229, 5, "o");
b.put(46, 13, "&");

// Skilling: the line over the first banners, the hotel roof, over the pond, along the slopes, over the
// digs, the chamber under the street, the park, the hill, the palace front and its roof.
const COINS: [number, number][] = [
  [9, 25], [10, 25], [11, 25],
  [19, 21], [21, 21], [23, 21], [25, 21], [27, 21], [29, 21],
  [35, 13], [36, 13], [37, 13], [38, 13], [40, 13], [41, 13], [42, 13], [43, 13],
  [52, 21], [54, 21], [56, 21], [58, 21],
  [65, 24], [66, 24], [67, 24],
  [78, 22], [81, 21], [84, 20],
  [96, 19], [98, 19], [100, 19],
  [114, 16], [117, 16], [120, 16], [123, 16],
  [131, 26], [132, 26], [133, 26], [134, 26], [135, 26],
  [155, 21], [156, 21], [157, 21],
  [164, 19], [168, 19],
  [184, 19], [188, 18], [192, 17],
  [205, 15], [207, 15],
  [223, 13], [224, 13], [235, 13], [236, 13], [228, 11], [231, 11],
  [216, 6], [220, 6], [224, 6], [234, 6], [238, 6], [242, 6]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

/** The street's top at world x: the flat stretches and the slopes between them. */
const PROFILE: [number, number][] = [
  [0, 26],
  [33, 26],
  [41, 25],
  [75, 25],
  [87, 23],
  [140, 23],
  [150, 22],
  [180, 22],
  [196, 19],
  [COLS, 19]
];
export function streetY(x: number): number {
  const c = x / TILE;
  for (let i = 1; i < PROFILE.length; i++) {
    const [c0, r0] = PROFILE[i - 1];
    const [c1, r1] = PROFILE[i];
    if (c <= c1) return (r0 + ((Math.max(c0, c) - c0) / (c1 - c0)) * (r1 - r0)) * TILE;
  }
  return PROFILE[PROFILE.length - 1][1] * TILE;
}
const inPond = (x: number) => x >= 52 * TILE && x < 59 * TILE;
const inDig = (x: number) => (x >= DIG1[0] * TILE && x < (DIG1[1] + 1) * TILE) || (x >= DIG2[0] * TILE && x < (DIG2[1] + 1) * TILE);

// ---------------------------------------------------------------------------------------------
// The parade's banners: each rises out of the crowd, goes up the street at a walk with its bearers,
// and sinks again where they turn off. Riding height is 40 px over the street, inside a jump.

const RIDE = 40;
const BANNER_SPEED = 0.6;
/**
 * (Order 101.) A stretch where a banner marches on at `speed`, from column `from` to column `to`: begun after he is on it and ended
 * before he steps off, so he gets on and off at the parade's walk as before, and crosses the water or the dig in under three seconds.
 * Its length and speed make the steps it saves a whole number (`marchSaves`).
 */
type March = { from: number; to: number; speed: number };
const banner = (c0: number, c1: number, street: number, ride: number, offset: number, wait: number, speed = BANNER_SPEED, march?: March): Path => ({
  kind: "path",
  points: [
    { x: c0 * TILE, y: street + 4 },
    { x: c0 * TILE, y: street - ride },
    ...(march
      ? [
          { x: march.from * TILE, y: street - ride },
          { x: march.to * TILE, y: street - ride }
        ]
      : []),
    { x: c1 * TILE, y: street - ride },
    { x: c1 * TILE, y: street + 4 }
  ],
  w: 2 * TILE,
  speed,
  ...(march ? { own: byLegs([undefined, undefined, march.speed]) } : {}),
  wait,
  offset
});
/** (Order 101.) The steps a banner's march saves on its way across. */
const marchSaves = (m: March, speed: number) => Math.round(((m.to - m.from) * TILE) / speed - ((m.to - m.from) * TILE) / m.speed);
/**
 * Banners on one stretch, spaced evenly round their path. One that marches keeps the round it had (it waits the steps it saves where
 * the bearers turn off), so each rises when it did; `soon` more steps are added to each one's clock (what follows a quickened ride).
 */
function bannerRow(c0: number, c1: number, row: number, ride: number, n: number, wait: number, speed = BANNER_SPEED, march?: March, soon = 0): Path[] {
  const len = ride + 4 + (c1 - c0) * TILE + ride + 4;
  const period = Math.ceil(len / speed) + wait;
  const one = banner(c0, c1, row * TILE, ride, 0, wait, speed, march);
  if (march) one.wait = period - pathSteps(one);
  return Array.from({ length: n }, (_, i) => ({ ...one, offset: Math.round((i * period) / n) + soon }));
}

/** Over plain street at Egertorget: the first ride, where nothing can go wrong. */
const BANNERS_A = bannerRow(17, 31, 26, RIDE, 2, 60);
/**
 * Over Spikersuppa. (Order 101.) Over the pond the banner marches on from column 52 to 58, once he is on it and before he steps off:
 * 96 steps sooner. It ends a tile before the water does, so no rider's middle comes to column 60, where he steps off, while it marches.
 */
const POND_MARCH: March = { from: 52, to: 58, speed: 1.5 };
const BANNERS_B = bannerRow(46, 61, 25, RIDE, 3, 40, BANNER_SPEED, POND_MARCH);
/** (Order 101.) Over the second dig the school's banner marches on from column 111 to 120: 90 steps sooner. */
const DIG_MARCH: March = { from: 111, to: 120, speed: 1.6 };
/** (Order 101.) How many steps sooner he comes to what follows the pond, and what follows the second dig: their phase (ADR 0083). */
export const SOONER = {
  pond: marchSaves(POND_MARCH, BANNER_SPEED),
  dig: marchSaves(POND_MARCH, BANNER_SPEED) + marchSaves(DIG_MARCH, 0.8),
  /** The gull over the dig, met on the march: the phase that meets it as before is 139 on the classic body's route, 119 on the snappy one's; between. */
  overDig: 129
};
/**
 * Over the first dig, the balloon sellers: two bunches, a crate under each, let up into the sky and
 * hauled down again, out of step. Ledges on a beat: there two seconds and a bit, a second of tugging
 * at their strings, gone almost two.
 */
export const BALLOONS: TimedLedge[] = [
  { x: 96 * TILE + 2, y: 23 * TILE - 16, w: 22, on: 120, warn: 50, off: 120, offset: 0 + SOONER.pond },
  { x: 98 * TILE + 8, y: 23 * TILE - 28, w: 22, on: 120, warn: 50, off: 120, offset: -50 + SOONER.pond },
  { x: 100 * TILE + 14, y: 23 * TILE - 16, w: 22, on: 120, warn: 50, off: 120, offset: -100 + SOONER.pond }
];
/** The big banners, on tall poles, over the second dig: only the drum reaches them. The first is Høyenhall skole's. */
const BANNERS_D = bannerRow(106, 123, 23, 86, 2, 30, 0.8, DIG_MARCH, SOONER.pond);
/** The King's Guard: three in step, back and forth across the square; their hats are the ledge. */
export const GUARD: Travel = { kind: "travel", from: { x: 199 * TILE, y: 19 * TILE - 22 }, to: { x: 209 * TILE, y: 19 * TILE - 22 }, w: 3 * TILE, period: 300, offset: SOONER.dig };
export const BANNERS = { A: BANNERS_A, B: BANNERS_B, D: BANNERS_D };
const CARRIERS: CarrierDef[] = [...BANNERS_A, ...BANNERS_B, ...BANNERS_D, GUARD];
const GUARD_INDEX = CARRIERS.length - 1;
const SCHOOL = BANNERS_A.length + BANNERS_B.length;

// ---------------------------------------------------------------------------------------------
// Pigeons on the ground, gulls in the air, and one e-scooter that rides itself.

/**
 * Three of the seven pigeons are 17 May's own (order 47, Lars: "Enemies of the place's own ... yes, draw them"): a balloon
 * seller's cart pushing itself up Karl Johan, drawn as the cart (`drawAs`) in the pigeon's kept box, speed and walk, which the
 * rules and the run files go on naming it by. The first pigeon, the one met on plain street (order 31), stays a pigeon.
 */
export const ENEMIES: EnemyDef[] = [
  { kind: "walker", look: "pigeon", c: 13, r: 25, range: 3 },
  { kind: "walker", look: "pigeon", c: 27, r: 25, range: 2, dir: -1 },
  { kind: "flyer", look: "gull", c: 64, r: 22, range: 2, rise: 8, period: 150, phase: SOONER.pond },
  { kind: "walker", look: "pigeon", drawAs: "balloons", c: 80, r: 23, range: 2, phase: SOONER.pond },
  { kind: "flyer", look: "gull", c: 98, r: 15, range: 2, rise: 6, period: 170, offset: 40, phase: SOONER.pond },
  { kind: "walker", look: "pigeon", drawAs: "balloons", c: 112, r: 22, range: 2, phase: SOONER.pond },
  { kind: "flyer", look: "gull", c: 119, r: 14, range: 3, rise: 8, period: 160, phase: SOONER.overDig },
  { kind: "walker", look: "hotdog", c: 128, r: 22, range: 2, speed: 0.4, w: 18, h: 14, small: true, phase: SOONER.dig },
  { kind: "walker", look: "pigeon", c: 160, r: 21, range: 2, phase: SOONER.dig },
  { kind: "walker", look: "pigeon", drawAs: "balloons", c: 172, r: 21, range: 2, dir: -1, phase: SOONER.dig },
  { kind: "flyer", look: "gull", c: 175, r: 18, range: 3, rise: 8, period: 150, offset: 70, phase: SOONER.dig },
  { kind: "walker", look: "pigeon", c: 188, r: 19, range: 2, phase: SOONER.dig },
  { kind: "flyer", look: "gull", c: 217, r: 13, range: 2, rise: 6, period: 160, phase: SOONER.dig }
];

/**
 * A balloon seller's cart (order 47; redrawn in order 48, where three small balloons of three neons side by side over a cart with
 * a lime tube read as a muddle of red at phone size): 13 x 9, drawn for the pigeon's kept box (10 x 8, `fit`), the higher
 * balloon's top a pixel over it. Two big round balloons, one high over the cart's front and one lower behind it, each lit at its
 * top left with a glint and tied by its knot to a plain little box cart on two small wheels that turn, its handle behind; not side
 * by side, so the two over a bar never make a face. Glammed, the balloons are a hot coral and lime with a spark of the level's
 * neons on each, over a laser-orange cart; its natural self is 17 May's: a red and a blue balloon (the flag's) over a green cart. As
 * it walks the two sway out of step, each at its own height.
 */
const BALLOON_HIGH = [".ppp.", "pappp", "ppppm", ".pmm.", "..l..", "..l.."];
const BALLOON_LOW = [".LLL.", "LaLLL", "LLLLg", ".Lgg.", "..l.."];
const SELLER_CART = ["l..OOOOOOOO..", ".l.oooooooo.."];
const SELLER_WHEELS = [["...lal..lal.."], ["...lla..lla.."], ["...all..all.."]];
/**
 * Where the two balloons stand in each sway: [the high one's x, the low one's x]; the high one's top is the frame's, the low one's two
 * rows down. Both in colours the sheen does not touch (the pink and the lime), so each keeps its own glint at its top left.
 */
const SELLER_SWAY = [[7, 1], [8, 0]] as const;
const balloonCart = (name: string, b: number, w: number) => {
  const [hx, lx] = SELLER_SWAY[b];
  return frame(name, FOE_INK, [BALLOON_HIGH, hx, 0], [BALLOON_LOW, lx, 2], [SELLER_CART, 0, 6], [SELLER_WHEELS[w], 0, 8], mark(["N"], hx + 4, 0), mark(["n"], lx, 2));
};
const BALLOON_CART: Looks = {
  w: 13,
  h: 9,
  fit: true,
  idle: [balloonCart("balloon cart, waiting", 0, 0), balloonCart("balloon cart, its balloons swaying", 1, 0)],
  move: [balloonCart("balloon cart, rolling 1", 0, 2), balloonCart("balloon cart, rolling 2", 1, 0), balloonCart("balloon cart, rolling 3", 0, 1), balloonCart("balloon cart, rolling 4", 1, 0)]
};
foeLooks({ balloons: BALLOON_CART });

// ---------------------------------------------------------------------------------------------
// The art. Daylight colours from the palette; the 17 May sky is pinned.

const P = PALETTE;
const BASE = 26 * TILE;
/** Whether world x0..x1 is on the screen (as the kit's `seen`; kept here so this level's file takes no new import, as order 51 found). */
const seen = (x0: number, x1: number) => x1 > view.camX && x0 < view.camX + view.w;

/** A Norwegian flag hanging from a short pole out from a wall, its top left at (x, y): the game's own, rippling (order 26, section 3b). */
function wallFlag(x: number, y: number, t: number) {
  R(x - 3, y, 4, 1, METAL.flagpole);
  flagFlying(x, y, t, 14);
}

/** A bunch of balloons over a crate (the ledge): tugging at their strings as they are about to go, then up and away out of sight; let down again. */
function balloons(i: number, t: number) {
  const l = BALLOONS[i];
  const phase = timedPhase(t, l);
  // Where its rope is made fast, so the eye knows where it comes back.
  R(l.x + l.w / 2, 23 * TILE - 2, 1, 2, PARADE.pole);
  if (phase === "off") return;
  const tug = phase === "warn" && !view.reduced ? (Math.floor(t / 5) % 2 ? -1 : 0) : 0;
  const y = l.y + tug;
  // The crate he stands on.
  R(l.x, y, l.w, 6, P.wood);
  R(l.x, y, l.w, 1, mix(P.wood, WHITE, 0.3));
  R(l.x, y + 5, l.w, 1, P.woodDark);
  for (let x = l.x + 6; x < l.x + l.w - 2; x += 7) R(x, y + 1, 1, 4, P.woodDark);
  // The strings, and the balloons in the flag's colours (the red the flag's own since order 33: the kit's balloon red is 3.4 from
  // the warning red, which is what hurts; the flag's is 11.9: ADR 0044, `render/warning.test.ts`).
  const colors = [FLAG.red, PARADE.balloonWhite, PARADE.balloonBlue];
  colors.forEach((c, k) => {
    const bx = l.x + 3 + k * 7;
    const top = y - 30 + (k % 2) * 5;
    R(bx + 2, top + 7, 1, y - top - 7, mix(WHITE, INK, 0.3));
    R(bx, top + 1, 6, 5, c);
    R(bx + 1, top, 4, 7, c);
    R(bx + 1, top + 1, 1, 2, WHITE);
  });
}

// The hot-dog cart (order 27, redrawn: Lars, "Hot dog, hich i think must be a hot dog stand, can maybe be given a little
// more detail to see whats inn there"): a pølsebod on wheels, 22 x 14, its top where it always was. A striped awning (pink
// and white, lit along its top) with a scalloped hem on two poles; under it the vendor's head and cap behind the counter, a
// steaming pot, a mustard and a ketchup bottle; on the counter a row of sausages in their buns; on its side panel a sign
// with a sausage on it; a handle behind (two pixels past its box: drawing only) and two wheels whose spokes turn by the
// distance it rolls (four frames, three pixels each). Under the glamour its hem is neon tubes and its vendor wears shades.
const CART_TOP = [
  ".WWppWWppWWppWWppWWpp.",
  "WWppWWppWWppWWppWWppWW",
  "Wp.Wp.Wp.Wp.Wp.Wp.Wp.W",
  ".l.ggg...w.w....a.a.l.",
  ".lggggg.dwwwd...Y.p.l.",
  ".l.aea..dmmmd...Y.p.l.",
  ".l.ppp.ppp.ppp.ppp..l."
];
const CART_BODY = [
  "MOOOOOOOOOOOOOOOOOOMMM",
  "mMaaaaaaamMmmmmmmmmmmd",
  "mMaOppppOamMmmmmmmmmdd",
  "mmaaaaaaammdddddddddmd",
  "dd...ddddddddd...ddd.."
];
const CART_WHEEL = [
  ["dmMd", "mlpm", "dmmd"],
  ["dMmd", "mlmm", "dpmd"],
  ["dmmd", "mlmM", "dmpd"],
  ["dmmd", "plmm", "dmMd"]
];
/** Its handle, behind. */
const CART_HANDLE = ["ll.", "..l"];
/** Its glam (order 27): neon tubes along the awning's hem, shades on the vendor. */
const CART_GLAM = (dy: number) => [mark(["Nn.Nn.Nn.Nn.Nn.Nn.Nn.N"], 0, 2 + dy), mark(["lel"], 3, 5 + dy)];
const cartFrame = (name: string, k: number, dy = 0) =>
  frame(name, FOE_INK, [CART_TOP, 0, dy], [CART_BODY, 0, 7 + dy], [CART_HANDLE, -3, 7], [CART_WHEEL[k], 3, 11], [CART_WHEEL[(k + 2) % 4], 15, 11], ...CART_GLAM(dy));
const CART: Looks = {
  w: 22,
  h: 14,
  idle: [cartFrame("hot-dog cart, waiting", 0), cartFrame("hot-dog cart, its canopy settling", 0, 1)],
  move: [0, 1, 2, 3].map((k) => cartFrame(`hot-dog cart, rolling ${k + 1}`, k))
};

/**
 * A hot-dog cart rolling along the parade by itself. It keeps its old box (order 18: a bigger one broke the route);
 * the picture is wider round it, its top the box's top. 22 x 14.
 */
function hotdogCart(e: Enemy, t: number) {
  if (!e.alive) return;
  // Drawn for the box it keeps already: not squeezed again.
  const at = turnsAs({ ...e, def: { ...e.def, small: false } }, e);
  drawFoe(at, foeFrame(at, t, CART), CART.w, CART.h);
}

// The materials of the palace (order 52), the town houses' dressings and glass among them.
/** The palace's plaster, pale yellow: its shadow, its shade, its face, its light (a light one, as the old drawing's window cornices were). */
const PLASTER: Stuff = { name: "palace plaster", ramp: [mix(FACADE.palace, INK, 0.32), mix(FACADE.palace, INK, 0.16), FACADE.palace, mix(FACADE.palace, WHITE, 0.45)] };
/** Its stone dressings, painted the trim's white: columns, frames, cornices, quoins, the plinth. */
const DRESSING: Stuff = { name: "palace dressing", ramp: [mix(PAINT.trim, INK, 0.38), mix(PAINT.trim, INK, 0.22), mix(PAINT.trim, INK, 0.09), PAINT.trim] };
/** Its windows' glass: dark under the head, the pane, a glint (a lighter grey came near his helmet). */
const PANES: Stuff = { name: "window glass", ramp: [mix(GLASS.farWindow, INK, 0.35), GLASS.farWindow, mix(GLASS.farWindow, WHITE, 0.35)] };
/** Its low roof's slate. */
const PAL_SLATE: Stuff = { name: "palace slate", ramp: [mix(ROOF.slate, INK, 0.4), mix(ROOF.slate, INK, 0.2), ROOF.slate, mix(ROOF.slate, WHITE, 0.1)] };
/** The great door's oak, dark (a lighter oak came near a coin's copper). */
const PAL_OAK: Stuff = { name: "palace oak", ramp: [mix(P.woodDark, INK, 0.45), mix(P.woodDark, INK, 0.22), P.woodDark, mix(P.woodDark, WHITE, 0.1)] };

// --- The town houses on Karl Johan (order 52) --------------------------------------------------------------------------
// Each its own house, as the street's were built in the last century but one: plaster in a muted colour of its own with its
// ramp, lit from the top left; its windows framed, with their sills and shadows, plain or under hoods, small pediments or
// round heads, floor by floor; string courses; its cornice with brackets or dentils under the eaves; its roof of red tiles or
// slate, or a mansard of slate with dormers, and chimneys; shops on the ground floor behind dark fascias with no names on them,
// and on two of them an arched doorway with its double door. No two neighbours are the same house. One piece a house, kept and
// copied while on the screen; its panes lit after dark.

/** A house's plaster: its shadow, its shade, its face and its light. */
const plaster = (name: string, c: string): Stuff => ({ name, ramp: [mix(c, INK, 0.3), mix(c, INK, 0.15), c, mix(c, WHITE, 0.25)] });
const OCHRE_HOUSE = plaster("ochre plaster", mix(PAINT.ochre, FACADE.blocks[4], 0.6));
const GREY_HOUSE = plaster("grey plaster", FACADE.blocks[4]);
const RED_HOUSE = plaster("red plaster", mix(BRICK.kruttverket, FACADE.blocks[4], 0.38));
const BEIGE_HOUSE = plaster("beige plaster", FACADE.blocks[1]);
const PINK_HOUSE = plaster("pink plaster", FACADE.blocks[3]);
const SAGE_HOUSE = plaster("sage plaster", FACADE.blocks[2]);
const BLUE_HOUSE = plaster("blue-grey plaster", FACADE.blocks[0]);
const SAND_HOUSE = plaster("sand plaster", mix(FACADE.blocks[1], PAINT.ochre, 0.25));
/** Red clay tiles. */
const TILES: Stuff = { name: "roof tiles", ramp: [mix(ROOF.red, INK, 0.35), mix(ROOF.red, INK, 0.15), ROOF.red, mix(ROOF.red, WHITE, 0.12)] };
/** Brick, for the chimneys. */
const CHIMNEY_BRICK: Stuff = { name: "chimney brick", ramp: [mix(BRICK.red, INK, 0.3), BRICK.red, mix(BRICK.red, WHITE, 0.15)] };
/** The shops' fascias and the doors, painted a dark green. */
const SHOP_GREEN: Stuff = { name: "shop green", ramp: [mix("#3f5a48", INK, 0.35), "#3f5a48", mix("#3f5a48", WHITE, 0.15)] };
/** The shops' glass, its mullions. */
const SHOP_GLASS: Stuff = { name: "shop glass", ramp: [mix(GLASS.foyer, INK, 0.3), GLASS.foyer, GLASS.foyerMullion] };

interface HouseStyle {
  wall: Stuff;
  /** Its dressings: the trim's white, or its own plaster's light. */
  trim: Stuff;
  roof: "tiles" | "slate" | "mansard";
  windows: "plain" | "hood" | "pediment" | "arch";
  /** Upper floors. */
  floors: number;
  /** A bay (an oriel) over the door, up the middle floors. */
  oriel?: boolean;
  /** An arched doorway, its left at this x from the house's left. */
  door?: number;
  /** Chimneys, their left from the house's left. */
  chimneys: number[];
  /** Brackets under the cornice (or dentils). */
  brackets?: boolean;
}
const HOUSES: { x: number; w: number; base: number; h: number; s: HouseStyle }[] = [
  { x: 0, w: 132, base: 26 * TILE, h: 78, s: { wall: OCHRE_HOUSE, trim: OCHRE_HOUSE, roof: "tiles", windows: "hood", floors: 3, chimneys: [24, 92] } },
  { x: 8 * TILE + 4, w: 148, base: 26 * TILE, h: 92, s: { wall: GREY_HOUSE, trim: DRESSING, roof: "mansard", windows: "pediment", floors: 4, chimneys: [40, 120], brackets: true } },
  { x: 17 * TILE + 8, w: 132, base: 26 * TILE, h: 70, s: { wall: RED_HOUSE, trim: DRESSING, roof: "slate", windows: "arch", floors: 3, door: 18, chimneys: [70] } },
  { x: 25 * TILE + 12, w: 124, base: 26 * TILE, h: 86, s: { wall: BEIGE_HOUSE, trim: BEIGE_HOUSE, roof: "tiles", windows: "plain", floors: 3, oriel: true, chimneys: [14, 100], brackets: true } },
  { x: 62 * TILE, w: 116, base: 25 * TILE, h: 84, s: { wall: PINK_HOUSE, trim: DRESSING, roof: "tiles", windows: "pediment", floors: 3, chimneys: [30, 88] } },
  { x: 69 * TILE + 4, w: 96, base: 25 * TILE, h: 72, s: { wall: SAGE_HOUSE, trim: SAGE_HOUSE, roof: "mansard", windows: "hood", floors: 3, door: 60, chimneys: [16], brackets: true } },
  { x: 99 * TILE, w: 132, base: 23 * TILE, h: 76, s: { wall: BLUE_HOUSE, trim: DRESSING, roof: "slate", windows: "hood", floors: 3, chimneys: [20, 104] } },
  { x: 107 * TILE + 4, w: 112, base: 23 * TILE, h: 88, s: { wall: SAND_HOUSE, trim: SAND_HOUSE, roof: "tiles", windows: "arch", floors: 3, oriel: true, chimneys: [80], brackets: true } }
];
/** How tall a roof stands over the cornice, and the chimneys over it. */
const ROOF_H = { tiles: 10, slate: 8, mansard: 13 } as const;
const STACK = 7;

/** Where a house's windows stand: every column `[x, w]` from its left, as many as fit its width. */
function houseColumns(w: number, oriel: boolean) {
  const n = Math.max(3, Math.round((w - 8) / 15));
  const step = (w - 10) / n;
  const cols: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const x = Math.round(5 + step * i + (step - 7) / 2);
    if (oriel && Math.abs(x + 3 - w / 2) < 14) continue;
    cols.push([x, 7]);
  }
  return cols;
}
/** Its floors' windows: [top, height] from the cornice's foot. */
function houseFloors(h: number, floors: number) {
  const span = h - 22;
  const each = Math.floor(span / floors);
  return Array.from({ length: floors }, (_, k) => [6 + k * each + 3, Math.max(8, each - 8)] as const);
}

/** A town house's front (see above), its roof and chimneys over it: the piece's top is `STACK + ROOF_H` over the house's. */
function houseFront(g: Grid, w: number, h: number, s: HouseStyle) {
  const RH = ROOF_H[s.roof];
  const top = STACK + RH;
  const at = (x: number, y: number, c: string | null) => dot(g, x, y, c);
  const run = (x: number, y: number, rw: number, rh: number, c: string | null) => pbox(g, x, y, rw, rh, c);
  const W = (i: number) => tone(s.wall, i);
  const D = (i: number) => tone(s.trim, i);
  const G = (i: number) => tone(PANES, i);
  const own = s.trim === s.wall;
  // The dressings' tones on its own plaster: its light for what stands out, its shade for what is set in.
  const T = (i: number) => (own ? W(i === 0 ? 0 : i === 1 ? 1 : i === 2 ? 2 : 3) : D(i));

  // The roof.
  for (let r = 0; r < RH; r++) {
    const y = STACK + r;
    const inset = Math.max(0, 3 - r);
    for (let x = inset; x < w - inset; x++) {
      let c: string;
      if (s.roof === "tiles") {
        // Pantiles in courses two rows high, each tile lit along its left and in shade at its right.
        const course = r >> 1;
        const tx = (x + (course % 2) * 2) % 4;
        c = r % 2 === 1 ? tone(TILES, 1) : tx === 0 ? tone(TILES, 3) : tx === 3 ? tone(TILES, 0) : tone(TILES, 2);
        if (r === RH - 1) c = tone(TILES, 0);
      } else {
        // Slate in courses three rows high; a mansard steep from its third row down, its top flat and dark.
        const course = Math.floor(r / 3);
        const sx = (x + (course % 2) * 3) % 6;
        c = s.roof === "mansard" && r < 2 ? tone(PAL_SLATE, 1) : r % 3 === 2 ? tone(PAL_SLATE, 1) : sx === 0 ? tone(PAL_SLATE, 0) : hash(Math.floor((x + (course % 2) * 3) / 6), course, 6, 57) < 0.2 ? tone(PAL_SLATE, 3) : tone(PAL_SLATE, 2);
        if (r === RH - 1) c = tone(PAL_SLATE, 0);
      }
      if (x <= inset) c = s.roof === "tiles" ? tone(TILES, 3) : tone(PAL_SLATE, 3);
      at(x, y, c);
    }
  }
  // A mansard's dormers: little gables of the house's own plaster with their windows.
  if (s.roof === "mansard")
    for (let dx = 12; dx + 9 < w - 8; dx += 26) {
      for (let r = 0; r < 4; r++) for (let i = 3 - r; i <= 5 + r; i++) at(dx + i, STACK + 1 + r, i <= 4 - r ? tone(PAL_SLATE, 3) : tone(PAL_SLATE, 1));
      for (let y = STACK + 5; y < STACK + RH - 1; y++) for (let i = 0; i < 9; i++) at(dx + i, y, i === 0 ? W(3) : i === 8 ? W(0) : i >= 2 && i <= 6 && y > STACK + 5 ? (y === STACK + 6 ? G(0) : i === 2 && y === STACK + 7 ? G(2) : G(1)) : W(2));
    }
  // The chimneys, brick with a cap, standing on the roof.
  for (const cx of s.chimneys) {
    for (let y = 1; y < STACK + 3; y++) for (let i = 0; i < 5; i++) at(cx + i, y, i === 0 ? tone(CHIMNEY_BRICK, 2) : i === 4 ? tone(CHIMNEY_BRICK, 0) : y % 3 === 0 ? tone(CHIMNEY_BRICK, 0) : tone(CHIMNEY_BRICK, 1));
    run(cx - 1, 0, 7, 1, T(3));
    at(cx + 5, 0, T(1));
  }

  // The wall, lit down its left edge, a little render in it; the party wall's shade at its right.
  for (let y = top; y < top + h; y++)
    for (let x = 0; x < w; x++) at(x, y, x === 0 ? W(3) : x === w - 1 ? W(1) : hash(x >> 1, y, 4, 58) < 0.025 ? W(1) : W(2));
  // The cornice under the eaves: the eaves' shadow, a moulding lit along its top, brackets or dentils, its shadow on the wall.
  for (let x = 0; x < w; x++) {
    at(x, top, T(1));
    at(x, top + 1, T(3));
    at(x, top + 2, s.brackets ? (x % 8 < 2 ? T(3) : x % 8 === 2 ? T(0) : W(1)) : x % 3 === 2 ? T(0) : T(2));
    at(x, top + 3, s.brackets ? (x % 8 < 2 ? T(2) : x % 8 === 2 ? W(0) : W(1)) : T(1));
    at(x, top + 4, W(0));
    at(x, top + 5, x % 2 ? W(1) : W(2));
  }

  // A window: its frame lit on the left and over its head, shaded right and under, the glass dark under the head, two casements
  // and a transom, a glint; a round head where the house has them; the sill lit along its top, its shadow.
  const window = (x: number, y: number, ww: number, wh: number) => {
    const arch = s.windows === "arch";
    for (let j = 0; j < wh; j++)
      for (let i = 0; i < ww; i++) {
        if (arch && j === 0 && (i === 0 || i === ww - 1)) continue;
        let c: string;
        if (j === 0 || (arch && j === 1 && (i === 0 || i === ww - 1))) c = i >= ww - 2 ? T(1) : T(3);
        else if (j === wh - 1) c = T(1);
        else if (i === 0) c = T(3);
        else if (i === ww - 1) c = T(1);
        else if (i === Math.floor(ww / 2) || j === (arch ? 4 : 3)) c = T(2);
        else if (j === 1 || (arch && j === 2) || i === ww - 2) c = G(0);
        else if (j === (arch ? 3 : 2) && i === 1) c = G(2);
        else c = G(1);
        at(x + i, y + j, c);
      }
    if (arch) at(x + Math.floor(ww / 2), y - 1, T(3));
    run(x - 1, y + wh, ww + 2, 1, T(3));
    at(x + ww, y + wh, T(1));
    run(x - 1, y + wh + 1, ww + 2, 1, W(0));
  };
  const floors = houseFloors(h, s.floors);
  const cols = houseColumns(w, !!s.oriel);
  floors.forEach(([fy, fh], k) => {
    const y = top + fy;
    for (const [cx, cw] of cols) {
      window(cx, y, cw, fh);
      // The main floor's dressing (the lowest over the shops): a hood or a small pediment over each, as the house has them.
      const main = k === floors.length - 1;
      if (main && s.windows === "hood") {
        run(cx - 1, y - 3, cw + 2, 1, T(3));
        run(cx - 1, y - 2, cw + 2, 1, T(2));
        run(cx, y - 1, cw, 1, W(0));
      } else if (main && s.windows === "pediment") {
        for (let r = 0; r < 3; r++) for (let i = -1 + 2 * r; i <= cw - 2 * r; i++) at(cx + i, y - 2 - r, r === 0 ? T(2) : i <= 2 * r ? T(3) : T(1));
        run(cx, y - 1, cw, 1, W(0));
      }
    }
    // A string course under every floor but the top, lit along its top.
    if (k < floors.length - 1)
      for (let x = 0; x < w; x++) {
        at(x, y + fh + 3, T(3));
        at(x, y + fh + 4, W(1));
      }
  });
  // The oriel: a bay up the middle floors, its glass three lights wide, lit on its left side, its shadow on the wall to its right,
  // a slate cap over it and a corbel under it.
  if (s.oriel) {
    const ox = Math.round(w / 2) - 10;
    const oy = top + floors[0][0] - 3;
    const oh = floors[floors.length - 1][0] + floors[floors.length - 1][1] - floors[0][0] + 6;
    for (let y = oy; y < oy + oh; y++)
      for (let i = 0; i < 20; i++) at(ox + i, y, i < 2 ? T(3) : i > 17 ? T(1) : T(2));
    for (let y = oy; y < oy + oh + 2; y++) at(ox + 20, y, W(0));
    floors.forEach(([fy, fh]) => {
      for (const dx of [3, 8, 13]) {
        for (let j = 0; j < fh - 1; j++) for (let i = 0; i < 4; i++) at(ox + dx + i, top + fy + j, j === 0 || i === 3 ? G(0) : j === 1 && i === 0 ? G(2) : G(1));
      }
    });
    for (let r = 0; r < 4; r++) for (let i = r; i < 22 - r; i++) at(ox - 1 + i, oy - 1 - r, i <= r + 1 ? tone(PAL_SLATE, 3) : tone(PAL_SLATE, 1));
    for (let r = 0; r < 4; r++) for (let i = 2 + r * 2; i < 18 - r * 2; i++) at(ox + i, oy + oh + r, r === 0 ? T(1) : i < 10 ? T(2) : T(1));
  }

  // The ground floor: shops behind a dark fascia with no name on it, their glass and its mullions; a doorway where the house has one.
  const shop = top + h - 16;
  for (let x = 0; x < w; x++) {
    at(x, shop, W(0));
    at(x, shop + 1, tone(SHOP_GREEN, 2));
    at(x, shop + 2, tone(SHOP_GREEN, 1));
    at(x, shop + 3, tone(SHOP_GREEN, 0));
    for (let y = shop + 4; y < shop + 14; y++) {
      const pier = x % 22 < 3;
      at(x, y, pier ? (x % 22 === 0 ? W(3) : x % 22 === 2 ? W(0) : W(2)) : y === shop + 4 ? tone(SHOP_GLASS, 0) : x % 22 === 12 ? tone(SHOP_GLASS, 2) : tone(SHOP_GLASS, 1));
    }
    at(x, shop + 14, W(1));
    at(x, shop + 15, W(0));
  }
  if (s.door !== undefined) {
    const dx = s.door;
    // The doorway's stone round its arch, a keystone, the fanlight, the two leaves of the door in their panels.
    for (let y = shop - 2; y < shop + 16; y++)
      for (let i = 0; i < 14; i++) {
        const ax = i - 6.5;
        const ay = y - (shop + 5);
        const r = Math.sqrt(ax * ax + ay * ay);
        let c: string | null = null;
        if (y < shop + 5 && r > 7.4) continue;
        if (i < 2 || i > 11 || (y < shop + 5 && r > 5.4)) c = i > 11 || (y < shop + 5 && ax > 2) ? T(1) : T(3);
        else if (y < shop + 5) c = i === 6 || i === 7 ? T(2) : y === shop + 4 ? T(2) : G(1);
        else c = i === 6 || i === 7 ? tone(SHOP_GREEN, 0) : (y - shop) % 5 === 0 ? tone(SHOP_GREEN, 0) : i === 2 || i === 8 ? tone(SHOP_GREEN, 2) : tone(SHOP_GREEN, 1);
        at(dx + i, y, c);
      }
    run(dx + 6, shop - 3, 2, 2, T(3));
  }
}

/** A town house on Karl Johan: its piece while on the screen, its panes and shop windows lit after dark, the flag out from its wall. */
function townHouse(i: number, t: number) {
  const { x, w, base, h, s } = HOUSES[i];
  const top = base - h;
  const y0 = top - STACK - ROOF_H[s.roof];
  if (seen(x - 2, x + w + 2)) {
    const stuffs = [s.wall, s.trim, PANES, s.roof === "tiles" ? TILES : PAL_SLATE, CHIMNEY_BRICK, SHOP_GREEN, SHOP_GLASS];
    prop("town house", [...new Set(stuffs)], `${i}`, w, base - y0, x, y0, (g) => houseFront(g, w, h, s));
    for (const [fy, fh] of houseFloors(h, s.floors))
      for (const [cx, cw] of houseColumns(w, !!s.oriel)) {
        light(x + cx + 1, top + fy + 1, 2, fh - 2);
        light(x + cx + 4, top + fy + 1, cw - 5, fh - 2);
      }
    light(x + 3, base - 12, w - 6, 9, "soft");
  }
  wallFlag(x + w - 18, top + 10, t);
}

/** The Grand Hotel: cream, a stone balcony, its corner tower with a green dome. The ledges are the map's. */
// The Grand (order 52), as the town houses beside it are drawn: its cream plaster lit down its left, quoins at its corners,
// windows framed with their glass, glints, sills and shadows, a hood over each of its first floor's, string courses, the
// cornice with its dentils under the roof he walks, consoles under the map's two small balconies, the foyer's glass behind
// its dark frame and the sign over it (lamps, no name); the corner tower with a clock and its dome of weathered copper (the
// copper's own green came within 8 of the paint's teal), brick chimneys on the roof. One piece, copied while on the screen;
// its panes, its foyer and its sign lit after dark. The ledges are the map's, where they were.
const GRAND = { x: 33 * TILE + 8, w: 15 * TILE, base: 25 * TILE, top: 14 * TILE };
const GRAND_ROWS = [15 * TILE + 4, 17 * TILE + 4, 19 * TILE + 4, 21 * TILE + 4];
/** Its windows' left edges (their glass), every 11 pixels as before. */
const GRAND_COLS: number[] = [];
for (let x = GRAND.x + 6; x + 5 <= GRAND.x + GRAND.w - 4; x += 11) GRAND_COLS.push(x);
/** The tower's dome, copper gone green and grey. */
const DOME: Stuff = { name: "weathered copper", ramp: [mix(METAL.copperDark, "#5a5a50", 0.3), mix(METAL.copper, "#8c857a", 0.45), mix(METAL.copperLight, "#a8a195", 0.4)] };
function grandFront(g: Grid) {
  const { x: X, w, base, top } = GRAND;
  const tx = X - 2;
  const x0 = tx;
  const y0 = top - 44;
  const at = (x: number, y: number, c: string | null) => dot(g, x - x0, y - y0, c);
  const run = (x: number, y: number, rw: number, rh: number, c: string | null) => pbox(g, x - x0, y - y0, rw, rh, c);
  const W = (i: number) => tone(PLASTER, i);
  const D = (i: number) => tone(DRESSING, i);
  const G = (i: number) => tone(PANES, i);
  // The chimneys behind the roof's edge.
  for (const cx of [X + 30, X + 120, X + 180]) {
    for (let y = top - 10; y < top; y++) for (let i = 0; i < 7; i++) at(cx + i, y, i === 0 ? tone(CHIMNEY_BRICK, 2) : i === 6 ? tone(CHIMNEY_BRICK, 0) : y % 3 === 0 ? tone(CHIMNEY_BRICK, 0) : tone(CHIMNEY_BRICK, 1));
    run(cx - 1, top - 11, 9, 1, D(3));
    run(cx - 1, top - 10, 9, 1, D(1));
  }
  // The wall.
  for (let y = top; y < base; y++)
    for (let x = X; x < X + w; x++) at(x, y, x === X ? W(3) : x === X + w - 1 ? W(1) : hash(x >> 1, y, 5, 59) < 0.025 ? W(1) : W(2));
  // Its quoins, long and short, at both corners.
  for (const [cx, side] of [[X, 1], [X + w - 1, -1]] as const)
    for (let y = top + 6, k = 0; y < base - 18; y += 6, k++)
      for (let j = 0; j < 5; j++) for (let i = 0; i < (k % 2 ? 3 : 5); i++) at(side > 0 ? cx + i : cx - i, y + j, j === 0 ? D(3) : j === 4 ? D(1) : D(2));
  // The cornice under the roof's edge (the map's ledge lies over its crown): the dentils, its shadow.
  for (let x = X; x < X + w; x++) {
    at(x, top + 5, D(3));
    at(x, top + 6, x % 3 === 2 ? D(0) : D(2));
    at(x, top + 7, D(1));
    at(x, top + 8, W(0));
    at(x, top + 9, x % 2 ? W(1) : W(2));
  }
  // The windows, row by row: framed, the glass dark under its head with a glint, a mullion, the sill and its shadow; a hood over
  // the first floor's; a string course under every row.
  GRAND_ROWS.forEach((wy, k) => {
    for (const gx of GRAND_COLS) {
      for (let j = -1; j <= 9; j++)
        for (let i = -1; i <= 5; i++) {
          let c: string;
          if (j === -1) c = i === 5 ? D(1) : D(3);
          else if (j === 9) c = D(1);
          else if (i === -1) c = D(3);
          else if (i === 5) c = D(1);
          else if (i === 2) c = D(2);
          else if (j === 0 || i === 4) c = G(0);
          else if (j === 1 && i === 0) c = G(2);
          else c = G(1);
          at(gx + i, wy + j, c);
        }
      run(gx - 2, wy + 10, 9, 1, D(3));
      run(gx - 2, wy + 11, 9, 1, W(0));
      if (k === 1) {
        run(gx - 2, wy - 4, 9, 1, D(3));
        run(gx - 2, wy - 3, 9, 1, D(2));
        run(gx - 1, wy - 2, 7, 1, W(0));
      }
    }
    if (k < GRAND_ROWS.length - 1)
      for (let x = X; x < X + w; x++) {
        at(x, wy + 14, D(3));
        at(x, wy + 15, W(1));
      }
  });
  // Consoles under the map's two small balconies (rows 16 and 18).
  for (const [c0, c1, r] of [[42, 44, 16], [38, 40, 18]] as const)
    for (let cx = c0 * TILE + 2; cx < (c1 + 1) * TILE - 2; cx += 12) {
      const y = r * TILE + 5;
      at(cx, y, D(3));
      at(cx + 1, y, D(2));
      at(cx + 2, y, D(1));
      at(cx + 1, y + 1, D(2));
      at(cx + 2, y + 1, W(0));
    }
  // The ground floor: the foyer's glass behind its dark frame, the sign over it in lamps, no name.
  for (let x = X + 3; x < X + w - 3; x++) {
    at(x, base - 15, tone(SHOP_GREEN, 0));
    for (let y = base - 14; y < base - 2; y++) at(x, y, x === X + 3 || x === X + w - 4 ? tone(SHOP_GREEN, 0) : (x - X) % 18 === 0 ? tone(SHOP_GLASS, 2) : y === base - 14 ? tone(SHOP_GLASS, 0) : tone(SHOP_GLASS, 1));
    at(x, base - 2, W(0));
  }
  // (A panel in the wall's own shade since order 146: it was a black bar at a ledge's height, and looked like one.)
  run(X + 60, 23 * TILE + 2, 90, 6, W(1));
  for (let i = 0; i < 9; i++) run(X + 66 + i * 9, 23 * TILE + 4, 5, 2, W(3));
  // The corner tower: its plaster lit down its left, a clock with its hands, a small window, a cornice; the dome in courses and
  // its finial.
  for (let y = top - 26; y < top; y++) for (let i = 0; i < 22; i++) at(tx + i, y, i < 2 ? W(3) : i > 18 ? W(1) : W(2));
  run(tx - 1, top - 27, 24, 1, D(3));
  run(tx - 1, top - 26, 24, 1, D(1));
  for (let j = 0; j < 11; j++)
    for (let i = 0; i < 11; i++) {
      const r = Math.hypot(i - 5, j - 5);
      if (r > 5.4) continue;
      at(tx + 6 + i, top - 22 + j, r > 4.4 ? D(i + j < 10 ? 3 : 1) : D(3));
    }
  for (let j = 0; j < 4; j++) at(tx + 11, top - 20 + j, INK);
  for (let i = 0; i < 3; i++) at(tx + 11 + i, top - 17, INK);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) at(tx + 9 + i, top - 7 + j, j === 0 ? G(0) : i === 0 && j === 1 ? G(2) : G(1));
  for (let i = 0; i < 12; i++) {
    const half = Math.max(1, Math.round(i * 0.95));
    for (let k = -half; k < half; k++) at(tx + 11 + k, top - 38 + i, tone(DOME, i % 4 === 3 ? 0 : k < -half / 3 ? 2 : k > half / 2 ? 0 : 1));
  }
  for (let j = 0; j < 6; j++) at(tx + 11, top - 44 + j, tone(DOME, j < 2 ? 2 : 0)), at(tx + 10, top - 44 + j, tone(DOME, 1));
}

function grand(t: number) {
  const { x, w, base, top } = GRAND;
  if (seen(x - 4, x + w + 2)) {
    prop("grand", [PLASTER, DRESSING, PANES, CHIMNEY_BRICK, SHOP_GREEN, SHOP_GLASS, DOME], "front", w + 2, base - (top - 44), x - 2, top - 44, grandFront);
    for (const wy of GRAND_ROWS)
      for (const gx of GRAND_COLS) {
        light(gx, wy, 2, 9);
        light(gx + 3, wy, 2, 9);
      }
    light(x + 6, base - 12, w - 12, 9, "soft");
    light(x + 62, 23 * TILE + 3, 86, 4, "soft");
  }
  wallFlag(x + 20, 17 * TILE + 2, t);
  wallFlag(x + 200, 19 * TILE + 2, t);
}

// --- The public buildings along the street (order 53) -------------------------------------------------------------------
// Stortinget, the theatre and the University, each one piece of the props kit kept and copied while it is on the screen, as
// order 52 drew the palace and the town houses (they were a wall colour with course lines, columns as bars and one grid of
// windows repeated, drawn wherever he stood). Each is built from the kit's building parts (`alive/building.ts`), lit from the
// top left: Stortinget in its yellow brick with grey granite, the round hall standing forward in the middle under its low dome;
// the theatre in pale stone with paired columns and a pediment, two plain bronze figures on plinths before it (nobody's likeness,
// no name on them); the University's portico of Ionic columns between its two wings. No two rows of windows are one grid: a
// floor's windows differ from the next's, the pavilions' from the wings'. Nothing here has a ledge; nothing looks like one
// (a cornice's crown is a line, not a lit top over a shadow). Their panes are lit after dark while each is on the screen.

/** Stortinget's yellow brick: its deepest shade, the joints, the face, the light (the old drawing's yellow, its courses). */
const ST_BRICK: Stuff = { name: "storting brick", ramp: [mix(FACADE.storting, INK, 0.32), mix(FACADE.storting, INK, 0.15), FACADE.storting, mix(FACADE.storting, WHITE, 0.28)] };
/** The same brick on the round hall's facets that face the light, and on those turned away from it. */
const ST_LIT: Stuff = { name: "storting brick, lit", ramp: [mix(FACADE.storting, INK, 0.2), mix(FACADE.storting, INK, 0.05), mix(FACADE.storting, WHITE, 0.12), mix(FACADE.storting, WHITE, 0.32)] };
const ST_SHADE: Stuff = { name: "storting brick, shaded", ramp: [mix(FACADE.storting, INK, 0.44), mix(FACADE.storting, INK, 0.3), mix(FACADE.storting, INK, 0.18), mix(FACADE.storting, INK, 0.05)] };
/** Grey granite: its dressings, plinth and cornices (the old drawing's lintel grey and its worn light). */
const GRANITE: Stuff = { name: "granite dressing", ramp: [mix(MASONRY.lintel, INK, 0.3), MASONRY.lintel, mix(MASONRY.lintel, MASONRY.worn, 0.5), MASONRY.worn] };
/** The theatre's pale stone, a greyer cream than the palace's plaster (the old drawing's pale yellow, gone toward stone). */
const THEATRE_STONE: Stuff = { name: "theatre stone", ramp: [mix(FACADE.palace, MASONRY.lintel, 0.6), mix(FACADE.palace, MASONRY.lintel, 0.38), mix(FACADE.palace, MASONRY.worn, 0.32), mix(mix(FACADE.palace, MASONRY.worn, 0.32), WHITE, 0.3)] };
/** The University's render, a white gone a little grey, under its dressings in the trim's white (`DRESSING`). */
const UNI_RENDER: Stuff = { name: "university render", ramp: [mix(PAINT.trim, INK, 0.34), mix(PAINT.trim, INK, 0.22), mix(PAINT.trim, INK, 0.12), mix(PAINT.trim, INK, 0.04)] };
/** Bronze gone green with the weather, for the statues (the old drawing's copper, weathered toward grey). */
const PATINA: Stuff = { name: "statue bronze", ramp: [mix(METAL.copperDark, INK, 0.35), mix(METAL.copperDark, "#5f6e62", 0.5), mix(METAL.copper, "#7a8a78", 0.55), mix(METAL.copperLight, "#9aa890", 0.5)] };
/** Dark doors in the theatre's and the University's arches. */
const DOOR_OAK = PAL_OAK;

/** Stortinget, its middle over the pond; its right end where the town house by Spikersuppa begins (it stood on behind it). */
const ST = { cx: 56 * TILE, base: 25 * TILE, x0: 56 * TILE - 96, x1: 56 * TILE + 96, top: 25 * TILE - 118 };
/** The round hall's facets (their left edges), each turned a little further from the light, and its pilasters between. */
const HALL = { x0: 56 * TILE - 40, x1: 56 * TILE + 40, facet: 16 };
/** Its wings' bays between the pavilions and the hall (their windows' left edges). */
const ST_BAYS = [ST.x0 + 28, ST.x0 + 43, HALL.x1 + 6, HALL.x1 + 21];
/** Stortinget's windows, for the night: [x, y, w, h] of each one's glass (the pavilions', the wings', the hall's). */
const ST_PANES: [number, number, number, number][] = [
  ...[ST.x0 + 12, ST.x1 - 12].flatMap((m) => [[m - 3, ST.base - 56, 7, 12], [m - 3, ST.base - 27, 7, 8]] as [number, number, number, number][]),
  ...ST_BAYS.flatMap((x) => [[x + 1, ST.base - 56, 5, 12], [x + 1, ST.base - 30, 5, 10]] as [number, number, number, number][]),
  ...[0, 1, 2, 3, 4].flatMap((k) => [[HALL.x0 + k * HALL.facet + 7, ST.base - 70, 5, 27], [HALL.x0 + k * HALL.facet + 7, ST.base - 27, 5, 7]] as [number, number, number, number][])
];

function stortingFront(g: Grid) {
  const p = pen(g, ST.x0, ST.top);
  const { x0, x1, base, cx } = ST;
  const brick: Sash = { frame: GRANITE, glass: PANES, wall: ST_BRICK };
  // A low slate roof over the wings, its hips lit on the left.
  for (let r = 0; r < 6; r++) for (let x = x0 + 6 - r; x < x1 - 6 + r; x++) p.at(x, base - 76 + r, r === 0 ? tone(PAL_SLATE, 3) : x < x0 + 8 - r ? tone(PAL_SLATE, 3) : (x + (r >> 1) * 3) % 7 === 0 ? tone(PAL_SLATE, 0) : r % 3 === 2 ? tone(PAL_SLATE, 1) : tone(PAL_SLATE, 2));
  // The wings: brick in courses over a granite plinth, a band course between the floors, the cornice under the roof.
  brickwork(p, ST_BRICK, x0, base - 70, x1 - x0, 58, 1);
  ashlar(p, GRANITE, x0, base - 12, x1 - x0, 12, 2, 6, 16);
  for (let x = x0; x < x1; x++) {
    p.at(x, base - 39, tone(GRANITE, 3));
    p.at(x, base - 38, tone(GRANITE, 2));
    p.at(x, base - 37, tone(GRANITE, 1));
    p.at(x, base - 36, tone(ST_BRICK, 0));
  }
  cornice(p, GRANITE, ST_BRICK, x0, base - 70, x1 - x0, "dentils");
  // The pavilions at the wings' ends stand forward: lit down their left, shaded at their right with their shadow beside them,
  // quoins of granite; a window of three lights on each floor.
  for (const [a, b] of [[x0, x0 + 24], [x1 - 24, x1]] as const) {
    for (let y = base - 63; y < base - 12; y++) {
      p.at(a, y, tone(ST_BRICK, 3));
      p.at(b - 1, y, tone(ST_BRICK, 0));
      if (b < x1) for (let k = 0; k < 3; k++) p.at(b + k, y, k < 2 || (y + k) % 2 ? tone(ST_BRICK, 1) : tone(ST_BRICK, 2));
    }
    for (const [qx, side] of [[a, 1], [b - 1, -1]] as const)
      for (let y = base - 62, k = 0; y < base - 14; y += 5, k++)
        for (let j = 0; j < 4; j++) for (let i = 0; i < (k % 2 ? 2 : 4); i++) p.at(qx + side * i, y + j, j === 0 ? tone(GRANITE, 3) : j === 3 ? tone(GRANITE, 1) : side > 0 && i === 0 ? tone(GRANITE, 3) : tone(GRANITE, 2));
    const m = a + 12;
    for (const [y, h] of [[base - 61, 18], [base - 32, 14]] as const) {
      sash(p, brick, m - 4, y, 9, h, { arch: true, transom: 5 });
      voussoirs(p, GRANITE, m - 4, y, 9);
      sash(p, brick, m - 9, y + 4, 3, h - 4, { mullion: false, sill: false });
      sash(p, brick, m + 6, y + 4, 3, h - 4, { mullion: false, sill: false });
      p.run(m - 10, y + h, 21, 1, tone(GRANITE, 3));
      p.run(m - 10, y + h + 1, 21, 1, tone(ST_BRICK, 0));
    }
  }
  // The wings' windows: the main floor's tall and round-headed under arches of granite, the ground floor's lower, under flat
  // lintels with a keystone.
  for (const x of ST_BAYS) {
    sash(p, brick, x, base - 60, 7, 17, { arch: true, transom: 6 });
    voussoirs(p, GRANITE, x, base - 60, 7);
    sash(p, brick, x, base - 31, 7, 12, { transom: 4 });
    p.run(x - 2, base - 34, 11, 2, tone(GRANITE, 2));
    p.run(x - 2, base - 34, 11, 1, tone(GRANITE, 3));
    p.run(x + 2, base - 35, 3, 3, tone(GRANITE, 3));
    p.at(x + 4, base - 34, tone(GRANITE, 1));
  }
  // The round hall stands forward and higher: its facets turn from the light (lit, lit, the face, the face, shaded), granite
  // pilasters between them, a tall arched window in each over a lower one; its cornice, a balustrade on its parapet.
  const stuffs = [ST_LIT, ST_LIT, ST_BRICK, ST_BRICK, ST_SHADE];
  for (let k = 0; k < 5; k++) {
    const fx = HALL.x0 + k * HALL.facet;
    brickwork(p, stuffs[k], fx, base - 84, HALL.facet, 72, 4 + k, 3, 8, false);
    ashlar(p, GRANITE, fx, base - 12, HALL.facet, 12, 7 + k, 6, 16);
    const wx = fx + 6;
    const wall: Sash = { frame: GRANITE, glass: PANES, wall: stuffs[k] };
    sash(p, wall, wx, base - 74, 7, 32, { arch: true, transom: 22 });
    voussoirs(p, GRANITE, wx, base - 74, 7);
    sash(p, wall, wx, base - 31, 7, 13, { arch: true, transom: 5 });
  }
  for (let k = 0; k <= 5; k++) {
    const px = Math.min(HALL.x0 + k * HALL.facet, HALL.x1 - 3);
    for (let y = base - 84; y < base - 12; y++)
      for (let i = 0; i < 3; i++) p.at(px + i, y, i === 0 ? (k < 3 ? tone(GRANITE, 3) : tone(GRANITE, 2)) : i === 2 ? tone(GRANITE, k < 3 ? 1 : 0) : tone(GRANITE, k < 3 ? 2 : 1));
  }
  // The hall's edges against the wings: lit at its left, its shadow thrown on the right wing.
  for (let y = base - 84; y < base; y++) {
    p.at(HALL.x0 - 1, y, tone(GRANITE, 3));
    for (let k = 0; k < 3; k++) if (y > base - 69) p.at(HALL.x1 + k, y, k < 2 || (y + k) % 2 ? tone(ST_BRICK, 1) : tone(ST_BRICK, 2));
  }
  cornice(p, GRANITE, ST_BRICK, HALL.x0 - 1, base - 91, HALL.x1 - HALL.x0 + 2, "dentils");
  balustrade(p, GRANITE, PAL_SLATE, HALL.x0 + 1, base - 98, HALL.x1 - HALL.x0 - 2);
  // The low dome over the hall: slate in ribs, lit on the left, in shade to the right; the lantern on its top that carries the flag.
  const dTop = base - 110;
  const dBase = base - 98;
  for (let y = dTop; y < dBase; y++) {
    const k = (y - dTop + 1) / (dBase - dTop);
    const half = Math.round(34 * Math.sqrt(k * (2 - k)));
    for (let x = cx - half; x < cx + half; x++) {
      const u = (x - (cx - half)) / (2 * half);
      let c = u < 0.25 ? tone(PAL_SLATE, 3) : u < 0.6 ? tone(PAL_SLATE, 2) : u < 0.85 ? tone(PAL_SLATE, 1) : tone(PAL_SLATE, 0);
      for (const a of [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75]) if (Math.round(cx + a * half) === x) c = u < 0.5 ? tone(PAL_SLATE, 1) : tone(PAL_SLATE, 0);
      p.at(x, y, c);
    }
  }
  for (let y = dTop - 6; y < dTop + 1; y++) for (let i = -4; i < 4; i++) p.at(cx + i, y, y === dTop - 6 ? tone(GRANITE, 3) : i === -4 ? tone(GRANITE, 3) : i === 3 ? tone(GRANITE, 1) : (i === -1 || i === 1) && y > dTop - 5 && y < dTop - 1 ? tone(PANES, 0) : tone(GRANITE, 2));
  p.run(cx - 5, dTop - 7, 10, 1, tone(PAL_SLATE, 2));
}

/** Stortinget behind the pond: its piece while it is on the screen, its panes lit after dark; the flag on its lantern. */
function storting() {
  const { x0, x1, top, base, cx } = ST;
  if (seen(x0 - 4, x1 + 4)) {
    prop("storting", [ST_BRICK, ST_LIT, ST_SHADE, GRANITE, PANES, PAL_SLATE], "front", x1 - x0, base - top, x0, top, stortingFront);
    for (const [x, y, w, h] of ST_PANES) {
      const half = (w - 1) >> 1;
      light(x, y, half, h);
      light(x + w - half, y, half, h);
    }
  }
  R(cx, base - 140, 1, 22, METAL.flagpole);
  flagFlying(cx + 1, base - 141, 0);
}

/** Spikersuppa's fountain in the middle of the pond. */
function fountain(t: number) {
  const cx = 55 * TILE + 8;
  const top = 25 * TILE;
  R(cx - 6, top - 3, 12, 3, MASONRY.lintel);
  R(cx - 1, top - 10, 2, 7, MASONRY.worn);
  if (view.reduced) return;
  for (let i = 0; i < 6; i++) {
    const k = ((t * 0.6 + i * 8) % 24) / 24;
    R(cx - 1 + Math.round((i - 2.5) * k * 4), top - 12 - Math.round(Math.sin(k * Math.PI) * 10), 1, 2, P.foam);
  }
}

// The theatre (order 53): its front in pale stone over a rusticated ground floor with three arched doors in the middle; the main
// floor's middle stands forward between two pairs of Corinthian columns with three tall arched windows between them, and over it
// an attic and a pediment with a round window (no inscription, no figures in it); its wings' windows framed, under small
// pediments on the left and hoods on the right; the stage house's slate roof behind. Before it two statues, plain bronze figures
// on granite plinths (nobody's likeness, no name on them).
const TH = { x0: 88 * TILE, x1: 98 * TILE, base: 23 * TILE, top: 23 * TILE - 114 };
/** The middle's two pairs of columns (their left edges). */
const TH_COLS = [TH.x0 + 42, TH.x0 + 50, TH.x0 + 104, TH.x0 + 112];
/** The middle's three tall windows, and the wings' (their left edges). */
const TH_TALL = [TH.x0 + 62, TH.x0 + 76, TH.x0 + 90];
const TH_WINGS = [TH.x0 + 9, TH.x0 + 25, TH.x0 + 129, TH.x0 + 145];
/** Its panes, for the night. */
const TH_PANES: [number, number, number, number][] = [
  ...TH_TALL.map((x) => [x + 1, TH.base - 71, 7, 24] as [number, number, number, number]),
  ...TH_WINGS.flatMap((x) => [[x + 1, TH.base - 68, 5, 16], [x + 1, TH.base - 21, 5, 9]] as [number, number, number, number][])
];
/** Where the two statues stand, on the pavement before it. */
const TH_STATUES = [TH.x0 + 24, TH.x0 + 136];

function theatreFront(g: Grid) {
  const p = pen(g, TH.x0, TH.top);
  const { x0, x1, base } = TH;
  const W = (i: number) => tone(THEATRE_STONE, i);
  const k: Sash = { frame: GRANITE, glass: PANES, wall: THEATRE_STONE };
  // The stage house's roof behind the front, slate, lit on its left slope.
  for (let r = 0; r < 18; r++) for (let x = x0 + 14 + r; x < x1 - 14 - r; x++) p.at(x, base - 92 - r, r === 17 ? tone(PAL_SLATE, 3) : x < x0 + 17 + r ? tone(PAL_SLATE, 3) : x > x1 - 18 - r ? tone(PAL_SLATE, 0) : (x + (r >> 1) * 3) % 7 === 0 ? tone(PAL_SLATE, 1) : tone(PAL_SLATE, 2));
  // The front's stone, its quoins at both ends.
  render(p, THEATRE_STONE, x0, base - 86, x1 - x0, 86, 3);
  for (const [qx, side] of [[x0, 1], [x1 - 1, -1]] as const)
    for (let y = base - 78, n = 0; y < base - 30; y += 6, n++)
      for (let j = 0; j < 5; j++) for (let i = 0; i < (n % 2 ? 3 : 5); i++) p.at(qx + side * i, y + j, j === 0 ? W(3) : j === 4 ? W(0) : side > 0 && i === 0 ? W(3) : W(2));
  // The ground floor: rusticated (a channel every five rows, its top in shadow, the course under it lit), a band over it.
  for (let y = base - 28; y < base; y += 5)
    for (let x = x0; x < x1; x++) {
      p.at(x, y, W(0));
      p.at(x, y + 1, W(3));
    }
  for (let x = x0; x < x1; x++) {
    p.at(x, base - 32, W(3));
    p.at(x, base - 31, W(2));
    p.at(x, base - 30, W(1));
    p.at(x, base - 29, W(0));
  }
  // Three arched doors in the middle, a fanlight over each and two leaves of dark oak; arched windows on the wings.
  for (const dx of [62, 75, 88]) {
    const x = x0 + dx;
    sash(p, { frame: GRANITE, glass: PANES, wall: THEATRE_STONE }, x, base - 26, 11, 9, { arch: true, mullion: false, sill: false });
    voussoirs(p, GRANITE, x, base - 26, 11);
    for (let y = base - 17; y < base; y++)
      for (let i = 0; i < 11; i++) p.at(x + i, y, i === 0 ? tone(GRANITE, 3) : i === 10 ? tone(GRANITE, 1) : i === 5 || y === base - 17 ? tone(DOOR_OAK, 0) : (y - base + 14) % 6 === 0 ? tone(DOOR_OAK, 1) : i === 1 || i === 6 ? tone(DOOR_OAK, 3) : tone(DOOR_OAK, 2));
  }
  for (const x of TH_WINGS) {
    sash(p, k, x, base - 25, 7, 14, { arch: true, transom: 5 });
    voussoirs(p, GRANITE, x, base - 25, 7);
  }
  // The main floor's middle stands forward: lit down its left, its shadow on the right wing.
  for (let y = base - 86; y < base - 32; y++) {
    p.at(x0 + 38, y, W(3));
    p.at(x0 + 122, y, W(1));
    p.at(x0 + 123, y, W(0));
    if (y > base - 80) p.at(x0 + 124, y, y % 2 ? W(0) : W(1));
  }
  // Its wings' windows: framed with a transom, under small pediments on the left wing and hoods on the right.
  for (const x of TH_WINGS) {
    sash(p, k, x, base - 69, 7, 18, { transom: 6 });
    if (x < x0 + 80) gable(p, GRANITE, THEATRE_STONE, x, base - 72, 7);
    else hood(p, GRANITE, THEATRE_STONE, x, base - 73, 7);
    // A sunk panel under each.
    p.run(x, base - 47, 7, 1, W(1));
    p.run(x, base - 43, 7, 1, W(3));
  }
  // The three tall windows between the columns, round-headed under arches.
  for (const x of TH_TALL) {
    sash(p, k, x, base - 76, 9, 30, { arch: true, transom: 9 });
    voussoirs(p, GRANITE, x, base - 76, 9);
  }
  // The columns, paired, Corinthian, on the ground floor's band; the entablature over them and the whole front.
  for (const x of TH_COLS) {
    shaft(p, GRANITE, THEATRE_STONE, x, base - 78, base - 35, 6);
    capital(p, GRANITE, x, base - 78, 6, "corinthian");
    columnBase(p, GRANITE, x, base - 35, 6);
  }
  cornice(p, GRANITE, THEATRE_STONE, x0, base - 89, x1 - x0, "dentils");
  // The wings' attic: a balustrade; the middle's attic higher, a plain sunk panel (no inscription), the pediment over it.
  balustrade(p, GRANITE, THEATRE_STONE, x0 + 1, base - 96, 37);
  balustrade(p, GRANITE, THEATRE_STONE, x0 + 124, base - 96, 35);
  render(p, THEATRE_STONE, x0 + 38, base - 100, 86, 11, 4);
  p.run(x0 + 50, base - 98, 62, 1, W(1));
  p.run(x0 + 50, base - 98, 1, 7, W(1));
  p.run(x0 + 50, base - 92, 62, 1, W(3));
  p.run(x0 + 111, base - 98, 1, 7, W(3));
  for (let x = x0 + 37; x < x0 + 125; x++) {
    p.at(x, base - 101, tone(GRANITE, 3));
    p.at(x, base - 100, tone(GRANITE, 1));
  }
  pediment(p, GRANITE, THEATRE_STONE, x0 + 81, base - 114, base - 101, 44, 5, 3, PANES);
}

/** The theatre: its piece while it is on the screen, its panes lit after dark; the two statues before it. */
function theatre() {
  const { x0, x1, base, top } = TH;
  if (!seen(x0 - 4, x1 + 4)) return;
  prop("theatre", [THEATRE_STONE, GRANITE, PANES, PAL_SLATE, DOOR_OAK], "front", x1 - x0, base - top, x0, top, theatreFront);
  for (const [x, y, w, h] of TH_PANES) {
    const half = (w - 1) >> 1;
    light(x, y, half, h);
    light(x + w - half, y, half, h);
  }
  for (const [i, sx] of TH_STATUES.entries()) statue(PATINA, GRANITE, sx, base, i ? -1 : 1);
}

// The University (order 53): its middle a portico of six Ionic columns on steps, the great door in the shade behind them and a
// window over it, the pediment over the portico; two wings of three floors, rusticated below with round-headed windows, the main
// floor's windows under small pediments and hoods in turn, the top floor's small and square; a cornice, a low slate roof; the
// wings' ends standing forward with quoins.
const UN = { x0: 122 * TILE, x1: 139 * TILE, base: 23 * TILE, top: 23 * TILE - 104 };
/** The portico's columns (their left edges), and the wings' bays. */
const UN_COLS = [UN.x0 + 97, UN.x0 + 110, UN.x0 + 123, UN.x0 + 143, UN.x0 + 156, UN.x0 + 169];
const UN_BAYS = [UN.x0 + 9, UN.x0 + 31, UN.x0 + 45, UN.x0 + 59, UN.x0 + 73, UN.x0 + 192, UN.x0 + 206, UN.x0 + 220, UN.x0 + 234, UN.x0 + 256];
const UN_PANES: [number, number, number, number][] = [
  ...UN_BAYS.flatMap((x) => [[x + 1, UN.base - 64, 5, 18], [x + 1, UN.base - 80, 5, 6], [x + 1, UN.base - 21, 5, 10]] as [number, number, number, number][]),
  [UN.x0 + 133, UN.base - 72, 7, 14]
];

function universityFront(g: Grid) {
  const p = pen(g, UN.x0, UN.top);
  const { x0, x1, base } = UN;
  const W = (i: number) => tone(UNI_RENDER, i);
  const k: Sash = { frame: DRESSING, glass: PANES, wall: UNI_RENDER };
  // The low roof of slate over the wings, hipped at both ends.
  for (let r = 0; r < 8; r++) for (let x = x0 + 8 - r; x < x1 - 8 + r; x++) p.at(x, base - 96 + r, r === 0 ? tone(PAL_SLATE, 3) : x < x0 + 10 - r ? tone(PAL_SLATE, 3) : x > x1 - 11 + r ? tone(PAL_SLATE, 0) : (x + (r >> 1) * 3) % 7 === 0 ? tone(PAL_SLATE, 0) : r % 3 === 2 ? tone(PAL_SLATE, 1) : tone(PAL_SLATE, 2));
  render(p, UNI_RENDER, x0, base - 88, x1 - x0, 88, 6);
  // The ground floor's rustication, a band over it.
  for (let y = base - 30; y < base - 2; y += 5)
    for (let x = x0; x < x1; x++) {
      p.at(x, y, W(0));
      p.at(x, y + 1, W(3));
    }
  for (let x = x0; x < x1; x++) {
    p.at(x, base - 34, tone(DRESSING, 3));
    p.at(x, base - 33, tone(DRESSING, 2));
    p.at(x, base - 32, tone(DRESSING, 1));
    p.at(x, base - 31, W(0));
    p.at(x, base - 2, tone(DRESSING, 1));
    p.at(x, base - 1, tone(DRESSING, 0));
  }
  // A string course under the top floor.
  for (let x = x0; x < x1; x++) {
    p.at(x, base - 71, tone(DRESSING, 3));
    p.at(x, base - 70, W(0));
  }
  // The wings' ends stand forward: lit down their left, their shadow beside them, quoins.
  for (const [a, b] of [[x0, x0 + 22], [x1 - 22, x1]] as const) {
    for (let y = base - 88; y < base - 2; y++) {
      p.at(a, y, W(3));
      p.at(b - 1, y, W(0));
      if (b < x1) for (let i = 0; i < 3; i++) p.at(b + i, y, i < 2 || (y + i) % 2 ? W(1) : W(2));
    }
    for (const [qx, side] of [[a, 1], [b - 1, -1]] as const)
      for (let y = base - 86, n = 0; y < base - 36; y += 6, n++)
        for (let j = 0; j < 5; j++) for (let i = 0; i < (n % 2 ? 3 : 5); i++) p.at(qx + side * i, y + j, j === 0 ? tone(DRESSING, 3) : j === 4 ? tone(DRESSING, 1) : side > 0 && i === 0 ? tone(DRESSING, 3) : tone(DRESSING, 2));
  }
  // The windows: the ground floor's round-headed, the main floor's tall under small pediments and hoods in turn (the ends' under
  // a wider pediment), the top floor's small and square.
  UN_BAYS.forEach((x, n) => {
    const end = x < x0 + 22 || x > x1 - 22;
    sash(p, k, x, base - 25, 7, 15, { arch: true, transom: 5 });
    sash(p, k, x, base - 65, 7, 20, { transom: 6 });
    if (end) gable(p, DRESSING, UNI_RENDER, x - 1, base - 68, 9);
    else if (n % 2 === 0) gable(p, DRESSING, UNI_RENDER, x, base - 68, 7);
    else hood(p, DRESSING, UNI_RENDER, x, base - 69, 7);
    sash(p, k, x, base - 81, 7, 8, { mullion: false });
  });
  // The portico: its back wall in shadow, the great door, a window over it; six Ionic columns on a stylobate over three steps.
  const a = x0 + 94;
  const b = x0 + 178;
  for (let y = base - 79; y < base - 10; y++) for (let x = a; x < b; x++) p.at(x, y, y < base - 75 ? W(0) : hash(x >> 1, y, 8, 68) < 0.03 ? W(0) : W(1));
  for (let y = base - 50; y < base - 10; y++)
    for (let i = 0; i < 11; i++) p.at(a + 37 + i, y, i === 0 ? tone(DRESSING, 2) : i === 10 ? tone(DRESSING, 0) : y === base - 50 ? tone(DRESSING, 1) : i === 5 ? tone(DOOR_OAK, 0) : (y - base + 46) % 9 === 0 ? tone(DOOR_OAK, 1) : i === 1 || i === 6 ? tone(DOOR_OAK, 3) : tone(DOOR_OAK, 2));
  hood(p, DRESSING, UNI_RENDER, a + 37, base - 53, 11);
  sash(p, { frame: DRESSING, glass: PANES, wall: UNI_RENDER }, a + 38, base - 73, 9, 16, { transom: 5 });
  for (const x of UN_COLS) {
    shaft(p, DRESSING, UNI_RENDER, x, base - 76, base - 14, 6);
    capital(p, DRESSING, x, base - 76, 6, "ionic");
    columnBase(p, DRESSING, x, base - 14, 6);
  }
  // The steps up to it, their nosings lit.
  for (let s = 0; s < 3; s++) for (let x = a - 4 - s * 3; x < b + 4 + s * 3; x++) {
    p.at(x, base - 11 + s * 4, tone(DRESSING, 3));
    for (let j = 1; j < 4; j++) p.at(x, base - 11 + s * 4 + j, j === 3 ? tone(DRESSING, 0) : tone(DRESSING, 1));
  }
  // The entablature over the portico, standing forward of the wings' cornice; the wings' cornice; the pediment.
  cornice(p, DRESSING, UNI_RENDER, x0, base - 88, x1 - x0, "brackets");
  cornice(p, DRESSING, UNI_RENDER, a - 4, base - 82, b - a + 8, "dentils");
  for (let y = base - 88; y < base - 82; y++) for (let x = a - 4; x < b + 4; x++) p.at(x, y, x === a - 4 ? tone(DRESSING, 3) : x === b + 3 ? tone(DRESSING, 0) : y === base - 85 ? tone(DRESSING, 1) : tone(DRESSING, 2));
  pediment(p, DRESSING, UNI_RENDER, (a + b) / 2, base - 104, base - 88, 46, 9);
}

/** The University: its piece while it is on the screen, its panes lit after dark. */
function university() {
  const { x0, x1, base, top } = UN;
  if (!seen(x0 - 4, x1 + 4)) return;
  prop("university", [UNI_RENDER, DRESSING, PANES, PAL_SLATE, DOOR_OAK], "front", x1 - x0, base - top, x0, top, universityFront);
  for (const [x, y, w, h] of UN_PANES) {
    const half = (w - 1) >> 1;
    light(x, y, half, h);
    light(x + w - half, y, half, h);
  }
}

/** A big leafy tree in Slottsparken, in May green. */
function parkTree(x: number, ground: number, h: number) {
  R(x - 2, ground - h, 4, h, PLANTS.bark);
  // Order 88 (ADR 0070): one broad crown in clumps of leaves lit on their upper left (`alive/crown.ts`), in a ramp that shifts hue, drawn
  // once and copied (it was four discs, a hundred rectangles a frame).
  const top = ground - h - 25;
  stamp(`sl-park ${h}`, x - 24 - view.camX, top - view.camY, 48, 41, () => {
    const g = crown(48, 41, h);
    for (let yy = 0; yy < 41; yy++) for (let xx = 0; xx < 48; xx++) if (g[yy * 48 + xx] >= 0) R(xx, yy, 1, 1, ALDER[g[yy * 48 + xx]]);
  });
}

// --- The palace (order 52) ---------------------------------------------------------------------------------------------
// The building it is, as one piece of the props kit kept and copied (it was some 1,500 rectangles a frame, drawn wherever he
// stood): pale yellow plaster with its ramp of tones and the light from the top left; the corner pavilions and the middle
// standing forward, each lit down its left edge and throwing its shadow to the right; a rusticated ground floor on a granite
// plinth; rows of windows with their frames, glass dark under the head, a glint, sills and shadows, cornice hoods and small
// pediments on the main floor, panels under them; the band and string courses; the main cornice with its dentils under the
// eaves he walks; a low hipped slate roof with its chimneys. In the middle the portico: six columns under the balcony, the
// great door behind them in shadow, and over the balcony a giant order of six columns carrying the pediment, the flagpole
// on its apex. Every ledge he stands on is the map's, where it was: the eaves, the balcony and the two cornices over the
// ground floor's windows by the portico, which are drawn as continuous hoods on consoles. Nothing neon: what Loki has laid
// over the level is his own, drawn after it.

const PAL_X0 = 211 * TILE;
const PAL_X1 = 248 * TILE;
/** The piece's top: the pediment's apex and the chimneys' caps. */
const PAL_TOP = 86;
/** Where it stands: the terrace's top. */
const PAL_FOOT = 16 * TILE;
/** The axis: the balcony's middle, the portico's and the pediment's. */
const AXIS = 230 * TILE;
const MID0 = 225 * TILE;
const MID1 = 235 * TILE;
/** The corner pavilions, three bays wide. */
const PAV = 3 * TILE;
/** The flagpole, on the pediment's apex. */
const POLE_X = AXIS;
const APEX = 89;
/** The columns' left edges, six under the balcony and six over it, in line. */
const COLUMNS = [3633, 3649, 3665, 3689, 3705, 3721];

/** Where the windows stand: every bay's middle, the pavilions' three each, the wings between, and the middle's two flanking bays. */
function palaceBays() {
  const bays: number[] = [];
  for (let x = PAL_X0; x < PAL_X1; x += TILE) {
    if (x >= MID0 + 2 * TILE && x < MID1 - 2 * TILE) continue;
    bays.push(x + 8);
  }
  return bays;
}
const BAYS = palaceBays();
/** The windows' frames, floor by floor: [top, height]. */
const FLOOR2 = [133, 15] as const;
const FLOOR1 = [174, 20] as const;
const FLOOR0 = [228, 18] as const;

/** The palace, one piece (see above). */
function palaceFront(g: Grid) {
  const at = (x: number, y: number, c: string | null) => dot(g, Math.round(x) - PAL_X0, Math.round(y) - PAL_TOP, c);
  const run = (x: number, y: number, w: number, h: number, c: string | null) => pbox(g, Math.round(x) - PAL_X0, Math.round(y) - PAL_TOP, w, h, c);
  const W = (i: number) => tone(PLASTER, i);
  const D = (i: number) => tone(DRESSING, i);
  const G = (i: number) => tone(PANES, i);
  const S = (i: number) => tone(PAL_SLATE, i);
  const O = (i: number) => tone(PAL_OAK, i);
  const inPortico = (x: number) => x >= COLUMNS[0] - 1 && x < COLUMNS[5] + 7;
  const pavilion = (x: number) => x < PAL_X0 + PAV || x >= PAL_X1 - PAV;

  // The low hipped roof of slate in courses, its hips lit on the left and shaded on the right, behind everything.
  const ROOF_TOP = 97;
  for (let y = ROOF_TOP; y < 112; y++) {
    const r = y - ROOF_TOP;
    const inset = (15 - r) * 2;
    const a = PAL_X0 + inset;
    const b = PAL_X1 - inset;
    for (let x = Math.max(a, PAL_X0 + g.from); x < Math.min(b, PAL_X0 + g.to); x++) {
      const course = Math.floor(r / 3);
      const sx = (x + (course % 2) * 3) % 7;
      let c = r % 3 === 2 ? S(1) : sx === 0 ? S(0) : hash(Math.floor((x + (course % 2) * 3) / 7), course, 5, 52) < 0.18 ? S(3) : S(2);
      if (x < a + 2) c = S(3);
      else if (x >= b - 2) c = S(0);
      if (y === ROOF_TOP) c = x < AXIS ? S(3) : S(1);
      at(x, y, c);
    }
  }
  // Its chimneys: plastered stacks lit on the left, a cap of stone.
  for (const cx of [PAL_X0 + 62, PAL_X0 + 158, PAL_X1 - 150, PAL_X1 - 58]) {
    for (let y = 90; y < 104; y++) for (let i = 0; i < 6; i++) at(cx + i, y, i === 0 ? W(3) : i >= 4 ? W(1) : W(2));
    run(cx - 1, 88, 8, 1, D(3));
    run(cx - 1, 89, 8, 1, D(1));
    at(cx + 6, 89, D(0));
    run(cx + 1, 87, 2, 1, D(0));
    run(cx + 3, 87, 2, 1, D(0));
  }

  // The wall: plaster lit down every projection's left edge, a little render in it.
  for (let y = 112; y < PAL_FOOT; y++)
    for (let x = PAL_X0 + g.from; x < PAL_X0 + g.to; x++) {
      at(x, y, hash(x >> 1, y, 7, 53) < 0.025 ? W(1) : W(2));
    }
  // The shadow the main cornice throws, deepest just under it.
  for (let x = PAL_X0; x < PAL_X1; x++) {
    at(x, 123, W(0));
    at(x, 124, W(1));
    if (x % 2 === 0) at(x, 125, W(1));
  }
  // The projections: the pavilions and the middle stand forward, lit down their left, their right edge in shade and their shadow
  // thrown on the wing beside them.
  for (const [a, b] of [[PAL_X0, PAL_X0 + PAV], [MID0, MID1], [PAL_X1 - PAV, PAL_X1]] as const) {
    for (let y = 123; y < 248; y++) {
      at(a, y, W(3));
      at(a + 1, y, W(3));
      at(b - 1, y, W(1));
      if (b < PAL_X1) for (let k = 0; k < 4; k++) if (y > 125 + k * 2) at(b + k, y, k < 2 || (b + k + y) % 2 === 0 ? W(1) : W(2));
    }
  }
  // Quoins at the projections' corners, long and short in turn, from the cornice down to the band course.
  for (const [x, side] of [[PAL_X0, 1], [PAL_X0 + PAV - 1, -1], [MID0, 1], [MID1 - 1, -1], [PAL_X1 - PAV, 1], [PAL_X1 - 1, -1]] as const)
    for (let y = 126, k = 0; y < 204; y += 6, k++) {
      const w = k % 2 === 0 ? 5 : 3;
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < w; i++) {
          const px = side > 0 ? x + i : x - i;
          at(px, y + j, j === 0 ? D(3) : j === 4 ? D(1) : (side > 0 ? i === 0 : i === w - 1) ? D(3) : side < 0 && i === 0 ? D(1) : D(2));
        }
      for (let i = 0; i < w; i++) at(side > 0 ? x + i : x - i, y + 5, W(0));
    }

  // The main cornice under the eaves he walks (the map's ledge lies over its crown): its crown, the dentils, the frieze's shade.
  for (let x = PAL_X0; x < PAL_X1; x++) {
    // Its crown is under the eaves he walks (the map's ledge); past the ledge's end the roof's slate comes down over it, so
    // there is no lit top where there is nothing to stand on.
    for (let y = 112; y < 116; y++) at(x, y, x < 213 * TILE ? (y === 115 ? S(0) : S(1)) : D(2));
    at(x, 116, D(0));
    at(x, 117, D(3));
    at(x, 118, x % 3 === 2 ? D(0) : D(2));
    at(x, 119, x % 3 === 2 ? D(0) : D(1));
    at(x, 120, D(3));
    at(x, 121, D(1));
    at(x, 122, W(0));
  }

  // The string course under the top floor's windows, and the band course over the rusticated ground floor.
  for (let x = PAL_X0; x < PAL_X1; x++) {
    if (!(x >= COLUMNS[0] - 1 && x < COLUMNS[5] + 7)) {
      at(x, 163, D(3));
      at(x, 164, D(2));
      at(x, 165, W(0));
    }
    if (!inPortico(x)) {
      at(x, 204, D(3));
      at(x, 205, D(2));
      at(x, 206, D(2));
      at(x, 207, D(1));
      at(x, 208, W(0));
    }
  }
  // The ground floor's rustication: a channel every six rows, its top in shadow, the course under it lit along its top.
  for (let y = 214; y < 248; y += 6)
    for (let x = PAL_X0; x < PAL_X1; x++) {
      if (inPortico(x)) continue;
      at(x, y, W(0));
      at(x, y + 1, W(3));
    }
  // The plinth, of pale granite, its joints; no lit top over a shadow, so it does not read as a step over the terrace he walks.
  for (let x = PAL_X0; x < PAL_X1; x++) {
    at(x, 248, D(1));
    for (let y = 249; y < 256; y++) at(x, y, y === 252 && x % 12 === 0 ? D(1) : D(2));
  }

  // A window: its frame lit on the left and over its head, shaded right and under; two casements, the glass dark under the head
  // (the reveal's shadow), a transom, a glint at the top left; the sill under it lit along its top, its shadow on the wall.
  const window = (x: number, y: number, w: number, h: number, transom: number) => {
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        let c: string;
        if (j === 0) c = i === w - 1 ? D(1) : D(3);
        else if (j === h - 1) c = D(1);
        else if (i === 0) c = D(3);
        else if (i === w - 1) c = D(1);
        else if (i === Math.floor(w / 2) || j === transom) c = D(2);
        else if (j === 1 || i === w - 2) c = G(0);
        else if (j === 2 && i === 1) c = G(2);
        else c = G(1);
        at(x + i, y + j, c);
      }
    run(x - 1, y + h, w + 2, 1, D(3));
    at(x + w, y + h, D(1));
    run(x - 1, y + h + 1, w + 2, 1, W(0));
  };
  /** A cornice hood over a window: lit along its top, its face, the shadow it throws. */
  const hood = (x: number, y: number, w: number) => {
    run(x - 1, y, w + 2, 1, D(3));
    run(x - 1, y + 1, w + 2, 1, D(2));
    at(x + w, y + 1, D(1));
    run(x, y + 2, w, 1, W(0));
  };
  /** A small pediment over a window, its base on row `y`: two pixels in for every row up, its left slope lit, its right in shade, the shadow under it. */
  const pediment = (x: number, y: number, w: number) => {
    const a0 = x - 1;
    const b0 = x + w;
    for (let r = 0; a0 + 2 * r <= b0 - 2 * r; r++) {
      const a = a0 + 2 * r;
      const b = b0 - 2 * r;
      for (let px = a; px <= b; px++) {
        let c = W(1);
        if (r === 0) c = px === b0 ? D(1) : D(2);
        else if (b - a <= 2) c = D(3);
        else if (px <= a + 1) c = D(3);
        else if (px >= b - 1) c = D(1);
        at(px, y - r, c);
      }
    }
    run(x, y + 1, w, 1, W(0));
  };
  /** A sunk panel under a window: its top and left in shadow, its bottom and right lit. */
  const panel = (x: number, y: number, w: number, h: number) => {
    run(x, y, w, 1, W(1));
    run(x, y, 1, h, W(1));
    run(x, y + h - 1, w, 1, W(3));
    run(x + w - 1, y, 1, h, W(3));
  };

  // The windows of the wings, the pavilions and the middle's flanks, floor by floor.
  for (const cx of BAYS) {
    const x = cx - 3;
    const pav = pavilion(cx) || (cx > MID0 && cx < MID1);
    window(x, FLOOR2[0], 7, FLOOR2[1], 5);
    window(x, FLOOR1[0], 7, FLOOR1[1], 7);
    if (pav) pediment(x, FLOOR1[0] - 2, 7);
    else hood(x, FLOOR1[0] - 3, 7);
    panel(x, 197, 7, 5);
    window(x, FLOOR0[0], 7, FLOOR0[1], 6);
    // The ground floor's hood: where the map's cornice lies over it (by the portico), the consoles that carry it instead.
    if ((cx > 222 * TILE && cx < 226 * TILE) || (cx > 234 * TILE && cx < 238 * TILE)) {
      const first = cx === 222 * TILE + 8 || cx === 234 * TILE + 8;
      for (const dx of first ? [-5, 10] : [10]) {
        at(x + dx, 229, D(3));
        at(x + dx + 1, 229, D(2));
        at(x + dx + 2, 229, D(1));
        at(x + dx, 230, D(3));
        at(x + dx + 1, 230, D(1));
        at(x + dx + 1, 231, D(2));
        at(x + dx + 2, 231, W(0));
        at(x + dx + 2, 230, W(0));
      }
    } else hood(x, 225, 7);
  }

  // The middle: over the balcony a giant order of six columns from the cornice down behind the balustrade, the windows between them;
  // under it the portico, six columns under the balcony, the great door behind them in shadow.
  // The portico's back wall, in shadow, darker under the balcony's slab and beside each column.
  for (let y = 197; y < 248; y++)
    for (let x = COLUMNS[0] - 1; x < COLUMNS[5] + 7; x++) at(x, y, y < 201 ? W(0) : hash(x >> 1, y, 3, 55) < 0.03 ? W(0) : W(1));
  // The great door between the middle columns: a stone surround, a fanlight over it, two leaves of dark oak in panels, their handles.
  const door0 = AXIS - 8;
  for (let y = 205; y < 248; y++) {
    at(door0, y, D(3));
    at(door0 + 15, y, D(1));
  }
  for (let i = 0; i < 16; i++) at(door0 + i, 205, i < 15 ? D(3) : D(1));
  for (let y = 206; y < 213; y++)
    for (let i = 1; i < 15; i++) {
      const dx = i - 7.5;
      const dy = y - 213;
      const r = Math.sqrt(dx * dx + dy * dy);
      at(door0 + i, y, r > 7.4 ? D(2) : r > 6.4 ? D(0) : i === 7 || i === 8 || Math.abs(Math.abs(dx) - Math.abs(dy)) < 0.6 ? D(2) : r > 5.5 ? G(0) : G(1));
    }
  for (let i = 1; i < 15; i++) at(door0 + i, 213, D(2));
  for (let y = 214; y < 248; y++)
    for (let i = 1; i < 15; i++) {
      const leaf = i < 8 ? i - 1 : i - 8;
      let c = O(2);
      if (leaf === 0 || y === 214) c = O(0);
      else if (leaf === 6) c = O(1);
      else {
        const py = (y - 216) % 15;
        const inPanel = leaf >= 2 && leaf <= 4 && py >= 0 && py < 11 && y < 246;
        if (inPanel) c = py === 0 || leaf === 2 ? O(3) : py === 10 || leaf === 4 ? O(0) : O(2);
      }
      at(door0 + i, y, c);
    }
  at(door0 + 6, 232, METAL.brass);
  at(door0 + 9, 232, METAL.brass);
  // The columns: shafts shaded as round (lit at their left third, in shade at their right), capitals and bases; each throws its
  // shadow on the wall to its right.
  const shaft = (x: number, y0: number, y1: number) => {
    const ramp = [D(2), D(3), D(3), D(2), D(1), D(0)];
    for (let y = y0; y < y1; y++) {
      for (let i = 0; i < 6; i++) at(x + i, y, ramp[i]);
      at(x + 6, y, W(0));
      at(x + 7, y, y % 2 ? W(0) : W(1));
    }
  };
  for (const x of COLUMNS) {
    // Under the balcony: Tuscan, a plain capital and a base on the plinth.
    shaft(x, 200, 245);
    run(x - 1, 197, 8, 1, D(3));
    at(x + 7, 197, D(1));
    run(x - 1, 198, 8, 1, D(2));
    at(x + 6, 198, D(1));
    run(x, 199, 6, 1, D(1));
    run(x - 1, 245, 8, 1, D(3));
    run(x - 1, 246, 8, 1, D(2));
    run(x - 1, 247, 8, 1, D(0));
    // Over it: the giant order, Corinthian, its capital's leaves in light and shade.
    shaft(x, 127, 184);
    run(x - 1, 123, 8, 1, D(3));
    at(x + 7, 123, D(1));
    for (let i = -1; i < 7; i++) at(x + i, 124, i === -1 || i === 6 ? D(0) : D(2));
    for (let i = 0; i < 6; i++) at(x + i, 125, i % 2 === 0 ? D(3) : D(1));
    for (let i = 0; i < 6; i++) at(x + i, 126, i % 2 === 1 ? D(3) : D(1));
  }
  // Between the giant columns: the main floor's windows, the balcony's door in the middle, the top floor's over them.
  const gaps = [COLUMNS[0] + 8, COLUMNS[1] + 8, COLUMNS[3] + 8, COLUMNS[4] + 8];
  for (const x of gaps) {
    window(x + 1, FLOOR2[0], 6, FLOOR2[1], 5);
    window(x + 1, FLOOR1[0], 6, FLOOR1[1] - 2, 7);
    hood(x + 1, FLOOR1[0] - 3, 6);
  }
  window(AXIS - 4, FLOOR2[0], 9, FLOOR2[1], 5);
  window(AXIS - 4, FLOOR1[0] - 6, 9, 191 - FLOOR1[0] + 6, 9);
  pediment(AXIS - 4, FLOOR1[0] - 8, 9);

  // The pediment over the middle, on the eaves: its raking cornices lit along the left slope and in shade along the right, the
  // tympanum recessed in the shade they throw.
  for (let y = APEX; y < 112; y++) {
    const half = ((y - APEX) / (112 - APEX)) * ((MID1 - MID0) / 2);
    for (let x = Math.ceil(AXIS - half); x < AXIS + half; x++) {
      const d = Math.min(x - (AXIS - half), AXIS + half - x) * ((112 - APEX) / ((MID1 - MID0) / 2));
      const left = x < AXIS;
      let c: string;
      if (d < 1.1) c = left ? D(3) : D(1);
      else if (d < 2.2) c = D(2);
      else if (d < 3.1) c = D(0);
      else if (d < 4.6) c = left ? W(0) : W(1);
      else c = hash(x, y, 2, 56) < 0.04 ? W(2) : W(1);
      at(x, y, c);
    }
  }
}

/** The palace: its piece while it is on the screen; its windows' panes lit after dark (the dark between them, a frame's), the flag on its pole. */
function palace(v: View) {
  if (seen(PAL_X0 - 2, PAL_X1 + 2)) {
    prop("palace", [PLASTER, DRESSING, PANES, PAL_SLATE, PAL_OAK], "front", PAL_X1 - PAL_X0, PAL_FOOT - PAL_TOP, PAL_X0, PAL_TOP, palaceFront);
    for (const cx of BAYS) {
      const x = cx - 3;
      for (const [y, h] of [FLOOR2, FLOOR1, FLOOR0]) {
        light(x + 1, y + 1, 2, h - 2);
        light(x + 4, y + 1, 2, h - 2);
      }
    }
    for (const x of [COLUMNS[0] + 9, COLUMNS[1] + 9, COLUMNS[3] + 9, COLUMNS[4] + 9]) {
      light(x + 1, FLOOR2[0] + 1, 2, FLOOR2[1] - 2);
      light(x + 1, FLOOR1[0] + 1, 2, FLOOR1[1] - 4);
    }
    light(AXIS - 3, FLOOR1[0] - 5, 3, 191 - FLOOR1[0] + 4);
    light(AXIS + 1, FLOOR1[0] - 5, 3, 191 - FLOOR1[0] + 4);
  }
  R(POLE_X, 2 * TILE, 1, APEX - 2 * TILE, METAL.flagpole);
  R(POLE_X - 1, 2 * TILE - 2, 3, 2, METAL.brass);
  if (v.flourish === null) flagFlying(POLE_X + 1, 2 * TILE - 1, v.t);
}


// The parade's children, the banners' bearers and the King's Guard, drawn as frames (order 24; way 3, ADR 0045): a ramp
// to each material, lit from the top left; they walk in four frames by the distance they go, so their feet hold, and
// the children's little flags flutter in three. They cannot hurt him: outlined in the calm pale (order 22), and kept
// (`outlined` paints each shape once and copies it after).
const KID_DRESS = [PARADE.bunadRed, PARADE.bunadBlue, PARADE.bunadGreen, SWEATER, PARADE.russ];
/**
 * Order 146: they walk in his lane, in his blue, and he was lost among them. So nothing pale and no flag is within his own height over the
 * street: they have no outline (they are the backdrop now, not things: ADR 0128 amends 0044), their colours lie in a warm shade, a
 * step from one another where they had a ramp each, and their flags are held up over his head on longer sticks.
 */
const IN_SHADE = mix(mix(MASONRY.lintel, P.earth, 0.3), INK, 0.6);
const shaded = (c: string, k = 0.5) => mix(c, IN_SHADE, k);
/** How many pixels longer the stick is than the hand's flag was. */
const HELD_UP = 9;
/** A child, 11 x 17 from one pixel behind it (its flag over that): hair, a face lit at the front with an eye, the dress or sweater lit at the shoulder with the bunad's blouse, stockings and shoes, a hand on the flag's stick. */
const KID_TOP = [".hHhh.", ".sSSe.", ".zsSS.", "..zs..", ".dbbDS", "ddDDDd", ".dDDd.", ".dDDd.", ".kddk."];
const KID_LEGS = [[".k..k.", ".k..k.", "kk.kk."], ["..k.k.", "..k.k.", ".kkkk."], ["..kk..", "..kk..", "..kkk."], [".k...k", ".k...k", "kk..kk"]];
/** The flag in a child's hand, 7 x 5, in three waves (order 26, section 3b: at 5 x 4 it read as stripes): Norway's, its cross nearer the stick. */
const KID_FLAG = HAND_WAVES.map((dip) => handFlag(dip).map((row) => row.replace(/b/g, "v").replace(/R/g, "y").replace(/q/g, "Q")));
const kidFrames = new Map<string, ReturnType<typeof frame>>();
function kidFrame(i: number, step: number, wave: number) {
  const key = `${i % 5} ${i % 3} ${step} ${wave}`;
  let f = kidFrames.get(key);
  if (!f) {
    const dress = KID_DRESS[i % 5];
    const hair = i % 3 ? P.woodDark : PARADE.fringe;
    const ink: Record<string, string> = {
      h: shaded(hair, 0.6),
      H: shaded(hair),
      s: shaded(SKIN),
      S: shaded(SKIN, 0.42),
      z: shaded(SKIN, 0.58),
      e: INK,
      b: shaded(PARADE.blouse, 0.62),
      D: shaded(dress),
      d: shaded(dress, 0.62),
      k: mix(IN_SHADE, INK, 0.5),
      t: PARADE.pole,
      r: FLAG.red,
      y: mix(FLAG.red, WHITE, 0.2),
      Q: mix(FLAG.red, INK, 0.25),
      W: FLAG.white,
      v: FLAG.blue,
      B: FLAG.blue
    };
    f = frame(`parade child ${key}`, ink, [KID_TOP, 0, 4 + HELD_UP], [KID_LEGS[step], 0, 13 + HELD_UP], [Array.from({ length: 9 + HELD_UP }, () => "t"), 5, 0], [KID_FLAG[wave], 6, 0]);
    kidFrames.set(key, f);
  }
  return f;
}

/** Children in the parade: a bunad or a sweater, a flag held up; they walk up the street with the banners, and cannot hurt him. */
export function paradeKid(x: number, ground: number, i: number, t: number) {
  // Their feet by the distance they have walked (with reduced motion they stand: the parade does not move).
  const step = ((Math.floor(x / 3) + i) % 4 + 4) % 4;
  const wave = view.reduced ? 0 : Math.floor((t + i * 7) / 9) % 3;
  // Copied, not painted run by run: without an outline nothing else keeps their picture, and it cost two milliseconds a frame.
  copied(kidFrame(i, [0, 1, 3, 2][step], wave), x - 1, ground - 16 - HELD_UP);
}

/**
 * Where the first pigeon walks (columns 10 to 17), the first enemy he meets: the parade starts past it and the crowd waves no
 * flag over it, so it is seen on plain street (order 31). Drawing only: the pigeon, the banners and the rules are as they were.
 */
const FIRST_FOE = [9 * TILE, 18 * TILE] as const;
/**
 * Where no flag is held up out of the crowd (order 48): over the first pigeon's stretch (order 31), and where each balloon cart walks,
 * a few pixels either side, so no flag at the near kerb stands across a cart (they did at columns 112 and 172: "a muddle of red").
 * The flags' places, not the carts': the carts walk where the pigeons walked.
 * Order 63: and where the pigeons peck on the palace square's gravel (order 55's answer, drawn behind the crowd): the flags held up
 * at the near kerb stood across two of the three, so at a phone's size they were not seen at all.
 */
const SQUARE_PIGEONS = [
  { x: 205 * TILE + 4, y: 19 * TILE, facing: -1 },
  { x: 206 * TILE + 9, y: 19 * TILE, facing: 1 },
  { x: 208 * TILE + 2, y: 19 * TILE, facing: -1 }
] as const;
const FLAGLESS: readonly (readonly [number, number])[] = [
  FIRST_FOE,
  ...ENEMIES.filter((e) => e.drawAs === "balloons").map((e) => [(e.c - (e.range ?? 0)) * TILE - 6, (e.c + (e.range ?? 0) + 1) * TILE + 6] as const),
  [SQUARE_PIGEONS[0].x - 6, SQUARE_PIGEONS[2].x + 8]
];

/**
 * The parade between the banners: children walking up the street, a step behind his line. They join it past the first
 * pigeon's stretch, each pair rising out of the crowd over its first steps as the banners do (it was there at once before).
 */
function parade(t: number) {
  const span = 46;
  const shift = view.reduced ? 0 : (t * BANNER_SPEED) % span;
  for (let x = 8 * TILE + shift; x < 196 * TILE; x += span) {
    // Where they walked before order 31, each pair as before; none over the first pigeon's stretch.
    if (x < FIRST_FOE[1] || !seen(x - 8, x + 40)) continue;
    // Nor behind a dig (order 146): walking there they made its far edge a street, and both who were asked would have stood on it.
    if (inDig(x + 7)) continue;
    const g = streetY(x) + Math.max(0, Math.round(16 - (x - FIRST_FOE[1]) / 2));
    paradeKid(Math.round(x), g - 1, Math.floor(x / span), t);
    paradeKid(Math.round(x) + 14, g - 1, Math.floor(x / span) + 2, t);
  }
}

/** A banner: its crossbar is the ledge he stands on, the cloth hangs below, two bearers carry it up the street. */
function drawBanner(i: number, at: { x: number; y: number }, t: number) {
  const school = i === SCHOOL;
  const colors: [string, string][] = [
    [PARADE.silkRed, PARADE.fringe],
    [PARADE.silkBlue, PARADE.fringe],
    [PARADE.silkGreen, PARADE.fringe],
    [PARADE.silkCream, PARADE.silkRed]
  ];
  const [cloth, trim] = colors[i % colors.length];
  const { x, y } = at;
  const street = streetY(x + TILE);
  // Rising out of the crowd or sinking into it: only what is above the street shows.
  if (y > street - 4) return;
  // Two poles down to the bearers' hands.
  for (const px of [x + 1, x + 2 * TILE - 3]) R(px, y - 2, 2, Math.max(0, street - 10 - y + 2), PARADE.pole);
  R(x + 1, y - 4, 2, 2, PARADE.fringe);
  R(x + 2 * TILE - 3, y - 4, 2, 2, PARADE.fringe);
  // The crossbar: what he stands on.
  ledge(x, y, BANNER_BAR, true, false, false);
  ledge(x + TILE, y, BANNER_BAR, false, true, false);
  // The cloth under it, swinging a pixel with the march.
  const sway = view.reduced ? 0 : Math.floor((t + i * 13) / 18) % 2;
  const h = Math.min(school ? 26 : 22, street - 8 - y);
  if (school) schoolBanner(x, y, h, sway);
  else {
    R(x + 3 + sway, y + 5, 2 * TILE - 6, h, cloth);
    R(x + 3 + sway, y + 5, 2 * TILE - 6, 1, mix(cloth, WHITE, 0.25));
    for (let k = 0; k < 2 * TILE - 6; k += 2) R(x + 3 + sway + k, y + 5 + h, 1, 2, trim);
    // An emblem: a ring and a star.
    R(x + 12 + sway, y + 11, 8, 8, trim);
    R(x + 14 + sway, y + 13, 4, 4, cloth);
    R(x + 15 + sway, y + 14, 2, 2, trim);
  }
  // The bearers, on the street (behind the pond and the digs they walk along the far kerb).
  paradeKid(x - 1, street - 1, i, t);
  paradeKid(x + 2 * TILE - 4, street - 1, i + 1, t);
}

/** Capitals three pixels wide (Ø and N four, L two), five high: only the ones the school's banner needs. */
const GLYPHS: Record<string, string[]> = {
  H: ["101", "101", "111", "101", "101"],
  Ø: ["0111", "1001", "1011", "1101", "1110"],
  Y: ["101", "101", "010", "010", "010"],
  E: ["111", "100", "110", "100", "111"],
  N: ["1001", "1101", "1011", "1001", "1001"],
  A: ["010", "101", "111", "101", "101"],
  L: ["10", "10", "10", "10", "11"],
  S: ["111", "100", "111", "001", "111"],
  K: ["101", "101", "110", "101", "101"],
  O: ["010", "101", "101", "101", "010"]
};
const lettersWide = (s: string) => [...s].reduce((w, ch) => w + GLYPHS[ch][0].length + 1, -1);
/** Letters from GLYPHS, centred on x, their top at y; nothing below `bottom` (the cloth while it rises out of the crowd). */
function letters(s: string, x: number, y: number, bottom: number, color: string) {
  let lx = x - Math.floor(lettersWide(s) / 2);
  for (const ch of s) {
    const g = GLYPHS[ch];
    g.forEach((row, ry) => {
      if (y + ry >= bottom) return;
      for (let rx = 0; rx < row.length; rx++) if (row[rx] === "1") R(lx + rx, y + ry, 1, 1, color);
    });
    lx += g[0].length + 1;
  }
}
/** An open book: the pages, a line or two of writing on each, the spine and the cover's edge in gold. */
const BOOK = [".PPPP.PPPP.", "PPllPGPllPP", "PPPPPGPPPPP", "PllPPGPPllP", "GGGGGGGGGGG"];

/**
 * Høyenhall skole's banner, the school's big one on tall poles: navy silk, wider than the others and
 * hung the whole length of the crossbar, gold knobs on the crossbar's ends, a gold band along the
 * top, HØYENHALL over an open book and SKOLE under it, all in gold, and gold fringe.
 */
function schoolBanner(x: number, y: number, h: number, sway: number) {
  const left = x - 4 + sway;
  const w = 2 * TILE + 8;
  const top = y + 5;
  const bottom = top + h;
  const mid = left + w / 2;
  R(left, top, w, h, SCHOOL_SILK);
  R(left, top, w, 1, mix(SCHOOL_SILK, WHITE, 0.25));
  if (h > 2) R(left + 1, top + 1, w - 2, 1, PARADE.fringe);
  R(left, top + 2, 1, Math.max(0, h - 2), mix(SCHOOL_SILK, INK, 0.25));
  R(left + w - 1, top + 2, 1, Math.max(0, h - 2), mix(SCHOOL_SILK, INK, 0.25));
  letters("HØYENHALL", mid, top + 3, bottom, PARADE.fringe);
  BOOK.forEach((row, ry) => {
    if (top + 10 + ry >= bottom) return;
    for (let rx = 0; rx < row.length; rx++) {
      const ch = row[rx];
      if (ch !== ".") R(mid - 5 + rx, top + 10 + ry, 1, 1, ch === "P" ? PARADE.silkCream : ch === "l" ? mix(PARADE.silkCream, SCHOOL_SILK, 0.45) : PARADE.fringe);
    }
  });
  letters("SKOLE", mid, top + 17, bottom, PARADE.fringe);
  for (let k = 1; k < w - 1; k += 2) R(left + k, bottom, 1, 2 + (k % 4 === 1 ? 1 : 0), PARADE.fringe);
  // Round gold knobs on the crossbar's ends.
  for (const kx of [x - 4, x + 2 * TILE]) {
    R(kx + 1, y, 2, 1, mix(PARADE.fringe, WHITE, 0.45));
    R(kx, y + 1, 4, 2, PARADE.fringe);
    R(kx, y + 1, 1, 1, mix(PARADE.fringe, WHITE, 0.45));
    R(kx + 1, y + 3, 2, 1, mix(PARADE.fringe, INK, 0.3));
  }
}
const SCHOOL_SILK = mix(PARADE.silkBlue, INK, 0.25);
const BANNER_BAR: LedgeLook = { body: PARADE.pole, top: mix(PARADE.pole, WHITE, 0.3), edge: P.woodDark, joint: P.woodDark };

/** The King's Guard, 10 x 22 each: the hat with its plume (the ledge he rides is the line of hats) lit at its crown, a face, the dark uniform lit at the shoulder with its white belt, the rifle on the shoulder, legs marching in four frames by the distance they go. */
const GUARD_TOP = ["PPPPPPPppp", "pPppppppp.", "pppppppp..", "pppppppp..", "ppppppppg.", "..sSSs..g.", "..zsSe..g.", "..zss...g.", ".uUUUUuugG", ".uUUUUUug.", ".uuUUUUug.", ".uuUUUUu..", ".wwwwwww..", ".uuUUUUu..", ".uuuUUUu..", ".uuuuuuu.."];
const GUARD_LEGS = [
  ["..uu..uu..", "..uu..uu..", "..uu...uu.", ".uu....uu.", ".uu....uu.", "kkk....kkk"],
  ["..uu..uu..", "..uu..uu..", "...uu.uu..", "...uu.uu..", "...uu.uu..", "..kkk.kkk."],
  ["..uuuuuu..", "...uuuu...", "...uuuu...", "...uuuu...", "...uuuu...", "..kkkkkk.."],
  ["..uu..uu..", "..uu..uu..", "..uu..uu..", "..uu...uu.", "..uu...uu.", ".kkk...kkk"]
];
const GUARD_INK: Record<string, string> = { P: mix(PARADE.plume, WHITE, 0.22), p: PARADE.plume, s: SKIN, S: mix(SKIN, WHITE, 0.3), z: mix(SKIN, INK, 0.2), e: INK, U: mix(PARADE.guard, WHITE, 0.18), u: PARADE.guard, w: PARADE.guardBelt, g: METAL.lampPost, G: mix(METAL.lampPost, WHITE, 0.4), k: INK };
const GUARD_FRAMES = GUARD_LEGS.map((legs, k) => frame(`King's Guard, marching ${k + 1}`, GUARD_INK, [GUARD_TOP], [legs, 0, 16]));

/** The King's Guard: three in step under their hats, rifles on the shoulder; the paint on their hats says what they are for (no outline since order 146). */
function guards(at: { x: number; y: number }, t: number) {
  const step = ((Math.floor(at.x / 3) % 4) + 4) % 4;
  for (let k = 0; k < 3; k++) copied(GUARD_FRAMES[[0, 1, 3, 2][step]], at.x + 3 + k * TILE, at.y);
  void t;
}

/** Where the street is open: the manhole with its lid off, the ledge in it and the grate (order 141: the crowd stood before their edges and hid them). */
const OPEN_STREET = [132.5 * TILE, 138.5 * TILE] as const;
/** Where the crowd stands: one every seven pixels along the near kerb, but in the pond, in a dig, by an open manhole and past the palace square's middle. */
const crowdAt = (x: number) => !(inPond(x) || inDig(x) || inPond(x + 6) || inDig(x + 6) || (x + 6 > OPEN_STREET[0] && x < OPEN_STREET[1]) || x > 211 * TILE);
/** The top of a person's head in the crowd at x (one in every seven pixels): under the street's edge, all of them (order 146: they stood three pixels into it). */
const crowdHead = (x: number) => streetY(x) + 9 - (((Math.floor(x / 7) * 37) % 5) % 3);
/** The top of the flag one holds: beside the head, under the edge too, lifted (three pixels) or not. */
const crowdFlagTop = (x: number) => streetY(x) + 9;
/** Whether the one at x holds a flag up (every third, none over the first pigeon's stretch or where a cart walks). */
const crowdFlagAt = (x: number) => Math.floor(x / 7) % 3 === 0 && FLAGLESS.every(([a, b]) => x + 12 < a || x + 5 > b);

/**
 * What answers him (order 55, `alive/answers.ts`): someone in the crowd with a flag lifts it high and waves it as he passes close by,
 * and lowers it a second later (the crowd's own people and flags: nobody real, no new face); and pigeons pecking on the palace square's
 * gravel fly up as he comes onto the square, and are back once he has long gone (small and plain beside the glammed pigeons up the
 * street, which are larger, outlined and walk at him).
 */
/**
 * Order 56: no one lifts a flag within a tile of a coin, a bench's or the T-bane's mark or an enemy where it starts (a flag held up over
 * a coin could be taken for something to take, or for a pigeon's): there the flag stays down, as the crowd holds it.
 */
const CHEER_CLEAR = clearOf(MAP, "t", keepBoxes(ENEMIES).map((e) => ({ c: e.c, r: e.r, ...sizeOf(e) })));
const CHEER = cheer(
  "the crowd lifting its flags",
  0,
  7,
  Math.ceil((211 * TILE + 7) / 7),
  (i) => {
    const x = i * 7;
    if (!crowdAt(x) || !crowdFlagAt(x)) return null;
    const at = { x: x + 5, y: crowdFlagTop(x), ground: streetY(x) };
    // The lifted flag's box (its stick and cloth, three pixels up), a pixel wider all round, and up over the street to where they were held before order 146: the same people lift them.
    return CHEER_CLEAR({ x: at.x - 1, y: at.y - 19, w: 10, h: 28 }) ? at : null;
  },
  (x, y, k, up) => liftedFlag(x, y, k, up)
);
const ANSWERS = answers("slottet", [
  CHEER,
  flock("pigeons on the palace square", PIGEON, SQUARE_PIGEONS)
]);

/** The crowd along the near kerb: heads, hats and little flags, in front of the street; not solid. A flag lifted as he passes is drawn by `CHEER`. */
function crowd(t: number) {
  const x0 = Math.max(0, view.camX - 8);
  const x1 = view.camX + view.w + 8;
  for (let x = x0 - (x0 % 7); x < x1; x += 7) {
    if (!crowdAt(x)) continue;
    const k = Math.floor(x / 7);
    const head = crowdHead(x);
    // Drawn as frames since order 25 (`person` in alive/things.ts), each copied: shaded, and fewer rectangles.
    person(x, head - 1, [PARADE.bunadBlue, PAINT.ochre, PARADE.bunadRed, P.ironDark, PARADE.silkGreen][k % 5], [P.woodDark, INK, PARADE.fringe, P.earth][k % 4], false, k % 5 === 1);
    if (crowdFlagAt(x) && !cheerAt(CHEER, x + 5, t)) crowdFlag(x + 5, crowdFlagTop(x), view.reduced ? 0 : Math.floor((t + k * 11) / 9) % 2);
  }
}

/** The barriers round a dig: red and white boards on feet, in front. */
function barriers(c0: number, c1: number) {
  // A crowd barrier's end (order 28): its steel frame lit on the left, bars in it, the red bands across, its foot.
  for (const x of [c0 * TILE - 6, (c1 + 1) * TILE + 1]) {
    const g = streetY(x);
    prop("barrier", [BARRIER], "", 7, 9, x - 1, g - 9, (b) => {
      const S = (i: number) => tone(BARRIER, i);
      for (let y = 0; y < 8; y++) {
        dot(b, 1, y, S(3));
        dot(b, 5, y, S(1));
        for (const i of [2, 3, 4]) dot(b, i, y, (y >> 2) % 2 === 0 && y % 4 < 2 ? (i === 2 ? mix(PARADE.russ, WHITE, 0.2) : PARADE.russ) : i === 3 ? S(1) : S(2));
      }
      dot(b, 1, 0, S(3));
      pbox(b, 0, 8, 7, 1, INK);
    });
  }
}

/**
 * The chamber under the street (order 69: its back was the sky, a pale hole under Karl Johan at a phone's size, on every pass): an old
 * brick chamber in deep shade, its courses darker, the street's slab throwing its shadow along the top; the daylight down the manhole
 * and through the grate on its back wall; an iron pipe along it and rungs under the manhole. Rectangles, drawn only on the screen.
 */
const CHAMBER = { c0: 131, c1: 138, r0: 24, r1: 26, hole: 133, grate: [134, 137] } as const;
function chamber() {
  const x = CHAMBER.c0 * TILE;
  const w = (CHAMBER.c1 - CHAMBER.c0 + 1) * TILE;
  const y = CHAMBER.r0 * TILE;
  const h = (CHAMBER.r1 - CHAMBER.r0 + 1) * TILE;
  if (x + w < view.camX || x > view.camX + view.w) return;
  const wall = mix(BRICK.red, INK, 0.72);
  const joint = mix(BRICK.red, INK, 0.84);
  const lit = mix(BRICK.red, INK, 0.5);
  R(x, y, w, h, wall);
  for (let yy = y + 7; yy < y + h; yy += 5) R(x, yy, w, 1, joint);
  // The street's slab over it: its shadow along the chamber's top.
  R(x, y, w, 5, mix(INK, BRICK.red, 0.12));
  const hx = CHAMBER.hole * TILE;
  // Where the street is open, the slab is seen cut through behind the hole and the grate (order 151: the park's green stood there, under the street).
  const open = (CHAMBER.grate[1] + 1) * TILE - hx;
  R(hx, y - TILE + 1, open, TILE - 1, mix(INK, BRICK.red, 0.12));
  for (let k = 0; k < 3; k++) R(hx, y - TILE + 4 + k * 5, open, 1, joint);
  R(hx + 1, y - TILE + 1, TILE - 2, TILE - 1, mix(BRICK.red, INK, 0.6));
  // The daylight down the manhole, on the wall under it, and through the grate's bars.
  R(hx + 1, y, TILE - 2, 14, lit);
  R(hx + 3, y + 14, TILE - 6, 8, mix(BRICK.red, INK, 0.6));
  for (let gx = CHAMBER.grate[0] * TILE + 2; gx < (CHAMBER.grate[1] + 1) * TILE - 2; gx += 6) R(gx, y, 3, 12, mix(BRICK.red, INK, 0.58));
  // Iron rungs down from the manhole, and the old pipe along the wall.
  for (let k = 0; k < 4; k++) R(hx + 4, y + 2 + k * 6, TILE - 8, 1, PALETTE.ironDark);
  R(x, y + h - 14, w, 3, mix(PALETTE.ironDark, INK, 0.3));
  R(x, y + h - 14, w, 1, PALETTE.ironDark);
}

/** How deep the digs' broken far side is drawn, and the black it ends in. */
const DIG_DEEP = 40;
const HOLE = mix(INK, "#000000", 0.55);
/** The far side of a dig `w` wide, a pixel of it from the street's height down: shaded pavement to a ragged edge, its crust, earth, nothing. */
function digAt(x: number, y: number, w: number): string | null {
  const lump = Math.floor(x / 5) * 5 + 2;
  const low = 7 + Math.round(13 * Math.sin((Math.PI * (lump + 0.5)) / w) ** 0.7) + Math.floor(hash(lump, 3, 146) * 6) - (hash(x, 5, 146) < 0.3 ? 1 : 0);
  if (y < low) return mix(mix(GROUND.paving, INK, 0.62), HOLE, (y / low) * 0.6);
  if (y < low + 2) return mix(GROUND.pavingDot, INK, 0.5);
  const earth = low + 5 + Math.floor(hash(x >> 1, 7, 146) * 5);
  return y < earth ? mix(P.earth, INK, 0.62 + (y - low) * 0.03) : HOLE;
}
/**
 * Behind the pond and the digs the street goes on: a strip of its far side, where the parade walks.
 * Behind a dig only a thin far edge of it shows, dim, with the hole's shadow under it: the dig is a
 * dark hole with broken edges, not a slab to step on.
 */
function farKerbs() {
  for (const [c0, c1] of [[52, 58], DIG1, DIG2] as const) {
    const x = c0 * TILE;
    const w = (c1 - c0 + 1) * TILE;
    const y = streetY(x);
    if (c0 === 52) {
      R(x, y - 3, w, 3, GROUND.paving);
      R(x, y - 3, w, 1, mix(GROUND.paving, WHITE, 0.4));
      R(x, y, w, 4, GROUND.pavingDot);
      continue;
    }
    // The hole (order 146: its earth began in a straight line at the street's height, brown and lit, and both who were asked where one can
    // stand took it for the street, before and after it was darkened). It has no level line now: the pavement beyond it lies in shade and
    // breaks off low and ragged, lowest in the middle, a crust of asphalt and a hand of earth under it, and then it is black, however tall
    // the screen.
    for (let k = 0; k < 4; k++) R(x, y - 12 + k * 3, w, 3, `rgba(16, 14, 18, ${0.14 + k * 0.13})`);
    // No light on it: the light's finish puts a lit row along the top of whatever is a piece, and that was a street's edge again.
    const lit = DRESS.now;
    DRESS.now = null;
    drawProp(custom(`slottet dig ${w}`, w, DIG_DEEP, (px, py) => digAt(px, py, w)), x, y, w);
    DRESS.now = lit;
    R(x, y + DIG_DEEP, w, 1236, HOLE);
    // The water main it was dug for, cut through: an end of it at either side, and the drip.
    for (const [px, n] of [[x, 13], [x + w - 19, 19]] as const) {
      R(px, y + 33, n, 4, mix(P.ironDark, INK, 0.45));
      R(px, y + 33, n, 1, mix(P.ironDark, INK, 0.15));
    }
    R(x + 13, y + 34, 1, 5, mix(P.ironDark, INK, 0.6));
    // Broken asphalt where the street stops, at either side, cut ragged.
    for (const [ex, dir] of [[x, 1], [x + w - 1, -1]] as const)
      for (let k = 0; k < 6; k++) R(ex + dir * k, y + Math.floor(k * 1.5), 1, Math.max(1, 5 - k), mix(GROUND.pavingDot, INK, 0.3));
  }
}

/** Balconies and cornices: stone balusters on the ledges of the map, so they read as balconies. */
function balusters(c0: number, c1: number, r: number) {
  const y = r * TILE;
  R(c0 * TILE, y - 9, (c1 - c0 + 1) * TILE, 2, MASONRY.worn);
  // Each baluster turned (order 28; order 40: it was a bar two wide, nicked at its waist): a vase three wide, lit on its left and
  // shaded on its right, under its square cap a narrow neck, the swelling of its body, a neck again and its foot.
  const BODY = [[3, 2, 1], [-1, 2, -1], [3, 2, 1], [3, 2, 1], [-1, 2, 1], [-1, 2, -1], [3, 2, 0]];
  for (let x = c0 * TILE + 2; x < (c1 + 1) * TILE - 3; x += 4)
    prop("baluster", [BALUSTER], "", 3, 7, x, y - 7, (b) => BODY.forEach((row, k) => row.forEach((i, c) => dot(b, c, k, i < 0 ? null : tone(BALUSTER, i)))));
}
/** A crowd barrier's steel, in the grey it was. */
const BARRIER: Stuff = { name: "barrier", ramp: [mix(P.iron, INK, 0.45), mix(P.iron, INK, 0.25), mix(P.iron, INK, 0.1), P.iron] };
/** A balcony's stone. */
const BALUSTER: Stuff = { name: "baluster", ramp: [mix(MASONRY.worn, INK, 0.3), mix(MASONRY.worn, INK, 0.16), mix(MASONRY.worn, INK, 0.1), MASONRY.worn] };

/** The railing in front of the pond. */
function pondRail() {
  railing("tube", 52 * TILE, 59 * TILE, 25 * TILE + 3, 7, 8, CAST);
}

/** The street's surface where it slopes: the same setts as the flat, laid along the slope. */
function slopes() {
  for (const ramp of SLOPES) {
    const xs = ramp.points.map((p) => p[0]);
    // Only where it is on the street's canvas (order 21; what is off the screen is not drawn, ADR 0041).
    const end = Math.min(Math.max(...xs), view.camX + view.w + 1);
    for (let x = Math.max(Math.min(...xs), view.camX - 1); x < end; x++) {
      const y = Math.round(rampHeight([ramp], x) ?? 0);
      R(x, y, 1, 4, GROUND.paving);
      R(x, y + 4, 1, 1, GROUND.pavingDot);
      if ((x + y) % 4 === 0) R(x, y + 1 + (x % 3), 1, 1, GROUND.pavingDot);
      R(x, y + 5, 1, Math.ceil((y + 5) / TILE) * TILE - y - 5 + TILE, UNDER);
    }
  }
}
const UNDER = mix(GROUND.pavingFill, INK, 0.1);
const PAVING = { top: GROUND.paving, dot: GROUND.pavingDot, fill: UNDER, kind: "paving" } as const;
/** Where the palace square begins: the top of the last slope (order 52). */
const SQUARE = 196;
/** Its gravel, pale and grey, a little warm (a warmer gravel came near a coin's glint and his skin). */
const GRAVEL = { top: "#c6c0b4", dot: "#9e978b", fill: UNDER, kind: "gravel" } as const;
/** The square's lamps: at its near side, by the slope's top, and its far side, by the terrace's corner. */
const SQUARE_LAMPS = [198 * TILE + 6, 210 * TILE + 2];

/** Ground under the street, and under slopes: setts in courses, darker the deeper (four steps of it), from the textured set (order 26). */
const UNDERS: Grain[] = [0, 1, 2, 3].map((d) => {
  const base = mix(UNDER, INK, d * 0.14);
  return { name: `sl-under ${d}`, kind: "blocks", ramp: [mix(base, INK, 0.3), mix(base, INK, 0.2), base, mix(base, WHITE, 0.1)], h: 4, w: 6, off: 3, round: true, flat: true };
});
function under(c: number, r: number, x: number, y: number, map: TileMap) {
  const depth = Math.max(0, r * TILE - streetY(x + 8));
  textured(UNDERS[Math.min(3, Math.round(depth / 40))], c, r, x, y, map, null);
}
/** The terrace's stone under the palace: dressed blocks in courses (order 26). */
const TERRACE: Grain = { name: "sl-terrace", kind: "blocks", ramp: [STONE.dark, STONE.base, STONE.light, mix(STONE.light, WHITE, 0.15)], h: 8, w: 8, off: 4 };


/** The flourish after the rune: the royal family steps out on the balcony and waves, and the flag runs up the palace's pole. */
function flourish(age: number) {
  const bx = 228 * TILE;
  const y = 12 * TILE;
  // Three small figures step out and wave.
  const out = Math.min(3, Math.floor(age / 12));
  const people = [
    { dx: 8, coat: PARADE.guard, hat: INK },
    { dx: 24, coat: PARADE.bunadRed, hat: PARADE.silkCream },
    { dx: 40, coat: SWEATER, hat: P.woodDark }
  ];
  people.slice(0, out).forEach((p, k) => {
    const wave = view.reduced ? 0 : Math.floor((age + k * 5) / 8) % 2;
    R(bx + p.dx, y - 12, 4, 3, SKIN);
    R(bx + p.dx, y - 13, 4, 1, p.hat);
    R(bx + p.dx - 1, y - 9, 6, 9, p.coat);
    R(bx + p.dx + 5, y - 13 - wave, 1, 4, SKIN);
  });
  // The flag runs up the pole on the roof.
  const k = Math.min(1, age / 60);
  flagFlying(POLE_X + 1, Math.round(APEX - 10 - (APEX - 10 - 2 * TILE) * k) - 1, age);
}

/** The far hills, with the ski jump on the ridge, small: the next stop. */
/**
 * Order 114 (#152): from the Palace the far hills are the ridge to the north-west over the roofs (they were `drawOsloHills`, the far
 * side of the fjord that Langkaia looks over): Holmenkollåsen and Vettakollen, wooded to their tops, lower and longer than from the
 * park, Tryvannshøgda's crest paler behind; a villa's pale wall here and there on the lower slopes. The jump and the tower as before.
 */
function ridgeHills(lift: number) {
  const base = (BASE + 2 * TILE) - 20 - lift;
  const crest = mix(LAND.forest, LAND.farHills, 0.62);
  const wood = mix(LAND.forest, LAND.farHills, 0.42);
  const tops = mix(LAND.forestDark, LAND.farHills, 0.4);
  const villa = mix(PAINT.farWhite, LAND.farHills, 0.35);
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.12);
    const back = 33 + 5 * Math.sin(wx * 0.0027 + 1.9) + 2 * Math.sin(wx * 0.013);
    const h = 21 + 6 * Math.sin(wx * 0.0052 + 0.8) + 3 * Math.sin(wx * 0.019 + 1.1);
    column(x, base - back, base - h, crest);
    column(x, base - h, base + lift, wood);
    if ((Math.floor(wx / 2) * 7 + 11) % 11 === 0) column(x, base - h, base - h + 2, tops);
    if (Math.floor(wx) % 29 === 11 && h > 16) column(x, base - Math.round(h * 0.4), base - Math.round(h * 0.4) + 1, villa);
  }
}

/**
 * How far the city and the hills behind the street are raised where he is (order 20): as far as Karl Johan has
 * climbed from its foot, so up by the palace they still stand over the crowd instead of sinking out of the view,
 * and as far again as the view has climbed over the street (high on the banners). Nothing at the street's foot.
 */
const high = (him: number) => climbed(Math.min(ROWS * TILE, streetY(him) + 2 * TILE + 8), 60);
const up = (him: number) => Math.round(high(him));
const raised = (him: number) => BASE - streetY(him) + up(him);

function farHills(sky: Sky, him: number) {
  const lift = raised(him);
  ridgeHills(lift);
  void sky;
  // The ridge to the north-west over the roofs (order 44: it was a white line two pixels long, over nothing): Holmenkollen's
  // jump, the next stop, seen from the town, and the TV tower above and behind it, a little to its right.
  drawFar(ridge(), layerX(3100, 0.12) - 18, BASE - 40 - lift);
}

/** The ridge with the jump and the TV tower, small and far: forested, higher to the right; the jump's tower and its steep inrun with the landing hill's clearing under it; the tower's thin shaft, its collar, its mast. */
const ridge = () =>
  farPiece("slottet ridge", 40, 34, (b) => {
    const wood = mix(LAND.forestDark, LAND.farHills, 0.35);
    for (let x = 0; x < 40; x++) {
      const h = Math.max(1, Math.round(14 + 6 * Math.sin((Math.PI * Math.min(x, 20)) / 40) + (x > 20 ? 4 * Math.sin((Math.PI * (x - 20)) / 30) : 0) - (x > 32 ? (x - 32) * 1.4 : 0)) + ((x * 5) % 7 === 0 ? 1 : 0));
      b.fill(x, 1, 1, h, x < 14 ? mix(wood, LAND.farHills, 0.12) : wood);
    }
    const grass = mix(LAND.forest, PAINT.trim, 0.45);
    for (let u = 12; u <= 17; u++) b.fill(13 - Math.round((18 - u) * 0.5), 2 + Math.round((18 - u) * 1), u, u, grass);
    for (let k = 0; k < 4; k++) b.fill(10 + k, 1, 24 - Math.round(k * 1.7), 25 - Math.round(k * 1.7), PAINT.trim);
    b.fill(9, 1, 18, 26, PAINT.trim);
    b.fill(8, 3, 27, 27, lighter(STONE.light, 0.3));
    const concrete = mix(PAINT.trim, STONE.light, 0.45);
    b.fill(27, 1, 20, 29, concrete);
    b.fill(26, 3, 27, 28, lighter(concrete, 0.1));
    b.fill(27, 1, 30, 34, darker(concrete, 0.25));
  });

/** The city between: roofs in pale colours, and flags on every pole. Raised with the street (`raised`). */
function cityRoofs(t: number, him: number) {
  const ground = BASE - 8 - raised(him);
  for (const far of [true, false]) for (let i = 0; i < 40; i++) {
    // Every other one a little farther, slower, and drawn first (order 23: more speeds, split from what the layer has).
    if ((i % 2 === 1) !== far) continue;
    const wx = i * 110 + ((i * 37) % 50);
    const x = spedX(far ? (wx * 0.2) / 0.16 : wx, far ? 0.16 : 0.2, 0.2);
    if (x < -40 || x > view.w + 10) continue;
    const h = 24 + ((i * 53) % 26);
    const w = 22 + ((i * 29) % 18);
    const color = FACADE.blocks[i % FACADE.blocks.length];
    // Its walls go on down to the street (as far as the view has climbed over it).
    box(x, ground - h, w, h + up(him), color);
    box(x, ground - h, w, 2, mix(color, WHITE, 0.3));
    for (let y = ground - h + 5; y < ground - 4; y += 6) for (let wx2 = x + 3; wx2 < x + w - 3; wx2 += 5) {
      box(wx2, y, 2, 3, mix(color, INK, 0.25));
      lit(wx2, y, 2, 3);
    }
    if (i % 2 === 0) {
      box(x + w / 2, ground - h - 12, 1, 12, METAL.flagpole);
      const wave = view.reduced ? 0 : Math.floor(t / 15 + i) % 2;
      // Norway's flag, 7 x 5 (order 26, section 3b: at 6 x 4 it had no white either side of its blue): red, the white
      // cross, the blue one in it, its upright nearer the pole.
      const fx = x + w / 2 + 1;
      const fy = ground - h - 12 + wave;
      box(fx, fy, 7, 5, FLAG.red);
      box(fx + 1, fy, 3, 5, FLAG.white);
      box(fx, fy + 1, 7, 3, FLAG.white);
      box(fx + 2, fy, 1, 5, FLAG.blue);
      box(fx, fy + 2, 7, 1, FLAG.blue);
    }
  }
}

/** Karl Johan's trees, just behind the street, in their first green. */
function nearTrees() {
  for (const far of [true, false]) for (let i = 0; i < 60; i++) {
    // Every other one a little farther, slower, and drawn first (order 23: more speeds, split from what the layer has).
    if ((i % 2 === 1) !== far) continue;
    const wx = i * 70 + 20;
    const x = spedX(far ? (wx * 0.4) / 0.3 : wx, far ? 0.3 : 0.4, 0.4);
    if (x < -20 || x > view.w + 20) continue;
    const g = streetY(wx) - 6;
    box(x, g - 30, 2, 30, PLANTS.bark);
    // Order 88: its crown in clumps (`alive/crown.ts`), drawn once and copied.
    stamp(`sl-near ${i % 6}`, Math.round(x) - 8, g - 47 - view.camY, 18, 19, () => {
      const c = crown(18, 19, i % 6, { clump: 0.85 });
      for (let yy = 0; yy < 19; yy++) for (let xx = 0; xx < 18; xx++) if (c[yy * 18 + xx] >= 0) R(xx, yy, 1, 1, BIRCH_LEAF[c[yy * 18 + xx]]);
    });
  }
}

/** Its own sky (order 82, `docs/games/COLOUR.md`): a bright holiday noon: a deep clear blue, the sun high, big white clouds. */
const LOOKS: LevelDef["looks"] = { day: { top: "#3f8fe6", low: "#dff0fa", sun: { x: 0.62, up: 120, colour: "#fff8dc" }, clouds: { kind: "puffs", n: 4, lit: "#ffffff", shade: "#c9d6e4", seed: 11 } } };

// Its light (order 124, ADR 0102): a holiday noon, clear and hard. Under every cornice, sill and awning a crisp blue line of shade; a
// neighbour's gable lies aslant across a front; crowns and lamps have small round shade at their foot; the palace is almost white.
const HOLIDAY = "#fffae6";
const STREET_SHADE = "#26305e";
const CRISP = { colour: STREET_SHADE, a: 0.6, gone: 0.3, deep: 12, long: 0.12, lean: -0.7 };
/** The University in the noon: its front nearly white, and shade only where something stands out over it: a line under the cornice, the windows' reveals, between the columns. */
const universityNoon = () =>
  sheet("university", UN.x1 - UN.x0, UN.base - UN.top, [rgba("#ffffff", 0.34), rgba("#ffffff", 0.46), rgba("#fffdf6", 0.56), rgba(STREET_SHADE, 0.2), rgba(STREET_SHADE, 0.34)], (x, y) => {
    const wx = UN.x0 + x;
    const up = UN.base - UN.top - y;
    // Over the cornice only the pediment: the wings' roof is slate.
    if (up > 88) return Math.abs(x - 136) < (46 * (104 - up)) / 16 - 2 ? 2 : 0;
    const portico = x >= 94 && x < 178 && up <= 79 && up > 11;
    const column = UN_COLS.some((c) => wx >= c - 1 && wx < c + 7);
    if (portico && !column) return x - 94 > (79 - up) * 0.9 + 4 || up > 70 ? 5 : 4;
    for (const [px, py, w, h] of UN_PANES) if (wx >= px && wx < px + w && py + h > UN.top + y && UN.top + y >= py) return UN.top + y < py + 2 ? 5 : 0;
    if (!portico && up <= 82 && up > 79) return 5;
    return Math.max(1, 3 - Math.floor((88 - up + (wave(x / 23, 5) - 0.5) * 12) / 34));
  });
const FALLS: LevelDef["falls"] = {
  day: {
    edges: {
      sky: { side: 1, top: true, lit: rgba("#ffffff", 0.7), shade: [[rgba("#7fa4d8", 0.14), 7], [rgba("#7fa4d8", 0.16), 3]] },
      far: { side: 1, top: true, lit: rgba("#fffdf0", 0.75), soft: [rgba("#fff8dc", 0.3), 3], shade: [[rgba("#2a4a80", 0.2), 8], [rgba("#26407a", 0.2), 3]] },
      mid: { side: 1, top: true, lit: rgba("#fffdf0", 0.8), soft: [rgba("#fff8dc", 0.3), 4], shade: [[rgba("#26407a", 0.24), 8], [rgba("#26305e", 0.22), 3]] },
      between: { side: 1, top: true, lit: rgba("#fffdf0", 0.85), soft: [rgba("#fff8dc", 0.28), 2], shade: [[rgba("#26305e", 0.28), 5], [rgba("#222a56", 0.24), 2]] },
      back: { side: 1, top: true, lit: rgba("#fffdf0", 0.8), soft: [rgba("#fff8dc", 0.24), 14], shade: [[rgba("#26305e", 0.2), 12], [rgba("#26305e", 0.24), 5]], under: rgba("#26305e", 0.46) }
    },
    him: { colour: "#fff8e0", shade: STREET_SHADE, side: 1, at: () => 0.35 },
    most: {
      air: [["#fff6d2", 0.26], ["#2a4a80", 0.16]],
      wall: [["#26305e", 0.34], ["#fffae6", 0.14]],
      ground: [["#26305e", 0.6], ["#fffae6", 0.46], ["#eafbe8", 0.38]]
    },
    air(l) {
      sun(l, { x: 0.62, up: 120, tall: 92, r: 8, colour: "#fffdf0", glow: stepsOf("#fffbe6", 6, 0.62, 0.07), wide: 84 });
      const g = l.stage.depth(0.8);
      lay(g, wash("street", "#fff6d2", 0.26, 0.62, 150), 0, l.him - 146, 1, false);
      if (!l.keep?.has(0.4)) over(l.stage.depth(0.4), rgba("#2a4a80", 0.16), l.him - 90, l.him + 20);
    },
    wall(l, g) {
      // Across the fronts, aslant, what stands on the street's other side: its edge drawn sharp, as at noon, and one on every front.
      const aslant = fields("street", 520, 288, [rgba(STREET_SHADE, 0.34), rgba(STREET_SHADE, 0.34)], 0.62, 5, 0.66, 12);
      // (Not over the University: it has the noon to itself.)
      for (const [a, b] of [[0, UN.x0], [UN.x1, 205 * TILE]]) across(g, aslant, -view.camX, 9 * TILE - view.camY, 1, true, Math.max(0, a - view.camX), Math.min(view.w, b - view.camX));
      if (UN.x0 < view.camX + view.w && UN.x1 > view.camX) lay(g, universityNoon(), UN.x0 - view.camX, UN.top - view.camY);
      // The palace nearly white in the noon, brightest up by its cornice.
      if (PAL_X0 < view.camX + view.w && PAL_X1 > view.camX) {
        const glare = sheet("palace", 160, PAL_FOOT - PAL_TOP, [rgba("#ffffff", 0.26), rgba("#ffffff", 0.4), rgba("#fffdf6", 0.5)], (x, y) => (y < 14 ? 0 : Math.max(1, 3 - Math.floor((y - 14 + (wave(x / 23, 5) - 0.5) * 12) / 34))));
        across(g, glare, PAL_X0 - view.camX, PAL_TOP - view.camY, 1, true, Math.max(0, PAL_X0 - view.camX), Math.min(view.w, PAL_X1 - view.camX));
      }
      cast(l, g, CRISP);
      ripples(l, g, [rgba(HOLIDAY, 0.14), rgba("#ffffff", 0.32)], 18);
    },
    ground(l, g) {
      const seen = tops(l.map);
      foot(g, "street", seen, STREET_SHADE, [[14, 0.1], [32, 0.2], [58, 0.3], [96, 0.38]]);
      cover(g, sheet("noon", 96, 7, [rgba(HOLIDAY, 0.24), rgba(HOLIDAY, 0.46)], (x, y) => (y < 2 ? 2 : y < 4 + wave(x / 6, 6) * 3 ? 1 : 0)), seen);
      thrown(g);
      const pond = waters(l.map);
      sunken(l, g, "#eafbe8", 0.38, 0.3, 44, pond);
      // (Order 146: it lay white across the whole pond right under the surface, at the street's height, and with the rail over it that was a bridge. It is a road down into the water now.)
      onlyWater(g, pond, 28, (y) => road(g, l.t, view.w * 0.62, y + 5, y + 28, [12, 34], [rgba(HOLIDAY, 0.4), rgba("#ffffff", 0.7), "#ffffff"], 6, 1));
    }
  }
};

export const SLOTTET: LevelDef = {
  id: "slottet",
  closer: { down: [{ x0: 37 * TILE, x1: 41 * TILE, y: 18 * TILE, by: 16, short: 30 }, { x0: 41 * TILE, x1: 45 * TILE, y: 16 * TILE, by: 24, short: 30 }, { x0: 41 * TILE, x1: 45 * TILE, y: 20 * TILE, by: 0, short: 10 }, { x0: 213 * TILE, x1: 214 * TILE, y: 7 * TILE, by: 0, short: 48 }, { x0: 247 * TILE, x1: 248 * TILE, y: 7 * TILE, by: 0, short: 48 }] },
  rune: 3,
  name: "Slottet",
  landmark: { nb: "17. mai på Karl Johan", en: "17 May on Karl Johan" },
  place: { nb: "Karl Johan, opp til Slottet", en: "Karl Johan, uphill to the palace" },
  sky: "17mai",
  // Order 86 (#255): its far view takes its own light, a spring day's green over the park.
  farLight: { day: "#cde3b8" },
  looks: LOOKS,
  falls: FALLS,
  bed: "street",
  places: [{ kind: "flag", x: 3681, y: 48 }],
  map: MAP,
  legend: { solid: "#UP", oneWay: "=_:-", water: "~" },
  ramps: SLOPES,
  carriers: CARRIERS,
  timed: BALLOONS,
  cannons: [],
  // Every enemy here keeps the box it had before order 18: growing them cost the sloppy player more than 0.3 hearts a run.
  enemies: keepBoxes(ENEMIES),
  drum: 7,
  flourish: 150,
  flourishLook: 80,
  floor: (x) => Math.min(ROWS * TILE, streetY(x) + 2 * TILE + 8),
  fireworks: [
    [221 * TILE, 4 * TILE],
    [237 * TILE, 3 * TILE],
    [229 * TILE, 1 * TILE]
  ],
  // The raven's places (order 151): from the last but one he sees who is on the balcony; the chair is on it. By the palace he sits on the hoods over
  // its ground floor's windows.
  ravens: {
    perches: [
      { flag: 0, talk: true },
      { x: 1134, y: 387, talk: true },
      { flag: 2, talk: true },
      { x: 2670, y: 307, talk: true },
      { flag: 4 },
      { x: 3527, y: 172, waits: true },
      { x: 3751, y: 172, talk: true }
    ],
    call: 0,
    loki: { x: 227 * TILE + 16, y: 12 * TILE },
    // Right of the rune, and of whoever steps out when it is taken.
    chair: { x: 3716, y: 12 * TILE, faces: -1 }
  },
  signs: [
    {
      label: { nb: "17. mai", en: "17 May" },
      lines: { nb: ["Barnetoget går opp Karl Johan til Slottet.", "Gå med, eller ri på en fane."], en: ["The children's parade walks up Karl Johan to the palace.", "Walk with it, or ride a banner."] }
    },
    {
      label: { nb: "Spikersuppa", en: "Spikersuppa" },
      quiet: true,
      lines: { nb: ["Skøytebane om vinteren.", "I dag: en dam."], en: ["An ice rink in winter.", "Today: a pond."] }
    },
    {
      label: { nb: "Graving pågår", en: "Roadworks" },
      lines: { nb: ["Graving pågår. Siden 2019.", "Skolens fane går over. Stortromma hjelper."], en: ["Digging in progress. Since 2019.", "The school's banner goes over. The bass drum helps."] }
    },
    {
      label: { nb: "Slottet", en: "The palace" },
      quiet: true,
      lines: { nb: ["Garden marsjerer i takt.", "De bærer deg gjerne et stykke."], en: ["The Guard march in step.", "They will carry you a little way."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  art: {
    hangs: { 0.12: (x) => streetY(x) - high(x), 0.2: (x) => streetY(x) - high(x) },
    // What Loki has hung on it for 17 May, and himself (order 131, ADR 0110): `slottetHis.ts`.
    dressed: (his) =>
      hisSlottet(his, {
        dome: { cx: ST.cx, base: ST.base, x0: ST.x0, flag: () => (R(ST.cx, ST.base - 140, 1, 22, METAL.flagpole), flagFlying(ST.cx + 1, ST.base - 141, 0)) },
        theatre: { x0: TH.x0, base: TH.base, columns: TH_COLS.map((x) => x - TH.x0) },
        line: { high: { x0: HOUSES[7].x + 6, y0: 243, x1: HOUSES[7].x + 106, y1: 243 }, low: { x0: HOUSES[6].x + 108, y0: 279, x1: HOUSES[7].x + 80, y1: 274 }, ridge: 270, chimney: { x: HOUSES[7].x + 83, y: 262 } },
        street: streetY,
        balcony: { x: 227 * TILE, y: 12 * TILE, rail: () => balusters(227, 232, 12) }
      }, [0, 1, 2, 3].map((i) => tone(PATINA, i)), [0, 1, 2, 3].map((i) => tone(GRANITE, i))),
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): the park's trees and the town houses past them.
    midground: { kinds: ["tree", "house", "tree", "block", "birch"], seed: 53 },
    // The near band along the foot of the view (order 81, `alive/band.ts`): the park's railings, benches and long grass.
    band: { kinds: ["railing", "grass", "bench", "grass"], seed: 24 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the park's lamp posts, trees and railings.
    between: { kinds: ["lamp", "trunk", "railing", "trunk", "lamp", "birch"], seed: 74, near: { kinds: ["lamp", "trunk"] } },
    // Order 86 (`alive/air.ts`): pigeons over the park, blossom drifting on 17 May.
    air: { far: ["pigeons"], back: "petals", near: "petals", seed: 24, wind: 0.2 },
    // The bass drums in the parade, the kit's (order 42: the first script steps them and leaves their drawing here).
    drum: (_i, l, firedAt, v) => drawDrum(l, v.t, firedAt),
    // Far off over the city, a few birds where the sky was empty (order 24, ADR 0039's scenery: quiet, small, never near the lane).
    far: (v) => {
      farHills(v.sky, v.him.x);
      drawGulls(v.t, 6, FAR_BIRD);
    },
    mid: (v) => cityRoofs(v.t, v.him.x),
    near: () => nearTrees(),
    back(v) {
      townHouse(0, v.t);
      townHouse(1, v.t);
      townHouse(2, v.t);
      townHouse(3, v.t);
      grand(v.t);
      storting();
      townHouse(4, v.t);
      townHouse(5, v.t);
      theatre();
      townHouse(6, v.t);
      townHouse(7, v.t);
      university();
      for (const [c, h] of [[143, 40], [152, 46], [160, 38], [170, 50], [178, 42], [186, 36], [204, 44]] as const) parkTree(c * TILE, streetY(c * TILE), h);
      palace(v);
      // The palace square's lamps, the old town's cast iron, either side of the square in front of it.
      for (const x of SQUARE_LAMPS) lamp("old", x, 19 * TILE, 34);
      balusters(41, 45, 20);
      balusters(227, 232, 12);
      tbaneDoor(v.doors.get("tbane"));
      slopes();
      farKerbs();
      chamber();
      parade(v.t);
      drawAnswers(ANSWERS, v, "back");
    },
    front(v) {
      fountain(v.t);
      pondRail();
      barriers(DIG1[0], DIG1[1]);
      barriers(DIG2[0], DIG2[1]);
      crowd(v.t);
      drawAnswers(ANSWERS, v, "front");
    },
    // Karl Johan's paving, and from the top of the hill the palace square's gravel (order 52).
    edge: ["#fdf3dc", "#262430"],
    ground: (c) => (c >= SQUARE ? GRAVEL : PAVING),
    // On an upright screen (order 45): 17 May's sky: high streaks, small clouds far off over the town, the air thick toward the
    // horizon, a few birds; under Karl Johan, stones and the old water main, darkening.
    // Order 58: fair-weather clouds high over him, nearer than the far ones (`near`, `alive/upright.ts`).
    sky: (v, top) => skyBand(v, { streaks: 2, far: 4, birds: "few", haze: 100, near: 3, seed: 4, looks: LOOKS, cirrus: 2, low: 2, glow: "#5a4868", horizon: ROWS * TILE - 4 * TILE - 34 }, top),
    under: (_v, m) => underBand(m, { letters: "#", from: 2, over: 110, dark: "#17150f", most: 0.85, deep: { "#": [UNDERS[3].ramp[0]] }, pipe: { depth: 3, tones: [mix(PALETTE.ironDark, UNDER, 0.3), PALETTE.iron, PALETTE.ironDark] }, things: inTheGround({ stone: mix(STONE.base, UNDER, 0.3), every: 64 }) }),
    tile(t, c, r, x, y, map: TileMap) {
      if (t === "U") {
        under(c, r, x, y, map);
        return true;
      }
      if (t === "#" && map.tileAt(c, r - 1) !== "." && map.tileAt(c, r - 1) !== "~") {
        under(c, r, x, y, map);
        return true;
      }
      if (t === "P") return textured(TERRACE, c, r, x, y, map, null);
      return false;
    },
    ledges: {
      "=": { body: MASONRY.lintel, top: MASONRY.worn, edge: mix(MASONRY.lintel, INK, 0.4), joint: STONE.mortar },
      _: { body: METAL.castIron, top: P.iron, edge: INK, joint: P.ironDark },
      ":": { body: P.earth, top: P.grass, edge: P.grassDark, joint: P.grassDark },
      "-": { body: ROOF.slate, top: MASONRY.worn, edge: INK, joint: ROOF.slate }
    },
    carrier(i, at, v) {
      if (i === GUARD_INDEX) guards(at, v.t);
      else drawBanner(i, at, v.t);
    },
    timed: (i, v) => balloons(i, v.t),
    enemy(e, v) {
      if (e.def.look !== "hotdog") return false;
      hotdogCart(e, v.t);
      return true;
    },
    flourish: (age) => flourish(age)
  }
};
