import { box, column, layerWorldX } from "@larshansen/pixelkit/backdrop";
import type { CarrierDef, Path } from "@larshansen/pixelkit/carrier";
import { carrierAt } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import { deckEverywhere, deckGround, deckTops, type Deck } from "@larshansen/pixelkit/deck";
import { keptStrips, seen } from "@larshansen/pixelkit/kept";
import { drawOar, oarBank, type Oar } from "@larshansen/pixelkit/oars";
import { R, gable, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { BRICK, ENEMY, GLASS, INK, LAND, METAL, PAINT, PALETTE, PLANTS, ROOF, STONE, WHITE } from "@larshansen/pixelkit/palette";
import type { LedgeLook } from "@larshansen/pixelkit/props";
import { SINK, padState, padY, padsEverywhere, padsGround, stepPads, type PadState, type SinkPad } from "@larshansen/pixelkit/sink";
import * as M from "@larshansen/pixelkit/swatches/museum";
import { windingUp, type Enemy, type EnemyDef, type Shot } from "../game/enemies";
import { drawFjord, drawGulls, drawOsloHills } from "../render/backdrop";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { tbaneDoor } from "../render/furniture";
import { FOE_INK, SHADES, drawFoe, foeFrame, mark, type Looks } from "../alive/foes";
import { frame, paint, turned, type Piece } from "../alive/frames";
import { QUAY, custom, drawProp, earthOf, hash, tile as textured, type Grain } from "../alive/ground";
import { DEEP_WATER, inTheGround, skyBand, underBand } from "../alive/upright";
import { pool, prop, tone, type Grid, type Stuff } from "../alive/props";
import { pen, sash } from "../alive/building";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { shiver } from "../render/stand";
import { mapBuilder } from "./build";
import type { Grounds, LevelDef, View } from "./types";
import { FIELDFARE, answers, drawAnswers, flock, ropes } from "../alive/answers";

// Level 11, rune V: Bygdøy, the museum peninsula, by day. The first level of line 2, and a warm-up for
// a returning player. Its one idea is ground that rocks and drifts and goes under: the polar ship's
// deck tilts, the balsa raft drifts and the bundles of balsa between the rafts sink, and the longship's
// oars are a stair on a beat. At the longship's prow he is given the shield, and the way out is past
// three slingers on the roofs of the old storehouses: walk, stop and raise it, walk.
//
//   Q  Rådhusbrygga's granite   P  the pier's planks   #  sand, the halls' floors, the yard
//   H  the hulls (Fram's foredeck, the longship)   K  a rock   ^  the storehouses' ridges   =  the halls' galleries
//   -  the museum's stepped gable   _  roofs and the yard on the mast   B  a beached rowing boat   ~  the fjord
//   t  T-banen   b  bench   $  skilling   &  brown cheese   y  the shield
//
// Sections: the ferry from Rådhusbrygga (a short ride, skilling over the wake), the beach and its
// boathouses (gulls, crabs, the first sign), Fram in her hall (the rocking deck twice, a bench), the
// balsa raft outside (drifting rafts, sinking bundles between them), the longship's hall (the oars,
// the shield at the prow, the slingers in the yard), and the rune V on the museum's roof.

const COLS = 256;
const ROWS = 24;
/** The water line and the floor: the top of row 19. */
export const W = 19;
/** The loft over the passage out of the ship hall: its first and last column. */
export const LOFT = [203, 210] as const;
const FLOOR = W * TILE;
const b = mapBuilder(COLS, ROWS);
const water = (c0: number, c1: number) => b.fill(c0, c1, W, W + 1, "~").ground(c0, c1, W + 2);

// --- Rådhusbrygga and the crossing ----------------------------------------------------------------
b.ground(0, 11, W, "Q");
water(12, 27);
// --- The pier ---------------------------------------------------------------------------------------
water(28, 34);
b.run(28, 34, W, "P");
// --- The beach: sand, two boathouses (their roofs ledges, a beached boat the step up), the slipway ---
b.ground(35, 68, W);
water(48, 50);
b.put(39, W - 1, "B").run(40, 44, 16, "_");
b.put(55, W - 1, "B").run(56, 61, 16, "_");
// --- Fram's hall: the floor, the stairs to the gallery, the foredeck, the crow's nest, the hold ------
b.ground(69, 255, W);
b.run(70, 71, 17, "=").run(72, 76, 15, "=");
b.fill(89, 97, 11, W - 1, "H");
b.run(93, 94, 9, "=").run(92, 95, 7, "_");
// The hold under Gjøa's deck: open down to the bottom.
b.fill(98, 108, W, ROWS - 1, ".");
// The gallery past Gjøa, where she lands him.
b.run(110, 118, 10, "=");
// --- Outside: the fjord between the halls, the balsa raft and the reed boat -------------------------
water(122, 151);
// A rock between the bundles and the reed boat: somewhere firm to wait.
b.fill(138, 139, W, ROWS - 1, "K");
// --- The longship's hall: its hull on the cradle, the yard on its mast ------------------------------
b.fill(172, 199, 14, W - 1, "H");
b.run(182, 190, 10, "_");
// --- The yard: out of the hall through the low passage under the loft (too low to jump in), then two
// storehouses on stilts behind him, the ridges of their turf roofs the slingers' perches -
b.fill(LOFT[0], LOFT[1], 11, W - 2, "L");
for (const c of [222, 231]) b.run(c, c + 1, 13, "^");
// The slip in the yard where a boat lies moored, its deck rocking at the yard's height: the second deck
// crossing, under the first storehouse's slinger. The water in the slip lies a tile lower than the fjord's.
b.fill(215, 224, W, W, ".").fill(215, 224, W + 1, W + 2, "~").ground(215, 224, W + 3);
// --- The museum's stepped gable, up to the roof's ridge ---------------------------------------------
b.run(238, 240, 17, "-").run(241, 243, 15, "-").run(244, 246, 13, "-").run(247, 249, 11, "-").run(250, 255, 9, "-");

// Marks: the start, the door, signs, flags, the bench, the rune, the bracteate, the cheese, the shield.
b.put(2, W - 1, "t").put(4, W - 1, "S");
b.put(37, W - 1, "i").put(72, 14, "i").put(119, W - 1, "i").put(162, W - 1, "i");
b.put(31, W - 1, "f").put(69, W - 1, "f").put(90, 10, "f").put(121, W - 1, "f").put(158, W - 1, "f").put(196, 13, "f").put(239, 16, "f");
b.put(95, 10, "b");
b.put(252, 8, "r").put(186, 5, "o").put(93, 6, "&").put(198, 13, "y");

// Skilling: over the pigeon, over the wake, along the pier and the beach, the boathouses' roofs and
// the slipway, up the gallery and over the rocking decks, the crow's nest, over the rafts and the
// bundles, up the oars, along the longship's deck, under the storehouses, up the gable.
const COINS: [number, number][] = [
  [6, 17], [7, 16], [8, 17],
  [15, 16], [16, 15], [17, 15], [18, 15], [19, 16],
  [30, 18], [33, 18],
  [41, 15], [42, 15], [43, 15],
  [48, 16], [49, 15], [50, 16],
  [57, 15], [58, 15], [59, 15], [60, 15],
  [64, 17], [65, 17],
  [70, 16], [73, 14], [74, 14], [75, 14],
  [80, 12], [83, 12], [86, 12],
  [92, 6], [94, 6],
  [101, 10], [104, 10], [107, 10],
  [111, 9], [112, 9], [113, 9],
  [124, 17], [126, 17], [128, 17],
  [132, 16], [133, 15], [135, 16], [136, 15], [137, 16],
  [142, 17], [144, 17], [146, 17],
  [149, 16], [150, 15],
  [165, 16], [167, 15], [169, 14],
  [176, 13], [178, 13], [180, 13], [190, 13], [192, 13], [194, 13],
  [205, 18], [218, 18], [227, 18],
  [238, 15], [242, 14], [245, 12], [248, 10], [253, 8]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

// --- Things that move -------------------------------------------------------------------------------

/** The Bygdøy ferry: from Rådhusbrygga to the pier and back, standing a second and a half at each. Its deck is level with both. */
export const FERRY: Path = {
  kind: "path",
  points: [
    { x: 12 * TILE, y: FLOOR },
    { x: 24 * TILE, y: FLOOR },
    { x: 12 * TILE, y: FLOOR }
  ],
  w: 4 * TILE,
  speed: 1.8,
  wait: 0,
  stops: [
    { at: 0, steps: 90 },
    { at: 1, steps: 90 }
  ]
};

/** A raft that drifts from `c0` to `c1` and back, standing a second and a half at its near end and a second at its far one. */
const drift = (c0: number, c1: number): Path => ({
  kind: "path",
  points: [
    { x: c0 * TILE, y: FLOOR },
    { x: c1 * TILE, y: FLOOR },
    { x: c0 * TILE, y: FLOOR }
  ],
  w: 4 * TILE,
  speed: 0.8,
  wait: 0,
  stops: [
    { at: 0, steps: 90 },
    { at: 1, steps: 60 }
  ]
});
/** The balsa raft, from the shore out to the first bundle; the reed boat, from the rock out to the last. Each stands against them at its ends. */
export const RAFT = drift(122, 127);
export const REED = drift(140, 144);

const CARRIERS: CarrierDef[] = [FERRY, RAFT, REED];

/** Fram's main deck, and Gjøa's: each rocks between its two angles, holding each for a second and a half. */
export const FRAM_DECK: Deck = { x: 77 * TILE, y: 228, w: 12 * TILE, seg: 4, tilt: [12, -12], hold: 100, move: 60 };
export const GJOA_DECK: Deck = { x: 98 * TILE, y: 200, w: 11 * TILE, seg: 4, tilt: [12, -12], hold: 100, move: 60, offset: 80 };
/**
 * The boat moored in the yard's slip, level with the yard: its deck rocks, its middle stays (the firm place
 * to stop and raise the shield), and the slinger on the storehouse over its far half throws at him on it.
 */
export const YARD_DECK: Deck = { x: 215 * TILE, y: FLOOR, w: 10 * TILE, seg: 4, tilt: [8, -8], hold: 90, move: 50, offset: 20 };
const DECKS = [FRAM_DECK, GJOA_DECK, YARD_DECK];

/** Bundles of balsa logs between the rafts: they hold him a moment, then go under. */
export const PADS: SinkPad[] = [131 * TILE, 134.5 * TILE, 148 * TILE].map((x) => ({ x, y: FLOOR, w: 2 * TILE }));

interface Ground {
  pads: PadState[];
}

/** The decks and the bundles: moving ground that is not on the clock alone (the bundles notice him). */
export const GROUNDS: Grounds<Ground> = {
  create: () => ({ pads: PADS.map(padState) }),
  carriers: (s, t, him) => [...DECKS.flatMap((d) => deckGround(d, t, him)), ...padsGround(PADS, s.pads, t)],
  after: (s, t, him) => stepPads(PADS, s.pads, t, him),
  everywhere: () => [...DECKS.flatMap(deckEverywhere), ...padsEverywhere(PADS)],
  // The decks rock (they move); the bundles of balsa give way, and tremble half a second before they go (order 19).
  stands: (s, t) => [...DECKS.flatMap((d) => deckTops(d, t).map((y, i) => ({ x: d.x + i * d.seg, y, w: d.seg, how: "moves" as const }))), ...PADS.map((p, i) => ({ x: p.x, y: padY(p, s.pads[i], t), w: p.w, how: "gives" as const, soon: bundleSoon(s.pads[i]) }))]
};

/** Half a second before a bundle starts to go under him. */
const bundleSoon = (s: PadState) => s.sinkAt === null && s.on > 0 && s.on >= SINK.firm - 30;

/** The longship's oars, a stair from the hall's floor to its deck, each a stroke behind the one below. */
export const OARS: Oar[] = oarBank({ x: 164 * TILE, y: FLOOR - 20, n: 4, dx: 24, dy: -20, beat: { on: 120, warn: 60, off: 90 }, turn: 45, port: { x: 172 * TILE + 6, y: 15 * TILE + 2 }, portDx: 7 }).map((o) => ({ ...o, note: -1 }));

/**
 * The beach's crabs and gulls, a pigeon on Rådhusbrygga, museum rats (under Fram's deck, by the oars,
 * on the longship's deck), two penguins far from home past Gjøa, a gull over the roof; and in the
 * yard, on the storehouses' ridges, three slingers who aim where he is going.
 */
export const ENEMIES: EnemyDef[] = [
  { kind: "walker", look: "pigeon", c: 6, r: W - 1, range: 1 },
  { kind: "walker", look: "crab", c: 42, r: W - 1, range: 1, speed: 0.3 },
  // High over the first boathouse: a man walking its roof has his head well clear of it.
  { kind: "flyer", look: "gull", c: 42, r: 12, range: 2, rise: 3, period: 150 },
  { kind: "flyer", look: "gull", c: 58, r: 13, range: 3, rise: 6, period: 170 },
  { kind: "walker", look: "crab", c: 65, r: W - 1, range: 0.5, speed: 0.3 },
  { kind: "walker", look: "rat", c: 82, r: W - 1, range: 3 },
  { kind: "walker", look: "penguin", c: 115, r: 9, range: 1, speed: 0.3 },
  { kind: "walker", look: "penguin", c: 114, r: W - 1, range: 1, speed: 0.3 },
  { kind: "walker", look: "rat", c: 164, r: W - 1, range: 1 },
  { kind: "walker", look: "rat", c: 184, r: 13, range: 3 },
  // The lesson: the first slinger alone, on the floor past the low passage under the loft, throwing
  // straight along it on a short steady beat. In the passage a man cannot jump, so walking on without
  // the shield is always hit, and stopping to raise it as a stone comes never is.
  // (Its reach is twelve tiles, the least that still catches a careless walker at every moment of its beat;
  // on the narrowest view its wind-up can begin some 50 px off the screen's edge, its stone seen 1.5 s.)
  { kind: "thrower", look: "slinger", c: 214, r: W - 1, period: 100, faces: -1, straight: true, reach: 12 },
  // Then the other two on the storehouses' ridges, nine tiles apart, the second a little behind: their
  // beats chosen (by a search over every pair) so that a man who walks on through the yard meets a
  // throw coming at him as often as can be, a little under every other time.
  { kind: "thrower", look: "slinger", c: 222, r: 12, period: 110, lead: true, faces: -1 },
  { kind: "thrower", look: "slinger", c: 231, r: 12, period: 110, offset: 45, lead: true, faces: -1 },
  { kind: "flyer", look: "gull", c: 246, r: 4, range: 2, rise: 6, period: 150 }
];

export const BYGDOY_RULES = { COLS, ROWS, CARRIERS, DECKS, PADS };

// --- Art ----------------------------------------------------------------------------------------------
const P = PALETTE;

/**
 * Oslo across the fjord, far: the city's low line; and from the beach on (order 43), each once, where the city lies from
 * Bygdøynes: Holmenkollen's ridge with the jump on its shoulder far to the left, Rådhuset's two brick towers by the water,
 * Akershus on its rock to their right. Not from Rådhusbrygga at the start, where Rådhuset is behind him.
 */
function farCity() {
  const base = FLOOR - 26;
  drawFar(holmenkollen(), layerX(2120, 0.12), base + 2);
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.12);
    const h = 6 + Math.round(3 * Math.sin(wx * 0.05) + 2 * Math.sin(wx * 0.17));
    column(x, base - h, base, mix(LAND.farHills, STONE.light, 0.4));
    if (Math.floor(wx) % 23 < 2) column(x, base - h + 2, base - h + 3, mix(GLASS.farWindow, WHITE, 0.3));
  }
  drawFar(radhuset(), layerX(2420, 0.12), base);
  drawFar(akershus(), layerX(2640, 0.12), base + 1);
}
/** Where the woods behind the street open by the water between the halls, in world x. */
const OPEN = [1880, 2780] as const;

/**
 * Holmenkollen's ridge, forested and nearer than the far hills, the jump on its shoulder, and the TV tower on the higher crest
 * above and behind it, a little to its right. The jump's hill opens toward the town (order 44), so from across the fjord one
 * looks up into it: the inrun comes down steeply from the tower and the landing hill's clearing fans out under it. The tower is a
 * thin mast with a thick collar near its top.
 */
const holmenkollen = () =>
  farPiece("bygdoy holmenkollen", 48, 36, (b) => {
    const wood = mix(LAND.forestDark, LAND.farHills, 0.3);
    // Tryvannshøgda behind, higher and a little paler (farther); Holmenkollen's shoulder in front of it.
    for (let x = 14; x < 48; x++) {
      const t = (x - 34) / 16;
      const h = Math.round(18 * Math.pow(Math.max(0, 1 - t * t), 0.7)) + ((x * 3) % 5 === 0 ? 1 : 0);
      if (h > 0) b.fill(x, 1, 1, h, mix(wood, LAND.farHills, 0.22));
    }
    for (let x = 0; x < 40; x++) {
      const t = (x - 18) / 22;
      const h = Math.max(1, Math.round(13 * Math.pow(Math.max(0, 1 - t * t), 0.8)) + ((x * 5) % 7 === 0 ? 1 : 0));
      b.fill(x, 1, 1, h, x < 16 ? mix(wood, LAND.farHills, 0.15) : wood);
    }
    // The landing hill's clearing fanning out toward the town under the knoll; the inrun on its legs, steep as seen from below;
    // the tower at its top.
    const grass = mix(LAND.forest, PAINT.trim, 0.45);
    for (let u = 2; u <= 11; u++) {
      const half = Math.round((12 - u) * 0.55);
      b.fill(24 - half, half * 2 + 2, u, u, u > 9 ? lighter(grass, 0.15) : grass);
    }
    for (let k = 0; k < 7; k++) {
      const u = 24 - Math.round(k * 1.6);
      b.fill(19 + k, 1, u - 1, u, PAINT.trim);
      b.dot(19 + k, u - 2, darker(STONE.light, 0.15));
      if (k % 2 === 1) b.fill(19 + k, 1, 11, u - 3, darker(STONE.light, 0.35));
    }
    b.fill(17, 2, 13, 25, PAINT.trim);
    b.fill(18, 1, 13, 24, darker(STONE.light, 0.1));
    b.fill(16, 4, 26, 26, lighter(STONE.light, 0.3));
    // The TV tower: the shaft, the collar near its top, the mast over it.
    const concrete = mix(PAINT.trim, STONE.light, 0.45);
    b.fill(36, 2, 18, 30, concrete);
    b.fill(36, 1, 18, 30, lighter(concrete, 0.3));
    b.block(34, 6, 26, 28, lighter(concrete, 0.1));
    b.fill(34, 6, 26, 26, darker(concrete, 0.2));
    b.fill(37, 1, 31, 36, darker(concrete, 0.25));
  });

/** Rådhuset from across the water: two square brick towers, the east one taller, the hall between them. */
const radhuset = () =>
  farPiece("bygdoy radhuset", 22, 20, (b) => {
    const brick = mix(BRICK.red, LAND.farHills, 0.25);
    b.block(5, 12, 1, 7, brick);
    b.block(1, 5, 1, 16, brick);
    b.block(16, 6, 1, 19, brick);
    for (let u = 3; u < 15; u += 3) b.pane(2, 2, u, u + 1, darker(brick, 0.45)), b.pane(18, 2, u, u + 1, darker(brick, 0.45));
    b.fill(17, 3, 15, 17, PAINT.trim);
  });

/** Akershus on its rock: stone walls to the water, the white castle, its towers' spires in old copper, trees at its ends. */
const akershus = () =>
  farPiece("bygdoy akershus", 34, 20, (b) => {
    for (let x = 0; x < 34; x++) b.fill(x, 1, 1, Math.round(2 + 4 * Math.sin((Math.PI * x) / 33)), x < 14 ? STONE.light : STONE.base);
    b.fill(4, 26, 4, 7, STONE.light);
    for (let x = 4; x < 30; x += 2) b.dot(x, 8, STONE.light);
    for (const x of [0, 1, 2, 31, 32, 33]) b.fill(x, 1, 3, 5, LAND.forestDark);
    const wash = mix(PAINT.trim, STONE.light, 0.3);
    b.block(10, 14, 8, 13, wash);
    b.fill(10, 14, 14, 14, ROOF.slate);
    b.fill(11, 12, 15, 15, ROOF.slate);
    for (let x = 12; x < 23; x += 3) b.pane(x, 1, 10, 11, GLASS.farWindow);
    for (const [x0, top, spire] of [[8, 15, 4], [23, 16, 6]] as const) {
      b.block(x0, 3, 8, top, wash);
      for (let k = 0; k < spire; k++) b.fill(x0 + (k > spire / 2 ? 1 : 0), k > spire / 2 ? 1 : 3, top + 1 + k, top + 1 + k, k === 0 ? METAL.copper : METAL.copperLight);
    }
  });

/** Bygdøy behind the street: oak and lime woods, and now and then a roof of the old farms. */
function woods(t: number) {
  const foot = FLOOR - 6;
  for (let i = 0; i < 70; i++) {
    const wx = i * 58 + ((i * 37) % 30);
    // By the open water between the halls the woods open, and the city is seen across the fjord (order 43).
    if (wx > OPEN[0] && wx < OPEN[1]) continue;
    const x = layerX(wx, 0.4);
    if (x < -30 || x > view.w + 30) continue;
    const h = 20 + ((i * 29) % 18);
    const r = 9 + ((i * 7) % 5);
    box(x, foot - h, 2, h, mix(P.woodDark, LAND.forest, 0.3));
    for (let yy = -r; yy <= r; yy++) {
      const half = Math.floor(r * Math.sqrt(1 - (yy * yy) / (r * r)) * 1.2);
      box(x + 1 - half, foot - h - r + 4 + yy, half * 2, 1, mix(yy < -r / 3 ? PLANTS.leavesShine : yy > r / 2 ? PLANTS.hedgeDark : PLANTS.leaves, LAND.farHills, 0.18));
    }
    // The stave church of the folk museum, once, above the trees: its dark roofs in tiers and dragon heads.
    if (i === 28) stave(x + 20, foot - 30);
  }
  void t;
}

/** A stave church far off: roofs in tiers of dark shingle, a spire, dragon heads at the gables. */
function stave(x: number, foot: number) {
  const tar = mix(M.tar, LAND.farHills, 0.25);
  for (let k = 0; k < 4; k++) {
    const w = 30 - k * 7;
    const y = foot - 8 - k * 9;
    box(x - w / 2, y, w, 3, tar);
    for (let j = 0; j < 4; j++) box(x - w / 2 + j, y - j - 1, w - j * 2, 1, tar);
    box(x - w / 2 + 3, y + 3, w - 6, 6, mix(M.tarLight, LAND.farHills, 0.25));
    box(x - w / 2 - 2, y - 2, 2, 2, tar);
    box(x + w / 2, y - 2, 2, 2, tar);
  }
  box(x - 1, foot - 54, 2, 12, tar);
}

/** Rådhusbrygga: the ferry's ticket kiosk, bollards along the quay's edge, a sign for Bygdøy. */
function radhusbrygga(v: View) {
  tbaneDoor(v.doors.get("tbane"));
  // The ticket kiosk: green boards, a white band, a window with its light.
  const x = 7 * TILE;
  const top = FLOOR - 34;
  R(x, top, 34, 34, mix(P.grassDark, INK, 0.2));
  for (let xx = x + 3; xx < x + 34; xx += 4) R(xx, top, 1, 34, mix(P.grassDark, INK, 0.35));
  R(x - 2, top - 4, 38, 4, PAINT.trim);
  R(x + 6, top + 8, 20, 10, GLASS.pane);
  R(x + 15, top + 8, 1, 10, PAINT.trim);
  light(x + 6, top + 8, 20, 10);
  R(x + 4, top - 14, 26, 9, PAINT.ferryWhite);
  // Its sign's band in the ferry's own red, the shade of order 33's band (order 34: it was the kit's, 6.1 from the warning red).
  R(x + 6, top - 12, 22, 2, FERRY_BAND);
  R(x + 6, top - 9, 14, 2, INK);
  for (const bx of [5 * TILE + 6, 11 * TILE + 8]) {
    R(bx, FLOOR - 7, 6, 7, METAL.lampPost);
    R(bx - 1, FLOOR - 8, 8, 2, METAL.lampHat);
  }
}

/** The ferry's red band and funnel (order 33): a shade darker than the kit's ferry red, 12.3 off the warning red (it was 6.1: ADR 0044, `render/warning.test.ts`). */
const FERRY_BAND = mix(PAINT.ferryRed, INK, 0.18);
/** The ferry: a white hull with a red band, the wheelhouse aft, its wake. Its deck (the carrier) is level with the quay. */
function ferry(at: { x: number; y: number }, t: number) {
  const { x, y } = at;
  const w = 4 * TILE;
  // The wake, foam trailing behind whichever way it goes.
  const moving = carrierAt(FERRY, t).x !== carrierAt(FERRY, t - 1).x;
  if (moving && !view.reduced) {
    const back = carrierAt(FERRY, t).x > carrierAt(FERRY, t - 1).x ? -1 : 1;
    for (let k = 0; k < 6; k++) R(back < 0 ? x - 6 - k * 5 : x + w + 2 + k * 5, y + 4 + (k % 2), 4, 1, P.foam);
  }
  for (let i = 0; i < 9; i++) R(x + Math.round(i * 0.6), y + i, w - Math.round(i * 1.2), 1, i < 2 ? PAINT.ferryWhite : i < 4 ? FERRY_BAND : i < 7 ? PAINT.ferryShade : mix(PAINT.ferryShade, P.waterDeep, 0.4));
  R(x, y, w, 1, mix(PAINT.ferryWhite, WHITE, 0.6));
  // The wheelhouse, at the end that faces the pier: windows, a little funnel.
  const wh = x + w - 26;
  R(wh, y - 18, 22, 18, PAINT.ferryWhite);
  R(wh, y - 18, 22, 1, PAINT.ferryShade);
  for (let k = 0; k < 3; k++) R(wh + 2 + k * 7, y - 15, 5, 5, GLASS.pane);
  // After dark its wheelhouse is lit, as the ferry at Rådhuset's saloon is (order 32, ADR 0054).
  for (let k = 0; k < 3; k++) light(wh + 2 + k * 7, y - 15, 5, 5);
  R(wh + 6, y - 24, 6, 6, FERRY_BAND);
  R(wh + 6, y - 24, 6, 1, INK);
  R(x + 2, y - 6, 1, 6, METAL.rail);
  R(x + 2, y - 6, 30, 1, METAL.rail);
}

/** The pier: piles under its planks, a lamp. */
function pier() {
  for (let c = 28; c <= 34; c += 2) R(c * TILE + 6, FLOOR + 6, 4, 26, mix(P.woodDark, P.water, 0.25));
  R(34 * TILE + 10, FLOOR - 30, 2, 30, METAL.lampPost);
  R(34 * TILE + 7, FLOOR - 32, 8, 3, METAL.lampHat);
  light(34 * TILE + 8, FLOOR - 29, 4, 3, "lamp");
}

/** A boathouse (order 53): red boards with their joints and grain on a footing of stone, white corner boards, the wide door to the water in its white frame with a boat's bow inside, the gable over the roof's ledge in boards with its barge boards and a window of four panes. One piece of the props kit, kept by its width. */
const BOAT_RED: Stuff = { name: "boathouse red", ramp: [mix(PAINT.redLine, INK, 0.3), PAINT.redLine, PAINT.red, mix(PAINT.red, PAINT.redLine, 0.45)] };
const BOAT_TRIM: Stuff = { name: "boathouse trim", ramp: [mix(PAINT.trim, INK, 0.3), mix(PAINT.trim, INK, 0.16), mix(PAINT.trim, INK, 0.06), PAINT.trim] };
const BOAT_GLASS: Stuff = { name: "boathouse glass", ramp: [mix(GLASS.pane, INK, 0.35), mix(GLASS.pane, INK, 0.15), mix(GLASS.pane, WHITE, 0.3)] };
const BOAT_STONE: Stuff = { name: "boathouse footing", ramp: [mix(STONE.dark, INK, 0.2), STONE.dark, STONE.base, STONE.light] };
function boathouseFront(g: Grid, w: number) {
  const top = 16 * TILE + 5;
  const GH = 20;
  const p = pen(g, -2, top - GH);
  const B = (i: number) => tone(BOAT_RED, i);
  const T = (i: number) => tone(BOAT_TRIM, i);
  const h = FLOOR - top;
  // The gable over the roof: boards rising into it, its barge boards white along both slopes, the ridge's end.
  for (let i = 0; i < GH; i++) {
    const half = Math.round(((w + 4) / 2) * ((i + 1) / GH));
    const a = (w + 4) / 2 - half - 2;
    const b = (w + 4) / 2 + half - 2;
    for (let x = Math.round(a); x < Math.round(b); x++) {
      const edge = x < a + 2 || x >= b - 2;
      p.at(x, top - GH + i, edge ? (x < w / 2 ? T(3) : T(1)) : (x - 1) % 4 === 3 ? B(1) : i === GH - 1 ? B(0) : B(2));
    }
  }
  // The walls: boards four pixels wide, their joints, grain now and then, darker at the foot; the corner boards; a footing of stone.
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let c = (x - 1) % 4 === 3 ? B(1) : hash(w + (x >> 2), (x - 1) % 4, y >> 2, 77) < 0.12 ? B(3) : B(2);
      if (y < 2) c = B(0);
      if (x < 2) c = x === 0 ? T(3) : T(2);
      else if (x >= w - 2) c = x === w - 1 ? T(1) : T(2);
      if (y >= h - 3) c = y === h - 3 ? tone(BOAT_STONE, 3) : x === w - 1 ? tone(BOAT_STONE, 0) : tone(BOAT_STONE, 2);
      p.at(x, top + y, c);
    }
  // The door to the water, open a crack: its white frame lit on the left, the dark inside, a boat's bow coming out of the dark, the
  // two leaves' boards and the gap between them.
  const dx = Math.floor(w / 2) - 14;
  for (let y = top + 9; y < FLOOR - 3; y++)
    for (let i = -2; i < 30; i++) {
      const frame = i < 0 || i >= 28 || y < top + 11;
      let c: string;
      if (frame) c = i < 0 ? T(i === -2 ? 3 : 2) : i >= 28 ? T(i === 29 ? 1 : 2) : y === top + 9 ? T(3) : T(1);
      else if (i === 13 || i === 14) c = mix(P.woodDark, INK, 0.55);
      else c = mix(P.woodDark, INK, 0.3);
      p.at(dx + i, y, c);
    }
  // The bow: a clinker boat's stem, lit along its sheer.
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < 18 - j; i++) {
      const x = dx + 4 + i + Math.round(j * 0.6);
      p.at(x, FLOOR - 10 + j, j === 0 ? mix(P.wood, INK, 0.2) : j % 2 === 0 ? mix(P.wood, INK, 0.5) : mix(P.wood, INK, 0.35));
    }
  // The gable's window: a white frame, four panes, a sill.
  sash(p, { frame: BOAT_TRIM, glass: BOAT_GLASS, wall: BOAT_RED }, Math.round(w / 2) - 5, top - 13, 10, 8, { transom: 3 });
}
function boathouse(c0: number, c1: number) {
  const x = c0 * TILE;
  const w = (c1 - c0 + 1) * TILE;
  const top = 16 * TILE + 5;
  prop("boathouse", [BOAT_RED, BOAT_TRIM, BOAT_GLASS, BOAT_STONE], `${w}`, w + 4, FLOOR - top + 20, x - 2, top - 20, (g) => boathouseFront(g, w));
}

/** The beach: pebbles and weed at the water's edge, a beached rowing boat (the step up to a roof). */
function beach() {
  for (let x = 35 * TILE; x < 69 * TILE; x += 3) if ((x * 7) % 11 < 3) R(x, FLOOR + 2 + ((x * 3) % 5), 2, 1, mix(P.sandDark, STONE.base, 0.4));
  for (const c of [47, 51, 68]) for (let k = 0; k < 6; k++) R(c * TILE + k * 2 + (c === 47 ? 4 : 0), FLOOR - 2 - (k % 3), 1, 2 + (k % 3), mix(P.grassDark, P.sandDark, 0.3));
}

/** A beached rowing boat, upside down: the map's step up to a boathouse roof. */
function rowboat(x: number, y: number) {
  for (let i = 0; i < 9; i++) R(x - 4 + Math.round(Math.pow(i / 8, 2) * 4), y + 7 + i, TILE + 8 - Math.round(Math.pow(i / 8, 2) * 8), 1, i < 2 ? mix(PAINT.mint, WHITE, 0.2) : PAINT.mint);
  R(x - 4, y + 7, TILE + 8, 1, mix(PAINT.mint, INK, 0.3));
  for (let k = 0; k < TILE + 8; k += 5) R(x - 4 + k, y + 8, 1, 7, mix(PAINT.mint, INK, 0.25));
}

/**
 * Fram's hall, inside (order 53): an A of pale boards rising over everything, each board its own shade with its joint, grain and a knot
 * now and then and the nails where the purlins are behind it, darker in the shade under the roof's edge; the great glued beams of the
 * A, lit on their left, in shade on their right, on steel shoes at the floor; the glass gable end in its mullions, the sky in it, over
 * the doors out to the fjord. Drawn a column at a time and kept as strips, as before.
 */
const BOARDS = [M.hallBoard, mix(M.hallBoard, M.hallBoardLine, 0.35), mix(M.hallBoard, M.hallBoardLine, 0.65)];
const BOARD_JOINT = mix(M.hallBoardLine, M.hallBeam, 0.22);
const BOARD_GRAIN = mix(M.hallBoardLine, M.hallBeam, 0.1);
function framHall(F: Fill = R) {
  const x0 = 68 * TILE;
  const x1 = 121 * TILE;
  const roofAt = (x: number) => Math.round(Math.abs((x - x0) / (x1 - x0) - 0.5) * 2 * (FLOOR - 20 * 8));
  for (let x = x0; x < x1; x++) {
    const roof = roofAt(x);
    const q = (x - x0) % 8;
    const b = Math.floor((x - x0) / 8);
    const left = x < (x0 + x1) / 2;
    if (q === 7) F(x, roof, 1, FLOOR - roof, BOARD_JOINT);
    else {
      F(x, roof, 1, FLOOR - roof, q === 0 ? mix(BOARDS[(b * 7) % 3], M.plaster, 0.4) : BOARDS[(b * 7) % 3]);
      // The grain: a few short streaks down the board; a knot now and then.
      for (let k = 0; k < 4; k++) if (hash(x, k, 0, 80) < 0.07) F(x, roof + 10 + Math.floor(hash(x, k, 1, 80) * (FLOOR - roof - 30)), 1, 6 + Math.floor(hash(x, k, 2, 80) * 14), BOARD_GRAIN);
      if (q === 3 && hash(b, 0, 3, 80) < 0.18) F(x, roof + 20 + Math.floor(hash(b, 1, 3, 80) * (FLOOR - roof - 40)), 2, 2, mix(M.hallBoardLine, M.hallBeam, 0.45));
      // The nails where the purlins run behind the boards.
      if ((q === 2 || q === 5) && b % 2 === 0) for (let y = FLOOR - 40; y > roof + 8; y -= 48) F(x, y, 1, 1, BOARD_JOINT);
    }
    // The roof's edge: its beam, lit on the slope that faces the light; the shade under it.
    F(x, roof, 1, 3, left ? mix(M.hallBeam, WHITE, 0.18) : M.hallBeam);
    F(x, roof + 2, 1, 1, mix(M.hallBeam, INK, 0.2));
    F(x, roof + 3, 1, 3, mix(BOARDS[2], M.hallBeam, 0.18));
  }
  // The A's beams, from the floor up to the ridge: glued timber lit on its left, in shade on its right, a line of its laminations, on a
  // steel shoe bolted to the floor.
  for (const x of [72, 82, 92, 102, 112].map((c) => c * TILE)) {
    const roof = roofAt(x);
    F(x, roof, 1, FLOOR - roof, mix(M.hallBeam, WHITE, 0.32));
    F(x + 1, roof, 2, FLOOR - roof, mix(M.hallBeam, WHITE, 0.15));
    F(x + 2, roof, 1, FLOOR - roof, mix(M.hallBeam, WHITE, 0.08));
    F(x + 3, roof, 1, FLOOR - roof, mix(M.hallBeam, INK, 0.2));
    F(x + 4, roof + 4, 1, FLOOR - roof - 4, mix(BOARDS[2], M.hallBeam, 0.3));
    F(x - 1, FLOOR - 9, 6, 9, METAL.pipe);
    F(x - 1, FLOOR - 9, 1, 9, mix(METAL.pipe, WHITE, 0.2));
    F(x - 1, FLOOR - 9, 6, 1, mix(METAL.pipe, WHITE, 0.2));
    F(x + 4, FLOOR - 8, 1, 8, METAL.pipeCap);
    for (const by of [FLOOR - 7, FLOOR - 3]) F(x, by, 1, 1, METAL.pipeCap), F(x + 3, by, 1, 1, METAL.pipeCap);
  }
  // The glass at the far end, over the doors out to the fjord: panes with the sky in them, lighter toward the top, in their mullions
  // and transoms, each mullion lit on its left.
  const gx0 = 116 * TILE;
  const gx1 = 120 * TILE;
  for (let y = 9 * TILE; y < FLOOR - 24; y += 10) {
    const k = (y - 9 * TILE) / (FLOOR - 24 - 9 * TILE);
    F(gx0, y, gx1 - gx0, 8, mix(M.hallGlass, WHITE, 0.3 - k * 0.3));
    F(gx0, y, gx1 - gx0, 1, mix(M.hallGlass, INK, 0.12));
    F(gx0, y + 8, gx1 - gx0, 2, mix(M.hallBeam, WHITE, 0.15));
    F(gx0, y + 9, gx1 - gx0, 1, M.hallBeam);
  }
  for (let xx = gx0; xx <= gx1; xx += 16) {
    F(xx, 9 * TILE, 2, FLOOR - 24 - 9 * TILE, mix(M.hallBeam, WHITE, 0.15));
    F(xx, 9 * TILE, 1, FLOOR - 24 - 9 * TILE, mix(M.hallBeam, WHITE, 0.32));
  }
  // The doors, open onto the fjord's light, under their head.
  F(118 * TILE, FLOOR - 24, 2 * TILE, 24, mix(P.water, WHITE, 0.4));
  F(118 * TILE, FLOOR - 14, 2 * TILE, 14, mix(P.water, WHITE, 0.28));
  F(118 * TILE, FLOOR - 26, 2 * TILE, 2, M.hallBeam);
  F(118 * TILE, FLOOR - 26, 2 * TILE, 1, mix(M.hallBeam, WHITE, 0.18));
}

/** Fram: her black hull on the cradle under the main deck and the foredeck, the yellow rail, three masts and their rigging. */
function fram() {
  const x0 = 77 * TILE - 8;
  const x1 = 98 * TILE + 4;
  // The hull below the decks: black, a yellow band, sitting on its cradle of timbers.
  for (let x = x0; x < x1; x++) {
    const k = (x - x0) / (x1 - x0);
    const keel = FLOOR - 26 + Math.round(Math.pow(Math.abs(k - 0.55) * 1.6, 3) * 18);
    const top = x < 89 * TILE ? 244 : 11 * TILE + 8;
    // Her strakes, black and a little less black in turn, a cream band under the rail, the bottom tarred brown.
    for (let y = top; y < keel; y += 5) R(x, y, 1, Math.min(5, keel - y), ((y - top) / 5) % 2 ? M.framHull : M.framHullLight);
    R(x, top, 1, 2, M.framTrim);
    R(x, top + 5, 1, 2, mix(M.framTrim, WHITE, 0.5));
    R(x, keel - 6, 1, 6, mix(P.woodDark, M.framHull, 0.4));
    if (k < 0.02 || k > 0.98) R(x, top, 1, keel - top, M.framHullLight);
  }
  // Portholes along her side, lit from inside (their light: `framLights`).
  for (let x = x0 + 30; x < x1 - 30; x += 34) {
    const y = (x < 89 * TILE ? 244 : 11 * TILE + 8) + 14;
    R(x, y, 5, 5, M.framTrim);
    R(x + 1, y + 1, 3, 3, mix(GLASS.pane, P.sail, 0.4));
  }
  for (const c of [79, 85, 92]) {
    R(c * TILE, FLOOR - 26, 10, 26, P.woodDark);
    R(c * TILE - 3, FLOOR - 4, 16, 4, STONE.base);
  }
  // FRAM in yellow on her bow.
  for (let i = 0; i < 4; i++) R(94 * TILE + i * 6, 13 * TILE, 4, 6, M.framTrim);
  // Three masts, the shrouds down to the rail.
  for (const [c, top] of [[82, 2 * TILE], [94, 2 * TILE + 8], [87, 4 * TILE]] as const) {
    const x = c * TILE + 6;
    R(x, top, 3, 11 * TILE - top, P.woodDark);
    R(x + 1, top, 1, 11 * TILE - top, P.wood);
    for (let k = 1; k < 4; k++) R(x - 10, top + k * 22, 23, 2, P.woodDark);
    for (let i = 0; i < 40; i++) {
      R(x - 2 - Math.round(i * 0.5), top + 10 + i * 4, 1, 4, mix(P.woodDark, INK, 0.3));
      R(x + 4 + Math.round(i * 0.5), top + 10 + i * 4, 1, 4, mix(P.woodDark, INK, 0.3));
    }
  }
  // The foredeck's planks, where he stands, and its rail.
  for (let x = 89 * TILE; x < 98 * TILE; x++) {
    R(x, 11 * TILE, 1, 1, mix(M.deck, WHITE, 0.3));
    R(x, 11 * TILE + 1, 1, 5, x % 16 ? M.deck : mix(M.deck, INK, 0.25));
    R(x, 11 * TILE + 6, 1, 2, mix(M.deck, INK, 0.35));
    if (x % 12 === 0) R(x, 11 * TILE - 8, 1, 8, M.framTrim);
  }
  R(89 * TILE, 11 * TILE - 8, 9 * TILE, 1, M.framTrim);
  // The bowsprit, out over the foredeck's end.
  for (let i = 0; i < 30; i++) R(97 * TILE + 8 + i, 11 * TILE + 2 - Math.round(i * 0.4), 2, 2, P.woodDark);
}

/** The dark hold under Gjøa, down past the floor. */
function hold() {
  if (!seen(98 * TILE, 109 * TILE)) return;
  R(98 * TILE, FLOOR, 11 * TILE, ROWS * TILE - FLOOR + 400, M.hold);
  for (let x = 98 * TILE; x < 109 * TILE; x += 6) R(x, FLOOR + 4 + ((x * 3) % 7), 2, 1, mix(M.hold, P.woodDark, 0.5));
}

/** Gjøa beside her: a small white-hulled sloop with a dark rail; its deck rocks too. The hold under it is dark (`hold`). */
function gjoa() {
  // Her hull: white strakes over a black band, narrowing to the keel, on two posts down into the hold.
  const x0 = 99 * TILE - 4;
  const x1 = 109 * TILE + 4;
  const white = mix(PAINT.ferryWhite, STONE.base, 0.15);
  for (let x = x0; x < x1; x++) {
    const k = (x - x0) / (x1 - x0);
    const keel = 262 - Math.round(Math.pow(Math.abs(k - 0.5) * 2, 2.4) * 30);
    for (let y = 214; y < keel; y += 4) R(x, y, 1, Math.min(4, keel - y), ((y - 214) / 4) % 2 ? white : mix(white, STONE.base, 0.3));
    R(x, 214, 1, 3, M.framHull);
    R(x, keel - 3, 1, 3, M.framHull);
  }
  for (const c of [101, 106]) R(c * TILE, 258, 6, FLOOR - 258, mix(P.woodDark, M.hold, 0.3));
  R(103 * TILE, 4 * TILE, 3, 214 - 4 * TILE, P.woodDark);
  for (let i = 0; i < 30; i++) R(103 * TILE - 2 - i, 4 * TILE + 8 + i * 5, 1, 5, mix(P.woodDark, INK, 0.3));
}

/** The rock in the fjord between the bundles and the reed boat (order 26): wet grey facets, weed at the water line, darker under it. */
const ROCK_TOP: Grain = { name: "by-rock", kind: "rock", ramp: [STONE.mortar, STONE.dark, STONE.base, STONE.light], band: [STONE.moss, STONE.light, mix(STONE.light, WHITE, 0.3)] };
const ROCK_SUNK: Grain = { name: "by-rock under", kind: "rock", ramp: [mix(STONE.mortar, P.waterDeep, 0.4), mix(STONE.dark, P.waterDeep, 0.4), mix(STONE.base, P.waterDeep, 0.4), mix(STONE.light, P.waterDeep, 0.4)] };
function rock(c: number, r: number, x: number, y: number, map: TileMap) {
  textured(r === W ? ROCK_TOP : ROCK_SUNK, c, r, x, y, map, null);
}

/** A slab of a hall's floor (order 26): polished slabs, fine joints, a sheen on the top row, a little darker below. */
const HALL = (base: string, name: string): Grain => ({ name, kind: "blocks", ramp: [mix(base, INK, 0.25), mix(base, INK, 0.06), base, mix(base, WHITE, 0.3), mix(base, WHITE, 0.45)], h: 16, w: 16, flat: true, fine: true });
const HALL_TOP = HALL(mix(M.deck, WHITE, 0.15), "by-hall");
const HALL_UNDER = HALL(mix(STONE.base, M.deck, 0.3), "by-hall under");

/** The ground under the beach (to column 69), the halls' floors, and the park's lawn, as `art.ground` gives them. */
const BEACH = { top: P.sand, dot: P.sandDark, fill: mix(P.sandDark, P.earth, 0.5), kind: "sand" } as const;
const FLOORS = { top: mix(M.deck, WHITE, 0.2), dot: M.deck, fill: mix(STONE.base, M.deck, 0.3), kind: "paving" } as const;
const LAWN = { top: P.grass, dot: P.grassDark, fill: P.earth };
const groundAt = (c: number) => (c < 69 ? BEACH : c < 122 || (c >= 157 && c < 205) ? FLOORS : LAWN);
/**
 * On an upright screen (order 46): a summer day on the peninsula: high streaks, a plane's trail, small clouds far off over the fjord,
 * the air thick toward the horizon, a few gulls; under the beach the sand going down to dark wet sand, under the halls their slabs to
 * the shaded courses, under the park the earth to dark wet earth, with a stone and a root now and then; the quay's stone to its shaded
 * courses; where the fjord is over the ground, its water to its deep.
 */
// Order 58: and by day fair-weather clouds high over him, nearer than the far ones (`near`, `alive/upright.ts`).
const UPRIGHT_SKY = { streaks: 3, far: 4, trail: true, birds: "few", haze: 100, near: 2, seed: 6 } as const;
const DEEPS = [[earthOf(BEACH).ramp[0]], [HALL_UNDER.ramp[0]], [earthOf(LAWN).ramp[0]]] as const;
const QUAY_DEEP = [QUAY.ramp[1], QUAY.ramp[0]];
/** Columns with the fjord over their ground: there it goes down as water does. */
const WET = Array.from(MAP[0], (_, c) => MAP.some((row) => row[c] === "~"));
/** A stone and a root now and then, not under the fjord. */
const IN_GROUND = inTheGround({ stone: mix(STONE.base, P.earth, 0.3), root: mix(P.woodDark, INK, 0.25), every: 64 });
const UNDER = {
  letters: "#~Q",
  from: 2,
  over: 110,
  dark: "#18150f",
  most: 0.85,
  deep: (c: number, foot: string) => (foot === "Q" ? QUAY_DEEP : WET[c] ? DEEP_WATER : DEEPS[groundAt(c) === BEACH ? 0 : groundAt(c) === FLOORS ? 1 : 2]),
  things: (c: number, d: number, x: number, y: number) => void (!WET[c] && IN_GROUND(c, d, x, y))
};
function hallFloor(c: number, r: number, x: number, y: number, map: TileMap) {
  textured(r === W ? HALL_TOP : HALL_UNDER, c, r, x, y, map, null);
}

/** A rocking deck: its planks as they stand, and the rail. */
function deckArt(d: Deck, t: number) {
  const tops = deckTops(d, t);
  tops.forEach((y, i) => {
    const x = d.x + i * d.seg;
    R(x, y, d.seg, 1, mix(M.deck, WHITE, 0.3));
    R(x, y + 1, d.seg, 3, M.deck);
    R(x, y + 4, d.seg, 2, mix(M.deck, INK, 0.35));
    R(x, y + 6, d.seg, 8, M.framHull);
    if (i % 4 === 0) R(x, y + 1, 1, 3, mix(M.deck, INK, 0.25));
    // The rail along its far side, on posts.
    if (i % 3 === 0) R(x, y - 8, 1, 8, M.framTrim);
    R(x, y - 8, d.seg, 1, M.framTrim);
  });
}

/** The balsa raft outside the hall: logs lashed side by side, a bamboo cabin, a square sail with a sun on it. */
function balsaRaft(at: { x: number; y: number }) {
  const { x, y } = at;
  const w = 4 * TILE;
  for (let k = 0; k < w; k += 8) {
    R(x + k, y, 8, 5, k % 16 ? M.balsa : mix(M.balsa, WHITE, 0.15));
    R(x + k + 7, y + 1, 1, 4, M.balsaDark);
    R(x + k, y + 5, 8, 2, mix(M.balsaDark, P.water, 0.4));
  }
  R(x, y, w, 1, mix(M.balsa, WHITE, 0.4));
  R(x + 12, y - 18, 22, 18, M.bamboo);
  for (let k = 0; k < 22; k += 3) R(x + 12 + k, y - 18, 1, 18, mix(M.bamboo, INK, 0.2));
  gable(x + 10, y - 17, 26, 8, mix(M.reed, M.bamboo, 0.5));
  R(x + 44, y - 50, 2, 50, P.woodDark);
  R(x + 36, y - 48, 20, 22, mix(PAINT.trim, M.balsa, 0.4));
  R(x + 43, y - 41, 6, 6, P.sailStripe);
  R(x + 36, y - 48, 20, 1, P.woodDark);
}

/** The reed boat: bundles of reed, its ends curving up, a hut of reed, a striped sail. */
function reedBoat(at: { x: number; y: number }) {
  const { x, y } = at;
  const w = 4 * TILE;
  for (let k = -6; k < w + 6; k++) {
    const end = k < 0 ? -k : k >= w ? k - w + 1 : 0;
    R(x + k, y - end * 2, 1, 6, (k >> 2) % 2 ? M.reed : M.reedDark);
  }
  R(x, y, w, 1, mix(M.reed, WHITE, 0.3));
  for (let k = 6; k < w - 6; k += 9) R(x + k, y, 1, 6, M.rope);
  R(x + 16, y - 14, 18, 14, M.reed);
  gable(x + 14, y - 13, 22, 6, M.reedDark);
  R(x + 44, y - 46, 2, 46, P.woodDark);
  for (let k = 0; k < 20; k++) R(x + 36 + k, y - 44, 1, 18, (k >> 2) % 2 ? P.sailStripe : PAINT.trim);
}

/** A bundle of balsa logs between the rafts: it bobs a little, then goes under as it sinks. */
function bundle(p: SinkPad, s: PadState, t: number) {
  const y = padY(p, s, t);
  const shown = Math.min(7, FLOOR + 7 - y);
  if (shown <= 0) return;
  const dx = bundleSoon(s) ? shiver(t) : 0;
  for (let k = 0; k < p.w; k += 8) R(p.x + dx + k, y, 8, shown, k % 16 ? M.balsa : M.balsaDark);
  R(p.x, y, p.w, 1, mix(M.balsa, WHITE, 0.4));
  R(p.x + 6, y, 1, shown, M.rope);
  R(p.x + p.w - 7, y, 1, shown, M.rope);
  // Going under: bubbles round it.
  if (s.sinkAt !== null && !view.reduced) for (let k = 0; k < 3; k++) R(p.x + 4 + k * 10, FLOOR - 2 - ((t + k * 5) % 6), 2, 2, P.foam);
  R(p.x - 2, FLOOR + 1, p.w + 4, 1, P.foam);
  // About to go (order 40: its tremble alone was a pixel to and fro): water slopping up at each end, still, for the half second.
  if (bundleSoon(s))
    for (const ex of [p.x - 3, p.x + p.w + 1]) {
      R(ex, y + 1, 2, 3, P.foam);
      R(ex + (ex < p.x ? -1 : 2), y + 3, 1, 1, P.foam);
    }
}

/**
 * The Kon-Tiki museum across the water (order 53): white rendered panels, each lit down its left and in shade at its joint, a plinth
 * of stone in courses; the long roof of sheet metal rising behind in its standing seams, its eaves dark; windows framed, the sky's
 * glint in their glass and their sills; the band with its name in blocks (no letters). Kept as strips, as before.
 */
const KT_GLASS = [mix(GLASS.pane, INK, 0.28), mix(GLASS.pane, INK, 0.12), GLASS.pane, mix(GLASS.pane, WHITE, 0.35)];
const KT_FRAME = mix(M.plasterShade, INK, 0.35);
function kontikiHall(F: Fill = R) {
  const x = 124 * TILE;
  const g = FLOOR - 18;
  const w = 30 * TILE;
  // The roof rising behind, sheet metal in standing seams, lit along its ridge, its eaves dark.
  for (let i = 0; i < w; i++) {
    const rise = Math.round(i * 0.06);
    F(x + i, g - 61 - rise, 1, rise + 2, i % 6 === 0 ? mix(ROOF.slate, M.plasterShade, 0.45) : mix(ROOF.slate, M.plasterShade, 0.62));
    F(x + i, g - 61 - rise, 1, 1, mix(M.plasterShade, WHITE, 0.3));
  }
  F(x, g - 62, w, 1, mix(M.plasterShade, WHITE, 0.3));
  F(x, g - 61, w, 2, mix(ROOF.slate, M.plasterShade, 0.2));
  // The wall: rendered panels, each lit down its left, its joint in shade.
  F(x, g - 59, w, 59, M.plaster);
  for (let xx = x; xx < x + w; xx += 14) {
    F(xx, g - 59, 1, 51, M.plasterShade);
    F(xx + 1, g - 59, 1, 51, mix(M.plaster, WHITE, 0.5));
    F(xx + 13, g - 59, 1, 51, mix(M.plaster, M.plasterShade, 0.5));
  }
  F(x, g - 59, w, 2, mix(M.plasterShade, INK, 0.08));
  // The plinth of stone in courses.
  F(x, g - 8, w, 8, mix(M.plasterShade, STONE.base, 0.4));
  F(x, g - 8, w, 1, mix(M.plasterShade, STONE.base, 0.2));
  F(x, g - 4, w, 1, mix(M.plasterShade, STONE.base, 0.6));
  for (let xx = x + 6; xx < x + w; xx += 18) F(xx, g - 7, 1, 3, mix(M.plasterShade, STONE.base, 0.6)), F(xx + 9, g - 3, 1, 3, mix(M.plasterShade, STONE.base, 0.6));
  // Its windows: a dark frame, the glass dark under the head and down its right, a glint, a mullion and a transom, the sill.
  for (let xx = x + 20; xx < x + w - 20; xx += 28) {
    F(xx - 1, g - 45, 16, 22, KT_FRAME);
    F(xx, g - 44, 14, 20, KT_GLASS[2]);
    F(xx, g - 44, 14, 2, KT_GLASS[0]);
    F(xx + 12, g - 44, 2, 20, KT_GLASS[1]);
    F(xx + 1, g - 41, 3, 1, KT_GLASS[3]);
    F(xx + 1, g - 40, 1, 3, KT_GLASS[3]);
    F(xx + 7, g - 44, 1, 20, KT_FRAME);
    F(xx, g - 36, 14, 1, KT_FRAME);
    F(xx - 2, g - 23, 18, 1, mix(M.plaster, WHITE, 0.5));
    F(xx - 2, g - 22, 18, 1, M.plasterShade);
  }
  // The band with the museum's name, in blocks (no letters).
  F(x + 120, g - 56, 120, 8, INK);
  F(x + 120, g - 56, 120, 1, mix(INK, M.plaster, 0.25));
  for (let i = 0; i < 14; i++) F(x + 126 + i * 8, g - 54, 5, 4, M.plaster);
  // A low wall along the water, the far bank's grass.
  F(x - 20, g - 2, 32 * TILE + 40, 4, P.grass);
  F(x - 20, g - 2, 32 * TILE + 40, 1, mix(P.grass, WHITE, 0.2));
  F(x - 20, g + 2, 32 * TILE + 40, 16, P.water);
}


/**
 * The viking ship hall (order 53): white plaster over dressed stone whose courses show faintly; vaults overhead between pilasters, each
 * vault lit toward its left and in shade toward its right, its rib shaded as round; the pilasters lit down their left with a capital
 * under the vault's springing and a base on the floor; tall round-headed windows, deep in the wall (the reveal's shade on their left and
 * under their head), the sky in their panes lighter toward the top, glazing bars, a sill; rope barriers on brass posts round the ship;
 * the doorway in, round-headed and dark, and the doorway out to the yard. Kept as strips with the longship, as before.
 */
const SH_GLASS = [mix(GLASS.pane, INK, 0.2), GLASS.pane, mix(GLASS.pane, WHITE, 0.3), mix(GLASS.pane, WHITE, 0.55)];
const PL_LIT = mix(M.plaster, WHITE, 0.55);
const PL_SHADE = M.plasterShade;
const PL_DEEP = mix(M.plasterShade, INK, 0.1);
const PL_COURSE = mix(M.plaster, M.plasterShade, 0.65);
function plasterCourses(x0: number, x1: number, y0: number, y1: number, F: Fill = R) {
  for (let y = y0; y < y1; y += 12) {
    F(x0, y, x1 - x0, 1, PL_COURSE);
    for (let x = x0 + ((y / 12) % 2) * 20; x < x1; x += 40) F(x, y, 1, 12, PL_COURSE);
  }
}
/** A tall round-headed window `w` wide whose straight part is `h` tall from `y`, deep in a plaster wall. */
function deepWindow(x: number, y: number, w: number, h: number, F: Fill = R) {
  const r = w / 2;
  // The reveal: lit on its right (facing the light), in shade on its left and under its head.
  for (let j = 0; j < r + 2; j++) {
    const half = Math.round(Math.sqrt(Math.max(0, (r + 2) ** 2 - (r + 2 - j) ** 2)));
    F(x + r - half - 2, y - r - 2 + j, half * 2 + 4, 1, j < 3 ? PL_DEEP : PL_SHADE);
  }
  F(x - 2, y, 2, h + 2, PL_DEEP);
  F(x + w, y, 2, h + 2, PL_LIT);
  // The glass, its head round, lighter toward the top; the bars; a glint.
  for (let j = 0; j < r; j++) {
    const half = Math.round(Math.sqrt(Math.max(0, r * r - (r - j) ** 2)));
    F(x + r - half, y - r + j, half * 2, 1, SH_GLASS[3]);
  }
  F(x, y, w, Math.round(h * 0.4), SH_GLASS[2]);
  F(x, y + Math.round(h * 0.4), w, h - Math.round(h * 0.4), SH_GLASS[1]);
  F(x + w - 2, y, 2, h, SH_GLASS[0]);
  for (let yy = y + 9; yy < y + h; yy += 10) F(x, yy, w, 1, PL_SHADE);
  F(x + Math.floor(w / 2) - 1, y - r + 1, 2, h + r - 1, PL_SHADE);
  F(x + 2, y + 2, 1, 4, SH_GLASS[3]);
  // The sill, lit along its top, its shadow.
  F(x - 3, y + h, w + 6, 1, PL_LIT);
  F(x - 3, y + h + 1, w + 6, 1, PL_DEEP);
}
/**
 * What answers him in the ship hall (order 54, `alive/answers.ts`): the rope he brushes past on the floor, or lands by, swings, its
 * sag deepening and easing, and hangs still again. Each rope hangs from a post's right to the next as the hall's drawing hung it (a
 * sine four pixels deep), in the hall's red, now drawn over the hall's wall piece rather than in it.
 */
const BARRIER_POSTS = Array.from({ length: Math.ceil((205 * TILE - 10 - (157 * TILE + 40)) / 36) }, (_, k) => 157 * TILE + 40 + k * 36);
/**
 * Order 66: two fieldfares, the farmyard's thrush, on the yard's grass past the last storehouse, short of the museum's stepped gable
 * and its flag; they lift off as he comes out from under the storehouse and are back once he has long gone.
 */
const ROPES = answers("bygdoy", [
  ropes("the rope barriers round the ship", BARRIER_POSTS.map((x) => ({ x0: x + 1, x1: x + 36, y: FLOOR - 12 })), 4, PALETTE.sailStripe),
  flock("fieldfares in the yard", FIELDFARE, [{ x: 236 * TILE + 2, y: FLOOR, facing: -1 }, { x: 237 * TILE + 4, y: FLOOR, facing: 1 }])
]);
function shipHall(F: Fill = R) {
  const x0 = 157 * TILE;
  const x1 = 205 * TILE;
  F(x0, 1 * TILE, x1 - x0, FLOOR - TILE, M.plaster);
  plasterCourses(x0, x1, 4 * TILE, FLOOR, F);
  // Vaults: each bay's vault from the pilasters up, lit toward its left, in shade toward its right; the rib under it shaded as round.
  for (let x = x0; x < x1; x++) {
    const k = ((x - x0) % 96) / 96;
    const y = 1 * TILE + Math.round(Math.sin(k * Math.PI) * -18) + 26;
    F(x, TILE, 1, y - TILE, k < 0.3 ? mix(M.vault, WHITE, 0.3) : k < 0.7 ? M.vault : mix(M.vault, M.plasterShade, 0.6));
    F(x, y - 3, 1, 3, k < 0.5 ? mix(M.vault, M.plasterShade, 0.3) : mix(M.plasterShade, INK, 0.05));
    F(x, y, 1, 1, PL_LIT);
    F(x, y + 1, 1, 1, PL_SHADE);
    F(x, y + 2, 1, 1, PL_DEEP);
  }
  // The pilasters between the bays: lit down their left, in shade at their right, a capital under the springing, a base.
  for (let x = x0; x < x1; x += 96) {
    F(x - 3, TILE, 7, FLOOR - TILE, M.plaster);
    F(x - 3, TILE, 1, FLOOR - TILE, PL_LIT);
    F(x + 2, TILE, 2, FLOOR - TILE, PL_SHADE);
    F(x + 4, 3 * TILE, 1, FLOOR - 3 * TILE, PL_DEEP);
    F(x - 5, TILE + 26, 11, 2, PL_LIT);
    F(x - 5, TILE + 28, 11, 1, PL_SHADE);
    F(x - 4, TILE + 29, 9, 1, PL_DEEP);
    F(x - 5, FLOOR - 8, 11, 1, PL_LIT);
    F(x - 5, FLOOR - 7, 11, 7, mix(M.plasterShade, STONE.base, 0.15));
    F(x + 4, FLOOR - 7, 2, 7, mix(M.plasterShade, STONE.base, 0.35));
  }
  // Rope barriers along the floor on brass posts, as round a museum's ship; the ropes are what answers him (`ROPES`, order 54).
  for (const x of BARRIER_POSTS) {
    F(x, FLOOR - 14, 2, 14, METAL.brass);
    F(x + 1, FLOOR - 14, 1, 14, mix(METAL.brass, INK, 0.25));
    F(x - 1, FLOOR - 15, 4, 2, METAL.brass);
    F(x - 1, FLOOR - 2, 4, 2, mix(METAL.brass, INK, 0.25));
  }
  // Tall round-headed windows high in the walls.
  for (let x = x0 + 30; x < x1 - 20; x += 96) deepWindow(x, 5 * TILE, 18, 40, F);
  // The doorway in, round-headed and dark, its reveal; the doorway out to the yard.
  F(x0 + 28, FLOOR - 32, 24, 32, PL_SHADE);
  for (let j = 0; j < 10; j++) {
    const half = Math.round(Math.sqrt(Math.max(0, 100 - (10 - j) ** 2)));
    F(x0 + 40 - half, FLOOR - 40 + j, half * 2, 1, j < 2 ? PL_DEEP : mix(M.plasterShade, INK, 0.15));
  }
  F(x0 + 30, FLOOR - 30, 20, 30, mix(M.plasterShade, INK, 0.15));
  F(x0 + 30, FLOOR - 30, 3, 30, mix(M.plasterShade, INK, 0.3));
  F(x1 - 28, FLOOR - 36, 26, 36, PL_SHADE);
  F(x1 - 26, FLOOR - 34, 22, 34, mix(P.grass, WHITE, 0.35));
  F(x1 - 26, FLOOR - 34, 22, 12, mix(P.grass, WHITE, 0.5));
  F(x1 - 28, FLOOR - 36, 26, 2, PL_LIT);
  F(x1 - 28, FLOOR - 34, 2, 34, PL_DEEP);
}


/** The longship on its cradle: dark oak, its strakes, the spiral at stern and prow, the mast and yard, shields along the rail. */
function longship() {
  const x0 = 172 * TILE;
  const x1 = 200 * TILE;
  const top = 14 * TILE;
  for (let i = 0; i < W * TILE - top - 6; i++) {
    const inset = Math.round(Math.pow(i / (W * TILE - top - 6), 1.6) * 40);
    R(x0 + inset, top + i, x1 - x0 - inset * 2, 1, Math.floor(i / 4) % 2 ? M.oak : M.oakLight);
  }
  R(x0, top, x1 - x0, 2, M.oakDark);
  // The cradle it rests on.
  for (const c of [178, 186, 194]) R(c * TILE, FLOOR - 8, 12, 8, P.woodDark);
  // Stem and stern rising in spirals.
  for (const [ex, dir] of [[x0, -1], [x1, 1]] as const) {
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 1.3;
      R(ex + dir * Math.round(Math.sin(a) * 10 + i * 0.25), top - Math.round((1 - Math.cos(a)) * 18) - i, 3, 3, M.oakDark);
    }
  }
  // The mast and its yard (the map's ledge), the stays.
  const mx = 186 * TILE + 6;
  R(mx, 2 * TILE, 4, top - 2 * TILE, M.oakDark);
  R(mx + 1, 2 * TILE, 1, top - 2 * TILE, M.oakLight);
  for (let i = 0; i <= 200; i++) {
    const k = i / 200;
    R(Math.round(mx + 2 + (x1 - 6 - mx) * k), Math.round(2 * TILE + (top - 6 - 2 * TILE) * k), 1, 1, mix(M.oakDark, INK, 0.3));
    R(Math.round(mx + 2 - (mx - x0 - 6) * k), Math.round(2 * TILE + (top - 6 - 2 * TILE) * k), 1, 1, mix(M.oakDark, INK, 0.3));
  }
  // Shields along the rail, yellow and black, as they hung at the ship's burial.
  for (let i = 0, sx = x0 + 18; sx < x1 - 20; i++, sx += 10) {
    R(sx, top + 3, 8, 8, i % 2 ? P.sail : M.framTrim);
    R(sx + 3, top + 6, 2, 2, M.oakDark);
  }
}

/** One of the yard's old storehouses, behind the path: tarred logs on stilts, a turf roof whose ridge is a slinger's perch. */
function storehouse(c: number) {
  const x = c * TILE;
  const w = 5 * TILE;
  const top = 13 * TILE;
  // The log walls, tarred: courses with their ends showing at the corners.
  for (let y = top + 6; y < 18 * TILE; y += 5) {
    R(x, y, w, 5, (y >> 2) % 2 ? M.tar : M.tarLight);
    R(x, y + 4, w, 1, mix(M.tar, INK, 0.3));
    R(x - 3, y + 1, 4, 3, M.tarLight);
    R(x + w - 1, y + 1, 4, 3, M.tarLight);
  }
  // The turf roof: grass on top, the boards under it, a low gable.
  R(x - 6, top, w + 12, 6, M.turf);
  R(x - 6, top, w + 12, 1, mix(M.turf, WHITE, 0.25));
  for (let k = 0; k < w + 12; k += 3) R(x - 6 + k, top - 1 - (k % 2), 1, 1, P.grassDark);
  R(x - 6, top + 5, w + 12, 2, M.oakDark);
  // A small carved door, a step.
  R(x + w / 2 - 6, top + 14, 12, 24, P.woodDark);
  R(x + w / 2 - 5, top + 15, 10, 22, P.wood);
  // The stilts on their flat stones.
  for (const sx of [x + 3, x + w / 2 - 2, x + w - 7]) {
    R(sx, 18 * TILE, 4, 10, M.oakDark);
    R(sx - 3, FLOOR - 6, 10, 6, STONE.light);
    R(sx - 3, FLOOR - 6, 10, 1, mix(STONE.light, WHITE, 0.3));
  }
}

/**
 * The loft over the passage out of the hall: a two-storey storehouse of tarred logs on corner posts,
 * a shingle roof, a gallery with carved posts; under it the passage he walks through, a row high,
 * planked at the back and lit at both ends.
 */
function loft() {
  const x = LOFT[0] * TILE;
  const w = (LOFT[1] - LOFT[0] + 1) * TILE;
  const top = 11 * TILE;
  const floor = (W - 1) * TILE;
  // The passage: planks at the back, darker in the middle, light from either end.
  for (let xx = x; xx < x + w; xx++) {
    const k = Math.min(xx - x, x + w - 1 - xx) / (w / 2);
    R(xx, floor, 1, TILE, mix(M.tarLight, P.wood, 0.55 - 0.25 * k));
    if ((xx - x) % 6 === 0) R(xx, floor, 1, TILE, mix(M.tar, P.wood, 0.4));
  }
  R(x, floor + TILE - 2, w, 2, mix(STONE.base, M.tar, 0.3));
  // The log walls over it: courses, the ends of the logs at the corners.
  for (let y = top; y < floor; y += 5) {
    R(x, y, w, Math.min(5, floor - y), (y >> 2) % 2 ? M.tar : M.tarLight);
    R(x, y + 4, w, 1, mix(M.tar, INK, 0.3));
    R(x - 3, y + 1, 4, 3, M.tarLight);
    R(x + w - 1, y + 1, 4, 3, M.tarLight);
  }
  // The gallery round the upper storey: a rail on carved posts, the beam it stands on.
  R(x - 6, top + 34, w + 12, 3, M.oakDark);
  for (let xx = x - 4; xx < x + w + 4; xx += 9) {
    R(xx, top + 18, 3, 16, M.oakLight);
    R(xx + 1, top + 24, 1, 4, M.oakDark);
  }
  R(x - 6, top + 17, w + 12, 2, M.oakLight);
  // Two small windows, lit, in the storey below the gallery.
  for (const wx of [x + 24, x + w - 36]) {
    R(wx, top + 46, 12, 10, GLASS.pane);
    R(wx + 5, top + 46, 1, 10, M.oakDark);
  }
  // The beam over the passage and the corner posts at either end of it.
  R(x, floor - 3, w, 3, M.oakDark);
  for (const px of [x, x + w - 4]) {
    R(px, floor, 4, TILE, M.oakDark);
    R(px + 1, floor, 1, TILE, M.oakLight);
  }
  // The roof: shingle in rows, rising to its ridge, a carved dragon's head at each end.
  for (let k = 0; k < 14; k++) R(x - 10 + k * 2, top - 1 - k, w + 20 - k * 4, 1, k % 3 === 0 ? mix(M.tar, INK, 0.35) : M.tar);
  for (const [ex, d] of [[x - 10, -1], [x + w + 9, 1]] as const) {
    R(ex, top - 6, 2, 6, M.oakDark);
    R(ex + d * 2, top - 9, 3, 3, M.oakDark);
  }
}

/** The yard's ground and its fence; the museum's stepped gable at the far end, plaster over dressed stone as in the hall, its steps capped, its windows round-headed and deep in the wall (order 53). */
function gableEnd(F: Fill = R) {
  const x0 = 237 * TILE;
  const x1 = COLS * TILE;
  const stepAt = (c: number) => (c < 238 ? 19 : c < 241 ? 17 : c < 244 ? 15 : c < 247 ? 13 : c < 250 ? 11 : 9);
  for (let x = x0; x < x1; x++) {
    const step = stepAt(Math.floor(x / TILE));
    F(x, step * TILE, 1, FLOOR - step * TILE, M.plaster);
    if ((x - x0) % 48 < 2) F(x, step * TILE, 1, FLOOR - step * TILE, (x - x0) % 48 === 0 ? PL_LIT : PL_SHADE);
  }
  // Dressed stone under the plaster, as in the hall.
  for (let y = 9 * TILE; y < FLOOR; y += 12)
    for (let x = x0; x < x1; x++) {
      const step = stepAt(Math.floor(x / TILE));
      if (y <= step * TILE) continue;
      if (x % 40 === ((y / 12) % 2) * 20) F(x, y, 1, 12, PL_COURSE);
      else if (x % 4 === 0) F(x, y, 4, 1, PL_COURSE);
    }
  // Under each step's ledge (the map's), the shade it throws on the plaster.
  for (let x = x0; x < x1; x++) {
    const step = stepAt(Math.floor(x / TILE));
    F(x, step * TILE + 4, 1, 2, PL_SHADE);
  }
  for (let x = x0 + 30; x < x1 - 20; x += 40) deepWindow(x, 15 * TILE + 4, 10, 18, F);
}

/** A rectangle drawn into a hall's piece (or onto the street, `R`). */
type Fill = (x: number, y: number, w: number, h: number, c: string) => void;
/**
 * A hall's walls as one piece of scenery (order 53): painted once from its drawing in rectangles and copied while it is on the screen.
 * Kept strips draw their whole drawing once for every strip where there is no page (the tests), and the walls order 53 drew in finer
 * columns cost them seven times over; so the walls came out of the strips (as a piece, the tests draw them once a view, their columns
 * joined into rectangles), and the ships stay in theirs, drawn over them as before. The same pixels.
 */
function wallPiece(key: string, x0: number, y0: number, w: number, h: number, draw: (F: Fill) => void) {
  if (!seen(x0 - 2, x0 + w + 2)) return;
  let cells: (string | null)[] | null = null;
  const p = custom(`by ${key}`, w, h, (x, y) => {
    if (!cells) {
      const c = (cells = new Array<string | null>(w * h).fill(null));
      draw((rx, ry, rw, rh, ink) => {
        const a = Math.max(0, Math.round(rx) - x0);
        const b = Math.min(w, Math.round(rx) - x0 + rw);
        const t = Math.max(0, Math.round(ry) - y0);
        const u = Math.min(h, Math.round(ry) - y0 + rh);
        for (let j = t; j < u; j++) for (let i = a; i < b; i++) c[j * w + i] = ink;
      });
    }
    return cells[y * w + x];
  });
  drawProp(p, x0, y0, w);
}

/**
 * Everything behind the street from the pier on. None of it ever changes, and the halls are thousands of
 * rectangles: what is off the screen is not drawn, the ships are kept as strips and copied (ADR 0036), and since
 * order 53 the halls' walls are pieces of their own (`wallPiece`) under them. Their lit windows come on after dark
 * as before: they are registered here each frame.
 */
function halls(v: View) {
  if (seen(28 * TILE + 6, 34 * TILE + 15)) pier();
  if (seen(35 * TILE, 69 * TILE + 2)) beach();
  if (seen(40 * TILE - 2, 45 * TILE + 2)) boathouse(40, 44);
  if (seen(56 * TILE - 2, 62 * TILE + 2)) boathouse(56, 61);
  wallPiece("fram hall", 68 * TILE, 0, 53 * TILE, FLOOR, framHall);
  keptStrips("by-fram", 68 * TILE, 0, 53 * TILE, FLOOR, () => {
    fram();
    gjoa();
  });
  hold();
  for (let x = 77 * TILE - 8 + 30; x < 98 * TILE + 4 - 30; x += 34) light(x + 1, (x < 89 * TILE ? 244 : 11 * TILE + 8) + 15, 3, 3);
  const g = FLOOR - 18;
  wallPiece("kontiki hall", 124 * TILE - 20, g - 89, 32 * TILE + 40, FLOOR - (g - 89), kontikiHall);
  for (let xx = 124 * TILE + 20; xx < 124 * TILE + 30 * TILE - 20; xx += 28) light(xx, g - 44, 14, 20);
  wallPiece("ship hall", 157 * TILE - 2, TILE, 48 * TILE + 2, FLOOR - TILE, shipHall);
  drawAnswers(ROPES, v, "back");
  keptStrips("by-ship", 157 * TILE - 2, TILE, 48 * TILE + 2, FLOOR - TILE, longship);
  for (let x = 157 * TILE + 30; x < 205 * TILE - 20; x += 96) light(x, 5 * TILE, 18, 40, "soft");
  const lx = LOFT[0] * TILE;
  const lw = (LOFT[1] - LOFT[0] + 1) * TILE;
  keptStrips("by-loft", lx - 12, 11 * TILE - 14, lw + 26, (W - 1) * TILE + TILE - (11 * TILE - 14), loft);
  for (const wx of [lx + 24, lx + lw - 36]) light(wx, 11 * TILE + 46, 12, 10);
  for (const c of [221, 230]) if (seen(c * TILE - 6, c * TILE + 5 * TILE + 6)) storehouse(c);
  wallPiece("gable", 237 * TILE, 9 * TILE, (COLS - 237) * TILE, FLOOR - 9 * TILE, gableEnd);
  for (let x = 237 * TILE + 30; x < COLS * TILE - 20; x += 40) light(x, 15 * TILE + 4, 10, 18);
}

// --- The creatures: the crab, the penguin, the slingers ------------------------------------------------

// Drawn as frames (order 25; way 3, ADR 0045): a ramp to each material lit from the top left, an idle of two frames, a
// cycle of four by the distance it covers, the slinger's wind-up as poses; each the size it was, so its head is where he
// lands on it.
const make = (name: string, ...pieces: Piece[]) => frame(name, FOE_INK, ...pieces);
const at = (rows: readonly string[], dx = 0, dy = 0): Piece => [rows, dx, dy];

/**
 * A shore crab sidling, 15 x 12: its shell lit at the top left and darker down its right, a pale fleck, the rim's points,
 * claws held up with pale pincers that snap, eyes on stalks, pink legs that go by turns (in fours, by the distance).
 */
const CRAB_TOP = [
  ".aO.........Oa.",
  "aOoa.......aoOa",
  ".OoO.e...e.Ooo.",
  "..oO.l...l.Oo.."
];
const CRAB_SNAP = [
  ".Oa.........aO.",
  "OOoa.......aooO",
  ".OoO.e...e.Ooo.",
  "..oO.l...l.Oo.."
];
const CRAB_SHELL = [
  "...OOOOOOOOOo..",
  "..OOaOOOOOOOoo.",
  ".oOOOOOOOOOOooo",
  "..oOoooooooooo.",
  "...ooooooooool."
];
const CRAB_LEGS = [
  ["..pp.lll.l.pp..", ".p.p.......p.p.", "p..p.......p..p"],
  ["...pplllllpp...", "..p.p.....p.p..", "..p..p...p..p.."],
  [".pp..lll.l..pp.", "p..p.......p..p", "...p.......p..."],
  ["...pplllllpp...", "..p.p.....p.p..", "..p..p...p..p.."]
];
/** Its glam (order 27): a pair of shades on each eye stalk, and a neon stripe along its shell's rim. */
const crabFrame = (name: string, top: readonly string[], legs: number, dy = 0) =>
  make(name, at(top, 0, dy), at(CRAB_SHELL, 0, 4 + dy), at(CRAB_LEGS[legs], 0, 9), mark(["lel.lel"], 4, 2 + dy), mark(["NNNNNNNNN"], 3, 4 + dy));
const CRAB: Looks = {
  w: 15,
  h: 12,
  idle: [crabFrame("crab, still", CRAB_TOP, 1), crabFrame("crab, snapping", CRAB_SNAP, 1)],
  move: [0, 1, 2, 3].map((k) => crabFrame(`crab, sidling ${k + 1}`, k % 2 ? CRAB_TOP : CRAB_SNAP, k, k % 2 ? 0 : 1))
};

/**
 * A penguin from the aquarium, waddling, 11 x 12, its beak on the right: a black back (the plum's darkest) lit at its
 * crown and its flipper, a white front shaded under, a pale eye, an orange beak and feet; it rocks from foot to foot.
 */
const PENGUIN_BODY = [
  "....dddd...",
  "...dMMddd..",
  "...dMddedOO",
  "...dddddWo.",
  "..ddddWWWW.",
  "..dmddWWWWw",
  ".dmMmdWWWWw",
  ".dmMmdWWWWw",
  ".ddmmdWWWww",
  "..ddddwWwww",
  "...ddwwwww."
];
const PENGUIN_FEET = [["...oo...oo."], ["..oo....oo."], ["...oo..oo.."], ["...oo....oo"]];
/** The body rocked a pixel to one side above its middle (the waddle), or not. */
const rocked = (lean: number) => PENGUIN_BODY.map((r, i) => (i < 6 && lean ? (lean > 0 ? "." + r.slice(0, -1) : r.slice(1) + ".") : r));
/** Its glam (order 27): shades and a neon bow tie, rocking with it. */
const penguinFrame = (name: string, lean: number, feet: number, dy = 0) =>
  make(name, at(rocked(lean), 0, dy), at(PENGUIN_FEET[feet], 0, 11), mark(SHADES, 4 + Math.sign(lean), 2 + dy), mark(["NnN"], 7 + Math.sign(lean), 4 + dy));
const PENGUIN: Looks = {
  w: 11,
  h: 12,
  idle: [penguinFrame("penguin, still", 0, 0), penguinFrame("penguin, breathing", 0, 0, 1)],
  move: [penguinFrame("penguin, waddling 1", 1, 1, 1), penguinFrame("penguin, waddling 2", 0, 0), penguinFrame("penguin, waddling 3", -1, 3, 1), penguinFrame("penguin, waddling 4", 0, 2)]
};

/**
 * A slinger on a storehouse ridge, 11 x 16: a woollen cap lit at the top, a face with a brow, an eye and an orange beard, a
 * tunic (plum, or pink every other one) lit across the shoulders and shaded down its back, a belt, wrapped legs; the sling
 * hangs from his fist. Winding up, his arm goes up and the sling goes round over his head in four frames (one with
 * reduced motion), the stone at the end of its cord.
 */
const SLINGER_TOP = [
  "...MMmd....",
  "..Mmmmmd...",
  "..OOOOleO..",
  "..OOOOOOO..",
  "..ooOOOoo..",
  "...ooooo..."
];
const SLINGER_BODY = [
  ".JJJJJJJJ..",
  "JJjjjjjjjk.",
  "Jjjjjjjjjk.",
  ".jjjjjjjjk.",
  ".ooooOoooo.",
  ".jjjjjjjjk.",
  "..jjk.jjk..",
  "..dd..dd...",
  "..dd..dd...",
  ".lll..lll.."
];
const SLING_DOWN = [".Jj", ".jj", ".jk", ".a.", "..l", "..l", ".dm"];
const SLING_UP = [".a.", "Jj.", "Jj.", "jk.", "jk.", "jk."];
/** Where the stone is (its top left) as the sling goes round over his fist (column 9, row -1): right, far, left, near. */
const WHIRL: [number, number][] = [[11, -5], [7, -6], [3, -5], [7, -3]];
const STONE_ROWS = [".Mm.", "Mmmd", "mmdl", ".dl."];
const SLINGER_INK = [{ J: ENEMY.plumLight, j: ENEMY.plum, k: ENEMY.plumDark }, { J: ENEMY.pink, j: ENEMY.pink, k: ENEMY.plum }];
const slingerLooks = (coat: Record<string, string>, name: string) => {
  const ink = { ...FOE_INK, ...coat };
  // Its glam (order 27): shoulder pads squared out past his tunic, and shades.
  const f = (label: string, dy: number, ...more: Piece[]) =>
    frame(`${name}, ${label}`, ink, at(SLINGER_BODY, 0, 6 + dy), at(SLINGER_TOP, 0, dy), mark(["Nn......nN"], 0, 6 + dy), mark(SHADES, 4, 2 + dy), ...more);
  // Winding up: the arm raised, the cord from his fist to the stone, which goes round.
  const whirl = (k: number) => {
    const [sx, sy] = WHIRL[k];
    const cord: Piece[] = [];
    for (let i = 1; i < 3; i++) cord.push([["l"], Math.round(9 + ((sx + 1.5 - 9) * i) / 3), Math.round(-2 + ((sy + 1.5 + 2) * i) / 3)]);
    return f(`the sling going round ${k + 1}`, 0, at(SLING_UP, 8, -1), ...cord, at(STONE_ROWS, sx, sy));
  };
  return {
    w: 11,
    h: 16,
    idle: [f("still", 0, at(SLING_DOWN, 8, 7)), f("still, breathing", 1, at(SLING_DOWN, 8, 7))],
    move: [f("still", 0, at(SLING_DOWN, 8, 7))],
    windup: whirl(0),
    whirl: [0, 1, 2, 3].map(whirl)
  };
};
const SLINGERS = SLINGER_INK.map((ink) => slingerLooks(ink, "slinger"));
function slinger(e: Enemy, t: number) {
  const l = SLINGERS[e.def.c % 2];
  drawFoe(e, windingUp(e, t) ? l.whirl[view.reduced ? 0 : Math.floor(t / 4) % 4] : foeFrame(e, t, l), l.w, l.h);
}

/**
 * A slinger's stone in flight, 6 x 5 (order 52: it was a ball): a pebble from the shore, longer than it is high, its facets lit on
 * its top left and in shade under it, turning over in two frames (a dark crack across it read as an eye).
 */
const STONE_FLIGHT = make("stone", at([".MMm..", "MMMmmd", "MMmmdd", "mmmddd", ".mdd.."]));
const STONES = [STONE_FLIGHT, turned(STONE_FLIGHT, "stone, turning", "up")];
function stone(s: Shot) {
  paint(STONES[view.reduced ? 0 : Math.floor((s.x + s.y) / 6) & 1], Math.round(s.x - 3), Math.round(s.y - 2), 1, 6);
}

const GALLERY: LedgeLook = { body: mix(M.hallBeam, WHITE, 0.35), top: mix(M.hallBeam, WHITE, 0.6), edge: M.hallBeam, joint: M.hallBeam };
const ROOFING: LedgeLook = { body: ROOF.red, top: mix(ROOF.red, WHITE, 0.25), edge: mix(ROOF.red, INK, 0.4), joint: mix(ROOF.red, INK, 0.25) };
const RIDGE: LedgeLook = { body: M.turf, top: mix(M.turf, WHITE, 0.25), edge: M.oakDark, joint: mix(M.turf, INK, 0.2) };
const STEPS: LedgeLook = { body: M.plasterShade, top: M.plaster, edge: mix(M.plasterShade, INK, 0.35), joint: M.plasterShade };

export const BYGDOY: LevelDef = {
  id: "bygdoy",
  rune: 10,
  // The passage under the loft, up to its slinger: the shield's key over him.
  shieldLesson: [LOFT[0] * TILE - 8, (LOFT[1] + 3) * TILE],
  name: "Bygdøy",
  landmark: { nb: "Museumsskipene", en: "The museum ships" },
  place: { nb: "Museene på Bygdøy", en: "The museums on Bygdøy" },
  sky: "day",
  map: MAP,
  legend: { solid: "QPHK#BL", oneWay: "=_-^", water: "~" },
  ramps: [],
  carriers: CARRIERS,
  timed: OARS,
  cannons: [],
  enemies: ENEMIES,
  grounds: GROUNDS,
  // The view goes four rows under the floor.
  floor: () => (W + 4) * TILE,
  signs: [
    {
      label: { nb: "Bygdøy", en: "Bygdøy" },
      lines: { nb: ["Skip som har vært lenger enn de fleste.", "Ingen av dem skal noe sted nå."], en: ["Ships that have been further than most.", "None of them is going anywhere now."] }
    },
    {
      label: { nb: "Fram", en: "Fram" },
      lines: { nb: ["Fram har vært lenger nord og lenger sør enn noe annet treskip.", "Dekket har ikke glemt det."], en: ["Fram has been further north and further south than any other wooden ship.", "The deck has not forgotten."] }
    },
    {
      label: { nb: "Kon-Tiki", en: "Kon-Tiki" },
      lines: { nb: ["Kon-Tiki: balsa og tau, 101 dager over Stillehavet.", "Balsaen her ute er nyere. Den tåler mindre."], en: ["Kon-Tiki: balsa and rope, 101 days across the Pacific.", "The balsa out here is newer. It takes less."] }
    },
    {
      label: { nb: "Osebergskipet", en: "The Oseberg ship" },
      lines: { nb: ["Begravd i 834, gravd opp i 1904.", "Det har ikke vært rodd siden."], en: ["Buried in 834, dug up in 1904.", "It has not been rowed since."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  art: {
    far: (v) => {
      drawOsloHills(v.sky, FLOOR);
      farCity();
    },
    mid: (v) => drawFjord(v.t, FLOOR),
    near: (v) => {
      woods(v.t);
      drawGulls(v.t, 30);
    },
    back(v) {
      radhusbrygga(v);
      halls(v);
    },
    front(v) {
      // After dark the pier's lamp lights the planks under it (order 32, ADR 0054).
      pool(34 * TILE + 10, FLOOR);
      DECKS.forEach((d) => deckArt(d, v.t));
      const s = v.grounds as Ground | null;
      if (s) PADS.forEach((p, i) => bundle(p, s.pads[i], v.t));
    },
    ground: groundAt,
    sky: (v, top) => skyBand(v, UPRIGHT_SKY, top),
    under: (_v, m) => underBand(m, UNDER),
    tile(t, c, r, x, y, map) {
      if (t === "B") {
        rowboat(x, y);
        return true;
      }
      if (t === "H" || t === "L") return true;
      if (t === "K") {
        rock(c, r, x, y, map);
        return true;
      }
      // The halls' floors: polished slabs, their joints.
      if (t === "#" && ((c >= 69 && c < 122) || (c >= 157 && c < 205))) {
        hallFloor(c, r, x, y, map);
        return true;
      }
      return false;
    },
    ledges: { "=": GALLERY, _: ROOFING, "-": STEPS, "^": RIDGE },
    carrier(i, at, v) {
      if (i === 0) ferry(at, v.t);
      else if (i === 1) balsaRaft(at);
      else reedBoat(at);
    },
    timed: (i, v) => drawOar(OARS[i], v.t, M.oakLight),
    enemy(e, v) {
      if (!e.alive) return false;
      if (e.def.look === "crab") drawFoe(e, foeFrame(e, v.t, CRAB), CRAB.w, CRAB.h);
      else if (e.def.look === "penguin") drawFoe(e, foeFrame(e, v.t, PENGUIN), PENGUIN.w, PENGUIN.h);
      else if (e.def.look === "slinger") slinger(e, v.t);
      else return false;
      return true;
    },
    shot: (s) => {
      stone(s);
      return true;
    }
  }
};
