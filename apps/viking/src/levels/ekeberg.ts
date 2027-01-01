import { hisEkeberg } from "./ekebergHis";
import { box, column, layerWorldX, lit } from "@larshansen/pixelkit/backdrop";
import { carrierShown, pathPeriod, pathSteps, stopAt, type CarrierDef, type Path } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import { byLegs } from "@larshansen/pixelkit/legs";
import { R, ctx, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { FACADE, GLASS, INK, LAMP, METAL, PAINT, PALETTE, PLANTS, ROOF, STONE, TRAM, WHITE } from "@larshansen/pixelkit/palette";
import * as HILL from "@larshansen/pixelkit/swatches/hill";
import { pulseAge, pulsePhase } from "@larshansen/pixelkit/timed";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import type { Zone } from "@larshansen/pixelkit/zone";
import type { EnemyDef } from "../game/enemies";
import { tbaneDoor } from "../render/furniture";
import { drawLook, drawLookShot } from "../render/looks";
import { footAt, type Come } from "../alive/comes";
import { FOE_INK, drawFoe, foeFrame, mark, seeing, type Looks } from "../alive/foes";
import { part, type Poses, type Upper } from "../alive/notice";
import { frame } from "../alive/frames";
import { bank, byWindow, cast, cover, falling, foot, glow, lamps, lay, onlyWater, pane, paneLeft, pools, rgba, road, sheet, stepsOf, thrown, tops, wash, waters, wave, windows } from "../alive/falling";
import { mapBuilder } from "./build";
import { inTheGround, skyBand, underBand } from "../alive/upright";
import type { LevelDef, Once, View } from "./types";
import { spedX } from "../alive/depth";
import { hash, tile as textured, type Grain } from "../alive/ground";
import { dot, lamp, painted, pool, prop, railing as rail, sculpt, silhouette, tone, tramSide, type Grid, type Stuff } from "../alive/props";
import { woodenHouse } from "../alive/building";
import { drawFar, farPiece, type Brush } from "../alive/far";
import { BLACKBIRD, answers, drawAnswers, flock, plant, tufts } from "../alive/answers";
import { quiet, rampOf } from "../alive/ramp";
import { crown as clumps } from "../alive/crown";
import { LEAVES } from "../alive/craft";
import { stamp } from "@larshansen/pixelkit/kept";
import { quality } from "../view";

/** Whether world x0..x1 is on the screen (as the kit's `seen`; kept here so this level's file takes no new import, order 51). */
const seen = (x0: number, x1: number) => x1 > view.camX && x0 < view.camX + view.w;

// Level 9, rune E: Ekeberg. Always evening, under the banded sky of The Scream, which Munch set on
// this hillside. Up from Gamlebyen on the tram's roof as it climbs its trestle to the top of the
// cliff; through the sculpture park, where the sculptures are the ledges and the wind comes in gusts
// (leaves stream through first, for a second, then it pushes); across the old quarry on the backs of
// three sheep, the only way over; up the bank to the viewpoint. From the railing the city lies below,
// and every place he has cleared shows a light in it. Rune E at the end of the railing.
// New: gusts on a beat (zones that warn and then push), and sheep that stand on their knolls.
//
//   #  grass and soil   K  rock   A  the stone gate   D  the viewpoint's deck   u  a sculpture's top
//   =  a stone plinth   v  the tram's cutting (a fall)   ~  water   e  a sheep   b  a bench
//   $  skilling   &  brown cheese   t  T-banen
//
// Sections: Gamlebyen and the tram (teach: the tram's roof up the trestle, and a gust over flat
// ground, where nothing can go wrong); the sculpture park (practise: sculptures as ledges, gusts over
// small drops and a pond); the quarry (twist: the sheep, bounce to bounce, steering through a gust);
// the bank and the viewpoint (set piece: the city lit below, the rune at the end of the railing).

const COLS = 256;
const ROWS = 24;
/** The street in Gamlebyen, the cliff top and the park, the quarry's far rim, the viewpoint's terrace. */
export const G0 = 20;
export const G1 = 12;
export const QR = 13;
export const T = 8;
const b = mapBuilder(COLS, ROWS);

// --- Gamlebyen, the trestle, the cliff top --------------------------------------------------------------
b.ground(0, 44, G0);
// The cliff, and at its top the slot where the tram goes down into the hill after its stop.
b.ground(45, 48, G1 + 2, "K");
b.fill(45, 48, G1, G1 + 1, "v");
// A stone gate, the first sculpture, over the path at the top: he walks under its lintel.
b.fill(51, 52, 9, 10, "A");

// --- The sculpture park -----------------------------------------------------------------------------------
b.ground(49, 141, G1);
b.fill(75, 79, G1, G1 + 1, ".");
b.fill(89, 90, G1, G1 + 1, "~");
b.fill(98, 103, G1, G1 + 1, ".");
b.fill(115, 118, G1, G1 + 1, ".");
// The sculptures' tops: a head, a ring, a block, a reclining figure, a tall one, two heads.
b.run(81, 82, 10, "u");
b.run(85, 87, 8, "u");
b.run(92, 94, 10, "u");
b.run(105, 109, 10, "u");
b.run(112, 112, 8, "u");
b.run(121, 122, 10, "u");

// --- The quarry -------------------------------------------------------------------------------------------
b.fill(142, 157, 18, 19, "~");
b.ground(142, 157, 20, "K");
/**
 * The knolls the three sheep stand on, in the quarry's pond: each a rock three tiles wide, so a
 * bounce that misses a sheep's back lands on the rock beside it, to try again from, not in the water.
 */
export const KNOLLS = [145, 150, 155];
for (const c of KNOLLS) b.fill(c - 1, c + 1, 18, ROWS - 1, "K");

// --- The bank, and the viewpoint ---------------------------------------------------------------------------
b.ground(158, 164, QR);
b.ground(165, 170, 12);
b.ground(171, 176, 11);
b.ground(177, 179, 13);
b.ground(180, 191, 11);
// Two sculptures up the bank's face, three tiles of it.
b.run(186, 187, 9, "u");
b.run(190, 191, 7, "u");
b.ground(192, 215, T);
b.fill(192, 215, T + 1, ROWS - 1, "K");
// The deck out over the cliff: one slab thick, the city below it.
b.run(216, COLS - 1, T, "D");
// A plinth with a bench on it, up from the deck; the stone post at the end of the railing.
b.run(219, 221, T - 2, "=");
b.fill(251, 251, T - 2, T - 1, "K");

// Marks: the start, the doors, signs, flags, benches, sheep, the rune, the bracteate, the cheese.
b.put(2, G0 - 1, "t").put(4, G0 - 1, "S").put(7, G0 - 1, "i");
b.put(54, G1 - 1, "f").put(57, G1 - 1, "i").put(71, G1 - 1, "f").put(123, G1 - 1, "f").put(84, G1 - 1, "i").put(127, G1 - 1, "b").put(133, G1 - 1, "f");
for (const c of KNOLLS) b.put(c, 17, "e");
b.put(161, QR - 1, "f").put(202, T - 1, "f").put(220, T - 3, "b").put(212, T - 1, "i");
b.put(251, T - 3, "r").put(86, 3, "o").put(112, 5, "&");

// Skilling: along the street, the tram's roof up the trestle, over the cutting, in the gusts, over the
// hollows and the pond and up the sculptures, round the bench, over the quarry with the sheep, up the
// bank, along the deck.
const COINS: [number, number][] = [
  [9, 19], [10, 19], [11, 19],
  [20, 17], [24, 16], [28, 15], [32, 14], [36, 13], [40, 12],
  [26, 19], [30, 19], [34, 19], [38, 19],
  [50, 11], [53, 11], [55, 11],
  [60, 11], [62, 11], [64, 11], [66, 11],
  [76, 13], [77, 13], [78, 13],
  [81, 9], [82, 9], [85, 7], [87, 7],
  [89, 10], [90, 10],
  [92, 9], [99, 13], [101, 13], [103, 13],
  [106, 9], [108, 9], [112, 7],
  [116, 13], [117, 13], [121, 9], [122, 9],
  [140, 9], [145, 12], [147, 11], [150, 12], [152, 11], [155, 12], [157, 11],
  [168, 11], [174, 10], [178, 12], [186, 8], [190, 6],
  [196, 7], [199, 7], [208, 7], [226, 7], [230, 7], [238, 7], [242, 7], [246, 7]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

// --- The tram ---------------------------------------------------------------------------------------------
/** The tram's roof in the street and at the top of the cliff: a jump up from either. */
export const ROOF0 = G0 * TILE - 26;
export const ROOF1 = G1 * TILE - 26;
const TRAM_W = 4 * TILE;
/** (Order 100.) The tram's speed from its street stop to the top of the trestle. */
const TRESTLE_SPEED = 4;
/** Along the street to its stop, up the trestle, standing at the top over its slot, and down into the hill. */
const TRAM_LINE: Path = {
  kind: "path",
  points: [
    { x: -5 * TILE, y: ROOF0 },
    { x: 13 * TILE, y: ROOF0 },
    { x: 18 * TILE, y: ROOF0 },
    { x: 44 * TILE, y: ROOF1 },
    { x: 45 * TILE, y: ROOF1 },
    { x: 45 * TILE, y: ROOF1 + 96 }
  ],
  w: TRAM_W,
  speed: 1.5,
  // (Order 100.) Away from the street stop and up the trestle at speed: a ride of two seconds, not a wait of eight.
  own: byLegs([undefined, TRESTLE_SPEED, TRESTLE_SPEED]),
  wait: 0,
  stops: [
    { at: 1, steps: 150 },
    { at: 4, steps: 90 }
  ]
};
/** Three trams on the line, evenly spaced: never much more than three seconds to wait. */
const TRAMS_N = 3;
/** (Order 101.) The line as it was before order 100 quickened it: every leg at the tram's speed, its round a whole number of thirds. */
const SLOW: Path = { ...TRAM_LINE, own: undefined };
SLOW.wait = TRAMS_N - (pathPeriod(SLOW) % TRAMS_N);
/**
 * (Order 101.) The round kept as it was, by a longer time away in the hill, so every tram stands in the street when it did and comes to
 * the top sooner by the same steps; what he meets after the top (the gusts, the enemies past the trestle) is given that phase.
 */
TRAM_LINE.wait = pathPeriod(SLOW) - pathSteps(TRAM_LINE);
export const TRESTLE_SOONER = stopAt(SLOW, 1).from - stopAt(TRAM_LINE, 1).from;
export const TRAMS: Path[] = Array.from({ length: TRAMS_N }, (_, i) => ({ ...TRAM_LINE, offset: (i * pathPeriod(TRAM_LINE)) / TRAMS_N }));
const CARRIERS: CarrierDef[] = TRAMS;

// --- The gusts -------------------------------------------------------------------------------------------
/** A gust's beat: three seconds still, a second of leaves, a second and a half of wind. */
const BEAT = { rest: 180, warn: 60, live: 90 };
/** Over flat ground first, then the pond, a hollow, the quarry, the top of the bank, the end of the deck. All blow back towards the city's side, against him. */
export const GUSTS: Zone[] = [
  { x: 58 * TILE, y: 4 * TILE, w: 10 * TILE, h: (G1 - 4) * TILE, push: { x: -0.45, y: 0 }, beat: { ...BEAT } },
  { x: 88 * TILE, y: 3 * TILE, w: 4 * TILE, h: (G1 + 2 - 3) * TILE, push: { x: -0.35, y: 0 }, beat: { ...BEAT, offset: 70 } },
  { x: 97 * TILE, y: 3 * TILE, w: 8 * TILE, h: (G1 + 2 - 3) * TILE, push: { x: -0.35, y: 0 }, beat: { ...BEAT, offset: 150 } },
  { x: 142 * TILE, y: 4 * TILE, w: 16 * TILE, h: 14 * TILE, push: { x: -0.3, y: 0 }, beat: { rest: 260, warn: 60, live: 90 } },
  { x: 192 * TILE, y: 0, w: 9 * TILE, h: T * TILE, push: { x: -0.4, y: 0 }, beat: { ...BEAT, offset: 40 } },
  { x: 234 * TILE, y: 0, w: 12 * TILE, h: T * TILE, push: { x: -0.4, y: 0 }, beat: { ...BEAT, offset: 120 } }
];
// (Order 101.) Every gust is past the top of the trestle: each blows in the phase he met it in before the tram was quickened.
for (const g of GUSTS) g.beat!.offset = (g.beat!.offset ?? 0) + TRESTLE_SOONER;

/**
 * The first time he comes to the last flag (order 153, ADR 0143; the scene itself is `raven/once.ts`): where on the deck it is, and the wind on it,
 * which stops for good that one time. Until something stops it, and in every tool and test that does not, the level is what it always was.
 */
const DECK_WIND = { gust: GUSTS[5], push: GUSTS[5].push.x };
let stopped: number | null = null;
export const ONCE: Once = {
  flag: 5,
  after: 160,
  bare: 203 * TILE,
  floor: T * TILE,
  rail: { y: T * TILE - 14, x0: 217 * TILE, x1: 233 * TILE },
  chair: 244 * TILE + 8,
  second: 246 * TILE + 8,
  opens: 242 * TILE,
  stands: 243 * TILE + 2,
  feather: 247 * TILE + 1,
  poster: 241 * TILE + 8,
  get still() {
    return stopped;
  },
  stop(at) {
    stopped = at;
    DECK_WIND.gust.push.x = at === null ? DECK_WIND.push : 0;
  }
};
/** Then the lights of the places he has been are out, and come on one by one as he takes the rune: in the order he was there, this many steps apart. */
const LIT_BY = 15;
const been = (v: View) => v.cleared.filter((id) => PLACES.some((p) => p.id === id));
const litNow = (id: string, v: View) => stopped === null || (v.flourish !== null && v.flourish >= 12 + been(v).indexOf(id) * LIT_BY);

/**
 * A magpie alone in the street first; wasps under the trestle; nothing in the first gust, where the
 * wind is the lesson; squirrels on the sculptures throwing cones, crows over the pond and the deck, a
 * magpie in the last hollow, hedgehogs before the quarry and on the bank, magpies on the bank and the deck.
 */
/**
 * (Order 101.) The steps sooner he comes over each wasp under the trestle on the quicker tram, on the perfect route: each is given them,
 * so it is where it was when he comes over it (he is over it for less time).
 */
const UNDER_SOONER = [76, 140];
export const ENEMIES: EnemyDef[] = [
  { kind: "walker", look: "magpie", c: 10, r: G0 - 1, range: 2 },
  { kind: "flyer", look: "wasp", c: 28, r: G0 - 3, range: 3, rise: 6, period: 150, phase: UNDER_SOONER[0] },
  { kind: "flyer", look: "wasp", c: 38, r: G0 - 4, range: 2, rise: 8, period: 140, offset: 40, phase: UNDER_SOONER[1] },
  { kind: "spiky", look: "hedgehog", c: 137, r: G1 - 1, range: 0, speed: 0, phase: TRESTLE_SOONER },
  { kind: "thrower", look: "squirrel", c: 97, r: G1 - 1, period: 200, phase: TRESTLE_SOONER },
  { kind: "flyer", look: "crow", c: 100, r: 9, range: 3, rise: 8, period: 170, phase: TRESTLE_SOONER },
  { kind: "walker", look: "magpie", c: 116, r: G1 + 1, range: 1, small: true, phase: TRESTLE_SOONER },
  { kind: "thrower", look: "squirrel", c: 107, r: 9, period: 210, offset: 80, phase: TRESTLE_SOONER },
  { kind: "walker", look: "magpie", c: 168, r: 11, range: 2, phase: TRESTLE_SOONER },
  { kind: "spiky", look: "hedgehog", c: 178, r: 12, range: 0, speed: 0, phase: TRESTLE_SOONER },
  { kind: "flyer", look: "crow", c: 196, r: 4, range: 2, rise: 6, period: 160, phase: TRESTLE_SOONER },
  { kind: "walker", look: "magpie", c: 230, r: T - 1, range: 3, phase: TRESTLE_SOONER },
  { kind: "flyer", look: "crow", c: 243, r: 5, range: 2, rise: 6, period: 180, offset: 60, phase: TRESTLE_SOONER }
];

export const EKEBERG_RULES = { COLS, ROWS, CARRIERS };

// --- Art -----------------------------------------------------------------------------------------------------
const P = PALETTE;
const at = (c: number, r: number) => (r >= 0 && r < ROWS && c >= 0 && c < COLS ? MAP[r][c] : ".");
function surfaceRow(c: number) {
  for (let r = 0; r < ROWS; r++) if ("#KDA".includes(at(c, r))) return r;
  return ROWS;
}
/** Where the panorama is centred: the middle of the deck, so the city is laid out under him at the railing. */
const VIEW_X = 234 * TILE;
/** The camera's top while he stands on the deck, about: the far layers are placed for it, and move a little less than the world up and down. */
const CAM_DECK = T * TILE - 112;
const fy = (screenY: number) => screenY + view.camY - (view.camY - CAM_DECK) * 0.12 - nearer()[1];
/** A layer's x for something `dx` from the panorama's centre, rigid in that layer. */
const pan = (dx: number, f: number) => layerX(VIEW_X, f) + dx + nearer()[0];
/** The one time the wind has stopped (order 153) the town lies higher over the deck, and upright further in: else most of its lights come on where nobody sees them, outside the picture, or on its side under the deck. It is moved while the page is up. */
const nearer = (): readonly [number, number] => (stopped === null ? [0, 0] : view.h > view.w ? [46, 24] : [0, 32]);

/**
 * The Scream's sky: five bands of colour waving over the hill, darker blue above them. Order 114 (#150, #146): they were five thin
 * lines four pixels high with the evening wide between them; now each is a broad ribbon flowing as Munch's do, its crest lit toward
 * the band below's paler tone and its trough shaded toward the evening's violet, a thin seam of the evening between one and the next.
 * Upright (a view taller than wide), three more ribbons rise into the tall sky over them, fading into the evening as they go up.
 * Drawn in columns four pixels wide (they were two): no more rectangles a frame than before for the five.
 */
const SCREAM_DUSK = "#5a4868";
const SCREAM_CREST = HILL.bands.map((b, k) => mix(b, HILL.bands[3], k === 3 ? 0.25 : 0.35));
const SCREAM_TROUGH = HILL.bands.map((b) => mix(b, SCREAM_DUSK, 0.3));
const SCREAM_HIGH = [0.45, 0.6, 0.72].map((f, k) => [mix(HILL.bands[k % 2], SCREAM_DUSK, f), mix(SCREAM_CREST[k % 2], SCREAM_DUSK, f), mix(SCREAM_TROUGH[k % 2], SCREAM_DUSK, f)] as const);
function screamSky(t: number) {
  const tt = view.reduced ? 0 : t;
  const g = ctx();
  const ribbon = (k: number, base: number, body: string, crest: string, trough: string) => {
    for (let x = 0; x < view.w; x += 4) {
      const wx = layerWorldX(x + 2, 0.12);
      const y = Math.round(fy(base) + Math.sin(wx * 0.006 + k * 1.3 + tt * 0.004) * 6 + Math.sin(wx * 0.017 + k) * 2) - view.camY;
      g.fillStyle = crest;
      g.fillRect(x, y, 4, 1);
      g.fillStyle = body;
      g.fillRect(x, y + 1, 4, 7);
      g.fillStyle = trough;
      g.fillRect(x, y + 8, 4, 2);
    }
  };
  if (view.h > view.w) for (let j = 2; j >= 0; j--) ribbon(-1 - j, 28 - (j + 1) * 12, ...SCREAM_HIGH[j]);
  for (let k = 0; k < 5; k++) ribbon(k, 28 + k * 12, HILL.bands[k], SCREAM_CREST[k], SCREAM_TROUGH[k]);
}

/** The places of the line, as seen from the viewpoint: where each lies in the panorama (screen x from its centre, and y with him on the deck). */
const PLACES: { id: string; dx: number; y: number }[] = [
  { id: "nordmarka", dx: -150, y: 86 },
  { id: "holmenkollen", dx: -112, y: 80 },
  { id: "slottet", dx: -78, y: 118 },
  { id: "radhuset", dx: -50, y: 116 },
  { id: "akershus", dx: -24, y: 146 },
  { id: "stortinget", dx: -2, y: 126 },
  { id: "langkaia", dx: 28, y: 154 },
  { id: "akerselva", dx: 62, y: 112 },
  { id: "nabolaget", dx: 112, y: 120 }
];

/**
 * The city below, from Ekeberg, the level's picture: the far ridge with the ski jump on it, the roofs
 * going down to the fjord in rows, a landmark for each place on the line, and in every place he has
 * cleared a light: a bright lamp with a glow round it, brighter than any window.
 */
function city(v: View) {
  const f = 0.12;
  const L = (dx: number) => pan(dx, f);
  // The far ridge: Holmenkollen and Nordmarka, their forest dark, spruce tips along it.
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, f);
    const h = 16 + 8 * Math.sin(wx * 0.0021 + 1.2) + 3 * Math.sin(wx * 0.009);
    column(x, fy(98) - h, fy(150), HILL.ridge);
    if (((Math.floor(wx / 2) * 7) % 5) === 0) column(x, fy(98) - h - 2, fy(98) - h, HILL.ridge);
  }
  // The ski jump on the ridge, a white line down its side.
  for (let k = 0; k < 14; k++) box(L(-112) - 7 + k, fy(77) + Math.round(k * 0.6), 1, 2, mix(WHITE, HILL.ridge, 0.35));
  // The roofs, in three rows going down to the water, the furthest palest; gables, a red or green roof now and then, windows lit.
  for (let row = 0; row < 4; row++) {
    const base = fy(112 + row * 11);
    const wall = row === 0 ? HILL.cityFar : row === 1 ? mix(HILL.cityFar, HILL.cityLight, 0.5) : row === 2 ? HILL.cityLight : HILL.city;
    for (let x = -((row * 5) % 9); x < view.w; ) {
      const wx = layerWorldX(x, f);
      const n = Math.floor(wx / 9 + row * 3);
      const w = 6 + (n % 4);
      const h = 4 + ((n * 7) % 6) + (n % 11 === 0 ? 8 : 0);
      const roof = n % 5 === 0 ? HILL.roofRed : n % 7 === 0 ? HILL.roofTeal : mix(wall, INK, 0.25);
      box(x, base - h, w, h + 14, wall);
      for (let k = 0; k < 3; k++) box(x + k, base - h - 3 + k, w - k * 2, 1, roof);
      if (n % 3 !== 1) lit(x + 2, base - h + 2 + (n % 3), 1, 1);
      if (n % 4 === 0 && w > 7) lit(x + w - 3, base - h + 3, 1, 1);
      if (h > 9) lit(x + 2, base - h + 6, 1, 1);
      x += w + 1;
    }
  }
  // The fjord down to the bottom, deeper blue further out, its glints, and Hovedøya.
  box(0, fy(156), view.w, view.h + 200, HILL.fjord);
  const deep = mix(HILL.fjord, INK, 0.2);
  for (let x = 0; x < view.w; x++) box(x, fy(178) + Math.round(2 * Math.sin(layerWorldX(x, f) * 0.05)), 1, view.h + 200, deep);
  // Its glints drift as the boat goes, and stand with it under reduced motion (order 31: they drifted on before).
  for (let i = 0; i < 28; i++) box(((i * 53 + (view.reduced ? 0 : Math.floor(v.t / 30))) % (view.w + 20)) - 10, fy(160 + (i % 7) * 5), 4 + (i % 3), 1, HILL.fjordLight);
  for (let k = -16; k <= 16; k++) box(L(150) + k, fy(170) - Math.round(4 * (1 - (k / 16) ** 2)), 1, 5, mix(HILL.oak, HILL.fjord, 0.4));
  // The boat out to Nesodden with its wake, a sailing boat, and the red buoy off the quay.
  const ferry = L(-70) + (view.reduced ? 0 : Math.floor(v.t / 40) % 60);
  box(ferry, fy(184) - 3, 9, 3, WHITE);
  box(ferry + 2, fy(184) - 5, 4, 2, mix(WHITE, HILL.city, 0.3));
  lit(ferry + 3, fy(184) - 2, 4, 1);
  for (let k = 1; k < 10; k++) box(ferry - k * 2, fy(184) - 1 + (k % 2), 2, 1, mix(HILL.fjordLight, HILL.fjord, k / 10));
  box(L(96), fy(192) - 1, 6, 2, mix(WHITE, HILL.fjord, 0.2));
  for (let k = 0; k < 6; k++) box(L(98), fy(192) - 2 - k, Math.max(1, 3 - Math.floor(k / 2)), 1, mix(WHITE, HILL.fjord, 0.1));
  box(L(46), fy(166) - 2, 2, 2, PALETTE.sail);
  box(L(46), fy(166) - 3, 2, 1, mix(PALETTE.sail, WHITE, 0.4));
  // On an upright phone the fjord runs far down the tall screen under the viewpoint, where it was one plain blue (order 46): further
  // out two islands, a ferry going out with its long wake held still on the water, and the far shore's wooded ridge at the water.
  if (view.h > view.w) fjordOut(L);
  // The places: the palace on its rise, Rådhuset's two towers, the fortress on the water, Stortinget, the Opera's white wedge, the river's valley, Vålerenga's church.
  box(L(-84), fy(112), 13, 6, mix(PALETTE.sand, HILL.city, 0.55));
  box(L(-53), fy(100), 4, 18, mix(PALETTE.sailStripe, HILL.city, 0.55));
  box(L(-46), fy(98), 4, 20, mix(PALETTE.sailStripe, HILL.city, 0.55));
  box(L(-30), fy(146), 14, 8, mix(STONE.base, HILL.city, 0.5));
  box(L(-26), fy(140), 2, 6, mix(METAL.copper, HILL.city, 0.4));
  box(L(-7), fy(118), 11, 8, mix(PALETTE.sand, HILL.city, 0.55));
  for (let k = 0; k < 14; k++) box(L(22) + k, fy(156) - Math.floor(k / 2), 1, Math.floor(k / 2) + 1, mix(WHITE, HILL.fjord, 0.25));
  for (let y = 0; y < 44; y++) box(L(62) + Math.round(Math.sin(y * 0.3) * 2), fy(112) + y, 2, 1, mix(HILL.fjordLight, HILL.city, 0.3));
  box(L(110), fy(108), 3, 12, HILL.cityLight);
  box(L(106), fy(114), 11, 6, HILL.cityLight);
  // The lights of the places he has cleared.
  for (const p of PLACES) {
    if (!v.cleared.includes(p.id) || !litNow(p.id, v)) continue;
    const x = L(p.dx);
    const y = fy(p.y);
    box(x - 4, y - 1, 9, 3, "rgba(255, 211, 107, 0.3)");
    box(x - 1, y - 4, 3, 9, "rgba(255, 211, 107, 0.3)");
    box(x - 2, y - 2, 5, 5, "rgba(255, 211, 107, 0.45)");
    lit(x - 1, y - 1, 3, 3);
    box(x - 1, y - 1, 3, 3, LAMP);
  }
}

/** The fjord further out (order 46), drawn only where the screen is taller than wide: what a wide screen never reaches. Still, one copy each. */
function fjordOut(L: (dx: number) => number) {
  drawFar(SHORE, L(-170), fy(205));
  drawFar(ISLAND, L(8), fy(226));
  drawFar(HOLM, L(-112), fy(246));
  drawFar(GLINTS, L(-190), fy(384));
  drawFar(WAKE, L(-60), fy(314));
  drawFar(SKERRY, L(78), fy(340));
}
/** Woods seen from above the fjord: dark crowns, their lit tops, a gap now and then (`up` rows from the foot, `top` the highest). */
const crown = (x: number, up: number, top: number) => {
  const k = (x * 7 + up * 13) % 11;
  if (up === top) return k < 6 ? mix(HILL.oakLight, HILL.fjord, 0.3) : k < 9 ? mix(HILL.oak, HILL.fjord, 0.3) : null;
  return k < 2 ? mix(HILL.oakLight, HILL.fjord, 0.35) : k < 8 ? mix(HILL.oak, HILL.fjord, 0.35) : mix(HILL.oakDark, HILL.fjord, 0.3);
};
/** The rocks at the water line: pale granite lit on top, in the fjord's shade at the water. */
const ROCK_LIT = mix(HILL.graniteLight, HILL.fjord, 0.3);
const ROCK_FACE = mix(HILL.granite, HILL.fjord, 0.4);
const ROCK_FOOT = mix(HILL.graniteDark, HILL.fjord, 0.5);
/** A wooded back on rocks, `w` wide, rising `rise` a pixel from its ends to at most `most` rows of woods. */
function wooded(b: Brush, w: number, rise: number, most: number, shift = 0) {
  for (let x = 0; x < w; x++) {
    const e = Math.min(x, w - 1 - x);
    const top = Math.round(Math.min(most, e * rise) + (e > 12 ? Math.sin((x + shift) * 0.35) : 0));
    if (top < 1) continue;
    b.dot(x, 1, ROCK_FOOT);
    b.dot(x, 2, e < 5 || (x + shift) % 9 === 3 ? ROCK_LIT : ROCK_FACE);
    for (let up = 3; up <= top + 2; up++) {
      const c = crown(x + shift, up, top + 2);
      if (c) b.dot(x, up, c);
    }
  }
}
/** A house by the water: a pale wall lit on its left, a dark roof, a window that may come on after dusk. */
function house(b: Brush, x: number, up: number, wall: string) {
  b.block(x, 5, up, up + 2, mix(wall, HILL.fjord, 0.2));
  b.fill(x - 1, 7, up + 3, up + 3, mix(HILL.roofTeal, INK, 0.25));
  b.pane(x + 2, 1, up + 1, up + 1, GLASS.farWindow);
}
/** An island further out than Hovedøya, nearer the viewpoint: a low wooded back on rocks. */
const ISLAND = farPiece("ekeberg island", 64, 11, (b) => wooded(b, 64, 0.5, 8));
/** A holm with a row of summer cabins on its rocks. */
const HOLM = farPiece("ekeberg holm", 46, 9, (b) => {
  wooded(b, 46, 0.6, 5, 5);
  for (const [x, wall] of [[9, PAINT.farWhite], [16, PAINT.mint], [23, PAINT.farWhite], [30, PAINT.farGreen]] as const) house(b, x, 3, wall);
});
/** The far shore across the fjord: a long wooded point coming in from the west, rocks at its water, houses by it, a jetty. */
const SHORE = farPiece("ekeberg shore", 176, 12, (b) => {
  for (let x = 0; x < 176; x++) {
    const top = Math.round(Math.min(9, Math.max(0, (176 - x) * 0.09)) + Math.sin(x * 0.2) * 0.6);
    if (top < 1) continue;
    b.dot(x, 1, ROCK_FOOT);
    b.dot(x, 2, x % 7 === 2 ? ROCK_LIT : ROCK_FACE);
    for (let up = 3; up <= top + 2; up++) {
      const c = crown(x, up, top + 2);
      if (c) b.dot(x, up, c);
    }
  }
  for (const [x, wall] of [[40, PAINT.farWhite], [52, PAINT.mint], [118, PAINT.farWhite]] as const) house(b, x, 3, wall);
  b.fill(58, 10, 1, 1, mix(HILL.trestle, HILL.fjord, 0.3));
});
/** A ferry going out to sea, its wake held still on the water behind it: two arms spreading toward the viewpoint and a trail between. */
const WAKE = farPiece("ekeberg wake", 132, 58, (b) => {
  const foam = (k: number) => mix(HILL.fjordLight, HILL.fjord, Math.min(0.7, 0.15 + k / 140));
  for (let k = 0; k < 118; k++) {
    const x = 13 + k;
    b.dot(x, 51 - Math.round(k * 0.1), foam(k));
    if (k % 7 !== 3) b.dot(x, 51 - Math.round(k * 0.42) - 1, foam(k + 8));
    if (k < 76 && k % 3 !== 1) b.dot(x, 51 - Math.round(k * 0.25), foam(k + 20));
  }
  // The ferry: its hull white over a dark water line, a row of windows, the bridge, a dark funnel.
  b.fill(0, 14, 50, 50, mix(HILL.trestle, INK, 0.35));
  b.block(0, 14, 51, 53, mix(WHITE, HILL.fjord, 0.12));
  for (let x = 2; x < 12; x += 2) b.pane(x, 1, 52, 52, GLASS.farWindow);
  b.fill(3, 8, 54, 55, mix(HILL.restaurantShade, HILL.fjord, 0.15));
  b.fill(6, 2, 56, 57, mix(HILL.trestle, INK, 0.3));
});
/** A bare skerry nearer in, with a sea mark on it: a white post, its top dark. */
const SKERRY = farPiece("ekeberg skerry", 30, 10, (b) => {
  for (let x = 0; x < 30; x++) {
    const e = Math.min(x, 29 - x);
    const top = Math.min(3, Math.round(e * 0.4));
    if (top < 1) continue;
    b.fill(x, 1, 1, 1, ROCK_FOOT);
    b.fill(x, 1, 2, top + 1, x < 12 ? ROCK_LIT : ROCK_FACE);
  }
  b.fill(14, 2, 5, 8, mix(WHITE, HILL.fjord, 0.15));
  b.fill(14, 2, 9, 10, mix(HILL.trestle, INK, 0.3));
});
/** The light on the nearer water, held still: short streaks, longer and further apart the nearer. */
const GLINTS = farPiece("ekeberg glints", 380, 120, (b) => {
  for (let up = 2; up <= 120; up += 5 + ((up * 7) % 4)) {
    for (let x = (up * 37) % 23; x < 380; x += 26 + ((x * 13 + up) % 31)) {
      const len = 2 + Math.round((120 - up) / 30) + (x % 3);
      b.fill(x, len, up, up, mix(HILL.fjordLight, HILL.fjord, 0.45 + (up % 3) * 0.1));
    }
  }
});

/**
 * The hillside's oaks behind the path, in the evening: a wooded slope that follows the ground a little
 * above it, smoothly, and dark crowns on it. Not past the bank: there the view opens over the city.
 */
function midOaks() {
  const top: number[] = [];
  for (let x = 0; x < view.w; x++) {
    const c = Math.floor((view.camX + x) / TILE);
    let sum = 0;
    for (let k = -8; k <= 8; k++) sum += Math.min(G0, surfaceRow(Math.max(0, Math.min(COLS - 1, c + k))));
    top.push(c >= 200 ? Infinity : (sum / 17) * TILE - 34 + Math.round(4 * Math.sin(layerWorldX(x, 0.2) * 0.02)));
  }
  for (let x = 0; x < view.w; x++) if (top[x] < Infinity) column(x, top[x], view.camY + view.h, mix(HILL.oakDark, HILL.ridge, 0.35));
  // Order 105 (#303 item 3, ADR 0087): the woods, not a row of beads. Each crown is clumps of leaves lit on their upper left round a
  // darker core (`alive/crown.ts`), in the far trees' softer contrast (a five-tone ramp a third of the way to the evening's ridge), drawn
  // once and copied; a farther row between them, a little higher and hazier, closes the gaps into a wood (dropped on the quality ladder's
  // first rung down, with the air: ADR 0072). Until order 105 each crown was an ellipse of rows in two tones, every frame.
  for (const back of quality.rung >= 4 ? [true, false] : [false])
    for (let i = 0; i < 90; i++) {
      const wx = back ? i * 61 + 30 + ((i * 23) % 20) : i * 61 + ((i * 41) % 40);
      const x = layerX(wx, 0.2);
      if (x < -16 || x > view.w + 16) continue;
      const foot = top[Math.max(0, Math.min(view.w - 1, x))];
      if (foot === Infinity) continue;
      const r = back ? 6 + ((i * 5) % 4) : 7 + ((i * 7) % 5);
      const half = Math.floor(r * 1.25);
      const [w, h, k] = [half * 2, 2 * r + 1, i % 3];
      const ramp = back ? OAK_BACK : OAK;
      stamp(`ek-oak ${back ? "b" : "f"} ${r} ${k}`, x + 1 - half, foot - 2 * r + (back ? 0 : 4) - view.camY, w, h, () => {
        const g = clumps(w, h, r * 7 + k * 3 + (back ? 50 : 2), { clump: 0.8, open: 0.25 });
        for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) if (g[yy * w + xx] >= 0) R(xx, yy, 1, 1, ramp[g[yy * w + xx]]);
      });
    }
}
/** The hillside's oaks in the evening (order 105): five tones round the oak's green, softened toward the ridge as the far trees are. */
const OAK = rampOf(HILL.oak, 2, 2, 6, LEAVES).map((c) => mix(c, HILL.ridge, 0.3));
/** The farther row: hazier, a step darker. */
const OAK_BACK = rampOf(mix(HILL.oak, HILL.oakDark, 0.4), 2, 2, 5, LEAVES).map((c) => mix(c, HILL.ridge, 0.42));

/** The park's birches' leaves (order 88, ADR 0070): five tones that turn round the hill's grass. */
const PARK_BIRCH = rampOf(HILL.grass, 2, 2, 6, LEAVES);
/** Nearer: birches and lamp posts along the park's paths. */
const FEET = new Map<number, Come>();
function nearPark() {
  for (const far of [true, false]) for (let i = 0; i < 50; i++) {
    // Every other one a little farther, slower, and drawn first (order 23: more speeds, split from what the layer has).
    if ((i % 2 === 1) !== far) continue;
    const wx = i * 131 + ((i * 29) % 60);
    const x = spedX(far ? (wx * 0.4) / 0.3 : wx, far ? 0.3 : 0.4, 0.4);
    if (x < -16 || x > view.w + 16) continue;
    const c = Math.max(0, Math.min(COLS - 1, Math.floor((view.camX + x) / TILE)));
    if (c >= 200 || at(c, surfaceRow(c)) === "K") continue;
    const foot = footAt(FEET, i, surfaceRow(c) * TILE + 2);
    if (i % 3 === 0) {
      box(x, foot - 40, 1, 40, mix(METAL.lampPost, HILL.ridge, 0.2));
      box(x - 2, foot - 42, 5, 2, mix(METAL.lampPost, HILL.ridge, 0.2));
      lit(x - 1, foot - 40, 3, 2);
      continue;
    }
    box(x, foot - 34, 2, 34, mix(P.wool, HILL.ridge, 0.25));
    for (let y = foot - 30; y < foot; y += 6) box(x, y, 1, 1, mix(INK, HILL.ridge, 0.3));
    // Order 88 (ADR 0070): the birch's crown in clumps lit on their upper left (`alive/crown.ts`), drawn once and copied (it was a disc).
    stamp(`ek-birch ${i % 6}`, x - 6, foot - 52 - view.camY, 14, 17, () => {
      const leaf = PARK_BIRCH.map((c) => mix(c, HILL.ridge, 0.25));
      const g = clumps(14, 17, (i % 6) * 3 + 1, { clump: 0.8, open: 0.3 });
      for (let yy = 0; yy < 17; yy++) for (let xx = 0; xx < 14; xx++) if (g[yy * 14 + xx] >= 0) R(xx, yy, 1, 1, leaf[g[yy * 14 + xx]]);
    });
  }
}

/** Gamlebyen at the foot of the hill: old wooden houses and a brick one, the tram stop's shelter, the way down to the T-bane. */
/**
 * The old wooden houses at the hill's foot by the T-bane and the tram stop (order 67: each was a wall of one paint with a line every
 * four pixels, a white bar at each end, a gable of one red and two windows as white squares; Vaterland's at Akerselva were drawn the
 * same way until order 53). Now the props kit's old wooden house, as Vaterland's: boards with their joints and grain, white corner
 * boards and frieze, windows of six panes framed in white with sills, a gable of red tiles with white barge boards, a brick chimney, a
 * footing of stone; each a piece kept and copied while on the screen, on the same ground and under the same roofline as before. The
 * ochre house is Vaterland's paler ochre (the old paint is 2.2 from a coin's gold).
 */
const EK_TRIM: Stuff = { name: "white trim", ramp: [mix(PAINT.trim, INK, 0.3), mix(PAINT.trim, INK, 0.16), mix(PAINT.trim, INK, 0.06), PAINT.trim] };
const EK_GLASS: Stuff = { name: "house glass", ramp: [mix(GLASS.farWindow, INK, 0.3), GLASS.farWindow, mix(GLASS.farWindow, WHITE, 0.3)] };
// Order 88 (G36): the red tiles quietened behind the lane.
const EK_TILES: Stuff = { name: "red tiles", ramp: [mix(ROOF.red, INK, 0.35), mix(ROOF.red, INK, 0.15), ROOF.red, mix(ROOF.red, WHITE, 0.12)].map((c) => quiet(c, 0.25)) };
const EK_BRICK: Stuff = { name: "chimney brick", ramp: [mix(ROOF.red, INK, 0.45), mix(ROOF.red, STONE.dark, 0.45), mix(ROOF.red, STONE.dark, 0.25), mix(ROOF.red, WHITE, 0.1)] };
const EK_STONE: Stuff = { name: "footing stone", ramp: [mix(STONE.dark, INK, 0.25), STONE.dark, STONE.base, mix(STONE.light, WHITE, 0.2)] };
const EK_HOUSES: [number, number, number, string, string][] = [
  [0, 5, 46, mix(PAINT.ochre, FACADE.blocks[4], 0.55), mix(PAINT.ochreLine, FACADE.blocks[4], 0.45)],
  // Order 88 (G36): the red house at the start quietened behind the lane.
  [5.5, 4, 40, quiet(PAINT.red), quiet(PAINT.redLine)],
  [9.8, 4.5, 50, PAINT.mint, PAINT.mintLine]
];
function gamlebyen(v: View) {
  const g = G0 * TILE;
  EK_HOUSES.forEach(([c, w, h, wall, line], n) => {
    const x = c * TILE;
    const ww = w * TILE;
    if (!seen(x - 4, x + ww + 4)) return;
    const boards = painted(wall, line);
    prop("wooden house", [boards, EK_TRIM, EK_GLASS, EK_TILES, EK_BRICK, EK_STONE], `ekeberg ${n}`, ww + 6, h + 16 + 7, x - 3, g - h - 16 - 7, (gr) =>
      woodenHouse(gr, ww, h, boards, n + 10, { trim: EK_TRIM, glass: EK_GLASS, tiles: EK_TILES, brick: EK_BRICK, stone: EK_STONE }, 16)
    );
    // Their windows lit after dark, as Vaterland's.
    for (const wx of [x + 7, x + ww - 15]) {
      light(wx, g - h + 10, 3, 9);
      light(wx + 4, g - h + 10, 3, 9);
    }
  });
  tbaneDoor(v.doors.get("tbane"));
  // The tram stop: a glass shelter and its sign.
  const sx = 14 * TILE;
  R(sx, g - 30, 28, 2, METAL.lampPost);
  R(sx + 1, g - 28, 1, 28, METAL.lampPost);
  R(sx + 26, g - 28, 1, 28, METAL.lampPost);
  R(sx + 2, g - 26, 24, 18, mix(GLASS.pane, WHITE, 0.3));
  R(sx + 36, g - 40, 1, 40, METAL.lampPost);
  R(sx + 31, g - 44, 11, 6, TRAM.body);
  R(sx + 33, g - 42, 7, 2, WHITE);
}

/**
 * The trestle the tram climbs (order 53): a riveted plate girder from the street to the top of the cliff, its top flange lit under the
 * rail, its web with stiffeners and rows of rivets, its bottom flange in shade; on legs of steel lit down their left, braced in an X
 * between each two and tied, each on a footing of concrete in the street. One piece; the tram rides its rail as before.
 */
const TRESTLE_STEEL: Stuff = { name: "trestle steel", ramp: [mix(HILL.trestle, INK, 0.38), mix(HILL.trestle, INK, 0.18), HILL.trestle, mix(HILL.trestle, WHITE, 0.2)] };
const FOOTING: Stuff = { name: "trestle footing", ramp: [mix(HILL.graniteDark, INK, 0.25), HILL.graniteDark, HILL.granite, HILL.graniteLight] };
const TR = { x0: 18 * TILE + TRAM_W / 2, x1: 44 * TILE + TRAM_W / 2, y0: G0 * TILE + 2, y1: G1 * TILE + 2 };
const trestleY = (x: number) => Math.round(TR.y0 + ((x - TR.x0) / (TR.x1 - TR.x0)) * (TR.y1 - TR.y0));
function trestleFront(g: Grid) {
  const { x0, x1, y1 } = TR;
  const top = y1 - 2;
  const S = (i: number) => tone(TRESTLE_STEEL, i);
  const at = (x: number, y: number, c: string) => dot(g, x - x0, y - top, c);
  // The legs first: every 32 pixels from under the girder to the street, lit down their left, rivets on their flange; the X between
  // each two and a tie across; a footing of concrete under each.
  const legs: number[] = [];
  for (let x = x0 + 24; x < x1; x += 32) legs.push(x);
  for (let k = 0; k + 1 < legs.length; k++) {
    const a = legs[k] + 3;
    const b = legs[k + 1];
    const ya = trestleY(a) + 4;
    const yb = trestleY(b) + 4;
    const foot = G0 * TILE - 6;
    // The X: two braces from each leg's head to the other's foot, drawn a step at a time along their longer way.
    const line = (x1: number, y1: number, x2: number, y2: number) => {
      const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
      for (let i = 0; i <= n; i++) at(Math.round(x1 + ((x2 - x1) * i) / n), Math.round(y1 + ((y2 - y1) * i) / n), S(1));
    };
    line(a, ya, b - 1, foot);
    line(b - 1, yb, a, foot);
    for (let x = a; x < b; x++) {
      const u = (x - a) / (b - a);
      const tie = Math.round((ya + (yb - ya) * u + foot) / 2);
      at(x, tie, S(2));
      at(x, tie + 1, S(0));
    }
  }
  for (const x of legs) {
    for (let y = trestleY(x) + 3; y < G0 * TILE; y++) {
      at(x, y, S(3));
      at(x + 1, y, (y - trestleY(x)) % 9 === 4 ? S(3) : S(2));
      at(x + 2, y, S(0));
    }
    for (let j = 0; j < 4; j++) for (let i = -2; i < 5; i++) at(x + i, G0 * TILE - 4 + j, j === 0 ? tone(FOOTING, 3) : i === 4 ? tone(FOOTING, 0) : tone(FOOTING, 2));
  }
  // The girder along the slope: the rail on top, the top flange lit, the web with its stiffeners and rivets, the bottom flange.
  for (let x = x0; x <= x1; x++) {
    const y = trestleY(x);
    at(x, y - 2, METAL.rail);
    at(x, y - 1, S(3));
    at(x, y, (x - x0) % 8 === 0 ? S(3) : (x - x0) % 4 === 2 ? S(1) : S(2));
    at(x, y + 1, (x - x0) % 8 === 0 ? S(3) : (x - x0) % 4 === 2 ? S(1) : S(2));
    at(x, y + 2, S(0));
    at(x, y + 3, mix(HILL.trestle, INK, 0.5));
  }
}
function trestle() {
  const { x0, x1, y1 } = TR;
  if (seen(x0 - 4, x1 + 6)) prop("trestle", [TRESTLE_STEEL, FOOTING], "ekeberg", x1 - x0 + 4, G0 * TILE + 6 - (y1 - 2), x0, y1 - 2, trestleFront);
}


/**
 * The stone gate at the top (order 53): two rough-hewn legs of granite under the lintel he walks below (the map's), each a stone lit
 * on its left face and shaded on its right, the marks of the chisel in it, the lintel's shadow across its top and the grass at its
 * foot. And the slot the tram goes down into, framed in granite, the tram stop's sign on its post by it.
 */
const GATE_STONE: Stuff = { name: "gate granite", ramp: [mix(HILL.graniteDark, INK, 0.25), HILL.graniteDark, HILL.granite, HILL.graniteLight] };
function gateLeg(g: Grid, h: number, k: number) {
  for (let y = 0; y < h; y++)
    for (let i = 0; i < 8; i++) {
      let c = i < 2 ? tone(GATE_STONE, 3) : i >= 6 ? tone(GATE_STONE, 1) : tone(GATE_STONE, 2);
      if (i === 7) c = tone(GATE_STONE, 0);
      // The chisel's marks: short strokes across the face, a few darker, a few catching the light.
      const v = hash(k * 31 + i, y >> 1, 4, 82);
      if (i > 1 && i < 6 && v < 0.12) c = tone(GATE_STONE, 1);
      else if (i > 1 && i < 6 && v > 0.94) c = tone(GATE_STONE, 3);
      if (y < 4) c = y < 2 ? tone(GATE_STONE, 0) : tone(GATE_STONE, 1);
      if (y >= h - 3) c = (i + y) % 3 === 0 ? PLANTS.leaves : i === 7 ? tone(GATE_STONE, 0) : tone(GATE_STONE, 1);
      dot(g, i, y, c);
    }
}
function stoneGate() {
  const x = 51 * TILE;
  for (const [k, lx] of [x - 4, x + 2 * TILE - 4].entries()) prop("gate leg", [GATE_STONE], `${k}`, 8, (G1 - 11) * TILE, lx, 11 * TILE, (g) => gateLeg(g, (G1 - 11) * TILE, k));
  R(45 * TILE - 2, G1 * TILE - 2, 4 * TILE + 4, 2, HILL.graniteDark);
  // The tram stop's sign: a blue enamel board with its white lines on a post.
  R(48 * TILE + TILE + 2, G1 * TILE - 22, 1, 20, METAL.lampPost);
  R(48 * TILE + TILE + 3, G1 * TILE - 22, 1, 20, mix(METAL.lampPost, INK, 0.3));
  R(48 * TILE + TILE - 3, G1 * TILE - 30, 11, 8, TRAM.body);
  R(48 * TILE + TILE - 3, G1 * TILE - 23, 11, 1, mix(TRAM.body, INK, 0.3));
  R(48 * TILE + TILE - 1, G1 * TILE - 28, 7, 1, WHITE);
  R(48 * TILE + TILE - 1, G1 * TILE - 25, 5, 1, WHITE);
}

/** The park's bronze, weathered toward green (order 51: its own lit bronze came within 10 of a coin's copper). */
const BRONZE: Stuff = { name: "bronze", ramp: [mix(HILL.bronzeDark, INK, 0.3), HILL.bronzeDark, mix(HILL.bronze, "#7a8a78", 0.35), mix(HILL.bronzeLight, "#9aa890", 0.35)] };
/** Its granite: the plinths, a rough-cut block, a column. */
const PLINTH: Stuff = { name: "granite", ramp: [mix(HILL.graniteDark, INK, 0.25), HILL.graniteDark, HILL.granite, HILL.graniteLight] };
/** Polished steel (a darker steel came within 9 of his helmet's grey). */
const POLISHED: Stuff = { name: "polished steel", ramp: [mix(HILL.steel, HILL.steelDark, 0.6), mix(HILL.steel, HILL.steelDark, 0.4), HILL.steel, mix(HILL.steel, WHITE, 0.5)] };

/**
 * The sculptures under their walkable tops (Skulpturparken; order 51: they were discs and boxes in two tones, the plainest things in the
 * level, though they are its idea): each a piece kept and copied, drawn from its silhouette in bronze, granite or polished steel and lit
 * from the top left (the props kit's `sculpt`). The bronze ledge he stands on lies over the top of each, as before.
 */
function sculptures() {
  const g = G1 * TILE;
  // Copied only while on the screen: the park's six by the path, and the two up the bank.
  sculpturesByThePath(g);
  if (seen(186 * TILE, 192 * TILE)) sculpturesUpTheBank();
}
function sculpturesByThePath(g: number) {
  if (!seen(81 * TILE, 123 * TILE)) return;
  // A great bronze head, its eyes closed: lids and brows, the nose's lit ridge and its shadow, the lips, the ears.
  prop("sculpture", [BRONZE], "head", 32, 27, 81 * TILE, 10 * TILE + 5, (gr) => {
    const s = silhouette(32, 27);
    s.oval(16, 13, 12.5, 13);
    s.oval(3, 14, 2, 3);
    s.oval(29, 14, 2, 3);
    for (const ex of [8, 19]) {
      for (let i = 0; i < 6; i++) s.mark(ex + i, 9, "s");
      for (let i = 1; i < 4; i++) s.mark(ex + i, 11, "h");
      s.mark(ex, 12, "x"), s.mark(ex + 4, 12, "x");
      for (let i = 1; i < 4; i++) s.mark(ex + i, 13, "x");
    }
    for (let r = 11; r < 18; r++) s.mark(15, r, "h"), s.mark(17, r + 1, "s");
    s.mark(14, 19, "x"), s.mark(17, 19, "x"), s.mark(15, 19, "s"), s.mark(16, 19, "s");
    for (let i = 12; i < 21; i++) s.mark(i, 22, "x");
    for (let i = 14; i < 19; i++) s.mark(i, 23, "h");
    for (let r = 16; r < 19; r++) s.mark(6, r, "h"), s.mark(7, r, "h");
    sculpt(gr, s.rows(), BRONZE);
  });
  // A ring of polished steel on a granite plinth: lit on its upper left outside and its lower right inside, a glint at the top left.
  {
    const cx = 86 * TILE + 8;
    const cy = 8 * TILE + 24;
    prop("sculpture", [POLISHED], "ring", 51, 51, cx - 25, cy - 25, (gr) => {
      for (let y = 0; y < 51; y++)
        for (let x = 0; x < 51; x++) {
          const dx = x - 25;
          const dy = y - 25;
          const d = Math.hypot(dx, dy);
          if (d < 19.5 || d > 24.5) continue;
          // Across the tube from inside (-1) to outside (1); the light from the top left.
          const across = (d - 22) / 2.5;
          const lit = ((-dx - dy) / (d * Math.SQRT2)) * across;
          dot(gr, x, y, tone(POLISHED, lit > 0.55 ? 3 : lit > 0.1 ? 2 : lit > -0.4 ? 1 : 0));
        }
      dot(gr, 9, 11, tone(POLISHED, 3)), dot(gr, 10, 10, tone(POLISHED, 3)), dot(gr, 11, 9, tone(POLISHED, 3));
    });
    plinth(cx - 14, g - 16, 28, 16);
  }
  // A granite block, rough-cut: split along its top by a row of drill holes, the chisel's marks over its faces, a crack.
  prop("sculpture", [PLINTH], "block", 48, 27, 92 * TILE, 10 * TILE + 5, (gr) => {
    for (let y = 0; y < 27; y++)
      for (let x = 0; x < 48; x++) {
        let i = x < 2 ? 3 : x > 45 ? 1 : y > 24 ? 0 : 2;
        if (i === 2 && hash(x, y, 5, 61) < 0.08) i = 1;
        else if (i === 2 && hash(x, y, 7, 62) < 0.04) i = 3;
        dot(gr, x, y, tone(PLINTH, i));
      }
    for (let x = 4; x < 46; x += 6) for (let y = 0; y < 4; y++) dot(gr, x, y, tone(PLINTH, y === 0 ? 0 : 1)), dot(gr, x + 1, y, tone(PLINTH, 3));
    for (let k = 0; k < 9; k++) dot(gr, 30 + k, 8 + k * 2, tone(PLINTH, 0)), dot(gr, 30 + k, 9 + k * 2, tone(PLINTH, 0));
  });
  // A woman reclining along a granite plinth: a raised knee, the long body and its hip, her head propped on her arm.
  prop("sculpture", [BRONZE, PLINTH], "reclining", 80, 27, 105 * TILE, 10 * TILE + 5, (gr) => {
    const s = silhouette(80, 14);
    s.oval(37, 9, 24, 3.5);
    s.oval(30, 7, 9, 5);
    s.limb(26, 8, 11, 1, 5);
    s.limb(11, 1, 4, 10, 4);
    s.rect(0, 11, 7, 2);
    s.limb(58, 8, 71, 12, 3);
    s.limb(71, 12, 68, 4, 3);
    s.oval(64, 4, 4, 4);
    for (let r = 5; r < 12; r++) s.mark(45, r, "s");
    s.mark(20, 11, "x"), s.mark(21, 11, "x");
    s.mark(66, 4, "x");
    sculpt(gr, s.rows(), BRONZE);
    for (let y = 13; y < 27; y++) for (let x = 8; x < 72; x++) dot(gr, x, y, tone(PLINTH, x < 10 ? 3 : x > 69 ? 1 : y === 13 ? 3 : y > 24 ? 0 : hash(x, y, 3, 63) < 0.1 ? 1 : 2));
  });
  // A tall, thin figure holding up the slab over it on its raised hands, on a small plinth.
  prop("sculpture", [BRONZE, PLINTH], "tall", 16, 59, 112 * TILE, 8 * TILE + 5, (gr) => {
    const s = silhouette(16, 55);
    s.rect(2, 0, 3, 2);
    s.rect(11, 0, 3, 2);
    s.limb(3, 1, 5, 13, 2);
    s.limb(12, 1, 10, 13, 2);
    s.oval(8, 10, 2.5, 3);
    s.rect(6, 13, 5, 17);
    s.limb(7, 30, 6, 53, 2);
    s.limb(9, 30, 10, 53, 2);
    s.rect(5, 53, 3, 2);
    s.rect(9, 53, 3, 2);
    s.mark(8, 30, "x");
    sculpt(gr, s.rows(), BRONZE);
    for (let y = 55; y < 59; y++) for (let x = 2; x < 14; x++) dot(gr, x, y, tone(PLINTH, x === 2 ? 3 : x === 13 ? 1 : y === 55 ? 3 : y === 58 ? 0 : 2));
  });
  // Two heads in profile on one plinth, turned to each other.
  prop("sculpture", [BRONZE, PLINTH], "two heads", 32, 27, 121 * TILE, 10 * TILE + 5, (gr) => {
    const s = silhouette(32, 18);
    s.oval(8, 9, 5.5, 7.5);
    s.rect(13, 7, 2, 3);
    s.rect(12, 12, 2, 2);
    s.rect(5, 15, 6, 3);
    s.mark(11, 7, "x"), s.mark(12, 11, "x");
    const both = s.rows().map((row) => row.slice(0, 16) + [...row.slice(0, 16)].reverse().join(""));
    sculpt(gr, both, BRONZE);
    for (let y = 18; y < 27; y++) for (let x = 0; x < 32; x++) dot(gr, x, y, tone(PLINTH, x === 0 ? 3 : x === 31 ? 1 : y === 18 ? 3 : y === 26 ? 0 : 2));
  });
}
function sculpturesUpTheBank() {
  // Up the bank: a column of granite drums, and a figure with one arm raised under the slab.
  prop("sculpture", [PLINTH], "column", 28, 27, 186 * TILE + 2, 9 * TILE + 5, (gr) => {
    for (let y = 0; y < 27; y++)
      for (let x = 0; x < 28; x++) {
        const edge = x < 3 ? 3 : x > 20 ? 1 : 2;
        dot(gr, x, y, tone(PLINTH, y % 7 === 6 ? 0 : y % 7 === 0 ? Math.min(3, edge + 1) : edge));
      }
  });
  prop("sculpture", [BRONZE, PLINTH], "raised arm", 16, 59, 190 * TILE + 6, 7 * TILE + 5, (gr) => {
    const s = silhouette(16, 55);
    s.rect(9, 0, 3, 2);
    s.limb(10, 1, 9, 14, 2);
    s.oval(6, 10, 2.5, 3);
    s.rect(4, 13, 6, 17);
    s.limb(4, 14, 2, 26, 2);
    s.limb(5, 30, 4, 53, 2);
    s.limb(8, 30, 9, 53, 2);
    s.rect(3, 53, 3, 2);
    s.rect(8, 53, 3, 2);
    sculpt(gr, s.rows(), BRONZE);
    for (let y = 55; y < 59; y++) for (let x = 1; x < 13; x++) dot(gr, x, y, tone(PLINTH, x === 1 ? 3 : x === 12 ? 1 : y === 55 ? 3 : y === 58 ? 0 : 2));
  });
}

/** A granite plinth, lit on its top and left, its foot in shade. */
function plinth(x: number, y: number, w: number, h: number) {
  prop("sculpture", [PLINTH], `plinth ${w}x${h}`, w, h, x, y, (gr) => {
    for (let r = 0; r < h; r++) for (let i = 0; i < w; i++) dot(gr, i, r, tone(PLINTH, i === 0 ? 3 : i === w - 1 ? 1 : r === 0 ? 3 : r === h - 1 ? 0 : 2));
  });
}


/**
 * The old quarry: its faces cut back in benches behind; the pond in it, the sheep's knolls. Order 68: its faces were bands of one grey with
 * a paler patch where a slab came away; now each face is cut rock in its beds, a bedding plane every few rows lit along the bed's top and
 * dark in the parting under it, the joints running down through the beds a little aslant, each block between them its own shade and lit
 * along its top and left, the fresher rock paler where a slab came away; each bench's top lit; and as before the drill holes the blasters
 * left in twos and threes, some only half down, a crack running down each face and the rust stain from the water that comes down it.
 * One piece, kept and copied.
 */
const QUARRY_ROCK: Stuff = { name: "quarry rock", ramp: [mix(HILL.quarryDark, INK, 0.2), HILL.quarryDark, HILL.quarry, HILL.quarryLight, mix(HILL.quarryLight, WHITE, 0.15)] };
const QUARRY_BOX = { x: 142 * TILE, y: G1 * TILE, w: 16 * TILE, h: 96 };
const QUARRY_BENCHES = [
  { y: 0, h: 22, inset: 0 },
  { y: 22, h: 26, inset: 10 },
  { y: 48, h: 48, inset: 22 }
];
function quarryPiece(g: Grid) {
  const Q = (i: number) => tone(QUARRY_ROCK, i);
  const w = QUARRY_BOX.w;
  // A small number from a place, so the face is cut the same way on every visit (as before).
  const n = (a: number, b: number) => {
    const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  QUARRY_BENCHES.forEach((bn, b) => {
    // The beds (order 69: they were courses of one depth with a joint in each, a wall of blocks at a phone's size): partings at
    // uneven depths, thin beds and thick, each wandering along its length, and some pinching out before the face's end.
    const beds: { y: number; x0: number; x1: number; ph: number }[] = [];
    for (let y = bn.y + 4 + Math.floor(n(b, 2) * 4); y < bn.y + bn.h - 4; y += [3, 5, 11, 7, 14, 4, 9][Math.floor(n(y, b + 7) * 7)]) {
      const x0 = n(b, y) < 0.4 ? Math.floor(n(y, b) * w * 0.6) : 0;
      const x1 = n(b + 5, y) < 0.4 ? w - Math.floor(n(y, b + 5) * w * 0.6) : w;
      beds.push({ y, x0, x1, ph: n(b + 2, y) * 6 });
    }
    // Each bed its own shade of the rock, so the face reads as layers where no parting shows.
    const bedTone = Array.from({ length: beds.length + 1 }, (_, k) => (n(k + 11, b) < 0.15 ? 1 : n(k + 11, b) > 0.8 ? 3 : 2));
    // The joints: a few, far apart, each running down through one to three beds and aslant, not one in every bed.
    const joints: { x: number; top: number; bottom: number; lean: number }[] = [];
    for (let x = 14 + Math.floor(n(b, 1) * 20), j = 0; x < w - 10; x += 30 + Math.floor(n(b, x) * 46), j++) {
      const k0 = Math.floor(n(j, b + 3) * Math.max(1, beds.length - 1));
      const top = k0 === 0 && n(j, b) < 0.5 ? bn.y + 2 : beds[k0]?.y ?? bn.y + 2;
      const bottom = beds[k0 + 1 + Math.floor(n(b + 4, j) * 3)]?.y ?? bn.y + bn.h - 1;
      joints.push({ x, top, bottom, lean: [-0.25, 0.2, 0.34, -0.15][Math.floor(n(j, b + 6) * 4)] });
    }
    // Order 125: each bed and each joint marks its own pixels once, where every pixel asked all of them. In each pixel of the face: how many
    // beds lie over it, and whether it is on a bed's parting (16), under one (32), on a joint (64) or just right of one (128).
    const [ON, UNDER, JOINT, PAST] = [16, 32, 64, 128];
    const marks = new Uint8Array(w * bn.h);
    const mark = (x: number, y: number, m: number) => {
      if (x >= g.from && x < g.to && y >= bn.y && y < bn.y + bn.h) marks[(y - bn.y) * w + x] |= m;
    };
    for (const bed of beds)
      for (let x = g.from; x < g.to; x++) {
        const lies = bed.y + Math.round(Math.sin(x / 17 + bed.ph) * 1.2 + Math.sin(x / 43 + bed.ph * 2) * 0.9);
        for (let y = Math.max(bn.y, lies + 1); y < bn.y + bn.h; y++) marks[(y - bn.y) * w + x]++;
        if (x >= bed.x0 && x < bed.x1) mark(x, lies, ON), mark(x, lies + 1, UNDER);
      }
    for (const jt of joints)
      for (let y = jt.top; y < jt.bottom; y++) {
        const x = jt.x + Math.round((y - jt.top) * jt.lean);
        mark(x, y, JOINT), mark(x + 1, y, PAST);
      }
    for (let y = bn.y; y < bn.y + bn.h; y++) {
      const gy = Math.floor(y / 2);
      const gw = 2 + Math.floor(n(gy, b + 21) * 3);
      const off = Math.floor(n(gy, b + 23) * 5);
      for (let x = g.from; x < g.to; x++) {
        const m = marks[(y - bn.y) * w + x];
        const k = m & 15;
        const onBed = m & ON;
        const underBed = m & UNDER;
        const onJoint = m & JOINT;
        const pastJoint = m & PAST;
        // Where a slab came away, the face is fresher, and paler (as before: two patches a face).
        const fresh = y >= bn.y + 3 && y < bn.y + bn.h - 3 && ((x >= 30 + b * 47 && x < 64 + b * 47) || (x >= 150 - b * 23 && x < 172 - b * 23));
        let i = fresh ? 3 : bedTone[k];
        // The rock's grain: a shade lighter or darker in small patches, so no bed is one flat fill.
        const grain = n(Math.floor((x + off) / gw) + b * 101, gy + k * 7);
        if (grain < 0.1) i = Math.max(1, i - 1);
        else if (grain > 0.94) i = Math.min(3, i + 1);
        if (onBed) i = 1;
        else if (underBed || pastJoint) i = Math.min(4, i + 1);
        if (onJoint && !onBed) i = 0;
        // Each bench's top lit; its foot in shade.
        if (y === bn.y || y === bn.y + 1) i = x >= bn.inset && x < w - bn.inset ? 4 : 3;
        if (y === bn.y + bn.h - 1) i = 0;
        dot(g, x, y, Q(i));
      }
    }
    // A block that slipped: on the middle face, a length of one bed dropped a little, the gap dark over it, its top caught by the light.
    if (b === 1 && beds.length > 2) {
      const top = beds[1].y;
      const bottom = beds[2].y;
      for (let x = 118; x < 141; x++) {
        dot(g, x, top, Q(0)), dot(g, x, top + 1, Q(0)), dot(g, x, top + 2, Q(4));
        if (x > 118) dot(g, x, bottom + 1, Q(0));
      }
      for (let y = top; y <= bottom + 1; y++) dot(g, 117, y, Q(0)), dot(g, 118, y, Q(3)), dot(g, 141, y, Q(0));
    }
    // The drill holes the blasters left: in twos and threes, not evenly, some only half down (as before).
    for (let x = 4 + bn.inset, k = 0; x < w - bn.inset - 2; k++) {
      const len = n(b, k) < 0.3 ? Math.floor((bn.h - 5) / 2) : bn.h - 5;
      for (let y = bn.y + 3; y < bn.y + 3 + len; y++) dot(g, x, y, Q(0)), dot(g, x + 1, y, Q(3));
      x += n(k, b) < 0.5 ? 5 : 13 + Math.floor(n(b + 3, k) * 18);
    }
    // A crack running down across it, and the rust stain from water that comes down it (as before).
    let cx = 60 + b * 70;
    for (let y = bn.y + 2; y < bn.y + bn.h - 1; y++) {
      cx += n(y + QUARRY_BOX.y, b) < 0.5 ? 1 : 0;
      dot(g, cx, y, mix(HILL.quarryDark, INK, 0.2));
      if (y > bn.y + 4) dot(g, cx + 1, y, mix(HILL.quarry, HILL.bronze, 0.35)), dot(g, cx + 2, y, mix(HILL.quarry, HILL.bronze, 0.35));
    }
    // Rubble at the face's foot (order 69): heaps of broken stone where the blasts left it, each stone lit at its top left.
    const foot = bn.y + bn.h - 1;
    for (let h = 0; h < 3; h++) {
      const cx = Math.floor(14 + n(b + 8, h) * (w - 28));
      const half = 8 + Math.floor(n(h, b + 8) * 9);
      const tall = 4 + Math.floor(n(h + 4, b) * 4);
      for (let x = cx - half; x <= cx + half; x++) {
        if (x < 0 || x >= w) continue;
        const top = foot - Math.round(tall * Math.pow(1 - Math.abs(x - cx) / (half + 1), 0.6));
        for (let y = top; y <= foot; y++) {
          const row = Math.floor((foot - y) / 2);
          const sx = x + (row % 2) * 2;
          const lx = sx % 4;
          const ly = (foot - y) % 2;
          const stone = n(Math.floor(sx / 4) + h * 31, row + b * 13);
          const i = y === top ? 3 : lx === 3 || ly === 0 ? 1 : lx === 0 && ly === 1 ? 3 : stone < 0.35 ? 1 : 2;
          dot(g, x, y, Q(i));
        }
      }
    }
  });
}
/** The quarry's birch (order 105): five tones that turn round the kit's birch leaves. */
const QUARRY_BIRCH = rampOf(PLANTS.birchLeaves, 2, 2, 6, LEAVES);
function quarry() {
  const x0 = 142 * TILE;
  const x1 = 158 * TILE;
  const benches = QUARRY_BENCHES.map((bn) => ({ ...bn, y: G1 * TILE + bn.y }));
  // A small number from a place, so the face is cut the same way on every visit.
  const n = (a: number, b: number) => {
    const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  if (seen(x0, x1)) prop("quarry face", [QUARRY_ROCK], "", QUARRY_BOX.w, QUARRY_BOX.h, QUARRY_BOX.x, QUARRY_BOX.y, quarryPiece);
  // A birch that has taken root on the second bench, and grass along the benches' tops.
  const bx = x0 + 196;
  const by = benches[1].y;
  R(bx, by - 26, 2, 26, PLANTS.birchBark);
  for (let y = by - 24; y < by; y += 5) R(bx, y, 1, 1, PLANTS.birchMark);
  // Order 105 (#303 item 3): its crown in clumps lit on their upper left (`alive/crown.ts`), as the park's birches, drawn once and copied
  // (it was a disc of rows in two tones).
  stamp("ek-quarry birch", bx - 6 - view.camX, by - 37 - view.camY, 14, 15, () => {
    const g = clumps(14, 15, 41, { clump: 0.8, open: 0.3 });
    for (let yy = 0; yy < 15; yy++) for (let xx = 0; xx < 14; xx++) if (g[yy * 14 + xx] >= 0) R(xx, yy, 1, 1, QUARRY_BIRCH[g[yy * 14 + xx]]);
  });
  for (const bn of benches.slice(1)) for (let x = x0 + bn.inset; x < x1 - bn.inset; x += 3) if (n(x, bn.y) < 0.35) R(x, bn.y - 1, 1, 2, HILL.grass);
  // Blocks that fell, at the foot of the lowest face.
  for (const [dx, w, h] of [[18, 9, 6], [27, 6, 4], [212, 11, 7], [224, 5, 3]] as const) {
    const fy = benches[2].y + benches[2].h;
    R(x0 + dx, fy - h, w, h, HILL.graniteDark);
    R(x0 + dx, fy - h, w, 1, HILL.granite);
  }
}

/** Where the viewpoint's old lamp stands, at the end of the railing. */
const VIEW_LAMP = 249 * TILE + 8;

/** The viewpoint: Ekebergrestauranten behind the terrace, white and square; the railing along the deck; the old lamp at the end. */
function viewpoint(v: View) {
  const g = T * TILE;
  // The restaurant, set back from the terrace: white, flat-roofed, long windows lit (order 51: a piece kept and copied, where it was a
  // white box with dark squares).
  const x = 203 * TILE;
  restaurant(x, g);
  for (let k = x + 6; k < x + 12 * TILE - 10; k += 14) {
    light(k, g - 48, 10, 14);
    light(k, g - 22, 10, 18);
  }
  // The deck's slab, out over the cliff, on brackets.
  for (let sx = 217 * TILE; sx < COLS * TILE; sx += 3 * TILE) for (let k = 0; k < 8; k++) R(sx - k, g + 6 + k, 2 + k, 1, HILL.graniteDark);
  // The viewpoint's lamp at the end of the railing: lit once this level is cleared.
  const lx = VIEW_LAMP;
  // An old cast-iron lantern (order 28), lit by day too once this level is cleared; after dark its glass is a lamp's light.
  lamp("old", lx, g, 26, v.cleared.includes("ekeberg") || v.runeAt !== null || stopped !== null);
}

/** Ekebergrestauranten's white render, a little grey in its shade; and the glass of its long windows. */
const RENDER: Stuff = { name: "white render", ramp: [mix(HILL.restaurantShade, INK, 0.15), HILL.restaurantShade, mix(HILL.restaurant, HILL.restaurantShade, 0.5), HILL.restaurant] };

/**
 * Ekebergrestauranten (order 51), white and square as it was built: its render lit down its left and shaded to its right, the parapet's
 * coping, its two floors' long windows each with a transom a third down and a glint, a sill's shade under each, the canopy slab over
 * the terrace lit along its front and throwing its shade on the wall, the base in shade. One piece, 192 x 56, kept and copied.
 */
function restaurant(x: number, g: number) {
  const W = 12 * TILE;
  if (!seen(x, x + W)) return;
  prop("restaurant", [RENDER], "", W, 56, x, g - 56, (gr) => {
    const R2 = (i: number) => tone(RENDER, i);
    for (let y = 0; y < 56; y++)
      for (let i = 0; i < W; i++) {
        let c = i < 3 ? R2(3) : i > W - 4 ? R2(1) : R2(2);
        if (y === 0) c = R2(3);
        else if (y === 1) c = R2(1);
        else if (y === 2) c = R2(2);
        if (y > 52) c = R2(0);
        dot(gr, i, y, c);
      }
    for (let k = 6; k < W - 10; k += 14)
      for (const [wy, wh] of [[8, 14], [34, 18]] as const) {
        for (let y = 0; y < wh; y++) for (let i = 0; i < 10; i++) dot(gr, k + i, wy + y, y === Math.floor(wh / 3) ? R2(2) : GLASS.farWindow);
        dot(gr, k, wy, mix(GLASS.farWindow, WHITE, 0.35));
        for (let i = 0; i < 10; i++) dot(gr, k + i, wy + wh, R2(0));
      }
    for (let i = 0; i < W; i++) {
      dot(gr, i, 26, R2(3));
      dot(gr, i, 27, R2(2));
      dot(gr, i, 28, R2(0));
      dot(gr, i, 29, R2(1));
    }
  });
}

/** The railing along the deck, in front of him: posts and two rails. */
function railing() {
  // A tube railing on posts (order 28), in the viewpoint's own grey-blue: a glint along each rail, the posts lit on their left.
  rail("tube", 216 * TILE, 251 * TILE, T * TILE - 14, 14, 24, VIEW_RAIL);
}
/** The railing's steel, in the hill's own tone of it. */
const VIEW_RAIL: Stuff = { name: "viewpoint rail", ramp: [mix(HILL.rail, INK, 0.45), mix(HILL.rail, INK, 0.2), HILL.rail, mix(HILL.rail, WHITE, 0.12)] };

/** The leaves a gust carries: a few streaming through while it warns, many while it blows, the grass bending. */
function gustLeaves(z: Zone, t: number) {
  if (!z.beat) return;
  const phase = pulsePhase(t, z.beat);
  if (phase === "rest") return;
  const { age, of } = pulseAge(t, z.beat);
  // Order 40: eight leaves from its first step (four were all there was), sixteen by its last.
  const n = phase === "warn" ? 8 + Math.floor((age / of) * 8) : 22;
  const dir = Math.sign(z.push.x) || -1;
  const tt = view.reduced ? 0 : t;
  for (let i = 0; i < n; i++) {
    const speed = phase === "warn" ? 2.2 : 3.4;
    const run = (tt * speed + i * 53) % (z.w + 40);
    const x = dir < 0 ? z.x + z.w - run + 20 : z.x + run - 20;
    if (x < z.x - 4 || x > z.x + z.w + 4) continue;
    const y = z.y + ((i * 37) % Math.max(8, z.h - 8)) + Math.round(Math.sin(tt * 0.1 + i) * 3);
    R(x, y, 3, 2, i % 3 ? HILL.leaf : HILL.leafRed);
    R(x + (dir < 0 ? 3 : -1), y + 1, 1, 1, i % 3 ? HILL.leaf : HILL.leafRed);
    if (phase === "live" && i % 3 === 0) R(x - dir * 4 + (dir < 0 ? 0 : -8), y + 3, 10, 1, "rgba(255, 255, 255, 0.5)");
    // Coming (order 40: a few leaves were all its warning, and in the evening they were the evening's colour): the wind's streaks
    // already, shorter and fainter than when it blows, and the leaves light on their windward side.
    if (phase === "warn") {
      if (i % 2 === 0) R(x - dir * 4 + (dir < 0 ? 0 : -6), y + 3, 6, 1, "rgba(255, 255, 255, 0.4)");
      R(x + (dir < 0 ? 2 : 0), y, 1, 1, mix(i % 3 ? HILL.leaf : HILL.leafRed, WHITE, 0.45));
    }
  }
}

/**
 * A magpie hopping, drawn as frames (order 24; way 3, ADR 0045): 18 x 11 with its tail, black (the plum's darkest) with a
 * sheen on its head, a white belly and shoulder, a long tail in green lit at its edge; it hops in four frames by the
 * distance it covers (crouched, up, up, landing).
 */
const MAGPIE_BODY = [
  "............ddd...",
  "...........dMddl..",
  "...........ldeldll",
  "GGgg....lddddddl..",
  "lgGGgg.ldMWWWdd...",
  ".llgGgldWWWWWWd...",
  "....lllWWWWWWd....",
  "........wwwww....."
];
const MAGPIE_LEGS = [[".........l.l......", ".........l.l......", "........ll.ll....."], ["..................", ".........l.l......", "........ll.ll....."], ["..................", "..........l.l.....", ".........l.l......"]];
/** Its glam (order 27): a neon crest along its crown. */
const magpieFrame = (name: string, dy: number, legs: number) => frame(name, FOE_INK, [MAGPIE_BODY, -4, dy], [MAGPIE_LEGS[legs], -4, 8], mark(["nNN"], 7, dy));
/**
 * What it shows when it has seen him (order 132): a white eye on him over its hop, looking back past its tail. Startled, its tail goes
 * straight up; one beside it stomped, its feathers on end; it has hit him: it chatters, its tail up and down.
 */
const MAGPIE_TAIL = { low: ["GGgg", "lgGGgg", ".llgGg"], up: ["lG", "GG", ".Gg", ".gGg", "..gGg"] };
const MAGPIE_TRUNK = ["....ldddddd", "...ldMWWWdd", "...ldWWWWWWd", "...llWWWWWWd", "....wwwww"];
const MAGPIE_FLUFFED = ["...d.d.d.d.d", "..ddddddddd.", "...ldMWWWWdd.", ".dldWWWWWWWd", "...llWWWWWWd.", "..d.w.w.w.w"];
const MAGPIE_HOP = [[0, 0], [1, 1], [-1, 2], [-1, 2], [0, 0]];
const magpieSeen = (head: readonly string[], x: number, y: number, tail: "low" | "up" = "low", trunk = MAGPIE_TRUNK): Upper => (k) => {
  const dy = MAGPIE_HOP[k][0];
  return [part(MAGPIE_TAIL[tail], tail === "up" ? -2 : -4, dy + (tail === "up" ? 0 : 3)), part(trunk, 0, 3 + dy - (trunk === MAGPIE_FLUFFED ? 1 : 0)), part(head, x, y + dy), part(["nNN"], x + (x < 6 ? 2 : 1), y + dy, true)];
};
const MAGPIE_SEEN: Poses = {
  glow: "g",
  legs: (k) => [[MAGPIE_LEGS[MAGPIE_HOP[k][1]], -4, 8]],
  level: magpieSeen([".dddd", "ddeel", "ddWWlaa", ".dddl"], 7, 0),
  up: magpieSeen([".ddel.a", "ddeela", "ddWWW", ".dddd"], 7, 0),
  over: magpieSeen(["..aa", ".dlld", "ddeed", ".dddd"], 7, 0),
  back: magpieSeen(["..dddd", "..leedd", "aalWWdd", "..ldddd"], 5, 0),
  backUp: magpieSeen(["a.ledd", ".aleedd", "..WWWdd", "...dddd"], 5, 0),
  start: [magpieSeen([".WWWd", "dellaa", "dWWWd", ".ddda"], 7, 0, "up"), magpieSeen([".dddd", "ddeel", "ddWWlaa", ".dddl"], 7, 0, "up")],
  startBack: [magpieSeen(["..WWWd", "aalled", "..WWWd", ".adddd"], 6, 0, "up"), magpieSeen(["..dddd", "..leedd", "aalWWdd", "..ldddd"], 5, 0)],
  flinch: [magpieSeen(["d.d.d", "dWWWd", "dellaa", ".WWWd"], 7, 0, "up", MAGPIE_FLUFFED), magpieSeen([".dddd", "ddeel", "ddWWlaa", ".dddl"], 7, 0, "low", MAGPIE_FLUFFED)],
  pleased: [magpieSeen([".ddMd", "ddMdda", "dMdMa", ".ddaaa"], 7, 0, "up"), magpieSeen([".ddMd", "ddMddd", "dMdMaaa", ".dddl"], 7, 0)]
};
const MAGPIE: Looks = {
  w: 13,
  h: 11,
  seen: MAGPIE_SEEN,
  idle: [magpieFrame("magpie, still", 0, 0), magpieFrame("magpie, its tail dipping", 1, 1)],
  move: [magpieFrame("magpie, crouched", 1, 1), magpieFrame("magpie, hopping", -1, 2), magpieFrame("magpie, hopping, high", -1, 2), magpieFrame("magpie, landing", 0, 0)]
};
seeing({ magpie: MAGPIE });

const SOIL_BAND = mix(HILL.soil, INK, 0.18);
const SOIL_STONE = mix(HILL.soil, STONE.base, 0.45);
/** Grass on the hill (order 26, from the textured set): evening grass with tufts over its edge, soil with stones and strata under. */
const HILLSIDE: Grain = { name: "ek-grass", kind: "earth", ramp: [mix(HILL.soil, INK, 0.35), SOIL_BAND, HILL.soil, SOIL_STONE], band: [HILL.grassDark, mix(HILL.grass, HILL.grassDark, 0.5), HILL.grass, mix(HILL.grass, WHITE, 0.15)], top: "grass", accent: { flower: PAINT.trim } };
function grassTile(c: number, r: number, x: number, y: number, m: TileMap) {
  textured(HILLSIDE, c, r, x, y, m, null);
  if (!m.isSolid(c, r - 1)) for (const s of [-1, 1] as const) if (!m.isSolid(c + s, r) && !m.isSolid(c + s, r - 1)) grassLip(x, y, s);
}
/**
 * Where the hill stops in the air (order 140): the last of its grass long and bleached, the low sun in it, hanging over a dark hollow in
 * the soil. Olive on brown wood was all there was to say where he lands.
 */
const SUN_GRASS = mix(HILL.grass, "#ffe2b0", 0.82);
const LIP_SOIL = mix(HILL.soil, INK, 0.62);
function grassLip(x: number, y: number, side: -1 | 1) {
  const at = (from: number, n: number) => (side > 0 ? x + TILE - from - n : x + from);
  R(at(0, 3), y + 5, 3, 7, LIP_SOIL);
  R(at(3, 3), y + 5, 3, 2, LIP_SOIL);
  // The blades that hang over it, of three lengths, from under the edge (its own three rows were what the edge now is everywhere, order 146).
  for (const [i, n] of [[0, 4], [2, 2], [4, 3], [6, 1]] as const) R(at(i, 1), y + 4, 1, n, SUN_GRASS);
}
/** The quarry's cut faces (order 26): blocks split by the drill, lit on their tops, grass on the top. */
const QUARRY: Grain = { name: "ek-quarry", kind: "blocks", ramp: [mix(HILL.quarryDark, INK, 0.3), HILL.quarryDark, HILL.quarry, HILL.quarryLight], h: 8, w: 16, off: 6, split: 0.4, kerb: [HILL.grass, HILL.grassDark], accent: { moss: STONE.moss } };
/** The viewpoint's granite: dressed blocks, and its steps. */
const GRANITE: Grain = { name: "ek-granite", kind: "blocks", ramp: [HILL.graniteDark, mix(HILL.granite, HILL.graniteDark, 0.5), HILL.granite, HILL.graniteLight], h: 8, w: 16, off: 8, kerb: [HILL.graniteLight, HILL.graniteLight] };
const STEP: Grain = { ...GRANITE, name: "ek-step", h: 8, w: 32, off: 16, rows: 8, kerb: [HILL.graniteLight] };
function rockTile(c: number, r: number, x: number, y: number, m: TileMap) {
  textured(QUARRY, c, r, x, y, m, null);
}


/**
 * What answers him (order 55, `alive/answers.ts`): the hill's long grass bends aside as he walks through it and springs back (none in a
 * gust's reach, where leaves flying are the gust's warning); and a blackbird sitting by the polished steel ring (in it until order 65) flies
 * off as he comes by, and is back once he has long gone. The blackbird is the park's own; the glammed magpies and crows here are larger, outlined, and come at
 * him.
 */
const LONG_GRASS = plant("long grass on the hill", [{ dx: -3, h: 6 }, { dx: -1, h: 9 }, { dx: 0, h: 7 }, { dx: 2, h: 10 }, { dx: 4, h: 6 }], [HILL.grassDark, HILL.grass, mix(HILL.grass, HILL.soil, 0.45)]);
const inGust = (x: number) => GUSTS.some((z) => x > z.x - 12 && x < z.x + z.w + 12);
/** Tufts along the hill's grass between two columns, every so often by a hash of the place: only on grass with open air over it. */
const longGrass = (c0: number, c1: number) => {
  const out: { x: number; y: number }[] = [];
  for (let x = c0 * TILE + 6; x < c1 * TILE; x += 22 + Math.floor(hash(x, 3, 55) * 26)) {
    const c = Math.floor(x / TILE);
    const r = surfaceRow(c);
    if (at(c, r) === "#" && !inGust(x)) out.push({ x, y: r * TILE });
  }
  return out;
};
const ANSWERS = answers("ekeberg", [
  tufts("long grass by the street", LONG_GRASS, longGrass(5, 17)),
  tufts("long grass in the sculpture park", LONG_GRASS, longGrass(49, 141)),
  tufts("long grass over the quarry and up the bank", LONG_GRASS, longGrass(158, 232)),
  // Every slab over a sculpture has its coins over it, and a bird beside a coin could be taken for something to take. Since order 65 on
  // the ring's plinth, at its top right beside the ring's foot: it sat inside the ring's lower curve, which on a phone is behind the
  // sign's board ("Skulpturparken" is twice as wide in art pixels there as on a desktop), and could not be seen.
  flock("a blackbird by the steel ring", BLACKBIRD, [{ x: 86 * TILE + 8 + 13, y: G1 * TILE - 16, facing: -1 }])
]);

/** The flourish: his own light comes on at the end of the railing, and the lights of the places he has been flare one after another, out across the city. */
function flourish(age: number, v: View) {
  const f = 0.12;
  const list = PLACES.filter((p) => v.cleared.includes(p.id));
  const order = been(v);
  list.forEach((p, i) => {
    // (The one time the wind has stopped, as each comes on.)
    const k = stopped === null ? age - i * 10 : age - 12 - order.indexOf(p.id) * LIT_BY;
    if (k < 0 || k > 40) return;
    const r = Math.round(2 + (k / 40) * 8);
    const x = pan(p.dx, f);
    const y = fy(p.y);
    // (And not from under the deck, where its light is not seen either.)
    if (stopped !== null && y > T * TILE - 6) return;
    const a = (1 - k / 40) * 0.6;
    // Drawn in the street layer, so placed by where the panorama shows it on the screen.
    R(view.camX + x - r, y - 1, r * 2 + 1, 3, `rgba(255, 220, 140, ${a.toFixed(2)})`);
    R(view.camX + x - 1, y - r, 3, r * 2 + 1, `rgba(255, 220, 140, ${a.toFixed(2)})`);
  });
}

// Its light (order 124, ADR 0102): no sun, the sky itself burns, hottest low on the right. It edges every roof, chimney, crown and bronze in
// orange from there and lies in the glass; the grass goes to violet under long shade; the trams carry their own light along the ground.
const FIRE_SKY = "#ffcfae";
const VIOLET = "#2a1f58";
const LAMPLIGHT = "#ffd6a4";
/** Where the trams stood when they were drawn: their windows' light goes along the ground with them. */
export const TRAMS_AT: { x: number; y: number }[] = [];
const LONG_SHADE = { colour: VIOLET, a: 0.56, gone: 0.55, deep: 30, long: 0.62, lean: -1.35 };
const TRAM_PANE = { w: 7, long: 17, lean: -0.35, bars: 0, rows: 0, steps: stepsOf(LAMPLIGHT, 4, 0.6), spread: 2 };
/** The Scream's red ridges, far behind what these lie on. */
const RIDGES = ["#a96b58", "#9d4c4b", "#894b54", "#b3745e", "#ad5954", "#94545a"];
const FALLS: LevelDef["falls"] = {
  evening: {
    edges: {
      mid: { side: 1, top: true, lit: rgba("#ffcba4", 0.7), soft: [rgba("#ff9f7c", 0.24), 4], shade: [[rgba("#2e2460", 0.26), 9], [rgba("#281e58", 0.24), 4]] },
      between: { side: 1, top: true, lit: rgba("#ffd0ac", 0.85), soft: [rgba("#ff9f7c", 0.26), 3], shade: [[rgba("#281e58", 0.3), 6], [rgba("#22194c", 0.24), 3]] },
      back: { side: 1, top: true, lit: rgba("#ffd0ac", 0.85), soft: [rgba("#ff9f7c", 0.22), 4], shade: [[rgba("#2a1f58", 0.24), 12], [rgba("#22194c", 0.24), 5]] }
    },
    him: { colour: "#ffc48f", shade: VIOLET, side: 1, at: (_l, x, y) => Math.max(0.5, byWindow(x, y)) },
    most: {
      air: [["#2a1f58", 0.84, { not: RIDGES }], ["#ffd6a4", 0.36, { not: RIDGES }], ["#ffb48c", 0.32, { not: RIDGES }]],
      wall: [["#2a1f58", 0.5], ["#ffcfae", 0.36], ["#ffd6a4", 0.3]],
      ground: [["#ffe2c4", 0.8], ["#2a1f58", 0.56], ["#ffcfae", 0.5], ["#ffd6a4", 0.6], ["#ff9f7c", 0.3]]
    },
    air(l) {
      // The bands' own heat, low over the ridge, and what of it hangs in the air under the trees.
      const y = Math.round(l.him);
      if (!l.keep?.has(0.12)) lay(l.stage.depth(0.12), glow("heat", 132, stepsOf("#ffd9a6", 5, 0.22, 0.05), 0.62, 0.04), view.w * 0.66 - 132, y - (l.tall ? 172 : 122), 1, false);
      // Under the terrace over the town the hillside goes down into violet, the last light on its upper edge.
      bank(l, "ekeberg", rgba("#ffb48c", 0.3), VIOLET, 0.84, 8 * TILE);
      const g = l.stage.depth(0.8);
      lay(g, wash("dusk", "#ffb48c", 0.32, 0.72, 130), 0, y - 118, 1, false);
      for (const w of lamps) if (w.kind === "lamp") lay(g, glow("lamp", 20, stepsOf(LAMPLIGHT, 4, 0.36), 1, 0.08), w.x + w.w / 2 - 20, w.y + w.h / 2 - 20, 1, false);
    },
    wall(l, g) {
      cast(l, g, LONG_SHADE);
      // The quarry: the last light goes aslant over its upper benches, the pit already in the night's shade.
      const q = sheet("quarry", QUARRY_BOX.w, QUARRY_BOX.h, [rgba(FIRE_SKY, 0.18), rgba(FIRE_SKY, 0.36), rgba(VIOLET, 0.18), rgba(VIOLET, 0.34), rgba(VIOLET, 0.5)], (x, y) => {
        const f = y - 66 + x * 0.17 + (wave(x / 21, 5) - 0.5) * 10;
        return f < -34 ? 2 : f < -6 ? 1 : f < 0 ? 0 : f < 16 ? 3 : f < 34 ? 4 : 5;
      });
      lay(g, q, QUARRY_BOX.x - view.camX, QUARRY_BOX.y - view.camY);
      for (const w of windows) if (!w.own && w.h > 4) lay(g, glow("pane", 15, stepsOf(LAMPLIGHT, 3, 0.3), 1.05, 0.1), w.x + w.w / 2 - 15 - view.camX, w.y + w.h / 2 - 15 - view.camY);
    },
    ground(l, g) {
      const seen = tops(l.map);
      foot(g, "hill", seen, VIOLET, [[5, 0.14], [16, 0.26], [34, 0.36], [62, 0.46]]);
      const last = sheet("last light", 128, 6, [rgba(FIRE_SKY, 0.2), rgba(FIRE_SKY, 0.4)], (x, y) => (y < 1 + wave(x / 6, 4) * 2 ? 2 : y < 2 + wave(x / 9, 6) * 4 ? 1 : 0));
      cover(g, last, seen);
      thrown(g);
      pools(g, seen, lamps, stepsOf(LAMPLIGHT, 4, 0.4));
      for (const t of TRAMS_AT.splice(0)) {
        const at = seen.find((s) => s.y >= t.y + 20 && s.y < t.y + 34 && t.x + TRAM_W > s.x0 && t.x < s.x1);
        if (!at) continue;
        for (let k = 0; k < 6; k++) {
          const x = t.x + 4 + k * 10;
          if (x > at.x0 && x + 12 < at.x1) lay(g, pane(TRAM_PANE), x - paneLeft(TRAM_PANE) - view.camX, at.y - view.camY, 1, false);
        }
      }
      const pond = waters(l.map);
      onlyWater(g, pond, 24, (y) => road(g, l.t, view.w * 0.66, y + 1, y + 26, [16, 34], [rgba("#ff9f7c", 0.3), rgba(FIRE_SKY, 0.5), rgba("#ffe2c4", 0.8)], 6, 2));
    }
  }
};

export const EKEBERG: LevelDef = {
  id: "ekeberg",
  closer: { down: [{ x0: 45 * TILE, x1: 46 * TILE, y: 14 * TILE, by: 0, short: 20 }, { x0: 112 * TILE, x1: 113 * TILE, y: 8 * TILE, by: 0, short: 20 }, { x0: 141 * TILE, x1: 142 * TILE, y: 12 * TILE, by: 0, short: 20 }] },
  rune: 8,
  name: "Ekeberg",
  landmark: { nb: "Lia over Gamle Oslo", en: "The hillside above Gamle Oslo" },
  place: { nb: "Lia over Gamle Oslo", en: "The hillside above Gamle Oslo" },
  sky: "evening",
  falls: FALLS,
  bed: "park",
  places: [{ kind: "horn", x: 3400, y: 384 }],
  map: MAP,
  legend: { solid: "#KAD", oneWay: "u=", water: "~v" },
  ramps: [],
  carriers: CARRIERS,
  timed: [],
  cannons: [],
  enemies: ENEMIES,
  zones: GUSTS,
  // The raven (order 153, ADR 0136): on the sign where the tram stops, and on up the hill. From the flag before the quarry he looks out at the town, a little
  // too long. He does not call at the first flag here; and the first time, at the last, more happens than that.
  ravens: { perches: [{ x: 217, y: 20 * TILE - 55 }, { flag: 0 }, { flag: 1 }, { flag: 2 }, { flag: 3, stares: 1 }, { flag: 4 }, { flag: 5 }], once: ONCE },
  sheepRange: 0,
  // (Order 146: the wood behind the lane was the lane's own brown and mauve; it lies a step further into the dusk now.)
  haze: [0.12, 0.26, 0.3],
  // The one time the wind has stopped (order 153): no peal, so no cheer, and a little longer, for the lights to come on.
  get flourish() {
    return stopped === null ? 130 : 156;
  },
  get chime() {
    return stopped === null ? undefined : [];
  },
  floor: (x) => {
    const c = Math.max(0, Math.min(COLS - 1, Math.floor(x / TILE)));
    if (c >= 216) return ROWS * TILE;
    return Math.min(ROWS * TILE, (surfaceRow(c) + 3) * TILE);
  },
  signs: [
    {
      label: { nb: "Ekebergtrikken", en: "Ekebergtrikken" },
      lines: { nb: ["Trikken går opp lia. Taket er ikke for passasjerer.", "Men det er ingen som ser."], en: ["The tram goes up the hill. The roof is not for passengers.", "But nobody is looking."] }
    },
    {
      label: { nb: "Vinden", en: "The wind" },
      warns: true,
      lines: { nb: ["Når bladene kommer, kommer vinden.", "Vent til den har gått, eller len deg inn i den."], en: ["When the leaves come, so does the wind.", "Wait until it has gone, or lean into it."] }
    },
    {
      label: { nb: "Skulpturparken", en: "Skulpturparken" },
      quiet: true,
      lines: { nb: ["Ikke klatre på kunsten.", "Det står ingenting om å hoppe."], en: ["Do not climb on the art.", "It says nothing about jumping."] }
    },
    {
      label: { nb: "Utsikten", en: "The view" },
      quiet: true,
      lines: { nb: ["Munch sto her. Himmelen var den samme.", "Lysene der nede er stedene du har vært."], en: ["Munch stood here. The sky was the same.", "The lights down there are the places you have been."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  art: {
    hangs: { 0.12: () => fy(0) },
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): the hillside's trees and spruces, a house.
    midground: { kinds: ["tree", "spruce", "house", "birch", "tree"], seed: 58 },
    // The near band along the foot of the view (order 81, `alive/band.ts`): the wood's ferns, stumps, rocks and a bough hanging in.
    band: { kinds: ["fern", "stump", "rock", "branch", "grass"], seed: 29 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the hillside's trees, spruces, birches and a lamp on the path.
    between: { kinds: ["trunk", "spruce", "lamp", "birch", "trunk"], seed: 79, near: { kinds: ["trunk", "spruce"] } },
    // Order 86 (`alive/air.ts`): smoke over the city in the burning evening, crows going home, leaves off the hill. None of it once the wind has stopped.
    get air() {
      return stopped === null ? AIR : undefined;
    },
    far: (v) => {
      // With the wind the sky stands still too.
      screamSky(stopped ?? v.t);
      city(v);
    },
    // The Scream's bands are its sky: the depth check counts the sky between them and the ridge as sky (order 105).
    farSky: [...HILL.bands, ...SCREAM_CREST, ...SCREAM_TROUGH, ...SCREAM_HIGH.flat()],
    mid: () => midOaks(),
    near: () => nearPark(),
    back(v) {
      VIEW_T.t = v.t;
      gamlebyen(v);
      trestle();
      stoneGate();
      quarry();
      sculptures();
      viewpoint(v);
      for (const z of GUSTS) if (stopped === null || z !== DECK_WIND.gust) gustLeaves(z, v.t);
      drawAnswers(ANSWERS, v, "back");
    },
    front() {
      railing();
      // After dark the viewpoint's old lamp lights the deck under it (order 32, ADR 0054).
      pool(VIEW_LAMP + 1, T * TILE);
    },
    edge: ["#fff0e4", "#261a26"],
    ground: () => ({ top: HILL.grass, dot: HILL.grassDark, fill: HILL.soil }),
    // On an upright screen (order 45): the evening's first stars high over the Scream's bands, a few crows; under the hillside,
    // its stones and the oaks' roots, darkening into the rock.
    sky: (v, top) => skyBand(v, { stars: 30, birds: "few", far: 2, windows: 30, glow: "#5a4868", cirrus: 2, plane: true, low: 2, horizon: ROWS * TILE - 4 * TILE - 34 }, top),
    under: (_v, m) => underBand(m, { letters: "#K", from: 2, over: 110, dark: "#1a1622", most: 0.85, deep: { "#": [HILLSIDE.ramp[0]], K: [QUARRY.ramp[0]] }, things: inTheGround({ stone: mix(STONE.base, HILL.soil, 0.25), root: mix(HILL.soil, INK, 0.45), every: 64 }) }),
    tile(t, c, r, x, y, m) {
      if (t === "#") {
        grassTile(c, r, x, y, m);
        return true;
      }
      if (t === "K") {
        rockTile(c, r, x, y, m);
        return true;
      }
      if (t === "A") return textured(GRANITE, c, r, x, y, m, null);
      if (t === "D") return textured(STEP, c, r, x, y, m, null);
      if (t === "v") {
        R(x, y, TILE, TILE, mix(INK, HILL.soil, 0.3));
        if (m.tileAt(c, r - 1) !== "v") for (let k = 0; k < TILE; k += 5) R(x + k, y + 10, 3, 2, HILL.trestle);
        return true;
      }
      return false;
    },
    ledges: {
      u: { body: HILL.bronze, top: HILL.bronzeLight, edge: HILL.bronzeDark, joint: HILL.bronze },
      "=": { body: HILL.granite, top: HILL.graniteLight, edge: HILL.graniteDark, joint: HILL.graniteDark }
    },
    carrier(i, at, v) {
      const d = CARRIERS[i];
      if (!carrierShown(d, v.t)) return;
      tram(at, v.t);
    },
    enemy(e, v) {
      if (!e.alive) return false;
      if (e.def.look !== "magpie") return drawLook(e, v.t);
      drawFoe(e, foeFrame(e, v.t, MAGPIE), MAGPIE.w, MAGPIE.h);
      return true;
    },
    shot: (s, v) => drawLookShot(s, v.enemies[s.by]?.def.look),
    flourish: (age, v) => flourish(age, v),
    // The hill screams, and for whom (order 136, `ekebergHis.ts`).
    dressed: (his) => hisEkeberg(his, { park: G1 * TILE, bank: 12 * TILE, terrace: T * TILE, leaves: OAK_BACK })
  }
};

const AIR: LevelDef["art"]["air"] = { far: ["smoke", "crows"], mid: ["smoke"], back: "leaves", near: "leaves", seed: 29, wind: 0.3 };

/** The clock for drawing, kept up by `back`. */
const VIEW_T = { t: 0 };

/**
 * The tram: Oslo's blue, two sections with their windows lit, a pantograph up to the wire. On the
 * trestle it stays level, its bogies reaching down to the track; it goes down into the cutting, and
 * only what is above the ground there is drawn.
 */
function tram(at: { x: number; y: number }, t: number) {
  const { x, y } = at;
  if (falling.on && TRAMS_AT.length < 6) TRAMS_AT.push({ x, y });
  // The top of the rail under a column of it: the street, the trestle's slope, the stop at the top.
  const ground = (wx: number) => {
    const c = Math.floor(wx / TILE);
    if (c >= 45 && c <= 48) return G1 * TILE;
    if (c >= 18 && c < 45) return Math.max(G1 * TILE, Math.min(G0 * TILE, Math.round(G0 * TILE + ((wx - (18 * TILE + TRAM_W / 2)) / (26 * TILE)) * (G1 - G0) * TILE)));
    return surfaceRow(Math.max(0, c)) * TILE;
  };
  // At the stop at the top it goes in under the ground (columns 45 to 48): nothing of it below that.
  const under = (wx: number) => (Math.floor(wx / TILE) >= 45 && Math.floor(wx / TILE) <= 48 && y > ROOF1 ? G1 * TILE : Infinity);
  // Its side (order 31): one piece from the props kit, held to what shows of it.
  const g = ctx();
  const held = y > ROOF1 && x + TRAM_W > 45 * TILE && x < 49 * TILE;
  if (held) {
    const [a, b, top] = [45 * TILE - view.camX, 49 * TILE - view.camX, G1 * TILE - view.camY];
    g.save();
    g.beginPath();
    g.rect(-9999, -9999, a + 9999, 29999);
    g.rect(b, -9999, 29999, 29999);
    g.rect(a, -9999, b - a, top + 9999);
    g.clip();
  }
  const panes = tramSide(x, y, TRAM_W, 24, 6, 8);
  if (held) g.restore();
  // Its windows are lit after dark, as far as they show.
  for (const p of panes) if (p.y + p.h <= Math.min(under(p.x), under(p.x + p.w - 1))) light(p.x, p.y, p.w, p.h, "window");
  for (let dx = 0; dx < TRAM_W; dx++) {
    const wx = x + dx;
    const clip = under(wx);
    const col = (yy: number, h: number, c: string) => {
      const top = y + yy;
      const end = Math.min(top + h, clip);
      if (end > top) R(wx, top, 1, end - top, c);
    };
    // The bogies, reaching down to the rail wherever it is under them, and their wheels on it.
    if (dx % 32 > 4 && dx % 32 < 12) {
      const gr = Math.min(ground(wx), clip);
      if (gr > y + 24) col(24, gr - y - 24, mix(TRAM.skirt, INK, 0.4));
      if (gr >= y + 27) col(gr - y - 3, 3, dx % 32 === 8 ? METAL.pipe : INK);
    }
  }
  // The pantograph, up to where the wire would be.
  R(x + 20, y - 8, 1, 8, METAL.wire);
  R(x + 16, y - 9, 9, 1, METAL.wire);
  void t;
}
void P;
