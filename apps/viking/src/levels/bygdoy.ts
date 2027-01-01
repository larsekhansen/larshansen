import { box, column, layerWorldX } from "@larshansen/pixelkit/backdrop";
import type { CarrierDef, Path } from "@larshansen/pixelkit/carrier";
import { carrierAt } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import { deckEverywhere, deckGround, deckTops, type Deck } from "@larshansen/pixelkit/deck";
import { seen, stamp } from "@larshansen/pixelkit/kept";
import { drawOar, oarBank, type Oar } from "@larshansen/pixelkit/oars";
import { R, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { BRICK, ENEMY, GLASS, INK, LAND, METAL, PAINT, PALETTE, ROOF, STONE, WHITE } from "@larshansen/pixelkit/palette";
import type { LedgeLook } from "@larshansen/pixelkit/props";
import { SINK, padState, padY, padsEverywhere, padsGround, stepPads, type PadState, type SinkPad } from "@larshansen/pixelkit/sink";
import * as M from "@larshansen/pixelkit/swatches/museum";
import { untilThrow, windingUp, type Enemy, type EnemyDef, type Shot } from "../game/enemies";
import { drawFjord, drawGulls, drawOsloHills } from "../render/backdrop";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { tbaneDoor } from "../render/furniture";
import { FOE_INK, SHADES, drawFoe, foeFrame, mark, seeing, type Looks } from "../alive/foes";
import { noticeOf, part, poseGlow, seenFrame, type Poses, type Upper } from "../alive/notice";
import { frame, paint, turned, type Frame, type Piece } from "../alive/frames";
import { bareRaft, hisBygdoy } from "./bygdoyHis";
import { QUAY, drawProp, earthOf, hash, tile as textured, type Grain } from "../alive/ground";
import { DEEP_WATER, inTheGround, skyBand, underBand } from "../alive/upright";
import { CAST, box as pbox, carvedWood, dot, dragonHead, logWall, made, painted, pool, prop, shingles, tone, type Grid, type Stuff } from "../alive/props";
import { pen, sash } from "../alive/building";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { shiver } from "../render/stand";
import { NETS, across, cast, cover, farRow, foot, glow, lay, net, onlyWater, over, pane, paneLeft, rgba, ripples, rnd, road, sheet, stepsOf, sun, sunken, thrown, tops, waters, wave } from "../alive/falling";
import { mapBuilder } from "./build";
import type { Grounds, LevelDef, View } from "./types";
import { FIELDFARE, answers, drawAnswers, flock, ropes } from "../alive/answers";
import { clock } from "../alive/parts";
import { quiet } from "../alive/ramp";
import { crown } from "../alive/crown";
import { ALDER } from "../alive/craft";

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

/**
 * (Order 101.) The steps the ferry is set on in its round: he gets onto the same crossing as before, that many steps sooner, and all
 * after it (the beach, the museums, the yard) is given them as its phase, so he meets it as before (ADR 0083).
 */
export const QUAY_SOONER = 200;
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
  ],
  // (Order 101.) Set on in its round, so it comes to the quay while he still waits there (5.3 s before order 101), not after.
  offset: QUAY_SOONER
};

/** A raft that drifts from `c0` to `c1` and back, standing a second and a half at its near end and a second at its far one. */
const drift = (c0: number, c1: number): Path => ({
  offset: QUAY_SOONER,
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
export const FRAM_DECK: Deck = { x: 77 * TILE, y: 228, w: 12 * TILE, seg: 4, tilt: [12, -12], hold: 100, move: 60, offset: QUAY_SOONER };
export const GJOA_DECK: Deck = { x: 98 * TILE, y: 200, w: 11 * TILE, seg: 4, tilt: [12, -12], hold: 100, move: 60, offset: 80 + QUAY_SOONER };
/**
 * The boat moored in the yard's slip, level with the yard: its deck rocks, its middle stays (the firm place
 * to stop and raise the shield), and the slinger on the storehouse over its far half throws at him on it.
 */
export const YARD_DECK: Deck = { x: 215 * TILE, y: FLOOR, w: 10 * TILE, seg: 4, tilt: [8, -8], hold: 90, move: 50, offset: 20 + QUAY_SOONER };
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
  // The decks rock (they move); the bundles of balsa give way, and tremble half a second before they go (order 19). Their paint stops
  // short of their ends (order 156), so that there is a break between it and the raft's when the raft lies up against one: it was one line.
  stands: (s, t) => [...DECKS.flatMap((d) => deckTops(d, t).map((y, i) => ({ x: d.x + i * d.seg, y, w: d.seg, how: "moves" as const }))), ...PADS.map((p, i) => ({ x: p.x + 3, y: padY(p, s.pads[i], t), w: p.w - 6, how: "gives" as const, soon: bundleSoon(s.pads[i]) }))]
};

/** Half a second before a bundle starts to go under him. */
const bundleSoon = (s: PadState) => s.sinkAt === null && s.on > 0 && s.on >= SINK.firm - 30;

/** The longship's oars, a stair from the hall's floor to its deck, each a stroke behind the one below. */
export const OARS: Oar[] = oarBank({ x: 164 * TILE, y: FLOOR - 20, n: 4, dx: 24, dy: -20, beat: { on: 120, warn: 60, off: 90, offset: QUAY_SOONER }, turn: 45, port: { x: 172 * TILE + 6, y: 15 * TILE + 2 }, portDx: 7 }).map((o) => ({ ...o, note: -1 }));

/**
 * The beach's crabs and gulls, a pigeon on Rådhusbrygga, museum rats (under Fram's deck, by the oars,
 * on the longship's deck), two penguins far from home past Gjøa, a gull over the roof; and in the
 * yard, on the storehouses' ridges, three slingers who aim where he is going.
 */
export const ENEMIES: EnemyDef[] = [
  { kind: "walker", look: "pigeon", c: 6, r: W - 1, range: 1 },
  { kind: "walker", look: "crab", c: 42, r: W - 1, range: 1, speed: 0.3, phase: QUAY_SOONER },
  // High over the first boathouse: a man walking its roof has his head well clear of it.
  { kind: "flyer", look: "gull", c: 42, r: 12, range: 2, rise: 3, period: 150, phase: QUAY_SOONER },
  { kind: "flyer", look: "gull", c: 58, r: 13, range: 3, rise: 6, period: 170, phase: QUAY_SOONER },
  { kind: "walker", look: "crab", c: 65, r: W - 1, range: 0.5, speed: 0.3, phase: QUAY_SOONER },
  { kind: "walker", look: "rat", c: 82, r: W - 1, range: 3, phase: QUAY_SOONER },
  { kind: "walker", look: "penguin", c: 115, r: 9, range: 1, speed: 0.3, phase: QUAY_SOONER },
  { kind: "walker", look: "penguin", c: 114, r: W - 1, range: 1, speed: 0.3, phase: QUAY_SOONER },
  { kind: "walker", look: "rat", c: 164, r: W - 1, range: 1, phase: QUAY_SOONER },
  { kind: "walker", look: "rat", c: 184, r: 13, range: 3, phase: QUAY_SOONER },
  // The lesson: the first slinger alone, on the floor past the low passage under the loft, throwing
  // straight along it on a short steady beat. In the passage a man cannot jump, so walking on without
  // the shield is always hit, and stopping to raise it as a stone comes never is.
  // (Its reach is twelve tiles, the least that still catches a careless walker at every moment of its beat;
  // on the narrowest view its wind-up can begin some 50 px off the screen's edge, its stone seen 1.5 s.)
  { kind: "thrower", look: "slinger", c: 214, r: W - 1, period: 100, faces: -1, straight: true, reach: 12, phase: QUAY_SOONER },
  // Then the other two on the storehouses' ridges, nine tiles apart, the second a little behind: their
  // beats chosen (by a search over every pair) so that a man who walks on through the yard meets a
  // throw coming at him as often as can be, a little under every other time.
  { kind: "thrower", look: "slinger", c: 222, r: 12, period: 110, lead: true, faces: -1, phase: QUAY_SOONER },
  { kind: "thrower", look: "slinger", c: 231, r: 12, period: 110, offset: 45, lead: true, faces: -1, phase: QUAY_SOONER },
  { kind: "flyer", look: "gull", c: 246, r: 4, range: 2, rise: 6, period: 150, phase: QUAY_SOONER }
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
  // Order 117 (#409 point 2): farther east along the same shore, seen from the quay at Bygdøynes past the halls (the second gap), the
  // Opera's white roof going down into the fjord and the Barcode's slim towers behind it.
  drawFar(opera(), layerX(3560, 0.12), base + 1);
}
/**
 * Where the woods behind the street open, in world x: by the open water between the halls (order 43), and by the quay at Bygdøynes past
 * them (order 117, #409 point 2), so the city across the fjord is seen through two gaps.
 */
const OPEN = [
  [1880, 2780],
  [3330, 3740]
] as const;

/**
 * The Opera and the Barcode from across the fjord (order 117): the Opera's white marble roof sloping down into the water from its fly
 * tower, its glass front a darker band under the roof's edge; behind it the Barcode's row of slim towers, each its own height and its
 * own grey or glass, with a gap of sky between some.
 */
const opera = () =>
  farPiece("bygdoy opera", 46, 24, (b) => {
    const marble = mix(PAINT.trim, STONE.light, 0.25);
    const shade = mix(STONE.light, LAND.farHills, 0.35);
    // The Barcode behind, to the right: twelve slim towers in a row, by turns lighter, darker and glass.
    const tones = [mix(STONE.base, LAND.farHills, 0.3), mix(GLASS.farWindow, LAND.farHills, 0.25), mix(STONE.light, LAND.farHills, 0.3), mix(STONE.dark, LAND.farHills, 0.35)];
    for (let k = 0; k < 12; k++) {
      const x = 20 + k * 2 + (k > 5 ? 1 : 0);
      const h = 12 + ((k * 7) % 5) * 2 + (k === 4 ? 4 : 0);
      b.fill(x, 2, 1, h, tones[(k * 3) % 4]);
      b.dot(x, h, lighter(tones[(k * 3) % 4], 0.12));
    }
    // The Opera: its roof a long slope from the water up to the fly tower, a flat top, the glass front under its edge.
    for (let x = 0; x < 30; x++) {
      const h = x < 18 ? 1 + Math.round(x * 0.42) : 9;
      b.fill(x, 1, 1, h, x < 18 ? marble : shade);
      if (x >= 9 && x < 24) b.fill(x, 1, 1, 3, mix(GLASS.farWindow, LAND.farHills, 0.15));
    }
    b.block(18, 7, 9, 15, mix(PAINT.trim, STONE.light, 0.4));
    b.fill(18, 1, 9, 15, marble);
  });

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
    if (OPEN.some(([a, z]) => wx > a && wx < z)) continue;
    const x = layerX(wx, 0.4);
    if (x < -30 || x > view.w + 30) continue;
    const h = 20 + ((i * 29) % 18);
    const r = 9 + ((i * 7) % 5);
    // Order 88 (ADR 0070): its crown in clumps of leaves lit on their upper left (`alive/crown.ts`), in a ramp that turns, the tree
    // drawn once and copied (it was a disc in three bands, some forty rectangles a frame).
    const half = Math.floor(r * 1.2);
    const x0 = x + 1 - half;
    const top = foot - h - 2 * r + 4;
    stamp(`by-wood ${i}`, x0, top - view.camY, 2 * half, foot - top, () => {
      R(half - 1, foot - h - top, 2, h, mix(P.woodDark, LAND.forest, 0.3));
      const leaf = ALDER.map((c) => mix(c, LAND.farHills, 0.18));
      const g = crown(2 * half, 2 * r + 1, i * 5 + 2);
      for (let yy = 0; yy <= 2 * r; yy++) for (let xx = 0; xx < 2 * half; xx++) if (g[yy * 2 * half + xx] >= 0) R(xx, yy, 1, 1, leaf[g[yy * 2 * half + xx]]);
    });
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
/**
 * Rådhusbrygga at the start (order 67: the kiosk was a green box with dark lines, a white band and a window; the bollards boxes under a
 * bar). The ticket kiosk where the Bygdøy ferry leaves: painted boards in a dark green with their joints and grain, white corner boards
 * and a frieze under its roof's eave, the eave lit along its front with its shade under it, a window of four panes framed in white with
 * its sill (lit after dark as before), the sign on its roof a white board in a dark frame with the ferry's red band and a line of type as
 * blocks (no words); two cast-iron bollards on the quay, lit at their top left. Pieces of the props kit, kept and copied.
 */
const KIOSK_GREEN: Stuff = painted(mix(P.grassDark, INK, 0.2), mix(P.grassDark, INK, 0.35));
const BYG_TRIM: Stuff = { name: "kiosk trim", ramp: [mix(PAINT.trim, INK, 0.3), mix(PAINT.trim, INK, 0.16), mix(PAINT.trim, INK, 0.06), PAINT.trim] };
const BYG_GLASS: Stuff = { name: "kiosk glass", ramp: [mix(GLASS.pane, INK, 0.35), mix(GLASS.pane, INK, 0.15), mix(GLASS.pane, WHITE, 0.3)] };
function kioskPiece(g: Grid) {
  const B = (i: number) => tone(KIOSK_GREEN, i);
  const Tr = (i: number) => tone(BYG_TRIM, i);
  const ox = 3;
  const oy = 16;
  // The sign on the roof: a white board in a dark frame, the ferry's band, a line of type as blocks.
  for (let r = 0; r < 11; r++)
    for (let i = 0; i < 28; i++) {
      const frame = r === 0 || r === 10 || i === 0 || i === 27;
      dot(g, ox + 1 + i, r + 1, frame ? (r === 0 || i === 0 ? mix(INK, PAINT.trim, 0.3) : INK) : r === 3 || r === 4 ? (r === 3 ? mix(FERRY_BAND, WHITE, 0.2) : FERRY_BAND) : Tr(3));
    }
  for (let i = 0; i < 5; i++) pbox(g, ox + 4 + i * 4, 7, 3, 2, INK);
  for (const sx of [ox + 6, ox + 22]) pbox(g, sx, 12, 1, 4, mix(INK, PAINT.trim, 0.2));
  // The eave: its front lit, its shade under it.
  for (let i = -2; i < 36; i++) {
    dot(g, ox + i, oy - 4, Tr(3));
    dot(g, ox + i, oy - 3, Tr(2));
    dot(g, ox + i, oy - 2, Tr(1));
    dot(g, ox + i, oy - 1, Tr(0));
  }
  // The walls: boards four pixels wide with their joints and grain, the frieze, the corner boards, a footing of the quay's granite.
  for (let r = 0; r < 34; r++)
    for (let i = 0; i < 34; i++) {
      let c = (i - 2) % 4 === 3 ? B(1) : hash(i >> 2, (i - 2) % 4, r >> 2, 82) < 0.12 ? B(3) : B(2);
      if (r < 3) c = r === 2 ? B(0) : Tr(2);
      if (i < 2) c = i === 0 ? Tr(3) : Tr(2);
      else if (i >= 32) c = i === 33 ? Tr(1) : Tr(2);
      if (r >= 31) c = r === 31 ? STONE.light : i === 33 ? STONE.dark : STONE.base;
      dot(g, ox + i, oy + r, c);
    }
  // The window: four panes framed in white, the glass dark under its head, a glint, a sill.
  sash(pen(g, -ox - 6, -oy - 8), { frame: BYG_TRIM, glass: BYG_GLASS, wall: KIOSK_GREEN }, -1, -1, 22, 12, { transom: 5 });
}
/** A cast-iron bollard on the quay, 6 x 8, lit at its top left. */
function bollardPiece(g: Grid) {
  const C = (i: number) => tone(CAST, i);
  const rows = ["..22..", ".2110.", "211110", ".2110.", ".2110.", ".2110.", "211110", "000000"];
  rows.forEach((row, r) => [...row].forEach((ch, i) => ch !== "." && dot(g, i, r, C(Number(ch)))));
}
function radhusbrygga(v: View) {
  tbaneDoor(v.doors.get("tbane"));
  const x = 7 * TILE;
  const top = FLOOR - 34;
  if (seen(x - 4, x + 40)) prop("harbour kiosk", [KIOSK_GREEN, BYG_TRIM, BYG_GLASS], "bygdoy", 40, 50, x - 3, top - 16, kioskPiece);
  light(x + 6, top + 8, 20, 10);
  for (const bx of [5 * TILE + 6, 11 * TILE + 8]) prop("bollard", [CAST], "", 6, 8, bx, FLOOR - 8, bollardPiece);
}

/** The ferry's red band and funnel (order 33): a shade darker than the kit's ferry red, 12.3 off the warning red (it was 6.1: ADR 0044, `render/warning.test.ts`). */
const FERRY_BAND = mix(PAINT.ferryRed, INK, 0.18);
/** The ferry's white paint: the seam's, the shade's, the face's, the light's. */
const BYG_WHITE: Stuff = { name: "ferry white", ramp: [mix(PAINT.ferryShade, INK, 0.25), PAINT.ferryShade, PAINT.ferryWhite, mix(PAINT.ferryWhite, WHITE, 0.6)] };
/** Its red band and funnel: the band's shade, the band, its lit top. */
const BYG_RED: Stuff = { name: "ferry red", ramp: [mix(FERRY_BAND, INK, 0.3), FERRY_BAND, mix(PAINT.ferryRed, WHITE, 0.3)] };
/**
 * The Bygdøy ferry (order 67: nine rows of white, red and shade stepping in at the bow, a white box for a wheelhouse with three square
 * windows, a red funnel, a rail of two lines): one piece of the props kit, copied where it goes. Its hull of welded plates, their seams
 * a shade darker, the bow and stern raked, the red band lit along its top, the waterline in shade; the deck he rides at the top (the
 * page paints it, where it was); the wheelhouse at the end that faces the pier, its three windows framed and lit after dark as before,
 * its roof lit along its front, its door; the funnel red under a black top with a white band; a lifebuoy on the wheelhouse's side; the
 * rail on stanchions at the other end. The wake as before.
 */
function ferryPiece(g: Grid) {
  const w = 4 * TILE;
  const Wt = (i: number) => tone(BYG_WHITE, i);
  const Rd = (i: number) => tone(BYG_RED, i);
  const oy = 24;
  // The hull: plates in rows, raked in at both ends, a seam every sixteen pixels, the red band lit on its top, the waterline's shade.
  for (let i = 0; i < 9; i++) {
    const a = Math.round(i * 0.6);
    const b = w - Math.round(i * 0.6);
    for (let x = a; x < b; x++) {
      let c = i === 0 ? Wt(3) : i === 1 ? Wt(2) : i === 2 ? Rd(2) : i === 3 ? Rd(1) : i < 7 ? Wt(1) : mix(PAINT.ferryShade, P.waterDeep, 0.4);
      if (x === a) c = i < 2 ? Wt(3) : i === 2 || i === 3 ? Rd(2) : Wt(2);
      else if (x === b - 1) c = i < 2 ? Wt(1) : i === 2 || i === 3 ? Rd(0) : Wt(0);
      else if ((x - a) % 16 === 15 && i > 3 && i < 7) c = Wt(0);
      if (i === 4) c = x === a ? Wt(1) : Wt(0);
      dot(g, x, oy + i, c);
    }
  }
  // The wheelhouse at the pier's end: its walls, three windows framed, the door, the roof lit along its front, a lifebuoy.
  const wh = w - 26;
  for (let r = 0; r < 18; r++)
    for (let i = 0; i < 22; i++) {
      let c = r === 0 ? Wt(1) : r === 1 ? Wt(3) : i === 0 ? Wt(3) : i === 21 ? Wt(1) : r === 17 ? Wt(1) : Wt(2);
      dot(g, wh + i, oy - 18 + r, c);
    }
  for (let k = 0; k < 3; k++) {
    pbox(g, wh + 1 + k * 7, oy - 16, 7, 7, Wt(1));
    pbox(g, wh + 2 + k * 7, oy - 15, 5, 5, GLASS.pane);
    pbox(g, wh + 2 + k * 7, oy - 15, 5, 1, mix(GLASS.pane, INK, 0.2));
    dot(g, wh + 2 + k * 7, oy - 14, mix(GLASS.pane, WHITE, 0.45));
  }
  for (let r = oy - 8; r < oy - 1; r++) for (let i = 0; i < 2; i++) dot(g, wh - 3 + i, r, i === 0 ? Rd(2) : Rd(0));
  // A lifebuoy on its side: a ring, red and white in quarters.
  for (const [i, r, red] of [[1, 0, 1], [2, 0, 0], [3, 0, 1], [0, 1, 0], [4, 1, 1], [0, 2, 1], [4, 2, 0], [0, 3, 0], [4, 3, 1], [1, 4, 1], [2, 4, 0], [3, 4, 1]] as const)
    dot(g, wh + 15 + i, oy - 7 + r, red ? (r < 2 ? Rd(2) : Rd(1)) : r < 2 ? Wt(3) : Wt(1));
  // The funnel: red, its top black, a white band, lit on its left.
  for (let r = 0; r < 8; r++)
    for (let i = 0; i < 6; i++) dot(g, wh + 6 + i, oy - 26 + r, r < 2 ? (i === 0 ? mix(INK, WHITE, 0.25) : INK) : r === 4 ? Wt(2) : i === 0 ? Rd(2) : i === 5 ? Rd(0) : Rd(1));
  // The rail at the other end, on stanchions.
  for (let x = 2; x < 32; x++) dot(g, x, oy - 6, x === 2 ? Wt(3) : Wt(1));
  for (let x = 2; x < 32; x += 6) for (let r = -5; r < 0; r++) dot(g, x, oy + r, Wt(1));
}
/** The ferry: one piece copied where it goes, its wake behind it whichever way it goes. Its deck (the carrier) is level with the quay. */
function ferry(at: { x: number; y: number }, t: number) {
  const { x, y } = at;
  const w = 4 * TILE;
  const moving = carrierAt(FERRY, t).x !== carrierAt(FERRY, t - 1).x;
  if (moving && !view.reduced) {
    const back = carrierAt(FERRY, t).x > carrierAt(FERRY, t - 1).x ? -1 : 1;
    for (let k = 0; k < 6; k++) R(back < 0 ? x - 6 - k * 5 : x + w + 2 + k * 5, y + 4 + (k % 2), 4, 1, P.foam);
  }
  prop("bygdoy ferry", [BYG_WHITE, BYG_RED], "", w, 33, x, y - 24, ferryPiece);
  // After dark its wheelhouse is lit, as the ferry at Rådhuset's saloon is (order 32, ADR 0054).
  const wh = x + w - 26;
  for (let k = 0; k < 3; k++) light(wh + 2 + k * 7, y - 15, 5, 5);
}

/** The pier: piles under its planks, a lamp. */
function pier() {
  for (let c = 28; c <= 34; c += 2) R(c * TILE + 6, FLOOR + 6, 4, 26, mix(P.woodDark, P.water, 0.25));
  R(34 * TILE + 10, FLOOR - 30, 2, 30, METAL.lampPost);
  R(34 * TILE + 7, FLOOR - 32, 8, 3, METAL.lampHat);
  light(34 * TILE + 8, FLOOR - 29, 4, 3, "lamp");
}

/** A boathouse (order 53): red boards with their joints and grain on a footing of stone, white corner boards, the wide door to the water in its white frame with a boat's bow inside, the gable over the roof's ledge in boards with its barge boards and a window of four panes. One piece of the props kit, kept by its width. */
// Order 88 (G36): the boathouses' red quietened behind the lane (it stood within a tenth of the figures' saturation).
const BOAT_RED: Stuff = { name: "boathouse red", ramp: [mix(PAINT.redLine, INK, 0.3), PAINT.redLine, PAINT.red, mix(PAINT.red, PAINT.redLine, 0.45)].map((c) => quiet(c)) };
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

/**
 * Fram and Gjøa in their hall (order 67: Fram's hull was rows of two blacks a column at a time, square portholes, masts and yards of
 * lines, a bowsprit of blocks; Gjøa white rows over a black band). Each one piece of the props kit, kept and copied while on the screen,
 * the rocking decks drawn over them as before. Fram: her hull carvel-built, its planks four pixels deep with the caulked seam between,
 * a butt joint now and then, lit along the topsides where the hull faces the light and turning into shade down the round of her belly
 * (she was built round so the ice would lift her), her bottom tarred brown; the yellow rail and the pale moulding under it; her portholes
 * round in brass rims with the glass and a glint (lit after dark as before); her name on the bow as four blocks, as before; her three
 * masts lit down their left with their yards and tops, the shrouds; the bowsprit a spar lit along its top; the cradle's posts on their
 * stones. Gjøa the same: white planks with their seams over a black band and keel, her mast and stays, the posts down into her hold.
 * Every top he stands on (the foredeck, the crow's nest, the galleries, the decks that rock) is where it was.
 */
const FRAM_X0 = 77 * TILE - 8;
const FRAM_X1 = 98 * TILE + 4;
/** Fram's black: the seam's, the shade's, the face's, the lit topsides', a highlight. */
const FRAM_BLACK: Stuff = { name: "fram black", ramp: [mix(M.framHull, INK, 0.45), M.framHull, mix(M.framHull, M.framHullLight, 0.5), M.framHullLight, mix(M.framHullLight, WHITE, 0.14)] };
/** Her yellow rail and the brass of her portholes. */
const FRAM_BRASS: Stuff = { name: "fram brass", ramp: [mix(M.framTrim, M.framHull, 0.5), mix(M.framTrim, M.framHull, 0.25), M.framTrim, mix(M.framTrim, WHITE, 0.5)] };
/** The spars' and the cradle's wood. */
const SPAR: Stuff = { name: "spar", ramp: [mix(P.woodDark, INK, 0.35), P.woodDark, mix(P.woodDark, P.wood, 0.5), P.wood] };
const FRAM_GLASS = mix(GLASS.pane, P.sail, 0.4);
const framTop = (x: number) => (x < 89 * TILE ? 244 : 11 * TILE + 8);
const framKeel = (x: number) => FLOOR - 26 + Math.round(Math.pow(Math.abs((x - FRAM_X0) / (FRAM_X1 - FRAM_X0) - 0.55) * 1.6, 3) * 18);
const FRAM_MASTS = [[82, 2 * TILE], [94, 2 * TILE + 8], [87, 4 * TILE]] as const;
const FRAM_LEFT = FRAM_X0 - 12;
const FRAM_W = 98 * TILE + 8 + 34 - FRAM_LEFT;
function framPiece(g: Grid) {
  const at = (x: number, y: number, c: string | null) => dot(g, Math.round(x) - FRAM_LEFT, Math.round(y) - 2 * TILE, c);
  const B = (i: number) => tone(FRAM_BLACK, i);
  const Y = (i: number) => tone(FRAM_BRASS, i);
  const S = (i: number) => tone(SPAR, i);
  // The masts first (the hull goes over their feet), lit down their left, their tops and yards lit along their tops, the shrouds.
  for (const [c, top] of FRAM_MASTS) {
    const x = c * TILE + 6;
    for (let y = top; y < 11 * TILE; y++) {
      at(x, y, S(3));
      at(x + 1, y, S(2));
      at(x + 2, y, S(1));
    }
    at(x, top - 1, S(2)), at(x + 1, top - 1, S(2)), at(x + 2, top - 1, S(1));
    for (let k = 1; k < 4; k++) {
      const yy = top + k * 22;
      const half = 11 - k;
      for (let i = -half; i <= half + 2; i++) {
        at(x + i, yy, i < 1 ? S(3) : S(2));
        at(x + i, yy + 1, S(0));
      }
    }
    // The top: a platform on the crosstrees under the topmast.
    for (let i = -4; i <= 6; i++) at(x + i, top + 16, S(1));
    for (let i = 0; i < 40; i++)
      for (let j = 0; j < 4; j++) {
        at(x - 2 - Math.round(i * 0.5), top + 10 + i * 4 + j, mix(P.woodDark, INK, 0.3));
        at(x + 4 + Math.round(i * 0.5), top + 10 + i * 4 + j, mix(P.woodDark, INK, 0.3));
      }
  }
  // The hull: carvel planks four pixels deep, the seam between dark, lit on the topsides and shaded down the round of the belly; a butt
  // joint now and then; the rail and the moulding under it; the bottom tarred; the stem and stern posts lit.
  for (let x = FRAM_X0; x < FRAM_X1; x++) {
    const top = framTop(x);
    const keel = framKeel(x);
    const k = (x - FRAM_X0) / (FRAM_X1 - FRAM_X0);
    for (let y = top; y < keel; y++) {
      const d = y - top;
      const f = (y - top) / (keel - top);
      let c: string;
      if (d < 2) c = d === 0 ? Y(3) : Y(2);
      else if (d === 2) c = B(0);
      else if (d === 5 || d === 6) c = d === 5 ? mix(M.framTrim, WHITE, 0.5) : Y(1);
      else if (y >= keel - 6) c = y === keel - 1 ? mix(P.woodDark, INK, 0.35) : (y - keel) % 3 === 0 ? mix(P.woodDark, M.framHull, 0.55) : mix(P.woodDark, M.framHull, 0.4);
      else if ((d - 7) % 4 === 3) c = B(0);
      else {
        const plank = Math.floor((d - 7) / 4);
        const butt = (x - FRAM_X0 + plank * 29) % 53 === 0;
        c = butt ? B(0) : f < 0.28 ? ((d - 7) % 4 === 0 ? B(4) : B(3)) : f < 0.6 ? ((d - 7) % 4 === 0 ? B(3) : B(2)) : (d - 7) % 4 === 0 ? B(2) : B(1);
      }
      if (k < 0.02) c = d < 2 ? Y(3) : B(3);
      else if (k > 0.98) c = d < 2 ? Y(2) : B(1);
      at(x, y, c);
    }
  }
  // Portholes along her side, round in brass rims, the glass and a glint (their light after dark: framLights in halls()).
  const RIM = [".yyy.", "yggGy", "ygggy", "ygggy", ".yyy."];
  for (let x = FRAM_X0 + 30; x < FRAM_X1 - 30; x += 34) {
    const y = framTop(x) + 14;
    RIM.forEach((row, r) =>
      [...row].forEach((ch, q) => {
        if (ch === ".") return;
        at(x + q, y + r, ch === "y" ? (q + r <= 2 ? Y(3) : q + r >= 6 ? Y(1) : Y(2)) : ch === "G" ? mix(FRAM_GLASS, WHITE, 0.5) : FRAM_GLASS);
      })
    );
  }
  // Her name on the bow, as four blocks (no letters, as before).
  for (let i = 0; i < 4; i++) for (let r = 0; r < 6; r++) for (let q = 0; q < 4; q++) at(94 * TILE + i * 6 + q, 13 * TILE + r, r === 0 ? Y(3) : Y(2));
  // The cradle's posts on their stones.
  for (const c of [79, 85, 92]) {
    for (let y = FLOOR - 26; y < FLOOR - 4; y++) for (let q = 0; q < 10; q++) at(c * TILE + q, y, q === 0 ? S(3) : q === 9 ? S(0) : hash(c, q, y >> 2, 68) < 0.12 ? S(1) : S(2));
    for (let y = FLOOR - 4; y < FLOOR; y++) for (let q = -3; q < 13; q++) at(c * TILE + q, y, y === FLOOR - 4 ? (q < 5 ? mix(STONE.light, WHITE, 0.3) : STONE.light) : q === 12 ? STONE.dark : STONE.base);
  }
  // The bowsprit, out over the foredeck's end: a spar lit along its top, its shade under it.
  for (let i = 0; i < 30; i++) {
    const x = 97 * TILE + 8 + i;
    const y = 11 * TILE + 2 - Math.round(i * 0.4);
    at(x, y, S(3));
    at(x, y + 1, S(1));
    at(x + 1, y + 1, S(1));
  }
}
function fram() {
  if (!seen(FRAM_LEFT, FRAM_LEFT + FRAM_W)) return;
  prop("fram", [FRAM_BLACK, FRAM_BRASS, SPAR], "", FRAM_W, FLOOR - 2 * TILE, FRAM_LEFT, 2 * TILE, framPiece);
}

/** The dark hold under Gjøa, down past the floor. */
function hold() {
  if (!seen(98 * TILE, 109 * TILE)) return;
  R(98 * TILE, FLOOR, 11 * TILE, ROWS * TILE - FLOOR + 400, M.hold);
  for (let x = 98 * TILE; x < 109 * TILE; x += 6) R(x, FLOOR + 4 + ((x * 3) % 7), 2, 1, mix(M.hold, P.woodDark, 0.5));
}

/** Gjøa's white planks: the seam's, the shade's, the face's, the light's. */
const GJOA_WHITE: Stuff = { name: "gjoa white", ramp: [mix(PAINT.ferryWhite, STONE.dark, 0.45), mix(PAINT.ferryWhite, STONE.base, 0.4), mix(PAINT.ferryWhite, STONE.base, 0.15), PAINT.ferryWhite] };
const GJOA_X0 = 99 * TILE - 4;
const GJOA_X1 = 109 * TILE + 4;
const gjoaKeel = (x: number) => 262 - Math.round(Math.pow(Math.abs((x - GJOA_X0) / (GJOA_X1 - GJOA_X0) - 0.5) * 2, 2.4) * 30);
function gjoaPiece(g: Grid) {
  const at = (x: number, y: number, c: string | null) => dot(g, Math.round(x) - (GJOA_X0 - 34), Math.round(y) - 4 * TILE, c);
  const Wt = (i: number) => tone(GJOA_WHITE, i);
  const B = (i: number) => tone(FRAM_BLACK, i);
  const S = (i: number) => tone(SPAR, i);
  // Her mast, lit down its left, and its stay down to the stern.
  for (let y = 4 * TILE; y < 214; y++) at(103 * TILE, y, S(3)), at(103 * TILE + 1, y, S(2)), at(103 * TILE + 2, y, S(1));
  for (let i = 0; i < 30; i++) for (let j = 0; j < 5; j++) at(103 * TILE - 2 - i, 4 * TILE + 8 + i * 5 + j, mix(P.woodDark, INK, 0.3));
  // The posts down into the hold.
  for (const c of [101, 106]) for (let y = 258; y < FLOOR; y++) for (let q = 0; q < 6; q++) at(c * TILE + q, y, q === 0 ? S(2) : q === 5 ? S(0) : S(1));
  // The hull: white planks four pixels deep with their seams, lit on the topsides and shaded down the round, a black rail band and keel.
  for (let x = GJOA_X0; x < GJOA_X1; x++) {
    const keel = gjoaKeel(x);
    for (let y = 214; y < keel; y++) {
      const d = y - 214;
      const f = d / (keel - 214);
      let c: string;
      if (d < 3) c = d === 0 ? B(3) : B(2);
      else if (y >= keel - 3) c = y === keel - 1 ? B(0) : B(1);
      else if ((d - 3) % 4 === 3) c = Wt(0);
      else c = f < 0.35 ? ((d - 3) % 4 === 0 ? Wt(3) : Wt(2)) : f < 0.7 ? Wt(2) : Wt(1);
      if ((x - GJOA_X0 + Math.floor(d / 4) * 31) % 47 === 0 && d > 3 && y < keel - 3) c = Wt(0);
      at(x, y, c);
    }
  }
}
function gjoa() {
  if (!seen(GJOA_X0 - 34, GJOA_X1 + 2)) return;
  prop("gjoa", [GJOA_WHITE, FRAM_BLACK, SPAR], "", GJOA_X1 - GJOA_X0 + 36, FLOOR - 4 * TILE, GJOA_X0 - 34, 4 * TILE, gjoaPiece);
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
const UPRIGHT_SKY = { streaks: 3, far: 4, trail: true, birds: "few", haze: 100, near: 3, seed: 6, bands: 5, cirrus: 2, gulls: 2, low: 3, horizon: ROWS * TILE - 4 * TILE - 34 } as const;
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

/**
 * A rocking deck: its planks as they stand, and the rail. Order 68: a segment was a lit line, the deck in one tone, its shade and a band of
 * Fram's black under it, the rail in her yellow on every deck. Now each deck is planked as the hull it stands on: the scrubbed deck lit
 * along its top, the covering board's edge and its shade; under it Fram's yellow rail and her black carvel planks with their caulked seams,
 * Gjøa's black rail band over her white planks, the yard's boat in tarred clinker strakes, each lapped over the one under it; the rail on its
 * stanchions in the ship's own colour. A segment is one piece of the props kit for each kind of plank and post, copied where the deck has it
 * at its tilt this step: its box, its rocking and its timing are the deck's, to the frame.
 */
const DECK_WOOD: Stuff = { name: "deck wood", ramp: [mix(M.deck, INK, 0.35), mix(M.deck, INK, 0.18), M.deck, mix(M.deck, WHITE, 0.3)] };
const YARD_TAR: Stuff = { name: "yard boat tar", ramp: [mix(M.tar, INK, 0.4), M.tar, M.tarLight, mix(M.tarLight, WHITE, 0.15)] };
type DeckKind = "fram" | "gjoa" | "yard";
function deckSegment(g: Grid, kind: DeckKind, post: boolean, butt: boolean) {
  const D = (i: number) => tone(DECK_WOOD, i);
  const B = (i: number) => tone(FRAM_BLACK, i);
  const Y = (i: number) => tone(FRAM_BRASS, i);
  const Wt = (i: number) => tone(GJOA_WHITE, i);
  const Tr = (i: number) => tone(YARD_TAR, i);
  const rail = kind === "fram" ? [Y(3), Y(1)] : kind === "gjoa" ? [Wt(3), Wt(1)] : [D(3), D(1)];
  // The rail on its stanchions, eight over the deck.
  for (let x = 0; x < 4; x++) dot(g, x, 0, rail[0]);
  if (post) for (let y = 1; y < 8; y++) dot(g, 0, y, rail[1]);
  // The deck: its scrubbed top lit (the page paints it), the covering board, its shade; a plank's butt now and then.
  for (let x = 0; x < 4; x++) {
    dot(g, x, 8, D(3));
    dot(g, x, 9, butt && x === 0 ? D(1) : D(2));
    dot(g, x, 10, butt && x === 0 ? D(1) : D(2));
    dot(g, x, 11, D(0));
  }
  // The hull's top strakes under it.
  for (let y = 12; y < 22; y++)
    for (let x = 0; x < 4; x++) {
      const d = y - 12;
      let c: string;
      if (kind === "fram") c = d === 0 ? Y(3) : d === 1 ? Y(1) : d === 2 || d === 6 ? B(0) : d === 3 || d === 7 ? B(4) : B(3);
      else if (kind === "gjoa") c = d === 0 ? B(3) : d < 3 ? B(2) : d === 6 ? Wt(0) : d === 3 || d === 7 ? Wt(3) : Wt(2);
      else c = d % 4 === 3 ? Tr(0) : d % 4 === 0 ? Tr(3) : Tr(d % 4 === 1 ? 2 : 1);
      if (butt && x === 0 && d > 2 && kind !== "yard") c = kind === "gjoa" ? Wt(0) : B(0);
      dot(g, x, y, c);
    }
}
function deckArt(d: Deck, t: number) {
  const kind: DeckKind = d === FRAM_DECK ? "fram" : d === GJOA_DECK ? "gjoa" : "yard";
  if (!seen(d.x, d.x + d.w)) return;
  deckTops(d, t).forEach((y, i) => {
    const post = i % 3 === 0;
    const butt = i % 4 === 0;
    prop("rocking deck", [DECK_WOOD, FRAM_BLACK, FRAM_BRASS, GJOA_WHITE, YARD_TAR], `${kind}|${post ? "p" : ""}|${butt ? "b" : ""}`, d.seg, 22, d.x + i * d.seg, y - 8, (g) => deckSegment(g, kind, post, butt));
  });
}

/**
 * The balsa raft and the reed boat outside the Kon-Tiki museum (order 67: the raft was blocks of balsa in two tones, a bamboo box under a
 * gable, a sail of one cream with a red square; the reed boat columns of two tones, a box, a striped sail). Each one piece of the props
 * kit, copied where it drifts. The raft: its balsa logs side by side, each round end lit at its top left with its rings, the lashings of
 * rope across them, wet and darker at the water; a cabin of bamboo canes with their nodes under a thatch of leaves, its doorway dark; an
 * A-shaped mast of two poles, the yard and the square sail in its cloths with a sun on it, as before. The reed boat: bundles of reed in
 * their lashings, rising to its curled ends, a small reed hut, its mast and its striped sail. The deck he rides is where it was.
 */
const BALSA: Stuff = { name: "balsa", ramp: [mix(M.balsaDark, INK, 0.3), M.balsaDark, mix(M.balsa, M.balsaDark, 0.4), M.balsa, mix(M.balsa, WHITE, 0.35)] };
const BAMBOO: Stuff = { name: "bamboo", ramp: [mix(M.bamboo, INK, 0.35), mix(M.bamboo, INK, 0.15), M.bamboo, mix(M.bamboo, WHITE, 0.3)] };
const REEDS: Stuff = { name: "reed", ramp: [mix(M.reedDark, INK, 0.3), M.reedDark, mix(M.reed, M.reedDark, 0.4), M.reed, mix(M.reed, WHITE, 0.3)] };
const SAILCLOTH: Stuff = { name: "sailcloth", ramp: [mix(PAINT.trim, M.balsaDark, 0.7), mix(PAINT.trim, M.balsaDark, 0.48), mix(PAINT.trim, M.balsa, 0.45)] };
const RAFT_ROPE: Stuff = { name: "raft rope", ramp: [mix(M.rope, INK, 0.3), M.rope, mix(M.rope, WHITE, 0.25)] };
/** A raft's or a boat's piece is 76 x 64: its deck's left end at (6, 54). */
const RAFT_OX = 6;
const RAFT_OY = 54;
/** Its hull with the cabin, its rig (order 137: while Loki's sail hangs there it is drawn without its own), or both. */
type RaftPart = "all" | "hull" | "rig";
function raftPiece(g: Grid, part: RaftPart = "all") {
  const w = 4 * TILE;
  const B = (i: number) => tone(BALSA, i);
  const Bm = (i: number) => tone(BAMBOO, i);
  const Rp = (i: number) => tone(RAFT_ROPE, i);
  const S = (i: number) => tone(SAILCLOTH, i);
  const at = (x: number, y: number, c: string | null) => dot(g, RAFT_OX + x, RAFT_OY + y, c);
  if (part === "rig") return raftRig(at, B, S);
  // (Order 156: it is one thing from end to end, and it holds. Its logs lie high in the water, pale and dry; a beam goes under them all; and its stays come down from the
  // mast's top to a post at each end. It lay lower than the bundles that sink, and up against one of them the two were one deck: a newcomer stood on the wrong end of it.)
  // The logs side by side, their round ends toward us: each eight wide, lit at its top left, its rings, wet where the beam is.
  for (let k = 0; k < w; k += 8)
    for (let r = 0; r < 8; r++)
      for (let i = 0; i < 8; i++) {
        const d = Math.hypot(i - 3.5, r - 3.8);
        let c: string | null = d > 4.6 ? null : d > 3.5 ? (i + r < 7 ? B(3) : B(1)) : d > 2 ? B(3) : d > 1 ? B(4) : B(2);
        if (r === 0 && i > 0 && i < 7) c = B(4);
        at(k + i, r, c);
      }
  for (let k = 1; k < w - 1; k++) at(k, 8, B(0)), at(k, 9, mix(B(0), P.water, 0.55));
  // The stays, and the posts they are made fast to.
  for (const [to, n] of [[1, 43], [w - 2, 18]] as const) for (let k = 0; k <= 50; k++) at(Math.round(44 + ((to - 44) * k) / 50), -50 + k, k % 4 === 3 ? Rp(0) : Rp(n > 20 ? 1 : 2));
  for (const x of [0, w - 3]) for (let r = -7; r < 0; r++) for (let i = 0; i < 3; i++) at(x + i, r, r === -7 ? B(4) : r === -4 || r === -3 ? Rp(i ? 1 : 2) : i === 0 ? B(3) : i === 1 ? B(1) : B(0));
  // The lashings across the deck, rope over the logs.
  for (let k = 3; k < w; k += 16) for (let r = 0; r < 5; r++) at(k, r, r === 0 ? Rp(2) : Rp(1)), at(k + 1, r, Rp(0));
  // The cabin of bamboo canes, their nodes, under a thatch of leaves; its doorway dark.
  for (let r = -18; r < 0; r++)
    for (let i = 12; i < 34; i++) {
      const cane = (i - 12) % 3;
      let c = cane === 0 ? Bm(3) : cane === 1 ? Bm(2) : Bm(1);
      if ((r + (i - 12) * 2) % 7 === 0) c = Bm(0);
      if (i === 12) c = Bm(3);
      at(i, r, c);
    }
  for (let r = -13; r < 0; r++) for (let i = 18; i < 24; i++) at(i, r, i === 18 ? Bm(0) : mix(INK, M.bamboo, 0.3));
  for (let r = 0; r < 9; r++) {
    const half = 3 + r * 1.6;
    for (let i = Math.round(23 - half); i <= Math.round(23 + half); i++) {
      const lit = i < 23;
      at(i, -27 + r, r === 8 ? tone(REEDS, 0) : (i + r * 2) % 4 === 0 ? tone(REEDS, 1) : lit ? tone(REEDS, 4) : tone(REEDS, 2));
    }
  }
  if (part === "all") raftRig(at, B, S);
}
/** The A-shaped mast of two poles, its yard, the square sail in its cloths with the sun on it. */
function raftRig(at: (x: number, y: number, c: string | null) => void, B: (i: number) => string, S: (i: number) => string) {
  for (let r = -52; r < 0; r++) {
    const spread = Math.round(((r + 52) / 52) * 6);
    at(44 - spread, r, mix(P.woodDark, WHITE, 0.12));
    at(45 + spread, r, P.woodDark);
  }
  for (let i = 34; i < 58; i++) at(i, -49, i === 34 ? B(3) : B(1));
  for (let r = -48; r < -25; r++)
    for (let i = 36; i < 56; i++) {
      const seam = (i - 36) % 5 === 4;
      at(i, r, i === 36 ? S(2) : i === 55 ? S(0) : seam ? S(1) : S(2));
    }
  // The sun on it, a square of the old red as before (round, it read at a phone's size as a coin beside the coins over the water).
  for (let r = 0; r < 6; r++) for (let i = 0; i < 6; i++) at(43 + i, -41 + r, r === 0 || i === 0 ? mix(P.sailStripe, WHITE, 0.15) : r === 5 || i === 5 ? mix(P.sailStripe, INK, 0.2) : P.sailStripe);
}
function reedPiece(g: Grid) {
  const w = 4 * TILE;
  const Rd = (i: number) => tone(REEDS, i);
  const Rp = (i: number) => tone(RAFT_ROPE, i);
  const at = (x: number, y: number, c: string | null) => dot(g, RAFT_OX + x, RAFT_OY + y, c);
  // The bundles of reed, rising toward the ends and curling up, lit along their top, the reeds' lines, the lashings every few pixels.
  for (let k = -6; k < w + 6; k++) {
    const end = k < 0 ? -k : k >= w ? k - w + 1 : 0;
    const top = -end * 2;
    for (let r = 0; r < 6; r++) {
      let c = r === 0 ? Rd(4) : r === 5 ? Rd(0) : (k + r) % 3 === 0 ? Rd(1) : r < 3 ? Rd(3) : Rd(2);
      if ((k - 2) % 9 === 0 && end === 0) c = r === 0 ? Rp(2) : Rp(1);
      at(k, top + r, c);
    }
  }
  // The small hut of reed under its gable.
  for (let r = -14; r < 0; r++) for (let i = 16; i < 34; i++) at(i, r, i === 16 ? Rd(4) : (i - 16) % 3 === 2 ? Rd(1) : Rd(3));
  for (let r = 0; r < 6; r++) {
    const half = 3 + r * 1.6;
    for (let i = Math.round(25 - half); i <= Math.round(25 + half); i++) at(i, -19 + r, r === 5 ? Rd(0) : i < 25 ? Rd(3) : Rd(1));
  }
  for (let r = -9; r < 0; r++) for (let i = 22; i < 27; i++) at(i, r, mix(INK, M.reed, 0.3));
  // The mast and the striped sail, its yard.
  for (let r = -46; r < 0; r++) at(44, r, mix(P.woodDark, WHITE, 0.08)), at(45, r, P.woodDark);
  for (let i = 34; i < 58; i++) at(i, -45, P.woodDark);
  for (let k = 0; k < 20; k++)
    for (let r = -44; r < -26; r++) {
      const red = (k >> 2) % 2 === 1;
      at(36 + k, r, red ? (k % 4 === 0 ? mix(P.sailStripe, WHITE, 0.15) : P.sailStripe) : k % 4 === 0 ? tone(SAILCLOTH, 2) : tone(SAILCLOTH, 1));
    }
}
function balsaRaft(at: { x: number; y: number }, part: RaftPart = "all") {
  prop("balsa raft", [BALSA, BAMBOO, REEDS, SAILCLOTH, RAFT_ROPE], part === "all" ? "" : part, 76, 64, at.x - RAFT_OX, at.y - RAFT_OY, (g) => raftPiece(g, part));
}
function reedBoat(at: { x: number; y: number }) {
  prop("reed boat", [REEDS, RAFT_ROPE, SAILCLOTH], "", 76, 64, at.x - RAFT_OX, at.y - RAFT_OY, reedPiece);
}

/**
 * A bundle of balsa logs between the rafts: it bobs a little, then goes under as it sinks. (Order 156: nothing of it is like the raft. Waterlogged, dark and
 * green, hardly over the water, which washes over it; the logs loose, no two as deep, with weed hanging from them.)
 */
const SODDEN = [mix(mix(M.balsaDark, INK, 0.5), P.water, 0.15), mix(mix(M.balsaDark, INK, 0.28), "#3f5f3a", 0.45), mix(mix(M.balsaDark, INK, 0.1), "#4f7a44", 0.5)];
const WEED = ["#3f7a3c", "#63a04a"];
function bundle(p: SinkPad, s: PadState, t: number) {
  const y = padY(p, s, t);
  const shown = Math.min(7, FLOOR + 7 - y);
  if (shown <= 0) return;
  const soon = bundleSoon(s);
  const dx = soon ? shiver(t) : 0;
  const sway = view.reduced ? 0 : Math.round(Math.sin(t * 0.05 + p.x));
  for (let k = 0, n = 0; k < p.w; k += 8, n++) {
    const x = p.x + dx + k;
    // About to go, the logs come apart: every other one settles two deeper, and the water is white between them.
    const deep = Math.min(shown, [5, 7, 4, 6][n % 4] + (soon && n % 2 ? 2 : 0));
    if (soon && n) R(x - 1, y + 2, 1, 4, P.foam);
    R(x, y, 7, deep, SODDEN[1]);
    R(x, y, 1, deep, SODDEN[2]);
    R(x + 6, y, 1, deep, SODDEN[0]);
    R(x + 7, y, 1, Math.min(3, deep), SODDEN[0]);
    // The weed: two strands from each, moving with the water.
    for (const [i, long] of [[2, 6 + ((n * 5) % 4)], [5, 4 + ((n * 3) % 5)]] as const)
      for (let r = 0; r < long; r++) R(x + i + (r > long / 2 ? sway : 0), y + deep + r, 1, 1, WEED[(r + n) % 3 ? 0 : 1]);
    // And over the lip of every other one.
    if (n % 2) R(x + 2, y + 3, 3, 1, WEED[1]), R(x + 3, y + 4, 1, 2, WEED[0]);
  }
  // The water washes over it, between the logs and at its ends.
  const wash = view.reduced ? 0 : (t >> 4) % 3;
  if (y <= FLOOR + 1) for (let k = 1 + wash; k < p.w; k += 11) R(p.x + k, FLOOR + 4, 5, 1, P.foam);
  // Going under: bubbles round it.
  if (s.sinkAt !== null && !view.reduced) for (let k = 0; k < 3; k++) R(p.x + 4 + k * 10, FLOOR - 2 - ((t + k * 5) % 6), 2, 2, P.foam);
  R(p.x - 2, FLOOR + 1, p.w + 4, 1, P.foam);
  // About to go (order 40: its tremble alone was a pixel to and fro): water slopping up at each end, still, for the half second.
  if (soon)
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


/**
 * The Oseberg ship on its cradle in the hall (order 67: it was rows of two browns in bands, square shields, its stems strings of
 * 3 x 3 blocks; beside the hall's vaults and windows of order 53 and Gamlebyen's longships of order 51 it was the plainest thing in
 * the level). Now one piece of the props kit, kept and copied while on the screen: a clinker hull of oak, eleven strakes a side that
 * run level along its middle and sweep up into the stems at its ends, each lit along its top and shaded at its lap, rivets along the
 * laps, a scarf where two planks meet, the lower strakes in the hall's shadow and the keel darkest; the gunwale he walks lit along its
 * top, where it was; the oar ports along its side, the four the oars come out of first; the stems rising high and curling in on
 * themselves into a spiral, carved down their faces, the prow's spiral ending in a snake's head (the ship's own: its stem ends so); the
 * mast lit down its left on its step, the stays; the cradle's timbers. No shields: the Oseberg ship stands in its hall without them, and
 * round discs of yellow along a rail read at a phone's size as a row of coins. What he stands on (the gunwale's top, the yard's ledge,
 * the oars) is where it was, to the pixel.
 */
const OSEBERG_X0 = 172 * TILE;
const OSEBERG_X1 = 200 * TILE;
const OSEBERG_TOP = 14 * TILE;
/** The piece's box: from the stern's curl to the prow's, from the masthead to the floor. */
const OSE_LEFT = OSEBERG_X0 - 24;
const OSE_TOP = 2 * TILE;
const OSE_W = OSEBERG_X1 - OSEBERG_X0 + 48;
const OSE_H = FLOOR - OSE_TOP;
/** The ship's oak, darkened by eleven hundred years: its lap's shadow, its shade, its face, its light, a lit edge. */
const SHIP_OAK: Stuff = { name: "ship oak", ramp: [mix(M.oakDark, INK, 0.35), M.oakDark, M.oak, M.oakLight, mix(M.oakLight, STONE.light, 0.3)] };
/** The cradle's timbers, the hall's own dark wood. */
const CRADLE: Stuff = { name: "cradle", ramp: [mix(P.woodDark, INK, 0.35), P.woodDark, mix(P.woodDark, P.wood, 0.35), mix(P.woodDark, P.wood, 0.6)] };
/** The stays' tarred rope. */
const STAY = mix(M.oakDark, INK, 0.3);
/** How far in from each end the hull's side is at row `i` below the gunwale (as the old drawing had its outline). */
const oseInset = (i: number) => Math.round(Math.pow(i / (FLOOR - OSEBERG_TOP - 6), 1.6) * 40);
/** The stem's line, `k` of `n` along it from the gunwale's end: out and up, then curling back in over the hull (the old drawing's). */
function stemAt(k: number, n: number): [number, number] {
  const a = (k / n) * Math.PI * 1.3;
  return [Math.sin(a) * 10 + k * 0.25, (1 - Math.cos(a)) * 18 + k];
}
/** A stem's centre line in world pixels, a point every quarter pixel: the old curve, then a spiral turning on in from its end. */
function stemLine(ex: number, dir: 1 | -1): [number, number][] {
  const pts: [number, number][] = [];
  for (let k = 0; k <= 44 * 6; k++) {
    const [ox, oy] = stemAt(k / 6, 44);
    pts.push([ex + dir * ox, OSEBERG_TOP + 4 - oy]);
  }
  // The curl: on from the end the way it turns, each quarter pixel turning a little more, tighter and tighter, a turn and a half.
  let [x, y] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  let ang = Math.atan2(y - py, x - px);
  const [qx, qy] = pts[pts.length - 12];
  const turn = Math.sign(Math.atan2(y - py, x - px) - Math.atan2(py - qy, px - qx)) || -dir;
  for (let s = 0; s < 34; s += 0.25) {
    const r = 6.5 - s * 0.14;
    ang += (turn * 0.25) / Math.max(1.6, r);
    x += Math.cos(ang) * 0.25;
    y += Math.sin(ang) * 0.25;
    pts.push([x, y]);
  }
  return pts;
}
function osebergPiece(g: Grid) {
  const O = (i: number) => tone(SHIP_OAK, i);
  // Grid coordinates from world ones.
  const at = (x: number, y: number, c: string | null) => dot(g, Math.round(x) - OSE_LEFT, Math.round(y) - OSE_TOP, c);
  const depth = FLOOR - OSEBERG_TOP - 6;
  const deepest = (m: number) => {
    let i = 0;
    while (i + 1 < depth && oseInset(i + 1) <= m) i++;
    return i;
  };
  const N = 11;
  // The hull, column by column: each strake a share of the side's depth there, so they run level amidships and sweep up into the stems.
  for (let x = OSEBERG_X0; x < OSEBERG_X1; x++) {
    const m = Math.min(x - OSEBERG_X0, OSEBERG_X1 - 1 - x);
    const low = deepest(m);
    for (let i = 2; i <= low; i++) {
      const strake = (j: number) => Math.min(N - 1, Math.floor(((j - 2) / (low - 1)) * N));
      const k = strake(i);
      let c: string;
      if (i === low) c = O(0);
      else if (strake(i + 1) !== k) c = (x + k * 3) % 8 === 0 ? O(2) : O(0);
      else if (i === 2 || strake(i - 1) !== k) c = k < 2 ? O(4) : O(3);
      else {
        // The face: the top strake (the thick one under the gunwale) lit, the lower strakes in the hall's shadow, a grain streak now and
        // then, a scarf where two planks meet.
        const base = k === 0 ? 3 : k >= 7 ? 1 : 2;
        const scarf = (x - OSEBERG_X0 + k * 37) % 71 === 0;
        c = scarf || hash(x >> 2, i, k, 67) < 0.025 ? O(base - 1) : O(base);
      }
      at(x, OSEBERG_TOP + i, c);
    }
    // The gunwale he walks: lit along its top, its face under it (its worn top over the hall's dusk: `gunwale`).
    at(x, OSEBERG_TOP, O(4));
    at(x, OSEBERG_TOP + 1, O(1));
  }
  // The oar ports along the side, dark, a lit lip under each: the four the oars come out of at the stern, then one every 28 pixels.
  const ports = [0, 1, 2, 3].map((k) => OSEBERG_X0 + 6 + k * 7);
  for (let x = OSEBERG_X0 + 6 + 3 * 7 + 28; x < OSEBERG_X1 - 34; x += 28) ports.push(x);
  for (const x of ports) {
    at(x, 15 * TILE + 1, O(0));
    at(x + 1, 15 * TILE + 1, O(0));
    at(x, 15 * TILE + 2, O(0));
    at(x + 1, 15 * TILE + 2, O(1));
    at(x, 15 * TILE + 3, O(3));
    at(x + 1, 15 * TILE + 3, O(3));
  }
  // The stems: a carved post from each end of the gunwale, rising, curling back in and on into a spiral, five pixels thick tapering to
  // two, lit on the side that faces the top left and shaded on the other, a row of knots carved down its middle.
  for (const [ex, dir] of [[OSEBERG_X0, -1], [OSEBERG_X1 - 1, 1]] as const) {
    const pts = stemLine(ex, dir);
    let len = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      len += Math.hypot(x1 - x0, y1 - y0);
      const tx = (x1 - x0) / (Math.hypot(x1 - x0, y1 - y0) || 1);
      const ty = (y1 - y0) / (Math.hypot(x1 - x0, y1 - y0) || 1);
      const nx = -ty;
      const ny = tx;
      const f = i / pts.length;
      const half = f < 0.55 ? 2.5 : Math.max(0.8, 2.5 - (f - 0.55) * 4);
      for (let o = -half; o <= half + 0.01; o += 0.5) {
        const side = Math.abs(o) >= half - 0.5 ? Math.sign(o) : 0;
        // The side whose outward normal points up and to the left is lit.
        const lit = side !== 0 && side * (nx + ny) < 0;
        let c = side === 0 ? O(2) : lit ? O(4) : O(1);
        if (side === 0 && Math.abs(o) < 0.6 && len > 8 && f < 0.8) c = Math.floor(len / 2.5) % 3 === 0 ? O(1) : Math.floor(len / 2.5) % 3 === 1 ? O(3) : O(2);
        at(x1 + nx * o, y1 + ny * o, c);
      }
    }
    if (dir > 0) {
      // The snake's head at the centre of the prow's spiral: a small head, lit on top, its eye dark.
      const [hx, hy] = pts[pts.length - 1];
      for (const [qx, qy, t] of [[-1, -1, 4], [0, -1, 3], [1, -1, 3], [-1, 0, 2], [0, 0, 2], [1, 0, 2], [2, 0, 1], [0, 1, 1], [1, 1, 1]] as const) at(hx + qx, hy + qy, O(t));
      at(hx, hy, O(0));
    }
  }
  // The cradle's timbers under it: each lit along its top and left, its grain, its foot in shade.
  for (const c of [178, 186, 194]) {
    const x0 = c * TILE;
    for (let y = FLOOR - 8; y < FLOOR; y++)
      for (let x = 0; x < 12; x++) {
        const t = y === FLOOR - 8 ? 3 : x === 0 ? 3 : x === 11 ? 0 : y === FLOOR - 1 ? 0 : hash(x0 + x, y >> 1, 5, 67) < 0.15 ? 1 : 2;
        at(x0 + x, y, tone(CRADLE, t));
      }
  }
  // The mast on its step, lit down its left, a cap at its head; the stays down to the stems.
  const mx = 186 * TILE + 6;
  for (let y = OSE_TOP; y < OSEBERG_TOP; y++) {
    at(mx, y, O(4));
    at(mx + 1, y, O(3));
    at(mx + 2, y, O(2));
    at(mx + 3, y, O(1));
  }
  for (let x = mx - 1; x < mx + 5; x++) at(x, OSE_TOP + 1, x === mx - 1 ? O(3) : O(1));
  for (let x = mx - 3; x < mx + 7; x++) at(x, OSEBERG_TOP - 2, x < mx ? O(3) : O(1)), at(x, OSEBERG_TOP - 1, O(0));
  for (let i = 0; i <= 200; i++) {
    const k = i / 200;
    at(Math.round(mx + 2 + (OSEBERG_X1 - 6 - mx) * k), Math.round(OSE_TOP + (OSEBERG_TOP - 6 - OSE_TOP) * k), STAY);
    at(Math.round(mx + 2 - (mx - OSEBERG_X0 - 6) * k), Math.round(OSE_TOP + (OSEBERG_TOP - 6 - OSE_TOP) * k), STAY);
  }
}
/** The ship and what holds it, pixel by pixel, for the test that nothing of Loki's is on it (order 137). */
export const OSEBERG = { x: OSE_LEFT, y: OSE_TOP, w: OSE_W, h: OSE_H, piece: osebergPiece };
/**
 * The gunwale he walks (order 140), drawn with the ground and so over the dusk that lies on the hall's walls: worn pale along its top, a
 * joint between two lengths of it now and then, and its own dark strake under it. The dusk had made the hull's top the wall's own grey, and
 * he comes to it in the air from the oars.
 */
const WORN_OAK = mix(M.oakLight, "#f4e2c4", 0.55);
const GUNWALE_DARK = mix(M.oakDark, INK, 0.45);
function gunwale(x: number, y: number) {
  R(x, y, TILE, 1, WORN_OAK);
  R(x, y + 1, TILE, 4, GUNWALE_DARK);
  if ((x >> 4) % 3 === 0) R(x + 9, y, 1, 1, M.oakLight);
}
function longship() {
  if (!seen(OSE_LEFT, OSE_LEFT + OSE_W)) return;
  prop("oseberg ship", [SHIP_OAK, CRADLE], "", OSE_W, OSE_H, OSE_LEFT, OSE_TOP, osebergPiece);
}

/**
 * The yard's old timber (order 67: its logs were bands of two tars five pixels high with a dark line, their ends squares, the turf a
 * band with dots, the loft's shingles rows of one tar and its dragon heads blocks of two and three pixels). Now from the props kit's log
 * wall: round tarred logs lit along their tops and shaded under, the chinking between, checks and knots, the ends standing out at the
 * corners; each a piece kept and copied while on the screen. Their ridges and eaves, where he and the slingers stand, are where they were.
 */
/** Tarred logs: the chinking's dark, the underside's shade, the face, the lit top, a weathered highlight. */
const TAR_LOGS: Stuff = { name: "tarred logs", ramp: [mix(M.tar, INK, 0.4), M.tar, mix(M.tar, M.tarLight, 0.6), M.tarLight, mix(M.tarLight, STONE.light, 0.25)] };
/** The turf on the roofs: its shadow, its shade, the grass, the lit blades. */
const TURF: Stuff = { name: "turf", ramp: [mix(M.turf, INK, 0.45), mix(M.turf, INK, 0.22), M.turf, mix(M.turf, P.grass, 0.5)] };
/** The oak of the doors, posts, galleries and stilts. */
const YARD_OAK: Stuff = { name: "yard oak", ramp: [mix(M.oakDark, INK, 0.3), M.oakDark, M.oak, M.oakLight] };
/** The flat stones the stilts stand on. */
const STILT_STONE: Stuff = { name: "stilt stone", ramp: [STONE.dark, STONE.base, STONE.light, mix(STONE.light, WHITE, 0.3)] };
/** The loft's shingles: tarred pine. */
const LOFT_SHINGLE: Stuff = { name: "loft shingle", ramp: [mix(M.tar, INK, 0.5), mix(M.tar, INK, 0.25), M.tar, mix(M.tarLight, STONE.light, 0.15)] };
/** The loft's carving: weathered, on its own tarred logs (the props kit's dragon heads in it). */
const LOFT_CARVED: Stuff = carvedWood("#6a5a48", M.tar);
/** A small carved door: planks in a frame whose posts are carved in a twist, an iron lock plate. */
function carvedDoor(g: Grid, x: number, y: number, w: number, h: number) {
  const O = (i: number) => tone(YARD_OAK, i);
  for (let r = 0; r < h; r++)
    for (let i = 0; i < w; i++) {
      const post = i < 2 || i >= w - 2;
      let c = post ? (i === 0 ? O(3) : i === w - 1 ? O(0) : (r + (i < 2 ? 0 : 1)) % 3 === 0 ? O(1) : O(2)) : (i - 2) % 3 === 2 ? O(2) : r < 2 ? O(1) : O(3);
      if (r === 0) c = O(3);
      dot(g, x + i, y + r, c);
    }
  pbox(g, x + w - 5, y + Math.floor(h / 2), 2, 3, mix(P.ironDark, INK, 0.2));
  dot(g, x + w - 5, y + Math.floor(h / 2) + 1, mix(P.ironDark, INK, 0.5));
}
/** A turf roof's edge from `x0` to `x1` (exclusive), its top at `y`: grass lit along its top, tufts over it, the turf's body, the bark and the boards under it. */
function turfRoof(g: Grid, x0: number, x1: number, y: number, seed: number) {
  const T = (i: number) => tone(TURF, i);
  const O = (i: number) => tone(YARD_OAK, i);
  for (let i = x0; i < x1; i++) {
    if (hash(seed, i, 0, 69) < 0.35) dot(g, i, y - 1, i - x0 < (x1 - x0) / 2 ? T(3) : T(2));
    if (hash(seed, i, 1, 69) < 0.1) dot(g, i, y - 2, T(2));
    dot(g, i, y, T(3));
    for (let r = 1; r < 5; r++) dot(g, i, y + r, r === 4 || hash(seed, i, r, 70) < 0.18 ? T(1) : T(2));
    dot(g, i, y + 5, i === x0 ? O(3) : O(0));
    dot(g, i, y + 6, i === x0 ? O(3) : O(1));
  }
}
/** One of the yard's old storehouses on its stilts behind the path, a turf roof whose ridge is a slinger's perch (the map's ledge). */
function storehouse(c: number) {
  const x = c * TILE;
  const w = 5 * TILE;
  const top = 13 * TILE;
  prop("storehouse", [TAR_LOGS, TURF, YARD_OAK, STILT_STONE], String(c), w + 12, FLOOR - top + 2, x - 6, top - 2, (g) => {
    const ox = 6;
    const oy = 2;
    // The log walls, round tarred logs with their ends at the corners.
    logWall(g, TAR_LOGS, ox, oy + 7, w, 18 * TILE - top - 7, 5, 3, c);
    // The turf roof over them, overhanging.
    turfRoof(g, 0, w + 12, oy, c);
    // The small carved door.
    carvedDoor(g, ox + w / 2 - 6, oy + 14, 12, 24);
    // The stilts on their flat stones, a flat stone capping each under the house, against the mice.
    const O = (i: number) => tone(YARD_OAK, i);
    const S = (i: number) => tone(STILT_STONE, i);
    for (const sx of [3, w / 2 - 2, w - 7]) {
      for (let y = 18 * TILE - top; y < FLOOR - top - 6; y++) for (let i = 0; i < 4; i++) dot(g, ox + sx + i, oy + y, i === 0 ? O(3) : i === 3 ? O(0) : O(1));
      pbox(g, ox + sx - 2, oy + 18 * TILE - top, 8, 1, S(2));
      for (let y = FLOOR - top - 6; y < FLOOR - top; y++)
        for (let i = -3; i < 7; i++) dot(g, ox + sx + i, oy + y, y === FLOOR - top - 6 ? (i < 2 ? S(3) : S(2)) : i === -3 ? S(2) : i === 6 ? S(0) : S(1));
    }
  });
}

/**
 * The loft over the passage out of the hall: a two-storey storehouse of tarred logs, a gallery round the upper storey on carved posts,
 * a shingle roof with the props kit's dragon heads at its ridge's ends; under it the passage he walks through, a row high, planked at
 * the back and lit at both ends; the corner posts and the beam over it.
 */
function loftPiece(g: Grid, w: number) {
  const top = 11 * TILE;
  const floor = (W - 1) * TILE;
  const ox = 12;
  const oy = 14;
  const O = (i: number) => tone(YARD_OAK, i);
  // The passage: planks at the back, darker in the middle, the light from either end.
  for (let i = 0; i < w; i++) {
    const k = Math.min(i, w - 1 - i) / (w / 2);
    for (let r = 0; r < TILE; r++) dot(g, ox + i, oy + floor - top + r, i % 6 === 0 ? mix(M.tar, P.wood, 0.4) : mix(M.tarLight, P.wood, 0.55 - 0.25 * k));
    for (let r = TILE - 2; r < TILE; r++) dot(g, ox + i, oy + floor - top + r, mix(STONE.base, M.tar, 0.3));
  }
  // The log walls over it.
  logWall(g, TAR_LOGS, ox, oy, w, floor - top, 5, 3, 7);
  // The gallery round the upper storey: its beam, the rail on carved posts.
  for (let i = -6; i < w + 6; i++) {
    for (let r = 34; r < 37; r++) dot(g, ox + i, oy + r, r === 34 ? O(3) : r === 35 ? O(1) : O(0));
    dot(g, ox + i, oy + 17, O(3));
    dot(g, ox + i, oy + 18, O(1));
  }
  for (let i = -4; i < w + 4; i += 9)
    for (let r = 19; r < 34; r++) {
      const bulge = r % 5 === 2;
      dot(g, ox + i, oy + r, O(3));
      dot(g, ox + i + 1, oy + r, bulge ? O(3) : O(2));
      dot(g, ox + i + 2, oy + r, bulge ? O(2) : O(1));
      if (bulge) dot(g, ox + i - 1, oy + r, O(2)), dot(g, ox + i + 3, oy + r, O(0));
    }
  // Two small windows, lit, in the storey below the gallery: framed, two panes, a sill.
  for (const wx of [24, w - 36]) {
    pbox(g, ox + wx - 1, oy + 45, 14, 12, O(1));
    pbox(g, ox + wx - 1, oy + 45, 14, 1, O(3));
    pbox(g, ox + wx, oy + 46, 12, 10, GLASS.pane);
    pbox(g, ox + wx, oy + 46, 12, 2, mix(GLASS.pane, INK, 0.15));
    pbox(g, ox + wx + 5, oy + 46, 1, 10, O(1));
    dot(g, ox + wx + 1, oy + 48, mix(GLASS.pane, WHITE, 0.45));
    pbox(g, ox + wx - 2, oy + 56, 16, 1, O(3));
  }
  // The beam over the passage and the corner posts at either end of it.
  for (let i = 0; i < w; i++) for (let r = -3; r < 0; r++) dot(g, ox + i, oy + floor - top + r, r === -3 ? O(2) : O(0));
  for (const px of [0, w - 4]) for (let r = 0; r < TILE; r++) for (let i = 0; i < 4; i++) dot(g, ox + px + i, oy + floor - top + r, i === 0 ? O(3) : i === 3 ? O(0) : O(1));
  // The roof: shingles from the eaves up to the ridge, its verge in the carving's tone.
  shingles(g, LOFT_SHINGLE, ox - 10, ox + w + 9, oy - 1, 14, 2, tone(LOFT_CARVED, 2));
}
function loft() {
  const lx = LOFT[0] * TILE;
  const lw = (LOFT[1] - LOFT[0] + 1) * TILE;
  if (!seen(lx - 30, lx + lw + 30)) return;
  prop("loft", [TAR_LOGS, YARD_OAK, LOFT_SHINGLE], "", lw + 24, (W - 1) * TILE + TILE - (11 * TILE - 14), lx - 12, 11 * TILE - 14, (g) => loftPiece(g, lw));
  // The props kit's dragon heads at the ridge's ends, looking out.
  dragonHead(LOFT_CARVED, lx + 18, 11 * TILE - 13, -1);
  dragonHead(LOFT_CARVED, lx + lw - 19, 11 * TILE - 13, 1);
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
  // A stretch of it at a time as it comes into view (order 125): what its drawing puts elsewhere is left out.
  const p = made(`by ${key}`, w, h, (g) => draw((rx, ry, rw, rh, ink) => pbox(g, Math.round(rx) - x0, Math.round(ry) - y0, rw, rh, ink)));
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
  fram();
  gjoa();
  hold();
  for (let x = 77 * TILE - 8 + 30; x < 98 * TILE + 4 - 30; x += 34) light(x + 1, (x < 89 * TILE ? 244 : 11 * TILE + 8) + 15, 3, 3);
  const g = FLOOR - 18;
  wallPiece("kontiki hall", 124 * TILE - 20, g - 89, 32 * TILE + 40, FLOOR - (g - 89), kontikiHall);
  for (let xx = 124 * TILE + 20; xx < 124 * TILE + 30 * TILE - 20; xx += 28) light(xx, g - 44, 14, 20);
  wallPiece("ship hall", 157 * TILE - 2, TILE, 48 * TILE + 2, FLOOR - TILE, shipHall);
  drawAnswers(ROPES, v, "back");
  longship();
  for (let x = 157 * TILE + 30; x < 205 * TILE - 20; x += 96) light(x, 5 * TILE, 18, 40, "soft");
  const lx = LOFT[0] * TILE;
  const lw = (LOFT[1] - LOFT[0] + 1) * TILE;
  loft();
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
/**
 * What it shows when it has seen him (order 132): its eyes, white and round on their stalks, go wherever he goes while it sidles on. Startled,
 * the stalks shoot up; one beside it stomped, they are pulled in under its lids and its claws come down. It has hit him: it claps its claws.
 */
const CRAB_CLAWS = CRAB_TOP.map((r) => r.replace(/[el]/g, "."));
const CRAB_CLAP = CRAB_SNAP.map((r) => r.replace(/[el]/g, "."));
const crabSeen = (eyes: readonly string[], claws: readonly string[] = CRAB_CLAWS, down = 0): Upper => [part(claws, 0, down), at(CRAB_SHELL, 0, 4), part(eyes, 4, 0), part(["NNNNNNNNN"], 3, 4, true)];
const CRAB_SEEN: Poses = {
  legs: (k) => [at(CRAB_LEGS[[1, 0, 1, 2, 3][k]], 0, 9)],
  level: crabSeen(["", "eee.eee", "eel.eel", ".l...l."]),
  up: crabSeen(["eel.eel", "eee.eee", ".l...l.", ".l...l."]),
  over: crabSeen(["ele.ele", "eee.eee", ".l...l.", ".l...l."]),
  down: crabSeen(["", "", "eee.eee", "eel.eel"]),
  back: crabSeen(["", "eee.eee", "lee.lee", ".l...l."]),
  backUp: crabSeen(["lee.lee", "eee.eee", ".l...l.", ".l...l."]),
  start: [crabSeen(["eee.eee", "ele.ele", "eee.eee", ".l...l."], CRAB_CLAWS, 1), crabSeen(["eee.eee", "eel.eel", ".l...l.", ".l...l."])],
  startBack: [crabSeen(["eee.eee", "ele.ele", "eee.eee", ".l...l."], CRAB_CLAWS, 1), crabSeen(["eee.eee", "lee.lee", ".l...l.", ".l...l."])],
  flinch: [crabSeen(["", "", "", "OOO.OOO"], CRAB_CLAWS, 2), crabSeen(["", "", "OOO.OOO", "eel.eel"], CRAB_CLAWS, 1)],
  pleased: [crabSeen(["", ".O...O.", "OlO.OlO", "lOl.lOl"], CRAB_CLAP), crabSeen(["", ".O...O.", "OlO.OlO", "lOl.lOl"], CRAB_CLAWS, 1)]
};
const CRAB: Looks = {
  w: 15,
  h: 12,
  seen: CRAB_SEEN,
  idle: [crabFrame("crab, still", CRAB_TOP, 1), crabFrame("crab, snapping", CRAB_SNAP, 1)],
  move: [0, 1, 2, 3].map((k) => crabFrame(`crab, sidling ${k + 1}`, k % 2 ? CRAB_TOP : CRAB_SNAP, k, k % 2 ? 0 : 1))
};

/**
 * A penguin from the aquarium, waddling, 13 x 12, its beak on the right: a black back (the plum's darkest) lit at its
 * crown and its flipper, a white front shaded under, a pale eye, an orange beak and feet; it rocks from foot to foot.
 * Order 117 (#167): 13 across, its box's width (it was 11, a pixel short of the box each side, so what hit him was wider than
 * what he saw): the back and the flipper a pixel fuller behind, the belly a pixel rounder in front, the head a pixel longer.
 */
const PENGUIN_BODY = [
  ".....ddddd...",
  "....dMMdddd..",
  "....dMMddedOO",
  "....ddddddWo.",
  "..dddddWWWWW.",
  ".ddmmddWWWWWw",
  "dmMMmddWWWWWw",
  "dmMMmddWWWWWw",
  "ddmmmddWWWWww",
  ".dddddwWWwwww",
  "..dddwwwwwww."
];
const PENGUIN_FEET = [["....oo...oo.."], ["...oo....oo.."], ["....oo..oo..."], ["....oo....oo."]];
/** The body rocked a pixel to one side above its middle (the waddle), or not. */
const rocked = (lean: number) => PENGUIN_BODY.map((r, i) => (i < 6 && lean ? (lean > 0 ? "." + r.slice(0, -1) : r.slice(1) + ".") : r));
/** Its glam (order 27): shades and a neon bow tie, rocking with it. */
const penguinFrame = (name: string, lean: number, feet: number, dy = 0) =>
  make(name, at(rocked(lean), 0, dy), at(PENGUIN_FEET[feet], 0, 11), mark(SHADES, 6 + Math.sign(lean), 2 + dy), mark(["NnN"], 9 + Math.sign(lean), 4 + dy));
/**
 * What it shows when it has seen him (order 132): a white eye on him, over its shoulder if it must. Startled, its flippers out and its bill
 * open; one beside it stomped, its head down between its shoulders. It has hit him: its bill in the air, rocking.
 */
const PENGUIN_TRUNK = PENGUIN_BODY.slice(4);
const PENGUIN_OUT = ["..dddddWWWWW.", "ddddmddWWWWWd", "dd.MmddWWWWdd", "d..MmddWWWW.d", "...mmddWWWWw.", "...dddwWWwwww", "..dddwwwwwww."];
const penguinSeen = (head: readonly string[], x: number, y: number, trunk: readonly string[] = PENGUIN_TRUNK): Upper => [part(trunk, 0, 4), part(head, x, y), part(["NnN"], x < 4 ? 6 : 9, 5, true)];
const PENGUIN_SEEN: Poses = {
  legs: (k) => [at(PENGUIN_FEET[[0, 1, 0, 3, 2][k]], 0, 11)],
  level: penguinSeen([".ddddd", "ddeeld", "ddWWldOO", "ddWWWdO", "dddddd"], 4, 0),
  up: penguinSeen([".ddddO", "ddeelOO", "ddWWWd", "ddWWWd", "dddddd"], 4, 0),
  over: penguinSeen([".dOOd", "delled", "dWWWWd", "dWWWWd", "dddddd"], 4, 0),
  down: penguinSeen([".ddddd", "dddddd", "ddWWWd", "ddeeldO", "ddWWldOO"], 4, 0),
  back: penguinSeen(["...ddddd", "..dleedd", "OOdlWWdd", ".OdWWWdd", "..dddddd"], 2, 0),
  backUp: penguinSeen(["..Odddd", ".OOleedd", "..dWWWdd", "..dWWWdd", "..dddddd"], 2, 0),
  start: [penguinSeen([".dddddO", "dWWWWOO", "delled", "dWWWWOO", "dddddd"], 4, 0, PENGUIN_OUT), penguinSeen([".ddddd", "ddeeld", "ddWWldOO", "ddWWWdO", "dddddd"], 4, 0, PENGUIN_OUT)],
  startBack: [penguinSeen(["..Oddddd", "..OOWWWWd", "...delled", "..OOWWWWd", "...dddddd"], 1, 0, PENGUIN_OUT), penguinSeen(["...ddddd", "..dleedd", "OOdlWWdd", ".OdWWWdd", "..dddddd"], 2, 0, PENGUIN_OUT)],
  flinch: [penguinSeen(["d.d.d", "ddddddd", "dWWWWd", "delledO", "dWWWWOO"], 4, 1, PENGUIN_OUT), penguinSeen([".ddddd", "ddeeld", "ddWWldOO", "ddWWWdO", "dddddd"], 4, 1)],
  pleased: [penguinSeen(["..dddOO", "ddWdOO", "dWdWdd", "dddddd", "dddddd"], 4, 0), penguinSeen(["..dddd.O", "ddWdddO", "dWdWdO", "dddddd", "dddddd"], 5, 0)]
};
const PENGUIN: Looks = {
  w: 13,
  h: 12,
  seen: PENGUIN_SEEN,
  idle: [penguinFrame("penguin, still", 0, 0), penguinFrame("penguin, breathing", 0, 0, 1)],
  move: [penguinFrame("penguin, waddling 1", 1, 1, 1), penguinFrame("penguin, waddling 2", 0, 0), penguinFrame("penguin, waddling 3", -1, 3, 1), penguinFrame("penguin, waddling 4", 0, 2)]
};
seeing({ crab: CRAB, penguin: PENGUIN });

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
// Order 143: they have seen him (order 132). Between two throws one looks after him; then has his nose in the bag at his belt for a stone, and weighs it
// with his eyes on him. All of it below his cap: the arm over his head and the sling going round are the wind-up's alone.
const CAP: Record<string, readonly string[]> = {
  level: ["...MMmd", "..Mmmmmd", "..OOOeel", "..OOOeeO", "..oOOOoo", "...ooooo"],
  up: ["..MMmd", "..Mmmmeel", "..mOOOeeO", "..OOOOOOo", "..ooOooo", "...oooo"],
  down: ["", "...MMmd", "..Mmmmmd", "..mOOOOO", "..OOOeeO", "...ooeel"],
  under: ["", "....MMmd", "...Mmmmmd", "...mmOOOO", "....OOeeO", "....ooeel"],
  back: ["...dmMM", "..dmmmmM", "..leeOOO", "..OeeOOO", "..ooOOOo", "..ooooo"],
  backUp: ["....dmMM", "..leemmmM", "..OeeOOOm", "..oOOOOOO", "...oooOoo", "....oooo"],
  backDown: ["", "...dmMM", "..dmmmmM", "..OOOOOm", "..OeeOOO", "..leeoo"],
  wide: ["...MMmd", "..Mmmmmd", "..OOeeee", "..OOelel", "..oOOOoo", "...ooll"],
  shut: ["", "...MMmd", "..Mmmmmd", "..OOlOlO", "..oOOOoo", "...ooooo"],
  smug: ["...MMmd", "..Mmmmmd", "..OOlOlO", "..OOOOOO", "..ollloo", "...ooooo"],
  nose: ["", "...MMmd", "..Mmmmmd", "..mmOOOO", "..OOOlOe", "...ooooo"]
};
type SlingHands = "sling" | "bag" | "deeper" | "weighs" | "weighs it up";
const SLING_HANDS: Record<SlingHands, Piece[]> = {
  sling: [part(SLING_DOWN, 8, 7)],
  bag: [part(["OO", "aaaa", "dYYd", "dddd"], 7, 8)],
  deeper: [part([".j", ".O", "aaaa", "dYYd", "dddd"], 7, 7)],
  weighs: [part(["laM", "lMm", "lOO", "ljO"], 8, 6)],
  "weighs it up": [part(["laM", "lMm", "...", "lOO", "ljO"], 8, 4)]
};
const slingerSeen = (hands: SlingHands, cap: string): Piece[] => [part(SLINGER_BODY.slice(0, 7), 0, 6), part(CAP[cap], 0, 0), ...SLING_HANDS[hands], mark(["Nn......nN"], 0, 6)];
const slingerPoses = (hands: SlingHands): Poses => ({
  glow: "j",
  legs: () => [part(SLINGER_BODY.slice(7), 0, 13)],
  ...(Object.fromEntries((["level", "up", "down", "under", "back", "backUp", "backDown"] as const).map((h) => [h, slingerSeen(hands, h)])) as unknown as Pick<Poses, "level">),
  // (A start, a flinch and being pleased are over before he has a stone in his hand.)
  start: [slingerSeen("sling", "wide"), slingerSeen("sling", "level")],
  flinch: [slingerSeen("sling", "shut"), slingerSeen("sling", "level")],
  pleased: [slingerSeen("sling", "smug"), slingerSeen("sling", "shut")]
});
/** What he does with the steps before he raises the next: how many of them have gone when he puts his nose in the bag, and when he has found one. */
export const STONES_OF_HIS = { looks: 14, digs: 28 };
const slingerLooks = (coat: Record<string, string>, name: string) => {
  const ink = { ...FOE_INK, ...coat };
  const sees = Object.fromEntries((["sling", "weighs", "weighs it up"] as const).map((h) => [h, slingerPoses(h)])) as Record<"sling" | "weighs" | "weighs it up", Poses>;
  const digs = (["bag", "deeper"] as const).map((h) => {
    const q = frame(`${name} digs${h === "bag" ? "" : " deeper"}`, ink, part(SLINGER_BODY.slice(7), 0, 13), ...slingerSeen(h, "nose"));
    poseGlow.set(q, ink.j);
    return q;
  });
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
    whirl: [0, 1, 2, 3].map(whirl),
    seen: sees.sling,
    ink,
    sees,
    digs
  };
};
const SLINGERS = SLINGER_INK.map((ink) => slingerLooks(ink, "slinger"));
seeing({ slinger: SLINGERS[0], "slinger in pink": SLINGERS[1], "slinger, weighing": { ...SLINGERS[0], seen: SLINGERS[0].sees.weighs }, "slinger, weighing it up": { ...SLINGERS[1], seen: SLINGERS[1].sees["weighs it up"] } });
export function slingerFrameAt(e: Enemy, t: number): Frame {
  const l = SLINGERS[e.def.c % 2];
  if (windingUp(e, t)) return l.whirl[view.reduced ? 0 : Math.floor(t / 4) % 4];
  const own = foeFrame(e, t, l);
  if (!e.alive || noticeOf(e, t)?.show !== "look") return own;
  const gone = (e.def.period ?? 100) - untilThrow(e, t);
  if (gone < STONES_OF_HIS.looks) return own;
  if (gone < STONES_OF_HIS.digs) return l.digs[view.reduced || gone < STONES_OF_HIS.looks + 7 ? 0 : 1];
  const hands = !view.reduced && Math.floor((gone - STONES_OF_HIS.digs) / 6) % 2 ? "weighs it up" : "weighs";
  return seenFrame(e, t, l.sees[hands], l.ink, `slinger ${hands}`) ?? own;
}
function slinger(e: Enemy, t: number) {
  const l = SLINGERS[e.def.c % 2];
  drawFoe(e, slingerFrameAt(e, t), l.w, l.h);
}

/**
 * A slinger's stone in flight, 6 x 5 (order 52: it was a ball): a pebble from the shore, longer than it is high, its facets lit on
 * its top left and in shade under it, turning over in two frames (a dark crack across it read as an eye).
 */
// Order 114 (#147): a pebble longer than high, lit on its upper left with a glint of the pale, its belly in the darkest under it: it
// was three tones in diagonal bands, the cone's shape at a phone's size.
const STONE_FLIGHT = make("stone", at([".pMMm.", "pMaMmd", "MMMmmd", "mmmddl", ".ddll."]));
const STONES = [STONE_FLIGHT, turned(STONE_FLIGHT, "stone, turning", "up")];
function stone(s: Shot) {
  paint(STONES[view.reduced ? 0 : Math.floor((s.x + s.y) / 6) & 1], Math.round(s.x - 3), Math.round(s.y - 2), 1, 6);
}

const GALLERY: LedgeLook = { body: mix(M.hallBeam, WHITE, 0.35), top: mix(M.hallBeam, WHITE, 0.6), edge: M.hallBeam, joint: M.hallBeam };
const ROOFING: LedgeLook = { body: ROOF.red, top: mix(ROOF.red, WHITE, 0.25), edge: mix(ROOF.red, INK, 0.4), joint: mix(ROOF.red, INK, 0.25) };
const RIDGE: LedgeLook = { body: M.turf, top: mix(M.turf, WHITE, 0.25), edge: M.oakDark, joint: mix(M.turf, INK, 0.2) };
const STEPS: LedgeLook = { body: M.plasterShade, top: M.plaster, edge: mix(M.plasterShade, INK, 0.35), joint: M.plasterShade };

/** Its own sky (order 82, `docs/games/COLOUR.md`): a bright salt noon by the sea: a strong blue, a bright sea-pale horizon, the sun overhead, two small clouds. */
const LOOKS: LevelDef["looks"] = { day: { top: "#3a8ddc", low: "#d4f1f3", sun: { x: 0.5, up: 128, colour: "#fffbe2" }, clouds: { kind: "puffs", n: 2, lit: "#ffffff", shade: "#cde3ea", seed: 13 } } };

// Its light (order 124, ADR 0102): noon by the sea, the sun high. Hard small shade right under things; the water full of it, sparks on top,
// shafts down into it, and thrown back up in a moving net on the quay's stone and the hulls. In the ship hall it is cool and dim, and the
// light comes in at the high windows, one long slanting fall of it each, with dust, over the old ship.
const NOON = "#fff8de";
const SEA_SHADE = "#1f2a56";
const NOON_SHADE = { colour: SEA_SHADE, a: 0.6, gone: 0.3, deep: 9, long: 0.13, lean: -0.5 };
const SHIP_HALL = { x0: 157 * TILE, x1: 205 * TILE, y0: TILE };
const HIGH_WINDOW = { w: 18, long: 196, lean: 0.42, bars: 1, rows: 0, steps: [rgba("#fff6da", 0.1), rgba("#fff6da", 0.2), rgba("#fff6da", 0.32), rgba("#fffaea", 0.46), rgba("#fffdf4", 0.62)], spread: 12 };
const FALLS: LevelDef["falls"] = {
  day: {
    edges: {
      sky: { side: 1, top: true, lit: rgba("#ffffff", 0.7), shade: [[rgba("#7fa4cc", 0.16), 7], [rgba("#7fa4cc", 0.16), 3]] },
      far: { side: 1, top: true, lit: rgba("#fffbe8", 0.75), soft: [rgba("#fff6d4", 0.26), 3], shade: [[rgba("#1f4a68", 0.22), 7], [rgba("#1f3a62", 0.22), 3]] },
      mid: { side: 1, top: true, lit: rgba("#fffbe8", 0.8), soft: [rgba("#fff6d4", 0.26), 3], shade: [[rgba("#1f3a62", 0.24), 7], [rgba("#1f2f5a", 0.22), 3]] },
      between: { side: 1, top: true, lit: rgba("#fffbe8", 0.85), soft: [rgba("#fff6d4", 0.26), 2], shade: [[rgba("#1f2f5a", 0.28), 5], [rgba("#1c2850", 0.24), 2]] },
      back: { side: 1, top: true, lit: rgba("#fffbe8", 0.8), soft: [rgba("#fff6d4", 0.16), 3], shade: [[rgba("#1f2f5a", 0.16), 5], [rgba("#1c2850", 0.22), 2]], under: rgba("#1c2850", 0.4) }
    },
    him: {
      colour: "#fff6da",
      shade: "#2f3a5e",
      side: 1,
      // In the ship hall it is dim, but for the windows' falls of light.
      at(_l, x, y) {
        if (x < SHIP_HALL.x0 || x > SHIP_HALL.x1 || y < SHIP_HALL.y0 || y > FLOOR) return 0.35;
        const u = (((x - SHIP_HALL.x0 - 30 - (y - 5 * TILE - 22) * HIGH_WINDOW.lean) % 96) + 96) % 96;
        return y > 5 * TILE && (u < HIGH_WINDOW.w + 6 || u > 92) ? 0.9 : -0.6;
      }
    },
    most: {
      air: [["#1f4a68", 0.2]],
      wall: [["#fffbe6", 0.7], ["#2f3a5e", 0.55]],
      ground: [["#1f2a56", 0.6], ["#fff8de", 0.48], ["#eafbe8", 0.4]]
    },
    air(l) {
      const at = sun(l, { x: 0.5, up: 128, tall: 92, r: 8, colour: "#fffdf0", glow: stepsOf("#fffbe6", 6, 0.6, 0.07), wide: 84 });
      const y = farRow(FLOOR - 18, 0.2);
      if (!l.keep?.has(0.2)) road(l.stage.depth(0.2), l.t, at.x, y + 1, Math.max(y + 40, l.him + 70), [40, 110], [rgba("#ffffff", 0.35), rgba("#ffffff", 0.6), rgba("#ffffff", 0.9)], 4, 2);
      if (!l.keep?.has(0.4)) over(l.stage.depth(0.4), rgba("#1f4a68", 0.2), l.him - 70, l.him + 20);
    },
    wall(l, g) {
      cast(l, g, NOON_SHADE);
      ripples(l, g, [rgba(NOON, 0.12), rgba("#ffffff", 0.28)], 13);
      const a = Math.max(0, SHIP_HALL.x0 - view.camX);
      const b = Math.min(view.w, SHIP_HALL.x1 - view.camX);
      if (b <= a) return;
      const dusk = sheet("ship hall", 96, FLOOR - SHIP_HALL.y0, [0.2, 0.3, 0.4, 0.48, 0.55].map((k) => rgba("#2f3a5e", k)), (x, y) => {
        // Coolest up in the vaults and down by the floor, a breath lighter round each window.
        const w = Math.hypot((x - 39) / 40, (y - 84) / 70);
        return Math.max(1, Math.min(5, Math.round(1.4 + w * 1.9 + (wave(x / 13 + y / 19, 6) - 0.5) * 0.7)));
      });
      across(g, dusk, SHIP_HALL.x0 - view.camX, SHIP_HALL.y0 - view.camY, 1, false, a, b);
      for (let x = SHIP_HALL.x0 + 30; x < SHIP_HALL.x1 - 20; x += 96) {
        lay(g, glow("high window", 26, stepsOf("#fff6da", 4, 0.5), 1.5, 0.2), x + 9 - 26 - view.camX, 5 * TILE + 20 - 39 - view.camY, 1, false);
        lay(g, pane(HIGH_WINDOW), x - paneLeft(HIGH_WINDOW) - view.camX, 5 * TILE + 22 - view.camY, 1, false);
        // (The dust sinks on through the light while the two of them stand there and nobody says anything: order 155.)
        const t = l.t + clock.held;
        if (l.lively)
          for (let i = 0; i < 14; i++) {
            const u = (rnd(i, x) + t * 0.00022 * (0.5 + rnd(i, x + 1))) % 1;
            g.fillStyle = rgba("#fffbe6", 0.35 + 0.35 * Math.sin(t * 0.03 + i * 2));
            g.fillRect(Math.round(x - view.camX + u * 70 + rnd(i, x + 2) * 22), Math.round(5 * TILE + 26 + u * 160 - view.camY + Math.sin(t * 0.02 + i) * 2), 1, 1);
          }
      }
    },
    ground(l, g) {
      const seen = tops(l.map);
      foot(g, "shore", seen, SEA_SHADE, [[14, 0.12], [30, 0.24], [54, 0.34], [90, 0.42]]);
      const noon = sheet("noon", 96, 6, [rgba(NOON, 0.24), rgba(NOON, 0.48)], (x, y) => (y < 2 ? 2 : y < 3 + wave(x / 6, 6) * 3 ? 1 : 0));
      cover(g, noon, seen);
      const sea = waters(l.map);
      // On the quay's side by the water its net, strongest at the edge.
      const n = net("quay", 80, 26, [rgba(NOON, 0.13), rgba("#ffffff", 0.3)], l.lively ? Math.floor(l.t / 11) % NETS : 0, 10);
      for (const s of sea)
        for (const [x0, x1] of [[s.x0 - 52, s.x0], [s.x1, s.x1 + 52]]) {
          const at = seen.find((q) => x0 + 26 >= q.x0 && x0 + 26 < q.x1);
          if (at) for (const [d, k] of [[0, 0.35], [18, 0.65], [36, 1]] as const) {
            const [u, w] = x0 < s.x0 ? [x0 + d, x0 + d + (d < 36 ? 18 : 16)] : [x1 - d - (d < 36 ? 18 : 16), x1 - d];
            across(g, n, -view.camX, at.y + 5 - view.camY, k, false, Math.max(0, u - view.camX), Math.min(view.w, w - view.camX));
          }
        }
      thrown(g);
      sunken(l, g, "#eafbe8", 0.4, 0.14, 48, sea);
      onlyWater(g, sea, 10, (y) => road(g, l.t, view.w * 0.5, y + 1, y + 14, [70, 120], [rgba(NOON, 0.3), rgba("#ffffff", 0.5), rgba("#ffffff", 0.85)], 6, 2));
    }
  }
};

export const BYGDOY: LevelDef = {
  id: "bygdoy",
  rune: 10,
  // The passage under the loft, up to its slinger: the shield's key over him.
  shieldLesson: [LOFT[0] * TILE - 8, (LOFT[1] + 3) * TILE],
  name: "Bygdøy",
  landmark: { nb: "Museumsskipene", en: "The museum ships" },
  place: { nb: "Museene på Bygdøy", en: "The museums on Bygdøy" },
  sky: "day",
  // Order 86 (#255): its far view takes its own light, the summer sea's.
  farLight: { day: "#a8d2d6" },
  looks: LOOKS,
  falls: FALLS,
  bed: "harbour",
  places: [{ kind: "creak", x: 2976, y: 176 }],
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
      quiet: true,
      lines: { nb: ["Skip som har vært lenger enn de fleste.", "Ingen av dem skal noe sted nå."], en: ["Ships that have been further than most.", "None of them is going anywhere now."] }
    },
    {
      label: { nb: "Fram", en: "Fram" },
      quiet: true,
      lines: { nb: ["Fram har vært lenger nord og lenger sør enn noe annet treskip.", "Dekket har ikke glemt det."], en: ["Fram has been further north and further south than any other wooden ship.", "The deck has not forgotten."] }
    },
    {
      label: { nb: "Kon-Tiki", en: "Kon-Tiki" },
      warns: true,
      lines: { nb: ["Kon-Tiki: balsa og tau, 101 dager over Stillehavet.", "Balsaen her ute er nyere. Den tåler mindre."], en: ["Kon-Tiki: balsa and rope, 101 days across the Pacific.", "The balsa out here is newer. It takes less."] }
    },
    {
      label: { nb: "Osebergskipet", en: "The Oseberg ship" },
      lines: { nb: ["Begravd i 834, gravd opp i 1904.", "Det har ikke vært rodd siden."], en: ["Buried in 834, dug up in 1904.", "It has not been rowed since."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  // The raven (order 155): the first flag, where he says nothing; the back of the bench on Fram's foredeck, over the board; the flag by the
  // rafts; and then on the ship's own deck, as low as the viking's belt, by the stem he comes up at and once more before the prow; and the last flag.
  ravens: { quiet: true, perches: [{ flag: 0 }, { x: 95 * TILE + 12, y: 11 * TILE - 13, talk: "bench" }, { flag: 3 }, { x: 2796, y: 14 * TILE, talk: true, far: 60, soon: 12 }, { x: 3064, y: 14 * TILE, talk: true, far: 60, soon: 12 }, { flag: 6 }, { x: 4082, y: 9 * TILE }] },
  art: {
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): the peninsula's villas and trees, a ship off the shore.
    midground: { kinds: ["tree", "house", "birch", "ship", "tree"], seed: 60 },
    // The near band along the foot of the view (order 81, `alive/band.ts`): rocks and kelp at the shore, posts of the jetty, the beach's grass.
    band: { kinds: ["rock", "kelp", "post", "grass"], seed: 31 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the peninsula's trees, a mast at the shore, birches and a fence.
    between: { kinds: ["trunk", "mast", "birch", "fence", "trunk"], seed: 81, gap: 80, near: { kinds: ["post", "trunk"] } },
    // Order 86 (`alive/air.ts`): gulls over the fjord, a ship's funnel smoking, salt spray.
    air: { far: ["gulls"], mid: ["smoke"], back: "spray", near: "spray", seed: 31, wind: 0.3 },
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
    edge: ["#f8f1dc", "#211f22"],
    ground: groundAt,
    sky: (v, top) => skyBand(v, { ...UPRIGHT_SKY, looks: LOOKS }, top),
    under: (_v, m) => underBand(m, UNDER),
    tile(t, c, r, x, y, map) {
      if (t === "B") {
        rowboat(x, y);
        return true;
      }
      if (t === "H" && c * TILE >= OSEBERG_X0 && c * TILE < OSEBERG_X1 && y === OSEBERG_TOP) gunwale(x, y);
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
      else if (i === 1) balsaRaft(at, bareRaft(at) ? "hull" : "all");
      else reedBoat(at);
    },
    timed: (i, v) => drawOar(OARS[i], v.t, M.oakLight, false),
    dressed: (his) => hisBygdoy(his, { floor: FLOOR, raft: (t) => carrierAt(RAFT, t), rig: (at) => balsaRaft(at, "rig") }),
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
