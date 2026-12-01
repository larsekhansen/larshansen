import { carrierShown, orbitAngle, type CarrierDef, type Orbit, type Path } from "@larshansen/pixelkit/carrier";
import { keptStrips, seen } from "@larshansen/pixelkit/kept";
import { osloClock } from "@larshansen/pixelkit/oslo";
import { TILE } from "@larshansen/pixelkit/config";
import { R, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { BRICK, GLASS, GROUND, INK, LAMP, LAND, MASONRY, METAL, PAINT, PALETTE, ROOF, SHIMMER, SNOW, STONE, WHITE } from "@larshansen/pixelkit/palette";
import { WOOD_LEDGE, lampPool, type LedgeLook } from "@larshansen/pixelkit/props";
import { STEEL, box as pbox, dot, lamp, prop, railing, tone, type Grid, type Stuff } from "../alive/props";
import { pen, sash } from "../alive/building";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { keepBoxes, type EnemyDef } from "../game/enemies";
import { climbed, drawFjord, drawGulls, drawOsloHills } from "../render/backdrop";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { tbaneDoor } from "../render/furniture";
import { drawLook, drawLookShot } from "../render/looks";
import { mapBuilder } from "./build";
import { QUAY, hash, tile as textured, type Grain } from "../alive/ground";
import { skyBand, underBand } from "../alive/upright";
import { SPARROW, answers, drawAnswers, flock } from "../alive/answers";
import type { BellLedge, LevelDef, View } from "./types";

// Level 3, rune R: Rådhuset, the City Hall's two brick towers. Its idea is the bell on a beat, and
// it climbs: the camera follows him up.
//
// Teach: along the harbour front at Rådhusbrygga, three low bells over the promenade (a fall only
// lands him on it) up onto the ferry terminal's roof, where the brown cheese is; pigeons; a gull that
// throws chips, on its own. Practise: across the water on the island ferry's roof, over the square
// past the e-scooter, and three bells over the fountain's pool. Twist: the window-cleaner's lift up
// the west tower's face (moving ground, as at Langkaia) while a second gull throws, through the
// tower onto the middle roof, then the carillon: bells rising between the towers, a bell that swings
// back across on its rod, more bells, a gull among them. Set piece: the clock tower, ridden up on the
// tip of the clock's own gilded hand, which goes round fast up here, to the balcony, the parapet and
// rune R. The bracteate is on the lantern's roof.
//
//   Q  quay   X  brick   #  the square   =  stone ledges, the parapet   _  wooden ledges   ~  water
//   t T-banen   b  a bench   f  a flag   $  skilling   &  cheese

const COLS = 228;
const ROWS = 52;
/** The square's paving and the water line. */
const G = 48;
/** The middle building's roof, the passage through the west tower above it. */
const ROOF_ROW = 32;
/** The east tower's solid lower block ends here; above it the tower is drawn behind him. */
const BLOCK = 16;
/** Where the harbour comes in again, east of the clock tower's block. */
const EAST_BASIN = 209;
const b = mapBuilder(COLS, ROWS);

// --- The harbour front, the ferry's water, the square with its fountain --------------------------------
b.ground(0, 75, G, "Q");
b.fill(76, 95, G, G + 1, "~").ground(76, 95, G + 2);
b.ground(96, COLS - 1, G);
// The fountain's pool begins under its first bell and ends under its last: he waits for the bells on the
// square, not at the water's edge, and a step off the last bell lands on the square, not in the water.
b.fill(122, 128, G, G + 1, "~").ground(122, 128, G + 2);
// East of the clock tower the square ends at the harbour: a fall from the tower is not free, it is a
// splash, a heart, and back at the flag by the clock.
b.fill(EAST_BASIN, COLS - 1, G, G + 1, "~").ground(EAST_BASIN, COLS - 1, G + 2);
// The ferry terminal's roof, up the three low bells; a deck with a bench a step up.
b.run(28, 34, G - 7, "_");
b.run(59, 61, G - 1, "_");

// --- The City Hall: the west tower with its passage, the middle building, the east tower's block --------
b.ground(161, 172, 14, "X");
b.fill(161, 172, ROOF_ROW - 2, ROOF_ROW - 1, ".");
b.ground(173, 196, ROOF_ROW, "X");
b.ground(197, 208, BLOCK, "X");
// The first ledge on the clock tower, by the last bell.
b.run(193, 196, BLOCK - 1, "=");
// Up the clock tower: the balcony over the clock, the parapet, the lantern's roof.
b.run(199, 206, 8, "=");
b.run(197, 208, 6, "=");
// The lantern on the parapet's corner: too tall to jump onto, so it stops him walking off the tower.
b.fill(206, 208, 3, 5, "N");

// Marks.
b.put(2, G - 1, "t").put(4, G - 1, "S");
b.put(60, G - 2, "b").put(70, G - 1, "i").put(73, G - 1, "f");
b.put(114, G - 1, "i").put(116, G - 1, "f").put(133, G - 1, "f").put(155, G - 1, "i");
b.put(175, ROOF_ROW - 1, "f").put(177, ROOF_ROW - 1, "i").put(180, ROOF_ROW - 1, "b");
b.put(195, BLOCK - 2, "f");
b.put(203, 4, "r").put(207, 1, "o").put(31, G - 8, "&");

// Skilling: up the low bells and along the terminal's roof, over the pigeons and past the thrower, the
// ferry's crossing, the fountain's bells, by the lift, up the carillon, round the clock, the parapet.
const COINS: [number, number][] = [
  [8, 46], [9, 45], [10, 45], [11, 46],
  [17, 44], [21, 43], [25, 41],
  [29, 40], [30, 40], [32, 40], [33, 40], [34, 40],
  [39, 45], [40, 44], [41, 45],
  [51, 46], [52, 45], [53, 46],
  [64, 47], [65, 47],
  [80, 44], [84, 44], [88, 44],
  [100, 46], [101, 45], [102, 44], [103, 45], [104, 46],
  [109, 46], [110, 45], [111, 46],
  [122, 45], [123, 44], [125, 44], [126, 44], [128, 45], [129, 46],
  [135, 46], [136, 45], [137, 46],
  [148, 47], [149, 47],
  [166, 31], [168, 31], [170, 31],
  [182, 29], [185, 28], [188, 26], [191, 25],
  [184, 23], [186, 23], [188, 23],
  [176, 21], [179, 20], [182, 19], [185, 17], [188, 16], [191, 14],
  [200, 9], [203, 7], [206, 9],
  // Over the bottom of the hand's round, a hop above the tower roof: the way back up after a miss.
  [202, 14], [203, 14],
  [199, 5], [201, 5], [205, 5],
  [206, 2]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

const P = PALETTE;
const WATER = G * TILE;
const SQUARE = WATER;

// --- Things that move ----------------------------------------------------------------------------------

/** The island ferry: its roof is the way over; it crosses and comes back, standing a second at each quay. */
export const FERRY_QUAYS = { from: 76 * TILE, to: 92 * TILE };
export const FERRY: Path = {
  kind: "path",
  points: [
    { x: FERRY_QUAYS.from, y: WATER - 28 },
    { x: FERRY_QUAYS.to, y: WATER - 28 },
    { x: FERRY_QUAYS.from, y: WATER - 28 }
  ],
  w: 4 * TILE,
  speed: 2,
  wait: 0,
  offset: 200,
  stops: [
    { at: 0, steps: 60 },
    { at: 1, steps: 60 }
  ]
};
/** The window-cleaner's lift up the west tower's face, from the square to the passage through the tower. */
export const LIFT = { kind: "lift" as const, x: 158 * TILE, top: ROOF_ROW * TILE, bottom: WATER, w: 3 * TILE, speed: 2, wait: 45 };
/** The bell that swings back across between the towers on its long rod: from the right, over the bells, to the left. */
export const SWING_ENDS = { right: 194 * TILE, left: 179 * TILE };
/**
 * It goes round in the bells' own five seconds, standing a second at each end: at the right
 * end while the fourth bell is there, at the left while the bell after the swing is. So a missed
 * swing comes again in a few seconds, not ten.
 */
export const SWING: Path = {
  kind: "path",
  points: [
    { x: SWING_ENDS.right, y: 24 * TILE },
    { x: SWING_ENDS.left, y: 24 * TILE },
    { x: SWING_ENDS.right, y: 24 * TILE }
  ],
  w: 2 * TILE,
  speed: 3,
  wait: 0,
  offset: -20,
  stops: [
    { at: 0, steps: 70 },
    { at: 1, steps: 70 }
  ]
};
/** The clock's gilded hand, two tips going round fast: ridden up its left side and over the top. */
export const CLOCK = { cx: 202 * TILE + 8, cy: 12 * TILE + 8, r: 46, period: 480 };
export const HANDS: Orbit[] = [0, 0.5].map((turn) => ({ kind: "orbit", cx: CLOCK.cx, cy: CLOCK.cy, r: CLOCK.r, w: 2 * TILE, period: CLOCK.period, turn }));
const CARRIERS: CarrierDef[] = [FERRY, LIFT, SWING, ...HANDS];
const SWING_INDEX = 2;

/** A bell's beat: on for two seconds, a second's warning, gone for two; `k` steps it after the one before (and a row may be `shift`ed as a whole). */
const bellAt = (c: number, row: number, k: number, note: number, shift = 0): BellLedge => ({ x: c * TILE, y: Math.round(row * TILE), w: 2 * TILE, on: 120, warn: 60, off: 120, offset: -100 * k + shift, note: note % 5 });
/** Three low bells over the promenade, up to the terminal's roof: nothing lost by a fall. */
export const LOW_BELLS = [bellAt(16, G - 2, 0, 0), bellAt(20, G - 3.5, 1, 1), bellAt(24, G - 5, 2, 2)];
/** Three over the fountain's pool, the first over its near edge and the last over its far edge. */
export const POOL_BELLS = [bellAt(121, G - 2, 0, 1), bellAt(124, G - 2.5, 1, 2), bellAt(127, G - 2, 2, 3)];
/** The carillon between the towers: four up from the middle roof, the swinging bell, five more up to the clock tower. */
export const CARILLON = [
  bellAt(182, ROOF_ROW - 2, 0, 0),
  bellAt(185, ROOF_ROW - 3.5, 1, 1),
  bellAt(188, ROOF_ROW - 5, 2, 2),
  bellAt(191, ROOF_ROW - 6.5, 3, 3),
  // The five after the swing, two and a half seconds behind the first four: there when the swing has crossed.
  bellAt(176, 22.5, 0, 4, -150),
  bellAt(179, 21, 1, 0, -150),
  bellAt(182, 19.5, 2, 1, -150),
  bellAt(185, 18, 3, 2, -150),
  bellAt(188, 16.5, 4, 3, -150),
  bellAt(191, 15, 5, 4, -150)
];
export const BELLS: BellLedge[] = [...LOW_BELLS, ...POOL_BELLS, ...CARILLON];

// --- Enemies: pigeons, a gull that throws chips, the e-scooter, a second thrower by the lift, gulls -------
export const ENEMIES: EnemyDef[] = [
  { kind: "walker", look: "pigeon", c: 10, r: G - 1, range: 2 },
  { kind: "thrower", look: "gull", c: 40, r: G - 1, period: 180 },
  { kind: "walker", look: "pigeon", c: 52, r: G - 1, range: 2, dir: -1 },
  { kind: "flyer", look: "gull", c: 85, r: G - 5, range: 3, rise: 6, period: 170 },
  { kind: "walker", look: "scooter", c: 105, r: G - 1, range: 2, speed: 0.7, w: 14, h: 12 },
  { kind: "walker", look: "pigeon", c: 110, r: G - 1, range: 1 },
  { kind: "walker", look: "pigeon", c: 140, r: G - 1, range: 1 },
  { kind: "thrower", look: "gull", c: 146, r: G - 1, period: 200, offset: 60 },
  { kind: "flyer", look: "gull", c: 180, r: 27, range: 1, rise: 6, period: 160 }
];

// --- Art ------------------------------------------------------------------------------------------------

/** A ledge of brick or stone on the towers. */
const BRICK_LEDGE: LedgeLook = { body: MASONRY.lintel, top: MASONRY.worn, edge: mix(MASONRY.lintel, INK, 0.4), joint: BRICK.course };

/** The ferry: a white hull with a red band, a row of lit windows, the wheelhouse, its funnel; the roof he rides. */
function ferry(at: { x: number; y: number }) {
  const { x, y } = at;
  // Drawn once, plate by plate (order 28): the hull's plates and their seams, its raked bow and stern, the red band lit on
  // its top, the waterline's shade; the saloon's windows in their frames; the roof he rides (the page paints it); the
  // rail round it; the funnel lit on its left.
  prop("ferry", [FERRY_WHITE], "", 100, 41, x - 18, y - 12, (g) => {
    const F = (i: number) => tone(FERRY_WHITE, i);
    for (let r = 0; r < 14; r++) {
      const rake = Math.max(0, 6 - r);
      for (let i = 2 + rake; i < 98 - rake; i++) {
        let c = r === 0 ? F(3) : r === 6 || r === 7 ? (r === 6 ? BAND_LIT : BAND) : r >= 12 ? F(1) : F(2);
        if (r > 0 && r < 12 && r !== 6 && r !== 7 && (i - 2) % 16 === 0) c = F(1);
        if (r === 8) c = mix(PAINT.ferryRed, INK, 0.3);
        dot(g, i, 24 + r, c);
      }
    }
    for (let i = 4; i < 96; i++) pbox(g, i, 38, 1, 2, F(0));
    // The saloon, its windows framed.
    pbox(g, 20, 15, 60, 9, F(2));
    pbox(g, 20, 15, 1, 9, F(3));
    pbox(g, 79, 15, 1, 9, F(1));
    for (let wx = 24; wx < 76; wx += 8) {
      pbox(g, wx - 1, 16, 7, 6, F(1));
      pbox(g, wx, 17, 5, 4, GLASS.pane);
      dot(g, wx, 17, mix(GLASS.pane, WHITE, 0.4));
    }
    // The roof and the rail round it.
    pbox(g, 18, 12, 64, 3, F(1));
    pbox(g, 18, 12, 64, 1, F(3));
    pbox(g, 18, 7, 64, 1, F(1));
    for (let rx = 20; rx < 80; rx += 6) pbox(g, rx, 8, 1, 4, F(1));
    // The funnel: red, its top black, lit on its left, a white band.
    pbox(g, 70, 0, 6, 8, BAND);
    pbox(g, 70, 0, 6, 2, INK);
    pbox(g, 70, 2, 1, 6, mix(PAINT.ferryRed, WHITE, 0.25));
    pbox(g, 70, 4, 6, 1, F(2));
  });
  for (let wx = x + 6; wx < x + 58; wx += 8) light(wx, y + 5, 5, 4);
}
/** The ferry's red band and funnel (order 33): a shade darker than the kit's ferry red, with a lighter lit top, so they stand 12 and
 * more off the warning red, which is what hurts (the kit's was 6.1 from it: ADR 0044, `render/warning.test.ts`). */
const BAND = mix(PAINT.ferryRed, INK, 0.18);
const BAND_LIT = mix(PAINT.ferryRed, WHITE, 0.3);
/** The ferry's white paint. */
const FERRY_WHITE: Stuff = { name: "ferry white", ramp: [mix(PAINT.ferryShade, INK, 0.25), PAINT.ferryShade, PAINT.ferryWhite, WHITE] };

/** The window-cleaner's gondola: a steel cradle on two ropes from a davit on the tower top. */
function gondola(at: { x: number; y: number }) {
  const { x, y } = at;
  const top = 14 * TILE - 6;
  R(x + 6, top - 4, 3 * TILE + 2, 3, METAL.pipe);
  R(x + 3 * TILE + 6, top - 10, 3, 10, METAL.pipe);
  for (const rx of [x + 6, x + 3 * TILE - 7]) R(rx, top, 1, y - top - 8, METAL.chain);
  // The cradle (order 28): its floor of steel plates lit on top, its rail a line with a glint, three posts, a blue bucket.
  prop("gondola", [STEEL], "", 3 * TILE, 13, x, y - 9, (g) => {
    const S = (i: number) => tone(STEEL, i);
    for (let i = 0; i < 3 * TILE; i++) {
      dot(g, i, 0, i % 11 === 3 ? S(3) : S(2));
      dot(g, i, 9, mix(METAL.pipe, WHITE, 0.35));
      dot(g, i, 10, i % 8 === 0 ? S(0) : S(1));
      dot(g, i, 11, S(1));
      dot(g, i, 12, S(0));
    }
    for (const px of [0, 3 * TILE - 2, 24]) {
      pbox(g, px, 1, 1, 8, S(3));
      pbox(g, px + 1, 1, 1, 8, S(1));
    }
    pbox(g, 34, 4, 6, 5, PAINT.tbane);
    pbox(g, 34, 4, 6, 1, mix(PAINT.tbane, WHITE, 0.4));
  });
}

// The carillon's bells (order 52): bronze, as a carillon's are, each hung by iron straps from its oak yoke (the yoke is what he
// stands on: its top where it was, the page's paint on it), sized by its note, the lowest the largest: a rounded crown, the
// shoulder and its mouldings, a band of lettering too small to read, the waist flaring to the sound bow and the lip, lit down its
// left, in shade at its right, the lip's shadow under it; the clapper's ball under the mouth. Gold was 7 from the paint's yellow
// (named in the palette test); bronze is 12 or more off every role. One piece for each note and each of its sways, copied.

/** The bells' bronze, a little gone toward olive: its shadow, its shade, its face, its light. */
const BELL_BRONZE: Stuff = { name: "bell bronze", ramp: [mix("#6b5a3c", INK, 0.35), "#6b5a3c", "#857552", mix("#857552", "#c8c0a0", 0.35)] };
/** Worn bronze catching the light: a cool pale, 12 off a coin's glint (a warmer one comes within 10). */
const BELL_SHINE = "#dcd8cc";
/** Their yokes' oak and iron. */
const YOKE: Stuff = { name: "bell yoke", ramp: [mix(P.woodDark, INK, 0.35), P.woodDark, mix(P.woodDark, METAL.chain, 0.3)] };
/** How large each note's bell is: its height and its lip's half-width. */
const BELL_SIZE = [
  [13, 12],
  [12, 11],
  [11, 10],
  [10, 9],
  [9, 8]
] as const;

/** A bronze bell under its oak yoke (the yoke is what he stands on), swaying a pixel when he is on it. */
function bellShape(x: number, y: number, w: number, note: number, swayOn: boolean, t: number) {
  const sway = swayOn && !view.reduced ? (Math.floor(t / 6) % 2 ? 1 : -1) : 0;
  const [bh, half] = BELL_SIZE[note % 5];
  prop("bell", [BELL_BRONZE, YOKE], `${note % 5}|${sway}|${w}`, w, 4 + 1 + bh + 3, Math.round(x), Math.round(y), (g) => {
    const B = (i: number) => tone(BELL_BRONZE, i);
    const Y = (i: number) => tone(YOKE, i);
    // The yoke: oak, its grain, iron bands at its ends with their bolts (its top two rows are under the paint).
    for (let i = 0; i < w; i++) {
      const band = i < 3 || i >= w - 3;
      for (let r = 0; r < 4; r++) dot(g, i, r, band ? (r === 3 ? Y(0) : i % 3 === 1 && r === 2 ? Y(2) : METAL.chain) : r === 3 ? Y(0) : (i * 7 + r * 3) % 11 === 0 ? Y(0) : Y(1));
    }
    const cx = w / 2 + sway;
    // The iron straps from the yoke to the crown.
    for (const sx of [Math.round(cx - 3), Math.round(cx + 2)]) dot(g, sx, 4, METAL.chain);
    // The bell, row by row: its profile from the crown to the lip, lit down its left.
    for (let r = 0; r < bh; r++) {
      const tt = r / (bh - 1);
      const p = r === 0 ? 0.32 : 0.42 + 0.08 * tt + (tt > 0.55 ? ((tt - 0.55) / 0.45) ** 2 * 0.5 : 0);
      const hw = Math.max(2, Math.round(half * p));
      const a = Math.round(cx - hw);
      const b = Math.round(cx + hw) - 1;
      for (let i = a; i <= b; i++) {
        const u = (i - a) / Math.max(1, b - a);
        let c = u < 0.18 ? B(3) : u < 0.55 ? B(2) : u < 0.85 ? B(1) : B(0);
        if (r === 0) c = u < 0.5 ? B(3) : B(1);
        // The mouldings at the shoulder and the sound bow, and the band of lettering between them.
        if (r === 2 || r === bh - 3) c = u < 0.85 ? B(3) : B(1);
        if (r === 3 && bh > 10 && u > 0.15 && u < 0.85) c = (i + r) % 2 ? B(1) : B(2);
        if (r === bh - 1) c = u < 0.2 ? B(2) : B(0);
        // Order 55: the shine of bronze worn bright, two pixels down the shoulder and two along the sound bow on the lit side, where the
        // light catches it (the bells were the level's brightest things in gold; in bronze they stood dull against the sky).
        if (((r === 1 || r === 2) && i === a + 1) || (r === bh - 3 && (i === a + 1 || i === a + 2))) c = BELL_SHINE;
        dot(g, i, 5 + r, c);
      }
    }
    // The clapper's ball under the mouth.
    const kx = Math.round(cx) - 1;
    dot(g, kx, 5 + bh, METAL.keyhole);
    dot(g, kx + 1, 5 + bh, METAL.keyhole);
    dot(g, kx, 6 + bh, METAL.keyhole);
    dot(g, kx + 1, 6 + bh, METAL.chain);
  });
}

/** A bell of the carillon on its beat: the rod it hangs from, the bell, the warning shimmer; gone, a faint outline waits. */
function bell(i: number, v: View) {
  const bl = BELLS[i];
  const phase = timedPhase(v.t, bl);
  const cx = bl.x + bl.w / 2;
  // The iron rod it hangs from, always there; over the promenade and the pool a gallows of iron.
  R(cx, bl.y - 40, 1, 40, METAL.chain);
  R(cx - 6, bl.y - 41, 13, 1, METAL.chain);
  if (phase === "off") {
    for (let x = bl.x; x < bl.x + bl.w; x += 3) R(x, bl.y, 1, 1, mix(tone(BELL_BRONZE, 2), P.water, 0.5));
    return;
  }
  const on = Math.abs(v.him.x - cx) < bl.w / 2 + 5 && Math.abs(v.him.y + 7 - bl.y) < 2;
  bellShape(bl.x, bl.y, bl.w, bl.note ?? 0, on || v.flourish !== null, v.t);
  if (phase === "warn" && (view.reduced || Math.floor(v.t / 8) % 2 === 0)) {
    const x = bl.x - 2;
    const y = bl.y - 2;
    const w = bl.w + 4;
    const h = 22;
    R(x, y, w, 2, SHIMMER);
    R(x, y + h - 2, w, 2, SHIMMER);
    R(x, y, 2, h, SHIMMER);
    R(x + w - 2, y, 2, h, SHIMMER);
  }
}

/** The swinging bell: the same bell, its rod long, from a beam high over the middle roof. */
function swingingBell(at: { x: number; y: number }, v: View) {
  const pivot = { x: 186 * TILE + 8, y: 9 * TILE };
  const cx = at.x + TILE;
  // The rod from the beam to the bell, drawn as a line of chain links.
  const n = Math.max(Math.abs(cx - pivot.x), Math.abs(at.y - pivot.y));
  for (let k = 0; k < n; k += 3) R(Math.round(pivot.x + ((cx - pivot.x) * k) / n), Math.round(pivot.y + ((at.y - pivot.y) * k) / n), 1, 2, METAL.chain);
  R(pivot.x - 3, pivot.y - 2, 7, 3, P.woodDark);
  const on = Math.abs(v.him.x - cx) < TILE + 5 && Math.abs(v.him.y + 7 - at.y) < 2;
  bellShape(at.x, at.y, 2 * TILE, 1, on, v.t);
}

/** The tip of the clock's hand: a small gilded step, and the hand back to the clock's middle. */
function handTip(i: number, at: { x: number; y: number }) {
  const tx = at.x + TILE;
  const n = Math.max(Math.abs(tx - CLOCK.cx), Math.abs(at.y + 2 - CLOCK.cy));
  for (let k = 0; k < n; k++) R(Math.round(CLOCK.cx + ((tx - CLOCK.cx) * k) / n), Math.round(CLOCK.cy + ((at.y + 2 - CLOCK.cy) * k) / n), 2, 2, i ? METAL.goldDark : METAL.gold);
  R(at.x, at.y, 2 * TILE, 4, METAL.gold);
  R(at.x, at.y, 2 * TILE, 1, METAL.goldLight);
  R(at.x, at.y + 3, 2 * TILE, 1, METAL.goldDark);
  R(at.x + 2, at.y + 4, 2 * TILE - 4, 1, METAL.goldDark);
}

/** Tall windows in the brick, in rows, lit after dark. */
function windows(c0: number, c1: number, r0: number, r1: number, every = 2) {
  for (let r = r0; r <= r1; r += 3)
    for (let c = c0; c <= c1; c += every) {
      const x = c * TILE + 5;
      const y = r * TILE + 3;
      R(x - 1, y - 1, 8, 13, mix(BRICK.red, WHITE, 0.25));
      R(x, y, 6, 11, GLASS.farWindow);
      R(x + 3, y, 1, 11, mix(BRICK.red, WHITE, 0.25));
      light(x, y, 3, 11);
      light(x + 4, y, 2, 11);
    }
}

/**
 * A relief in pale granite set into the brick, as the town hall has on its walls: a row of figures at
 * work, cut shallow, their lit edges on the left.
 */
function relief(x: number, y: number, w: number, h: number) {
  const stone = MASONRY.worn;
  const cut = mix(stone, INK, 0.22);
  R(x - 2, y - 2, w + 4, h + 4, mix(BRICK.red, INK, 0.35));
  R(x - 1, y - 1, w + 2, h + 2, MASONRY.lintel);
  R(x, y, w, h, stone);
  for (let fx = x + 3, k = 0; fx + 9 < x + w; fx += 13, k++) {
    // Each figure: a head, a body, arms raised or down by turn, something held.
    R(fx + 3, y + 2, 3, 3, cut);
    R(fx + 2, y + 5, 5, h - 7, cut);
    R(fx + 2, y + 5, 1, h - 7, mix(stone, WHITE, 0.35));
    const up = k % 3 === 1;
    R(fx, up ? y + 2 : y + 6, 2, 4, cut);
    R(fx + 7, up ? y + 2 : y + 6, 2, 4, cut);
    if (k % 2 === 0) R(fx + 9, y + 4, 2, h - 6, cut);
  }
  R(x, y + h - 2, w, 2, mix(stone, INK, 0.12));
}

/** The towers' faces between the windows: lighter brick down their corners, and the reliefs over the passage and the middle building. */
function townHallFaces() {
  for (const [x, w, c] of [
    [161 * TILE, 3, mix(BRICK.red, WHITE, 0.18)],
    [173 * TILE - 3, 3, mix(BRICK.red, INK, 0.25)],
    [167 * TILE - 2, 4, mix(BRICK.red, INK, 0.12)]
  ] as const) {
    R(x, 14 * TILE + 2, w, (ROOF_ROW - 2) * TILE - 14 * TILE - 2, c);
    R(x, ROOF_ROW * TILE, w, G * TILE - ROOF_ROW * TILE, c);
  }
  relief(162 * TILE + 4, 28 * TILE - 6, 10 * TILE - 8, 22);
  relief(175 * TILE + 6, 33 * TILE + 4, 19 * TILE - 12, 22);
  // Under the west tower's roof: a cornice of pale stone, and a row of small square windows, lit at night.
  const top = 14 * TILE;
  R(161 * TILE, top + 2, 12 * TILE, 3, MASONRY.worn);
  R(161 * TILE, top + 5, 12 * TILE, 1, mix(BRICK.red, INK, 0.4));
  for (let x = 162 * TILE + 6; x < 172 * TILE; x += 12) {
    R(x - 1, top + 8, 7, 7, MASONRY.worn);
    R(x, top + 9, 5, 5, GLASS.farWindow);
    light(x, top + 9, 5, 5);
  }
}

/** The clock tower over its block: brick drawn behind him, in courses, up to the parapet. Thousands of rectangles: kept as strips (ADR 0036, 0041). */
function upperTower() {
  keptStrips("rh-upper", 197 * TILE, 6 * TILE, 12 * TILE, (BLOCK - 6) * TILE, upperTowerBrick);
}
function upperTowerBrick() {
  const x0 = 197 * TILE;
  const x1 = 209 * TILE;
  for (let y = 6 * TILE; y < BLOCK * TILE; y++) {
    const course = Math.floor(y / 4);
    R(x0, y, x1 - x0, 1, y % 4 === 3 ? BRICK.course : mix(BRICK.red, INK, 0.08));
    for (let x = x0 + (course % 2) * 4; x < x1; x += 8) if (y % 4 !== 3) R(x, y, 1, 1, BRICK.course);
  }
  R(x0, 6 * TILE, 2, (BLOCK - 6) * TILE, mix(BRICK.red, WHITE, 0.2));
  R(x1 - 2, 6 * TILE, 2, (BLOCK - 6) * TILE, mix(BRICK.red, INK, 0.3));
}

/**
 * The clock tower's face below the clock (order 20: brick and small windows, nothing else): bands of paler
 * brick across it between the rows of windows, the brick between the window columns stepped forward in
 * lighter piers, and a plaque of granite over its foot. Kept as strips, drawn once (ADR 0036). Nothing on it
 * looks standable: the bands are flush, with no shadow under them, none of the standing top's colours.
 */
function clockTowerFace() {
  keptStrips("rh-face", 197 * TILE, BLOCK * TILE, 12 * TILE, (G - BLOCK) * TILE, () => {
    const x0 = 197 * TILE;
    const x1 = 209 * TILE;
    // The piers between the window columns (windows at 198, 201, 204, 207).
    for (const c of [199.75, 202.75, 205.75]) {
      const x = Math.round(c * TILE);
      R(x, BLOCK * TILE, 4, (G - BLOCK) * TILE, mix(BRICK.red, WHITE, 0.12));
      R(x + 3, BLOCK * TILE, 1, (G - BLOCK) * TILE, mix(BRICK.red, INK, 0.18));
    }
    // Bands of paler brick between the rows of windows (rows 19, 22, ... 43), flush with the wall: no shadow
    // under them, so they read as wall and not as ledges.
    for (let r = 18; r <= 45; r += 9) R(x0, r * TILE + 8, x1 - x0, 2, mix(BRICK.red, MASONRY.worn, 0.3));
    // A plaque over the foot, with the city's arms cut shallow in it.
    const px = 200 * TILE + 4;
    const py = 46 * TILE + 2;
    R(px - 1, py - 1, 4 * TILE + 2, 12, MASONRY.lintel);
    R(px, py, 4 * TILE, 10, MASONRY.worn);
    R(px + 4 * TILE / 2 - 4, py + 2, 8, 6, mix(MASONRY.worn, INK, 0.2));
    R(px + 4 * TILE / 2 - 2, py + 3, 4, 3, mix(MASONRY.worn, WHITE, 0.3));
  });
}

/** The clock on the east tower: a big cream face rimmed in gold, hour marks, the hour hand at Oslo's time. */
function clock(v: View) {
  const { cx, cy } = CLOCK;
  const r = 30;
  for (let dy = -r - 3; dy <= r + 3; dy++) {
    const w = Math.floor(Math.sqrt((r + 3) * (r + 3) - dy * dy));
    R(cx - w, cy + dy, w * 2 + 1, 1, METAL.goldDark);
  }
  for (let dy = -r; dy <= r; dy++) {
    const w = Math.floor(Math.sqrt(r * r - dy * dy));
    R(cx - w, cy + dy, w * 2 + 1, 1, PAINT.trim);
  }
  for (let h = 0; h < 12; h++) {
    const a = (h / 12) * Math.PI * 2;
    const big = h % 3 === 0;
    R(Math.round(cx + Math.sin(a) * (r - 4)) - (big ? 1 : 0), Math.round(cy - Math.cos(a) * (r - 4)) - (big ? 1 : 0), big ? 3 : 2, big ? 3 : 2, INK);
  }
  // The hour hand keeps Oslo's time; the long gilded hand is the one he rides, drawn with its tips.
  const c = osloClock(v.now);
  const turn = v.flourish !== null && !view.reduced ? v.flourish / 30 : (c.hour % 12) / 12;
  const a = turn * Math.PI * 2;
  for (let k = 0; k <= 16; k++) R(Math.round(cx + Math.sin(a) * k), Math.round(cy - Math.cos(a) * k), 2, 2, INK);
  R(cx - 2, cy - 2, 4, 4, METAL.gold);
}

/** The east tower's top: the parapet's merlons (the lantern on its corner is the map's), the balcony's railing. */
function towerTop() {
  const y = 6 * TILE;
  for (let x = 197 * TILE; x < 206 * TILE - 4; x += 8) {
    R(x, y - 5, 5, 5, BRICK.red);
    R(x, y - 5, 5, 1, mix(BRICK.red, WHITE, 0.3));
  }
  // The balcony's railing over the clock: cast-iron bars under a rail (order 28).
  railing("bars", 199 * TILE, 207 * TILE, 8 * TILE - 8, 8, 16);
}

/** The lantern on the clock tower's corner, a tile at a time: white walls, its lit window, a copper roof. */
function lantern(c: number, r: number, x: number, y: number, snow: boolean) {
  R(x, y, TILE, TILE, PAINT.trim);
  // Plaster in courses, a pilaster at each corner, a cornice under the roof.
  for (let yy = y + 5; yy < y + TILE; yy += 6) R(x, yy, TILE, 1, mix(PAINT.trim, INK, 0.08));
  if (c === 206) R(x, y, 3, TILE, mix(PAINT.trim, INK, 0.12));
  if (c === 208) R(x + TILE - 3, y, 3, TILE, mix(PAINT.trim, INK, 0.25));
  if (r === 5) R(x, y + TILE - 3, TILE, 3, MASONRY.lintel);
  if (r === 3) {
    const wide = c === 206 || c === 208 ? 2 : 0;
    const left = c === 206 ? 2 : 0;
    R(x - left, y + 5, TILE + wide, 2, MASONRY.worn);
    R(x - left, y, TILE + wide, 4, snow ? SNOW.lying : METAL.copper);
    R(x - left, y, TILE + wide, 1, METAL.copperLight);
    R(x - left, y + 4, TILE + wide, 1, METAL.copperDark);
  }
  if (r === 4 && c === 207) {
    // Its window, lit: two tall panes under a round head.
    R(x - 6, y + 1, 28, 14, MASONRY.lintel);
    R(x - 4, y + 3, 10, 11, LAMP);
    R(x + 10, y + 3, 10, 11, LAMP);
    light(x - 4, y + 3, 24, 11, "soft");
  }
}

/** The quay's granite under the paving: blocks in courses eight pixels high, joints offset, a block a shade off here and there, each lit on its top (order 26: from the textured set). */
const QUAY_STONE: Grain = {
  name: "rh-quay",
  kind: "blocks",
  ramp: [mix(MASONRY.gatePost, INK, 0.2), mix(MASONRY.gatePost, INK, 0.1), mix(MASONRY.gatePost, INK, 0.04), mix(MASONRY.gatePost, WHITE, 0.08), mix(MASONRY.gatePost, WHITE, 0.2)],
  h: 8,
  w: 16,
  off: 8
};

/**
 * On an upright screen (order 46): a summer day over the fjord: high streaks, small clouds far off over the islands, the air thick
 * toward the horizon, a few gulls; under the square and the quay, the granite going down to its shaded courses and an old water main.
 */
// Order 58: and by day fair-weather clouds high over him, nearer than the far ones (`near`, `alive/upright.ts`).
const UPRIGHT_SKY = { streaks: 2, far: 4, birds: "few", haze: 100, near: 2, seed: 3 } as const;
const UNDER = {
  letters: "#Q",
  from: 2,
  over: 110,
  dark: "#17161a",
  most: 0.85,
  deep: { "#": [QUAY_STONE.ramp[1], QUAY_STONE.ramp[0]], Q: [QUAY.ramp[1], QUAY.ramp[0]] },
  pipe: { depth: 3, tones: [mix(PALETTE.ironDark, MASONRY.gatePost, 0.3), mix(PALETTE.iron, MASONRY.gatePost, 0.2), PALETTE.ironDark] as const }
};

/** The passage through the west tower: dark, with a lamp on its wall. */
function passage() {
  R(161 * TILE, (ROOF_ROW - 2) * TILE, 12 * TILE, 2 * TILE, mix(BRICK.red, INK, 0.65));
  for (let x = 163 * TILE; x < 172 * TILE; x += 48) {
    R(x, (ROOF_ROW - 2) * TILE + 6, 3, 4, LAMP);
    light(x, (ROOF_ROW - 2) * TILE + 6, 3, 4, "soft");
  }
}

/**
 * The ferry terminal at Rådhusbrygga (order 53): a harbour kiosk of painted planks, mint boards with their joints and grain on a footing
 * of stone at the water, white corner boards and a fascia under the roof he stands on (the map's ledge: nothing lit of its own there),
 * two windows framed in white with their sills, the doorway, the ticket window's board over it in lit letters (blocks, no words), a
 * timetable in its case on the wall. One piece of the props kit; its windows and its board lit after dark.
 */
const KIOSK = { x: 28 * TILE, w: 7 * TILE, top: (G - 7) * TILE + 5 };
const KIOSK_BOARDS: Stuff = { name: "kiosk boards", ramp: [mix(PAINT.mintLine, INK, 0.3), PAINT.mintLine, PAINT.mint, mix(PAINT.mint, PAINT.mintLine, 0.45)] };
const KIOSK_TRIM: Stuff = { name: "kiosk trim", ramp: [mix(PAINT.trim, INK, 0.3), mix(PAINT.trim, INK, 0.16), mix(PAINT.trim, INK, 0.06), PAINT.trim] };
const KIOSK_GLASS: Stuff = { name: "kiosk glass", ramp: [mix(GLASS.pane, INK, 0.35), mix(GLASS.pane, INK, 0.15), mix(GLASS.pane, WHITE, 0.3)] };
const KIOSK_STONE: Stuff = { name: "kiosk footing", ramp: [mix(STONE.dark, INK, 0.2), STONE.dark, STONE.base, STONE.light] };
/** Its windows (their glass's top left, 14 x 10). */
const KIOSK_PANES = [KIOSK.x + 12, KIOSK.x + 40];
function kioskFront(g: Grid) {
  const { x, w, top } = KIOSK;
  const h = WATER - top;
  const B = (i: number) => tone(KIOSK_BOARDS, i);
  const T = (i: number) => tone(KIOSK_TRIM, i);
  for (let y = 0; y < h; y++)
    for (let i = 0; i < w; i++) {
      let c = (i - 3) % 4 === 0 ? B(1) : hash(i >> 2, (i - 3) % 4, y >> 2, 81) < 0.12 ? B(3) : B(2);
      if (y < 5) c = y === 0 ? T(1) : y === 4 ? T(0) : T(2);
      if (i < 2) c = i === 0 ? T(3) : T(2);
      else if (i >= w - 2) c = i === w - 1 ? T(1) : T(2);
      if (y >= h - 4) c = y === h - 4 ? tone(KIOSK_STONE, 3) : i === w - 1 ? tone(KIOSK_STONE, 0) : hash(i >> 3, y, 2, 81) < 0.2 ? tone(KIOSK_STONE, 1) : tone(KIOSK_STONE, 2);
      dot(g, i, y, c);
    }
  const p = pen(g, x, top);
  for (const wx of KIOSK_PANES) {
    sash(p, { frame: KIOSK_TRIM, glass: KIOSK_GLASS, wall: KIOSK_BOARDS }, wx - 1, top + 13, 16, 12, { transom: 5 });
  }
  // The doorway, dark, in its white frame; the board over it, its letters lit (blocks, no words).
  for (let y = top + 22; y < WATER - 4; y++)
    for (let i = -2; i < 20; i++) p.at(x + 74 + i, y, i < 0 ? T(i === -2 ? 3 : 2) : i >= 18 ? T(i === 19 ? 1 : 2) : y === top + 22 ? T(3) : y === top + 23 ? T(1) : i === 9 ? mix(PAINT.mint, INK, 0.6) : mix(PAINT.mint, INK, 0.5));
  p.run(x + 72, top + 6, 26, 8, INK);
  p.run(x + 72, top + 6, 26, 1, mix(INK, PAINT.trim, 0.3));
  for (let i = 0; i < 4; i++) p.run(x + 75 + i * 5, top + 9, 3, 2, PAINT.trim);
  // A timetable in its case: a dark frame, the pale sheet, lines of type too small to read.
  p.run(x + 60, top + 28, 9, 12, mix(PAINT.mintLine, INK, 0.5));
  p.run(x + 61, top + 29, 7, 10, mix(PAINT.trim, INK, 0.08));
  for (let k = 0; k < 4; k++) p.run(x + 62, top + 31 + k * 2, k % 2 ? 4 : 5, 1, mix(PAINT.trim, INK, 0.4));
}
function terminal() {
  const { x, w, top } = KIOSK;
  if (!seen(x - 4, x + w + 4)) return;
  prop("harbour kiosk", [KIOSK_BOARDS, KIOSK_TRIM, KIOSK_GLASS, KIOSK_STONE], "radhusbrygga", w, WATER - top, x, top, kioskFront);
  for (const wx of KIOSK_PANES)
    for (const [dx, dy, lw, lh] of [[0, 0, 7, 4], [8, 0, 6, 4], [0, 6, 7, 4], [8, 6, 6, 4]] as const) light(wx + dx, top + 14 + dy, lw, lh);
  light(x + 74, top + 7, 22, 6, "soft");
}

/** The fountain in the square's pool: a stone basin edge and a figure in green bronze on a plinth in the middle. */
function fountain(t: number) {
  const x0 = 122 * TILE;
  const x1 = 129 * TILE;
  R(x0 - 4, WATER - 4, 4, 4, MASONRY.lintel);
  R(x1, WATER - 4, 4, 4, MASONRY.lintel);
  const cx = 126 * TILE;
  R(cx - 6, WATER - 10, 12, 10, MASONRY.lintel);
  R(cx - 3, WATER - 28, 6, 18, METAL.copperDark);
  R(cx - 2, WATER - 33, 4, 5, METAL.copper);
  if (view.reduced) return;
  for (let i = 0; i < 6; i++) {
    const k = ((t * 0.6 + i * 8) % 24) / 24;
    R(cx - 1 + Math.round((i - 2.5) * k * 5), WATER - 34 - Math.round(Math.sin(k * Math.PI) * 10), 1, 2, P.foam);
  }
}

const LAMPS = [12, 46, 66, 100, 118, 140, 152].map((c) => c * TILE + 6);
/**
 * What answers him on the empty square (order 54, `alive/answers.ts`): sparrows on the square's lamps' hats (the hat's top is 43
 * pixels over the setts, its middle a pixel right of the post: `lamp("square")`) and a few pecking on the promenade lift off as he
 * comes by, and are back once he has long gone. Small and brown, never near the glammed pigeons' and gull's stretches (columns 8 to
 * 12, 40 and 50 to 54), so they are not taken for them.
 */
const onLamp = (c: number, n: number) => Array.from({ length: n }, (_, k) => ({ x: c * TILE + 6 + 1 + (n > 1 ? (k ? 3 : -3) : 0), y: SQUARE - 43, facing: (k ? -1 : 1) as 1 | -1 }));
const ANSWERS = answers("radhuset", [
  flock("sparrows on the lamp at 12", SPARROW, onLamp(12, 1), { reach: 30 }),
  flock("sparrows on the lamp at 46", SPARROW, onLamp(46, 2), { reach: 30 }),
  flock("sparrows on the lamp at 66", SPARROW, onLamp(66, 2), { reach: 30 }),
  flock(
    "sparrows pecking on the promenade",
    SPARROW,
    [20, 23, 25, 28].map((c, k) => ({ x: c * TILE + ((k * 5) % 9), y: SQUARE, facing: (k % 2 ? -1 : 1) as 1 | -1 })),
    { reach: 36 }
  ),
  flock(
    "sparrows pecking by the terminal",
    SPARROW,
    // Order 56: two before the bench (left of the bollard) and one between it and the coin past it, a tile or more from both (they
    // pecked beside them).
    [908, 916, 1000].map((x, k) => ({ x, y: SQUARE, facing: (k % 2 ? 1 : -1) as 1 | -1 })),
    { reach: 36 }
  )
  // Rings on the harbour where he lands on the quay's edge were tried (order 54) and taken out: the ferry lies at the quay's edge and
  // the harbour's own sparkle is everywhere on its surface, so they did not read.
]);

// --- The far view (order 43) ----------------------------------------------------------------------------
// From the harbour front by Rådhusplassen, looking out over Pipervika: Akershus on its rock to the east, the way he came along
// the line (on the map it stands to Rådhuset's left), Aker Brygge's wharf and Tjuvholmen's sloping glass roofs to the west,
// Hovedøya low and wooded out on the fjord, Nesodden's hills beyond. As the view climbs the towers the far layers rise with it
// (`climbed`, as Akershus's do), so from the parapet the harbour lies under the horizon instead of sinking out of the view.

/** How far the far layers rise as the view climbs the towers. */
const up = () => climbed(ROWS * TILE, ROWS * TILE);

/** Akershus across the harbour: its rock and bastions to the water, trees on its shoulders, the white castle, its towers' spires in old copper. */
const akershus = () =>
  farPiece("radhuset akershus", 74, 48, (b) => {
    const wash = mix(PAINT.trim, STONE.light, 0.3);
    // The rock it stands on, falling to the water at both ends; lit on its left.
    for (let x = 0; x < 74; x++) {
      const top = Math.round(3 + 7 * Math.pow(Math.sin((Math.PI * x) / 73), 0.6));
      b.fill(x, 1, 1, top, x < 24 ? STONE.light : x < 54 ? STONE.base : STONE.dark);
      if ((x * 5) % 7 === 0) b.dot(x, Math.max(1, top - 2), STONE.mortar);
    }
    // The bastions: stone in courses, leaning back from the water, battlements along their top.
    for (let x = 8; x < 66; x++) {
      const lean = x < 12 ? 12 - x : x > 61 ? x - 61 : 0;
      b.fill(x, 1, 8, 14 - lean, x < 30 ? STONE.light : STONE.base);
      for (let u = 9; u < 14 - lean; u += 3) if ((x + u) % 5) b.dot(x, u, STONE.dark);
      if (!lean && x % 3 === 0) b.dot(x, 15, x < 30 ? lighter(STONE.light) : STONE.light);
    }
    // Trees on the rock's shoulders, in clumps.
    for (const [x0, w] of [[0, 10], [64, 10]] as const)
      for (let k = 0; k < w; k++) {
        const h = 4 + Math.round(3 * Math.sin((Math.PI * k) / (w - 1))) + ((k * 7) % 3 === 0 ? 1 : 0);
        b.fill(x0 + k, 1, 6, 6 + h, k < w / 2 ? LAND.forest : LAND.forestDark);
        b.dot(x0 + k, 6 + h, k < w / 2 ? lighter(LAND.forest, 0.15) : LAND.forest);
      }
    // The castle: whitewashed, a dark slate roof hipped at each end, two rows of small windows.
    b.block(22, 30, 15, 25, wash);
    for (let k = 0; k < 4; k++) b.fill(22 + k, 30 - 2 * k, 26 + k, 26 + k, k === 3 ? lighter(ROOF.slate, 0.15) : ROOF.slate);
    b.fill(22, 1, 26, 26, lighter(ROOF.slate, 0.25));
    for (let x = 25; x < 50; x += 4) {
      b.pane(x, 1, 18, 19, GLASS.farWindow);
      b.pane(x, 1, 22, 23, GLASS.farWindow);
    }
    // Its two towers, the east one taller, each under a pointed spire of old copper, lit on its left.
    for (const [x0, top, spire] of [[16, 31, 9], [50, 34, 12]] as const) {
      b.block(x0, 7, 15, top, wash);
      b.pane(x0 + 3, 1, top - 5, top - 3, GLASS.farWindow);
      for (let k = 0; k < spire; k++) {
        const half = Math.max(0, Math.round(3.5 - (k * 3.5) / (spire - 1)));
        for (let j = -half; j <= half; j++) b.dot(x0 + 3 + j, top + 1 + k, j < 0 ? METAL.copperLight : j > 0 ? METAL.copperDark : METAL.copper);
      }
      b.dot(x0 + 3, top + spire + 1, METAL.copperDark);
    }
  });

/** Aker Brygge's wharf to the west: the old yard's brick hall under its gable, glass, a white block, brick; Tjuvholmen's roofs sloping to the fjord. */
const akerBrygge = () =>
  farPiece("radhuset aker brygge", 112, 34, (b) => {
    b.fill(0, 112, 1, 2, darker(STONE.base, 0.25));
    // The shipyard's hall: brick, its gable, tall windows.
    b.block(2, 22, 3, 17, BRICK.red);
    for (let k = 0; k < 11; k++) {
      b.fill(2 + k, 22 - 2 * k, 18 + k, 18 + k, ROOF.factory);
      b.fill(2 + k, Math.max(1, 11 - k), 18 + k, 18 + k, lighter(ROOF.factory, 0.12));
    }
    for (let x = 5; x < 22; x += 3) b.pane(x, 1, 6, 13, GLASS.farWindow);
    // Glass in floors, its mullions.
    b.block(26, 18, 3, 24, mix(GLASS.palmHouse, STONE.light, 0.35));
    for (let u = 6; u < 24; u += 4) b.fill(27, 16, u, u, mix(GLASS.palmHouse, STONE.dark, 0.45));
    for (let x = 29; x < 43; x += 4) b.pane(x, 2, 8, 9, GLASS.farWindow), b.pane(x, 2, 16, 17, GLASS.farWindow);
    // A white block, rows of windows.
    b.block(46, 16, 3, 20, PAINT.farWhite);
    for (let u = 6; u < 19; u += 4) for (let x = 48; x < 60; x += 3) b.pane(x, 1, u, u + 1, GLASS.farWindow);
    // Brick again, taller.
    b.block(64, 14, 3, 23, BRICK.kruttverket);
    for (let u = 6; u < 22; u += 4) for (let x = 66; x < 76; x += 3) b.pane(x, 1, u, u + 1, darker(BRICK.kruttverket, 0.45));
    // Tjuvholmen: long roofs of glass over timber, rising from the water's edge and curving down toward the fjord.
    for (let k = 0; k < 30; k++) {
      const x = 81 + k;
      const roof = 4 + Math.round(15 * Math.pow(Math.max(0, 1 - k / 30), 1.4));
      b.fill(x, 1, 3, roof - 2, k % 4 === 0 ? darker(PALETTE.woodDark, 0.15) : mix(PALETTE.woodDark, STONE.light, 0.55));
      b.fill(x, 1, roof - 1, roof, lighter(mix(GLASS.palmHouse, STONE.light, 0.2), 0.2));
    }
  });

/** Hovedøya out on the fjord: low and wooded, a pale rim of rock at the water. */
const hovedoya = () =>
  farPiece("radhuset hovedoya", 90, 9, (b) => {
    for (let x = 0; x < 90; x++) {
      const t = (x - 44) / 45;
      const h = Math.max(1, Math.round(8 * Math.pow(Math.max(0, 1 - t * t), 0.7)) + (x > 6 && x < 84 && (x * 7) % 5 === 0 ? 1 : 0));
      b.fill(x, 1, 1, 1, x < 40 ? STONE.light : STONE.base);
      if (h > 1) b.fill(x, 1, 2, h, x < 36 ? LAND.island : darker(LAND.island, 0.15));
      if (h > 2 && x % 5 === 2) b.dot(x, h, lighter(LAND.island, x < 36 ? 0.2 : 0.08));
      if (h > 3 && x % 7 === 3) b.dot(x, h - 2, darker(LAND.island, 0.3));
    }
  });

/** The flourish: every bell of the carillon swings, the clock's hour hand spins round, pigeons go up off the parapet. */
function flourish(age: number) {
  if (view.reduced) return;
  for (let k = 0; k < 5; k++) {
    const a = age - k * 8;
    if (a < 0 || a > 120) continue;
    const x0 = (198 + k * 2) * TILE;
    const gx = Math.round(x0 + (k % 2 ? 1 : -1) * a * 0.6);
    const gy = Math.round(6 * TILE - 6 - a * 0.8);
    const wing = Math.floor(a / 5) % 2 ? 1 : -1;
    for (const [dx, dy] of [[0, 0], [-1, -wing], [1, -wing], [-2, -wing * 2], [2, -wing * 2]] as const) R(gx + dx, gy + dy, 1, 1, PALETTE.iron);
  }
}

export const RADHUSET: LevelDef = {
  id: "radhuset",
  rune: 2,
  name: "Rådhuset",
  landmark: { nb: "Klokkene mellom tårnene", en: "The bells between the towers" },
  place: { nb: "De to tårnene på Rådhusplassen", en: "The two towers on Rådhusplassen" },
  sky: "day",
  map: MAP,
  legend: { solid: "QX#N", oneWay: "=_", water: "~" },
  ramps: [],
  carriers: CARRIERS,
  timed: BELLS,
  cannons: [],
  // Every enemy here keeps the box it had before order 18: growing them cost the sloppy player more than 0.3 hearts a run.
  enemies: keepBoxes(ENEMIES),
  flourish: 150,
  flourishLook: 30,
  chime: [0, 2, 4, 1, 3, 0, 2, 4],
  signs: [
    {
      label: { nb: "Rådhusbrygga", en: "Rådhusbrygga" },
      lines: { nb: ["Øybåten går over og tilbake.", "Taket er gratis."], en: ["The island ferry goes across and back.", "The roof rides free."] }
    },
    {
      label: { nb: "Klokkespillet", en: "The carillon" },
      lines: { nb: ["49 klokker i østtårnet. De spiller hver hele time,", "og nå også når du lander på dem."], en: ["49 bells in the east tower. They play on the hour,", "and now also when you land on them."] }
    },
    {
      label: { nb: "Heisen", en: "The lift" },
      lines: { nb: ["Vinduspussernes heis.", "De er på lunsj."], en: ["The window cleaners' lift.", "They are at lunch."] }
    },
    {
      label: { nb: "Taket", en: "The roof" },
      lines: { nb: ["Klokkene kommer og går.", "Vent på den neste."], en: ["The bells come and go.", "Wait for the next one."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  art: {
    far: (v) => drawOsloHills(v.sky, WATER, up()),
    mid(v) {
      drawFjord(v.t, WATER, up());
      drawFar(hovedoya(), layerX(900, 0.2), WATER - 15 - up());
    },
    near(v) {
      // Akershus to the east, seen from the harbour front; Aker Brygge to the west, seen from the square and the towers.
      drawFar(akershus(), layerX(240, 0.4), WATER - 2 - up());
      drawFar(akerBrygge(), layerX(2700, 0.4), WATER - 2 - up());
      drawGulls(v.t, 30 * TILE);
    },
    back(v: View) {
      terminal();
      passage();
      upperTower();
      for (const x of LAMPS) lamp("square", x, SQUARE, 36);
      drawAnswers(ANSWERS, v, "back");
      tbaneDoor(v.doors.get("tbane"));
    },
    front(v: View) {
      clockTowerFace();
      townHallFaces();
      windows(162, 171, 16, 27, 3);
      windows(162, 171, 34, 45, 3);
      windows(174, 195, 35, 45, 3);
      windows(198, 207, 19, 45, 3);
      clock(v);
      towerTop();
      fountain(v.t);
      for (const x of LAMPS) lampPool(x, SQUARE);
    },
    ground: () => ({ top: GROUND.paving, dot: GROUND.pavingDot, fill: MASONRY.gatePost, kind: "paving" }),
    sky: (v, top) => skyBand(v, UPRIGHT_SKY, top),
    under: (_v, m) => underBand(m, UNDER),
    tile(t, c, r, x, y, map, sky) {
      // Under the promenade's paving, the quay's granite in courses (order 20: it was one plain fill).
      if (t === "#" && map.isSolid(c, r - 1) && map.tileAt(c, r - 1) === "#") return textured(QUAY_STONE, c, r, x, y, map, sky);
      if (t !== "N") return false;
      lantern(c, r, x, y, sky.snow);
      return true;
    },
    enemy: (e, v) => e.alive && drawLook(e, v.t),
    shot: (s, v) => drawLookShot(s, v.enemies[s.by]?.def.look),
    ledges: { "=": BRICK_LEDGE, _: WOOD_LEDGE },
    carrier(i, at, v) {
      if (i === 0) ferry(at);
      else if (i === 1) gondola(at);
      else if (i === SWING_INDEX) swingingBell(at, v);
      else handTip(i - SWING_INDEX - 1, at);
    },
    timed: (i, v) => bell(i, v),
    flourish: (age) => flourish(age)
  }
};

void carrierShown;
void orbitAngle;
void ROOF;
