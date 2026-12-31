import { carrierAt } from "@larshansen/pixelkit/carrier";
import { keptStrips, seen } from "@larshansen/pixelkit/kept";
import { osloClock } from "@larshansen/pixelkit/oslo";
import { TILE } from "@larshansen/pixelkit/config";
import { R, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { BRICK, ENEMY as E, GLASS, GROUND, INK, LAMP, LAND, MASONRY, METAL, PAINT, PALETTE, ROOF, SNOW, STONE, WHITE } from "@larshansen/pixelkit/palette";
import { WOOD_LEDGE, lampPool, type LedgeLook } from "@larshansen/pixelkit/props";
import { STEEL, box as pbox, dot, lamp, prop, railing, sculpt, silhouette, tone, type Grid, type Stuff } from "../alive/props";
import { pen, sash } from "../alive/building";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { keepBoxes, type EnemyDef } from "../game/enemies";
import { climbed, drawFjord, drawGulls, drawOsloHills } from "../render/backdrop";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { tbaneDoor } from "../render/furniture";
import { drawLook, drawLookShot } from "../render/looks";
import { cast, cover, farAt, foot, glow, lay, over, rgba, ripples, rnd, road, sheet, stepsOf, thrown, tops, wave } from "../alive/falling";
import { mapBuilder } from "./build";
import { QUAY, hash, tile as textured, type Grain } from "../alive/ground";
import { skyBand, underBand } from "../alive/upright";
import { SPARROW, answers, drawAnswers, flock } from "../alive/answers";
import { inLines, small, smallWidth } from "../alive/small";
import type { LevelDef, Ravens, View } from "./types";
// What he may play with on the way (order 134): registers itself.
import { puffs } from "./radhusetChimes";
import { BELLS, CARRIERS, CLOCK, FERRY, RIDE, RIDES, bollards, moored, ticking, tied, waiting } from "./radhusetRides";
import { stepThen } from "./waits";
export { BELLS, CARILLON, CLOCK, FERRY, FERRY_QUAYS, HANDS, LIFT, LOW_BELLS, POOL_BELLS, SWING, SWING_ENDS } from "./radhusetRides";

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
// rune R. The bracteate is on the lantern's roof. He comes up between the two: the rune hangs to the
// left of him over the clock, the lantern is on his right, so that he who sees the gold can still choose it (order 148).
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
b.put(2, G - 1, "t").put(4, G - 1, "S").put(14, G - 1, "i");
b.put(60, G - 2, "b").put(70, G - 1, "i").put(73, G - 1, "f");
b.put(114, G - 1, "i").put(116, G - 1, "f").put(133, G - 1, "f").put(155, G - 1, "i");
b.put(175, ROOF_ROW - 1, "f").put(180, ROOF_ROW - 1, "b");
b.put(195, BLOCK - 2, "f");
b.put(200, 4, "r").put(207, 1, "o").put(31, G - 8, "&");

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

// What moves, and how it waits for him: `radhusetRides.ts`.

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

/**
 * The island ferry (order 68; order 28's was a white hull in one tone with a seam every sixteen pixels, a red band, a saloon of seven
 * framed windows and a rail of posts on its roof). One piece of the props kit, copied where it crosses. Not the Bygdøy ferry (a short boat
 * with its wheelhouse at one end over an open deck): a longer harbour boat whose saloon runs the length of the main deck under the roof
 * he rides, its wheelhouse at the bow end under the same roof behind raked windows, an open deck aft. The hull of welded plates in two
 * strakes, their butts staggered, the sheer lit along the rubbing strake, the bow raked and the stern near square, the hull turning into
 * shade toward the water, the red band lit along its top, a dark boot-top at the waterline; the saloon's windows in rounded frames with
 * their glass, the eave's shade over them and a glint, lit after dark as before; the roof where it was (the page paints it), its rail on
 * stanchions with a mid rail; a short mast at the bow; the funnel aft, red under a black top with a white band, lit down its left; the aft
 * deck's rail with a lifebuoy on it; the bow's rail and a bollard. 100 x 41; the roof's top at (18, 12), 64 wide, as before.
 */
const FERRY_SALOON = [36, 45, 54, 63, 72];
function ferryPiece(g: Grid) {
  const F = (i: number) => tone(FERRY_WHITE, i);
  const pane = mix(GLASS.pane, INK, 0.22);
  const paneShade = mix(GLASS.pane, INK, 0.4);
  const glint = GLASS.pane;
  const boot = mix(PAINT.ferryShade, INK, 0.6);
  // The hull, rows 24 to 39 (the water at 40): its ends by the row, the bow raked and flared, the stern near square.
  for (let r = 24; r < 40; r++) {
    const k = r - 24;
    const a = 2 + Math.round(k * 0.62 + (k > 12 ? (k - 12) * 0.6 : 0));
    const b = 97 - Math.round(k * 0.28);
    for (let i = a; i <= b; i++) {
      let c: string;
      if (r === 24) c = F(3);
      else if (r === 25) c = F(2);
      else if (r === 26) c = F(1);
      else if (r <= 29) c = (i + (r === 27 ? 0 : 1)) % 16 === 15 ? F(1) : F(2);
      else if (r === 30) c = BAND_LIT;
      else if (r === 31) c = BAND;
      else if (r === 32) c = mix(PAINT.ferryRed, INK, 0.3);
      else if (r <= 34) c = (i + 8) % 16 === 15 ? F(0) : F(2);
      else if (r <= 36) c = (i + 8) % 16 === 15 ? F(0) : F(1);
      else if (r === 37) c = F(0);
      else c = r === 38 ? boot : mix(boot, PALETTE.waterDeep, 0.35);
      // The bow's edge catches the light; the stern's is in shade.
      if (i === a && r > 24 && r < 37 && r !== 31 && r !== 32) c = r === 30 ? BAND_LIT : F(3);
      if (i === b && r > 24) c = r === 30 || r === 31 ? mix(PAINT.ferryRed, INK, 0.3) : r < 38 ? F(0) : c;
      dot(g, i, r, c);
    }
  }
  // The hawse pipe at the bow, the anchor's pocket.
  dot(g, 7, 27, F(0)), dot(g, 8, 27, F(0)), dot(g, 7, 28, F(1));
  // The deckhouse, rows 15 to 23, from 20 to 79: the eave's shade along its top, its walls, the deck's shadow at its foot.
  for (let r = 15; r < 24; r++)
    for (let i = 20; i < 80; i++) {
      // The wheelhouse's front rakes back toward the roof.
      const front = 20 + Math.round(((23 - r) * 3) / 8);
      if (i < front) continue;
      let c = r === 15 || r === 23 ? F(1) : F(2);
      if (i === front) c = r === 15 ? F(2) : F(3);
      if (i === 79) c = F(1);
      if (i === 34) c = F(1);
      dot(g, i, r, c);
    }
  // The wheelhouse's windows, raked with its front: three panes, the mullions, the glass in the eave's shade at their top.
  for (let r = 17; r < 21; r++) {
    const front = 20 + Math.round(((23 - r) * 3) / 8);
    for (let i = front + 1; i < 33; i++) dot(g, i, r, i === 26 || i === 30 ? F(1) : r === 17 ? paneShade : i === front + 1 && r === 19 ? glint : pane);
  }
  for (let i = 23; i < 33; i++) dot(g, i, 16, F(1)), dot(g, i, 21, F(3));
  // The saloon's windows in their rounded frames: the eave's shade over the glass, a glint at its lower left, the sill lit.
  for (const wx of FERRY_SALOON) {
    for (let i = wx - 1; i <= wx + 6; i++) {
      const corner = i === wx - 1 || i === wx + 6;
      if (!corner) dot(g, i, 16, F(1)), dot(g, i, 21, F(3));
      for (let r = 17; r < 21; r++) dot(g, i, r, corner ? F(1) : r === 17 ? paneShade : pane);
    }
    dot(g, wx, 19, glint);
    dot(g, wx + 1, 20, glint);
  }
  // The roof he rides (the page paints its top): its lit top, its face, the eave's lip a shade darker.
  for (let i = 18; i < 82; i++) dot(g, i, 12, F(3)), dot(g, i, 13, F(2)), dot(g, i, 14, i === 18 ? F(2) : F(1));
  // Its rail on stanchions, a mid rail between.
  for (let i = 18; i < 82; i++) dot(g, i, 7, i === 18 ? F(3) : F(2)), dot(g, i, 9, F(1));
  for (let rx = 18; rx < 82; rx += 7) for (let r = 8; r < 12; r++) dot(g, rx, r, r === 8 ? F(3) : F(2));
  // A short mast at the bow end of the roof: its lamp, a yard.
  for (let r = 1; r < 12; r++) dot(g, 23, r, F(2));
  dot(g, 23, 0, F(3)), dot(g, 22, 3, F(1)), dot(g, 24, 3, F(1));
  // The funnel aft: black top, red, a white band, lit down its left, shaded down its right.
  for (let r = 0; r < 9; r++)
    for (let i = 70; i < 77; i++) {
      let c = r < 2 ? (i === 70 ? mix(INK, WHITE, 0.25) : INK) : r === 4 ? (i === 70 ? F(3) : i === 76 ? F(1) : F(2)) : i === 70 ? BAND_LIT : i === 76 ? mix(PAINT.ferryRed, INK, 0.3) : BAND;
      if (r === 8) c = mix(PAINT.ferryRed, INK, 0.3);
      dot(g, i, r, c);
    }
  // The bow's rail on stanchions and a bollard; the aft deck's rail, a lifebuoy hung on it.
  for (const [a, b] of [[6, 20], [80, 94]] as const) {
    for (let i = a; i < b; i++) dot(g, i, 19, i === a ? F(3) : F(2)), dot(g, i, 21, F(1));
    for (let i = a; i < b; i += 5) for (let r = 20; r < 24; r++) dot(g, i, r, F(2));
  }
  dot(g, 11, 22, F(0)), dot(g, 12, 22, F(0)), dot(g, 11, 23, F(0)), dot(g, 12, 23, mix(F(0), INK, 0.4)), dot(g, 10, 21, F(1)), dot(g, 13, 21, F(1)), dot(g, 11, 21, F(0)), dot(g, 12, 21, F(0));
  for (const [i, r, red] of [[1, 0, 1], [2, 0, 0], [3, 0, 1], [0, 1, 0], [4, 1, 1], [0, 2, 1], [4, 2, 0], [0, 3, 0], [4, 3, 1], [1, 4, 1], [2, 4, 0], [3, 4, 1]] as const)
    dot(g, 86 + i, 19 + r, red ? (r < 2 ? BAND_LIT : BAND) : r < 2 ? F(3) : F(1));
}
/** The ferry where it is, its saloon's and wheelhouse's glass lit after dark as before. */
function ferry(at: { x: number; y: number }) {
  const { x, y } = at;
  prop("ferry", [FERRY_WHITE], "", 100, 41, x - 18, y - 12, ferryPiece);
  light(x + 5, y + 5, 8, 4);
  for (const wx of FERRY_SALOON) light(x - 18 + wx, y + 5, 6, 4);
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

/** The bells that have answered the raven (order 151), each by its place in `BELLS`, and since when: they sway as they do under the viking. */
const rung = { bells: [] as number[], now: -1, at: -Infinity };
/** Two of them and the first again, soft: a carillon that has been left on, and no tune. */
const STROKES = [[330, 0.16], [262, 0.13], [330, 0.08]] as const;
const answer: NonNullable<Ravens["answers"]> = (k, t) => {
  // Those that hang there just now, nearest the flag he sits on; the same two each time he is answered.
  if (!k) rung.bells = BELLS.map((_, i) => i).filter((i) => BELLS[i].x > 2800 && BELLS[i].y > 300 && timedPhase(t, BELLS[i]) !== "off").sort((a, b) => BELLS[a].x - 2 * BELLS[a].y - BELLS[b].x + 2 * BELLS[b].y).slice(0, 2);
  rung.at = t;
  rung.now = rung.bells[k % 2] ?? rung.bells[0] ?? -1;
  const [hz, v] = STROKES[k];
  return { x: rung.now < 0 ? 2928 : BELLS[rung.now].x + 16, parts: [["t", "triangle", hz, hz, 1.1, v], ["t", "sine", hz * 2, hz * 2, 0.7, v * 0.4, 0.01], ["t", "sine", hz * 2.98, hz * 2.98, 0.3, v * 0.16, 0.01]] };
};

/** A bell of the carillon on its beat: the rod it hangs from, the bell (about to go, its paint crumbles: `standTop`); gone, the hook at its rod's end waits. */
function bell(i: number, v: View) {
  const bl = BELLS[i];
  const phase = timedPhase(v.t, bl);
  const cx = bl.x + bl.w / 2;
  // The iron rod it hangs from, always there; over the promenade and the pool a gallows of iron.
  R(cx, bl.y - 40, 1, 40, METAL.chain);
  R(cx - 6, bl.y - 41, 13, 1, METAL.chain);
  if (phase === "off") {
    // (A dotted line at its height until order 146: it read as a thin floor.)
    R(cx - 1, bl.y, 3, 1, METAL.chain);
    R(cx - 1, bl.y + 1, 1, 2, METAL.chain);
    return;
  }
  const on = Math.abs(v.him.x - cx) < bl.w / 2 + 5 && Math.abs(v.him.y + 7 - bl.y) < 2;
  bellShape(bl.x, bl.y, bl.w, bl.note ?? 0, on || (rung.now === i && v.t >= rung.at && v.t - rung.at < 44) || v.flourish !== null, v.t);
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

/**
 * The towers' windows (order 68; they were grey slits in a frame of paler brick, three rectangles each, in rows): each set into the brick
 * under a lintel of bricks on end, the opening's head and its left side in the shade of the reveal and its right side lit, the glass in
 * its steel frame of a mullion and two transoms, the upper panes darker under the head and a pale streak of sky in the lower right ones;
 * a granite sill lit along its top and its shadow on the brick under it. One piece of the props kit, copied where it is on the screen.
 * Lit after dark as before: the glass either side of the mullion. The glass is where it was (6 x 11 at x, y).
 */
const TOWER_BRICK: Stuff = { name: "town hall brick", ramp: [mix(BRICK.red, INK, 0.5), mix(BRICK.red, INK, 0.3), BRICK.red, mix(BRICK.red, WHITE, 0.15)] };
const TOWER_STONE: Stuff = { name: "town hall granite", ramp: [mix(MASONRY.lintel, INK, 0.15), MASONRY.lintel, mix(MASONRY.lintel, MASONRY.worn, 0.55), MASONRY.worn] };
const TOWER_GLASS: Stuff = { name: "town hall glass", ramp: [mix(GLASS.farWindow, INK, 0.4), GLASS.farWindow, mix(GLASS.farWindow, GLASS.pane, 0.35), mix(GLASS.farWindow, GLASS.pane, 0.58)] };
/** A window's piece, 10 x 16, the glass's top left at (2, 3): `h` its glass's height (11 on the faces, 5 under the west tower's cornice). */
function towerWindowPiece(g: Grid, h: number) {
  const B = (i: number) => tone(TOWER_BRICK, i);
  const S = (i: number) => tone(TOWER_STONE, i);
  const G = (i: number) => tone(TOWER_GLASS, i);
  // The lintel: bricks on end over the opening, lit along their top, a joint between each.
  for (let i = 1; i < 9; i++) dot(g, i, 0, i % 2 ? B(3) : B(2)), dot(g, i, 1, i % 2 ? B(2) : B(1));
  // The head of the reveal, in shade; its left side in shade, its right lit.
  for (let i = 1; i < 9; i++) dot(g, i, 2, B(0));
  for (let r = 3; r < 3 + h; r++) dot(g, 1, r, B(0)), dot(g, 8, r, B(3));
  // The glass in its steel frame: a mullion, two transoms (one where it is short), the panes under the head darker, sky in the lower right.
  const transoms = h > 6 ? [3 + 3, 3 + 7] : [3 + 2];
  for (let r = 3; r < 3 + h; r++)
    for (let i = 2; i < 8; i++) {
      // The frame; the reveal's shade on the glass under the head and down its left; the sky's streak in the lower right panes.
      const frame = i === 5 || transoms.includes(r);
      const shade = r === 3 || (i === 2 && r < 3 + h - 1);
      const sky = i > 5 && r > transoms[0] && (i + r) % 3 === 0;
      // Order 69: by day the glass takes a little of the sky (at a phone's size the dark glass read as holes in the brick): a glint
      // at the top left of the glass, the right-hand pane under the first transom pale with the sky, a streak of it across the left.
      const glint = r === 4 && i === 3;
      const pale = i > 5 && r > transoms[0] && r < (transoms[1] ?? 3 + h);
      const streak = i < 5 && r > transoms[0] && i + r === transoms[0] + 5;
      dot(g, i, r, frame || shade ? G(0) : glint || pale ? G(3) : sky || streak ? G(2) : G(1));
    }
  // The sill: granite lit along its top, its end in shade, its shadow on the brick under it.
  const s = 3 + h;
  for (let i = 0; i < 10; i++) dot(g, i, s, i === 9 ? S(1) : i === 0 ? S(3) : S(2)), dot(g, i, s + 1, i === 0 || i === 9 ? null : B(0));
  dot(g, 0, s, S(3));
}
/** Whether a box is on the screen. */
const onScreen = (x: number, y: number, w: number, h: number) => x + w > view.camX && x < view.camX + view.w && y + h > view.camY && y < view.camY + view.h;
function towerWindow(x: number, y: number, h = 11) {
  if (onScreen(x - 2, y - 3, 10, h + 5)) prop("tower window", [TOWER_BRICK, TOWER_STONE, TOWER_GLASS], String(h), 10, h + 5, x - 2, y - 3, (g) => towerWindowPiece(g, h));
}
/** Tall windows in the brick, in rows, lit after dark. */
function windows(c0: number, c1: number, r0: number, r1: number, every = 2) {
  for (let r = r0; r <= r1; r += 3)
    for (let c = c0; c <= c1; c += every) {
      const x = c * TILE + 5;
      const y = r * TILE + 3;
      towerWindow(x, y);
      light(x, y, 3, 11);
      light(x + 4, y, 2, 11);
    }
}

/**
 * The reliefs (order 68; they were a pale band with figures of strokes, a head, a body and two arms of rectangles each, cut in turn). Two
 * pieces of the props kit, invented, of the kind the town hall has and not the ones on it: over the passage through the west tower a
 * granite relief of the city at work, cut shallow in a moulded frame, six figures sculpted from their outlines (`silhouette`, `sculpt`), lit
 * from the top left, each throwing its shadow on the sunk ground to its lower right: a smith at the anvil, a fisherman hauling his net, a
 * builder with a block on his shoulder, a woman with a sheaf, a carpenter with his axe up over a log, a mother leading a child. Along the
 * middle building a frieze of carved and painted wood in an oak frame of rope moulding: the sea's waves and a serpent in them, a longship
 * under a striped sail, a great ash with an eagle in its crown, a rider, one blowing a horn. Nothing on either is stood on.
 */
type Sil = ReturnType<typeof silhouette>;
const RELIEF_GRANITE: Stuff = { name: "relief granite", ramp: [mix(MASONRY.lintel, INK, 0.3), mix(MASONRY.lintel, INK, 0.15), MASONRY.lintel, mix(MASONRY.lintel, MASONRY.worn, 0.55), MASONRY.worn] };
/** Its figures, standing proud of the sunk ground: their crease, shade, face and light. */
const RELIEF_FIGURES: Stuff = { name: "relief figures", ramp: [MASONRY.lintel, mix(MASONRY.lintel, MASONRY.worn, 0.55), MASONRY.worn, mix(MASONRY.worn, WHITE, 0.3)] };
/** A figure at work, seventeen high, its feet's middle at (x, foot), facing right. Invented: nobody's likeness. */
function worker(s: Sil, x: number, foot: number, pose: number) {
  const top = foot - 17;
  const body = (lean: number, head = 0) => {
    s.oval(x + lean + head, top + 2, 1.9, 2);
    s.limb(x + lean, top + 5, x, top + 10, 4);
  };
  const legs = (a: number, b: number) => {
    s.limb(x - 1, top + 11, x + a, foot, 2);
    s.limb(x + 1, top + 11, x + b, foot, 2);
  };
  const skirt = () => {
    for (let r = 0; r <= 7; r++) s.rect(x - 2 - Math.floor(r / 3), top + 10 + r, 4 + 2 * Math.floor(r / 3), 1);
  };
  switch (pose) {
    case 0: // A smith: the hammer up, the tongs on the anvil.
      body(0);
      legs(-3, 2);
      s.limb(x + 1, top + 6, x + 3, top + 2, 2);
      s.limb(x + 3, top + 2, x + 4, top - 0, 1);
      s.rect(x + 3, top - 2, 4, 2);
      s.limb(x + 1, top + 7, x + 6, top + 10, 1);
      s.rect(x + 5, top + 10, 8, 2);
      s.rect(x + 7, top + 12, 4, 3);
      s.rect(x + 6, foot - 1, 6, 2);
      s.mark(x + 6, top + 10, "h"), s.mark(x + 7, top + 10, "h"), s.mark(x + 8, top + 10, "h");
      break;
    case 1: // A fisherman hauling his net out of the water, leaning back.
      body(-1);
      legs(-4, 3);
      s.limb(x, top + 6, x + 5, top + 8, 2);
      s.limb(x + 5, top + 8, x + 9, foot - 5, 1);
      s.oval(x + 11, foot - 2, 3.4, 2.4);
      for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) if ((i + j) % 2 === 0) s.mark(x + 11 + i, foot - 2 + j, "s");
      break;
    case 2: // A builder, a block of stone on his shoulder.
      body(0, -0.5);
      legs(-3, 2);
      s.rect(x + 1, top + 0, 6, 4);
      s.mark(x + 1, top + 0, "h"), s.mark(x + 6, top + 3, "s");
      s.limb(x + 2, top + 6, x + 3, top + 4, 2);
      s.limb(x - 1, top + 6, x - 2, top + 11, 2);
      break;
    case 3: // A woman with a sheaf in her arms.
      body(0);
      skirt();
      s.oval(x - 2, top + 1, 1, 1);
      s.rect(x + 2, top + 2, 4, 11);
      for (let r = 3; r < 12; r += 2) s.mark(x + 3, top + r, "s"), s.mark(x + 5, top + r + 1, "s");
      for (let i = 2; i < 6; i++) s.mark(x + i, top + 8, "x");
      s.limb(x + 1, top + 6, x + 3, top + 8, 2);
      break;
    case 4: // A carpenter, his axe up over a log.
      body(1);
      legs(-3, 2);
      s.limb(x + 1, top + 6, x - 1, top + 2, 2);
      s.limb(x - 1, top + 2, x + 3, top - 1, 1);
      s.rect(x + 3, top - 2, 2, 4);
      s.rect(x + 4, foot - 3, 10, 4);
      s.mark(x + 13, foot - 3, "h"), s.mark(x + 13, foot - 2, "h"), s.mark(x + 13, foot - 1, "h");
      for (const k of [6, 9]) s.mark(x + k, foot - 2, "s");
      break;
    case 5: // A mother leading a child by the hand.
      body(0);
      skirt();
      s.limb(x + 1, top + 6, x + 5, top + 11, 2);
      s.oval(x + 7, foot - 10, 1.5, 1.6);
      s.limb(x + 7, foot - 8, x + 7, foot - 3, 3);
      s.limb(x + 6, foot - 3, x + 5.5, foot, 1);
      s.limb(x + 8, foot - 3, x + 8.5, foot, 1);
      break;
  }
}
/** The moulded frame of a relief `w` x `h` (with its rings, `w + 4` x `h + 4`): its shadow on the brick to the lower right, its moulding lit at its top left, the sunk ground's shadow under its top and inside its left. */
function reliefFrame(g: Grid, w: number, h: number, frame: Stuff, ground: (i: number, r: number) => string | null, shadowOnBrick: string) {
  const W = w + 4;
  const H = h + 4;
  const F = (i: number) => tone(frame, i);
  for (let r = 0; r < H; r++)
    for (let i = 0; i < W; i++) {
      const ring = Math.min(i, r, W - 1 - i, H - 1 - r);
      const lowRight = i === W - 1 - ring || r === H - 1 - ring;
      let c: string | null;
      if (ring === 0) c = lowRight ? shadowOnBrick : null;
      else if (ring === 1) c = lowRight ? F(1) : F(3);
      else if (ring === 2) c = lowRight ? F(3) : F(2);
      else c = ground(i, r);
      dot(g, i, r, c);
    }
}
/** Sculpts a silhouette's figures into `g` over a sunk ground, each throwing its shadow on the ground to its lower right. */
function sculptOver(g: Grid, s: Sil, stuff: Stuff, shadow: string, x0: number, y0: number) {
  const rows = s.rows();
  const at = (r: number, c: number) => (rows[r]?.[c] ?? ".") !== ".";
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) if (row[c] === "." && at(r - 1, c - 1)) dot(g, x0 + c, y0 + r, shadow);
  });
  sculpt(g, rows, stuff, x0, y0);
}
/** The granite relief over the passage, `w` x `h` inside its frame. */
function reliefPiece(g: Grid, w: number, h: number) {
  const S = (i: number) => tone(RELIEF_GRANITE, i);
  reliefFrame(g, w, h, RELIEF_GRANITE, (i, r) => (i === 3 || r === 3 ? S(0) : S(1)), TOWER_BRICK.ramp[0]);
  const s = silhouette(w, h);
  const foot = h - 2;
  [0, 1, 2, 3, 4, 5].forEach((pose, k) => worker(s, 7 + k * 24 + (pose === 1 ? 2 : 0), foot, pose));
  sculptOver(g, s, RELIEF_FIGURES, S(0), 2, 2);
}

// The frieze's painted wood, each colour from its crease to its light (no ochre lighter or warmer: it comes near a coin's gold).
const FRIEZE_OAK: Stuff = { name: "frieze oak", ramp: ["#2a1e16", "#3a2a1e", "#4a3626", "#5e4a3a"] };
const FRIEZE_GROUND: Stuff = { name: "frieze ground", ramp: ["#1c2e28", "#243a32", "#2f4b40", "#3a5a4c"] };
const FRIEZE_RED: Stuff = { name: "frieze red", ramp: ["#4a2420", "#5e2a24", "#7e3a30", "#9a4a3c"] };
const FRIEZE_OCHRE: Stuff = { name: "frieze ochre", ramp: ["#5a4a2c", "#6e5c36", "#8f7a48", "#b39e68"] };
const FRIEZE_CREAM: Stuff = { name: "frieze cream", ramp: ["#8c897e", "#b8b4a8", "#c8c4b6", "#d4d0c4"] };
const FRIEZE_BLUE: Stuff = { name: "frieze blue", ramp: ["#2e4458", "#3c566e", "#4f6f8f", "#6a88a4"] };
const FRIEZE_GREEN: Stuff = { name: "frieze green", ramp: ["#3a4e2c", "#4a6238", "#5f7d4c", "#78965e"] };
/** The painted frieze along the middle building, `w` x `h` inside its frame. */
function friezePiece(g: Grid, w: number, h: number) {
  const O = (i: number) => tone(FRIEZE_OAK, i);
  const Gd = (i: number) => tone(FRIEZE_GROUND, i);
  // Its oak frame, the rope moulding twisting along it; the painted ground, its shadow under the frame.
  reliefFrame(g, w, h, FRIEZE_OAK, (i, r) => (i === 3 || r === 3 ? Gd(0) : Gd(2)), TOWER_BRICK.ramp[0]);
  for (let i = 1; i < w + 3; i++) {
    if ((i % 3) === 0) dot(g, i, 1, O(1)), dot(g, i, h + 2, O(2));
    if ((i % 3) === 1) dot(g, i, 2, O(3));
  }
  const layer = (stuff: Stuff, draw: (s: Sil) => void) => {
    const s = silhouette(w, h);
    draw(s);
    sculptOver(g, s, stuff, Gd(0), 2, 2);
  };
  const foot = h - 2;
  // The sea along its foot, in rolling waves, at both ends and under the ship.
  layer(FRIEZE_BLUE, (s) => {
    for (const [a, b] of [[0, 96], [228, w]] as const)
      for (let x = a; x < b; x++) {
        const k = (x - a) % 8;
        const crest = k < 4 ? foot - 3 - Math.round(Math.sin((k / 4) * Math.PI) * 2) : foot - 3;
        for (let y = crest; y <= foot; y++) s.set(x, y);
        if (k === 3) s.mark(x, crest + 1, "s");
      }
  });
  // A serpent in the waves at the right end, coiling, its head raised.
  layer(FRIEZE_GREEN, (s) => {
    for (let x = 236; x < w - 6; x++) s.limb(x, foot - 4 - Math.round(Math.sin((x - 236) / 5) * 3), x + 1, foot - 4 - Math.round(Math.sin((x - 235) / 5) * 3), 2);
    s.oval(w - 6, foot - 9, 2, 1.5);
    s.limb(w - 7, foot - 8, w - 8, foot - 5, 2);
    s.mark(w - 5, foot - 10, "x");
  });
  // A longship under a striped sail, its stems curling, oars into the sea.
  layer(FRIEZE_OCHRE, (s) => {
    for (let x = 24; x < 82; x++) {
      const t = (x - 53) / 29;
      const lift = Math.round(Math.pow(Math.abs(t), 3) * 6);
      s.rect(x, foot - 7 - lift, 1, 3);
    }
    s.limb(23, foot - 14, 24, foot - 10, 1), s.set(22, foot - 15), s.set(21, foot - 14);
    s.limb(83, foot - 14, 82, foot - 10, 1), s.set(84, foot - 15), s.set(85, foot - 14);
    s.limb(52, foot - 8, 52, 2, 1);
    for (const ox of [32, 42, 62, 72]) s.limb(ox, foot - 5, ox - 3, foot, 1);
  });
  layer(FRIEZE_RED, (s) => {
    for (let y = 3; y < foot - 9; y++) for (let x = 44; x < 61; x++) if (Math.floor((x - 44) / 3) % 2 === 0) s.set(x, y);
  });
  layer(FRIEZE_CREAM, (s) => {
    for (let y = 3; y < foot - 9; y++) for (let x = 44; x < 61; x++) if (Math.floor((x - 44) / 3) % 2 === 1) s.set(x, y);
  });
  // The great ash: its trunk and roots, its crown spreading the frieze's height, an eagle in it.
  layer(FRIEZE_OCHRE, (s) => {
    s.limb(124, foot, 124, 6, 3);
    s.limb(124, foot - 1, 116, foot, 1), s.limb(124, foot - 1, 132, foot, 1);
    s.limb(124, 9, 115, 5, 1), s.limb(124, 8, 134, 4, 1);
  });
  layer(FRIEZE_GREEN, (s) => {
    for (const [cx, cy, rx] of [[110, 6, 6], [124, 4, 7], [138, 6, 6], [117, 10, 5], [131, 10, 5]] as const) s.oval(cx, cy, rx, 3);
    for (let k = 0; k < 9; k++) s.mark(106 + k * 4, 5 + (k % 3), "s");
  });
  layer(FRIEZE_CREAM, (s) => {
    s.oval(124, 1.5, 2, 1.2);
    s.limb(120, 1, 128, 1, 1);
    s.mark(125, 1, "x");
  });
  // A rider on a horse: the horse in ochre, the rider's cloak red, his face and hands cream.
  layer(FRIEZE_OCHRE, (s) => {
    s.oval(172, foot - 8, 8, 2.6);
    s.limb(178, foot - 9, 182, foot - 14, 3);
    s.limb(182, foot - 14, 186, foot - 11, 2);
    s.set(181, foot - 16), s.set(182, foot - 16);
    for (const [a, b] of [[166, 163], [168, 168], [176, 177], [178, 181]] as const) s.limb(a, foot - 6, b, foot, 1);
    s.limb(164, foot - 9, 161, foot - 4, 1);
    s.mark(184, foot - 12, "x");
  });
  layer(FRIEZE_RED, (s) => {
    s.limb(172, foot - 11, 172, foot - 15, 3);
    s.limb(171, foot - 14, 167, foot - 10, 2);
    s.limb(172, foot - 10, 173, foot - 6, 1);
  });
  layer(FRIEZE_CREAM, (s) => {
    s.oval(172.5, foot - 17, 1.4, 1.5);
    s.limb(174, foot - 13, 179, foot - 12, 1);
  });
  // One blowing a long horn toward the serpent.
  layer(FRIEZE_RED, (s) => {
    s.limb(205, 6, 205, foot - 6, 3);
    for (let r = 0; r <= 6; r++) s.rect(203 - Math.floor(r / 3), foot - 6 + r, 4 + 2 * Math.floor(r / 3), 1);
  });
  layer(FRIEZE_CREAM, (s) => {
    s.oval(206, 4, 1.5, 1.6);
    s.limb(206, 8, 209, 5, 1);
  });
  layer(FRIEZE_OCHRE, (s) => {
    s.limb(208, 4, 221, 1, 1);
    s.limb(220, 1, 223, 3, 2);
  });
}
function relief(x: number, y: number, w: number, h: number, kind: "relief" | "frieze") {
  if (!onScreen(x - 2, y - 2, w + 4, h + 4)) return;
  if (kind === "relief") prop("town hall relief", [RELIEF_GRANITE, RELIEF_FIGURES, TOWER_BRICK], String(w), w + 4, h + 4, x - 2, y - 2, (g) => reliefPiece(g, w, h));
  else prop("town hall frieze", [FRIEZE_OAK, FRIEZE_GROUND, FRIEZE_RED, FRIEZE_OCHRE, FRIEZE_CREAM, FRIEZE_BLUE, FRIEZE_GREEN, TOWER_BRICK], String(w), w + 4, h + 4, x - 2, y - 2, (g) => friezePiece(g, w, h));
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
  relief(162 * TILE + 4, 28 * TILE - 6, 10 * TILE - 8, 22, "relief");
  relief(175 * TILE + 6, 33 * TILE + 4, 19 * TILE - 12, 22, "frieze");
  // Under the west tower's roof: a cornice of pale stone, and a row of small square windows, lit at night.
  const top = 14 * TILE;
  R(161 * TILE, top + 2, 12 * TILE, 3, MASONRY.worn);
  R(161 * TILE, top + 5, 12 * TILE, 1, mix(BRICK.red, INK, 0.4));
  for (let x = 162 * TILE + 6; x < 172 * TILE; x += 12) {
    towerWindow(x, top + 9, 5);
    light(x, top + 9, 3, 5);
    light(x + 4, top + 9, 2, 5);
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
const UPRIGHT_SKY = { streaks: 2, far: 4, birds: "few", haze: 100, near: 2, seed: 3, windows: 30, glow: "#5a4868", low: 2, horizon: ROWS * TILE - 4 * TILE - 34 } as const;
const UNDER = {
  letters: "#Q",
  from: 2,
  over: 110,
  dark: "#17161a",
  most: 0.85,
  deep: { "#": [QUAY_STONE.ramp[1], QUAY_STONE.ramp[0]], Q: [QUAY.ramp[1], QUAY.ramp[0]] },
  pipe: { depth: 3, tones: [mix(PALETTE.ironDark, MASONRY.gatePost, 0.3), mix(PALETTE.iron, MASONRY.gatePost, 0.2), PALETTE.ironDark] as const }
};

/**
 * The passage through the west tower (order 68; it was one dark fill with three lamps of three by four pixels): its back wall in brick in
 * the passage's shade, the courses and the joints a shade apart, the soffit over it darkest where the tower's face throws its shadow in,
 * a granite kerb along its floor; three wall lanterns, each a small iron lantern on its bracket, its glass lit as before (drawn over the
 * piece in the lamps' own yellow, and its light after dark). One piece, kept and copied; he walks through it where he did.
 */
const PASSAGE_BRICK: Stuff = { name: "passage brick", ramp: [mix(BRICK.red, INK, 0.78), mix(BRICK.red, INK, 0.7), mix(BRICK.red, INK, 0.62), mix(BRICK.red, INK, 0.52)] };
const PASSAGE_LAMPS = [0, 1, 2].map((k) => 163 * TILE + 48 * k);
function passagePiece(g: Grid) {
  const B = (i: number) => tone(PASSAGE_BRICK, i);
  const w = 12 * TILE;
  const h = 2 * TILE;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const course = Math.floor(y / 4);
      const joint = y % 4 === 3 || (x + (course % 2) * 4) % 8 === 0;
      let c = joint ? B(0) : (x * 7 + course * 3) % 23 === 0 ? B(3) : B(2);
      // The soffit and the shadow the tower's face throws in at each end.
      if (y < 3 || x < 3 || x >= w - 2) c = y < 2 || x < 2 ? B(0) : B(1);
      // The kerb along the floor.
      if (y >= h - 2) c = y === h - 2 ? TOWER_STONE.ramp[2] : TOWER_STONE.ramp[0];
      dot(g, x, y, c);
    }
  // The lanterns: a bracket out of the wall, the iron frame, the lit glass, a cap.
  for (const lx of PASSAGE_LAMPS) {
    const x = lx - 161 * TILE;
    for (const [dx, dy, c] of [
      [-1, 3, METAL.chain], [0, 3, METAL.chain], [1, 3, METAL.chain], [2, 3, METAL.chain], [3, 3, METAL.chain],
      [-1, 4, METAL.keyhole], [3, 4, METAL.keyhole], [-1, 5, METAL.keyhole], [3, 5, METAL.keyhole], [-1, 6, METAL.keyhole], [3, 6, METAL.keyhole],
      [-1, 7, METAL.keyhole], [3, 7, METAL.keyhole], [-1, 10, METAL.chain], [0, 10, METAL.chain], [1, 10, METAL.chain], [2, 10, METAL.chain], [3, 10, METAL.chain], [1, 11, METAL.keyhole]
    ] as const)
      dot(g, x + dx, dy, c);
    dot(g, x + 1, 2, METAL.keyhole);
  }
}
function passage() {
  const y = (ROOF_ROW - 2) * TILE;
  if (onScreen(161 * TILE, y, 12 * TILE, 2 * TILE)) prop("town hall passage", [PASSAGE_BRICK, TOWER_STONE], "", 12 * TILE, 2 * TILE, 161 * TILE, y, passagePiece);
  // The lanterns' glass in the lamps' own light, over the piece as before (a lamp's yellow is no prop's: it comes near the paint).
  for (const x of PASSAGE_LAMPS) {
    R(x, y + 6, 3, 4, LAMP);
    light(x, y + 6, 3, 4, "soft");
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

/** Its own sky (order 82, `docs/games/COLOUR.md`): a grey wet forenoon by the harbour: a low grey deck, rain falling far off, no sun. */
const LOOKS: LevelDef["looks"] = { day: { top: "#8592a0", band: ["#a5afb9", 0.5], low: "#c9d0d6", clouds: { kind: "deck", n: 8, lit: "#b9c2ca", shade: "#6b7682", seed: 5 }, rain: "#8e9aa6" } };

// Its light (order 124, ADR 0102): grey rain and no sun. Far out the cloud has opened, slowly, and a pale curtain of light stands on the
// fjord under it. Everything near is a step darker and cooler for it, with the open sky's edge on its upper sides; and the quay is wet: it
// holds the lamps, the houses, the bells and him upside down, broken where the drops fall.
const BREAK = "#f4f0e8";
const RAINLIGHT = "#dfe6ee";
const WET = "#1c2438";
const HELD = { a: 0.85, gone: 0.75, deep: 26, long: 0.62, lean: 0 };
const FALLS: LevelDef["falls"] = {
  day: {
    edges: {
      sky: { side: 1, top: false, lit: rgba("#eef2f4", 0.34), soft: [rgba("#e6ecf0", 0.16), 4], shade: [[rgba("#3c4a5e", 0.14), 10], [rgba("#3c4a5e", 0.14), 4]] },
      far: { side: 1, top: true, lit: rgba("#f0f2f0", 0.5), soft: [rgba("#e6ecee", 0.2), 4], shade: [[rgba("#24344e", 0.24), 9], [rgba("#24305a", 0.2), 4]] },
      mid: { side: 1, top: true, lit: rgba("#f0f2f0", 0.55), soft: [rgba("#e6ecee", 0.2), 4], shade: [[rgba("#24305a", 0.28), 10], [rgba("#1c2438", 0.22), 4]] },
      between: { side: 1, top: true, lit: rgba("#f0f2f0", 0.6), soft: [rgba("#e6ecee", 0.18), 2], shade: [[rgba("#1c2438", 0.3), 5], [rgba("#1c2438", 0.24), 2]] },
      back: { side: 1, top: true, lit: rgba("#f0f2f0", 0.55), soft: [rgba("#e6ecee", 0.16), 4], shade: [[rgba("#1c2438", 0.2), 11], [rgba("#1c2438", 0.24), 5]], under: rgba("#1c2438", 0.4) }
    },
    most: {
      air: [["#24405a", 0.26], ["#24344e", 0.24]],
      ground: [["#1c2438", 0.42]]
    },
    air(l) {
      const shore = farAt(l, 0.2, () => WATER - 20 - up());
      const x = Math.round(view.w * 0.68 + (l.lively ? Math.sin(l.t * 0.0011) * 7 : 0));
      const far = l.stage.depth(0.2);
      // The near shore and its water go down under the cloud, so the far light is the lightest thing out there.
      if (!l.keep?.has(0.4)) over(l.stage.depth(0.4), rgba("#24344e", 0.24), shore - 40, shore + 90);
      if (!l.keep?.has(0.2)) {
        over(far, rgba("#24405a", 0.26), shore - 40, shore + 90);
        lay(far, glow("break, on the water", 74, stepsOf(BREAK, 5, 0.46), 0.2, 0.05), x - 74, shore + 7 - 15);
        road(far, l.t, x, shore + 2, shore + 46, [44, 26], [rgba(BREAK, 0.34), rgba("#fbf8f0", 0.6), rgba("#ffffff", 0.85)], 9, 2);
      }
      // The curtain itself, uneven, from the cloud's lit edge down to the water.
      const h = l.tall ? 176 : 104;
      const curtain = sheet(`curtain ${h}`, 190, h, stepsOf(BREAK, 6, 0.62, 0.08), (cx, y) => {
        const v = y / h;
        const c = 118 - (h - y) * 0.24;
        const half = 26 + v * 34;
        const u = (cx - c) / half;
        if (Math.abs(u) > 1) return 0;
        // Its folds: some of it comes through thinner cloud, some hardly at all, and none begins at the same height.
        const fold = wave(u * 4.6 + 20, 4);
        const k = (1 - Math.abs(u) ** 3) * Math.max(0, fold * 1.5 - 0.32) * (1 - 0.4 * v) * Math.min(1, Math.max(0, (y - 26 * wave(u * 3 + 9, 8)) / 22));
        return Math.max(0, Math.min(6, Math.round(k * 6.8)));
      });
      lay(l.stage.depth(0.12), curtain, x - 118, shore + 4 - h, 1, false);
      // The cloud's torn edge round the break, lit from behind.
      const torn = sheet("break", 120, 26, stepsOf("#fbf8f0", 4, 0.42), (cx, y) => {
        // Streaks, as the deck's own bellies are: each row its own length and its own middle.
        const v = 1 - Math.abs(y - 13) / 13;
        const half = 56 * Math.sqrt(v) * (0.35 + 0.75 * wave((y >> 1) * 1.7, 5));
        const d = Math.abs(cx - 60 - (wave((y >> 1) * 2.3, 9) - 0.5) * 34) / Math.max(1, half);
        return d >= 1 || y % 5 === 4 ? 0 : Math.min(4, 1 + Math.floor((1 - d) * v * 4.4));
      });
      lay(l.stage.depth(0.12), torn, x - 60 - Math.round(h * 0.24), shore + 4 - h - 4, 1, false);
    },
    wall(l, g) {
      cast(l, g, { ...HELD, from: [l.stage.depth(0.8).canvas, g.canvas] });
      ripples(l, g, [rgba(RAINLIGHT, 0.1), rgba(RAINLIGHT, 0.2)], 12);
    },
    ground(l, g) {
      const seen = tops(l.map);
      foot(g, "quay", seen, WET, [[10, 0.1], [26, 0.2], [48, 0.3], [84, 0.42]]);
      thrown(g);
      // The sky's own pale light on the wet top, broken in puddles; under each lamp a long pale streak of it.
      cover(g, sheet("wet", 160, 7, [rgba(RAINLIGHT, 0.2), rgba(RAINLIGHT, 0.4), rgba("#f0f4f6", 0.6)], (x, y) => {
        const p = wave(x / 11, 7);
        if (y < 1) return p > 0.36 ? 3 : 2;
        return p > 0.5 && y < 2 + (p - 0.5) * 12 && (x + y * 5) % 7 > 1 ? (y < 3 ? 2 : 1) : 0;
      }), seen);
      const streak = sheet("lamp in the wet", 15, 34, [rgba(BREAK, 0.16), rgba(BREAK, 0.34), rgba("#fbf8f0", 0.6)], (x, y) => {
        const u = Math.abs(x - 7 + Math.round(Math.sin(y * 1.7) * 1.2)) / (2.4 + y * 0.1);
        if (rnd(y, 3) < 0.12 + y * 0.014) return 0;
        return u < 0.5 ? (y < 18 ? 3 : 2) : u < 1 ? (y < 26 ? 2 : 1) : u < 1.7 ? 1 : 0;
      });
      for (const x of LAMPS) if (x > view.camX - 12 && x < view.camX + view.w + 12) lay(g, streak, x - 7 - view.camX, SQUARE + 1 - view.camY);
      // Drops: a short ring where one falls, now here, now there.
      if (l.lively)
        for (let i = 0; i < 16; i++) {
          const beat = l.t / 34 + rnd(i, 2);
          const age = beat % 1;
          if (age > 0.45) continue;
          const wx = Math.floor(view.camX / 260) * 260 + Math.floor(rnd(i, Math.floor(beat)) * 260);
          for (const at of [wx, wx + 260]) {
            const s = seen.find((q) => at >= q.x0 && at < q.x1);
            if (!s) continue;
            const w = 1 + Math.floor(age * 12);
            const y = s.y + 2 + Math.floor(rnd(i, 9) * 12) - view.camY;
            g.fillStyle = rgba("#f0f4f6", 0.55 - age);
            g.fillRect(at - w - view.camX, y, 2, 1);
            g.fillRect(at + w - view.camX, y, 2, 1);
          }
        }
    },
    him: { colour: "#eef2f4", shade: WET, side: 1, at: () => 0.3 },
    wet: 0.3
  }
};

// --- What he has dressed up here (order 129, ADR 0107) ----------------------------------------------------------------------------------------------
type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];

/** The white tall ship at the harbour front: 132 x 82, her foot the water line; each mast's middle, its top and its yards (how far up, how wide, the sail's depth). */
const SHIP = { w: 132, h: 84, masts: [{ x: 32, top: 12, yards: [[18, 9, 9], [28, 12, 12], [41, 14, 13]] }, { x: 58, top: 2, yards: [[9, 9, 10], [20, 13, 13], [34, 16, 19]] }, { x: 84, top: 8, yards: [[14, 9, 10], [25, 12, 12], [38, 15, 15]] }] } as const;
const WHITED = { hull: "#efece2", shade: "#cfcabb", deep: "#a8a496", line: "#3a4250", band: "#c8a24a", mast: "#c9a566", mastShade: "#9a7a46", rope: "#6e7480", deck: "#8a6a48", sail: "#f2ecdc", sailMid: "#e2dac6", sailShade: "#c8bfa9", green: "#4c6a58" } as const;

/** She sails for him: pink leopard on every yard, his own head for a figurehead. The sails drop like trousers; she shakes out her white ones. */
function tallShip(his: His) {
  const { once, stamp, pix, put, fill, PLAIN, INK: I } = his;
  const C = WHITED;
  const itself = () =>
    once("the tall ship", () => {
      const p = pix(SHIP.w, SHIP.h);
      const line = (x0: number, y0: number, x1: number, y1: number, c: string) => {
        const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
        for (let i = 0; i <= n; i++) put(p, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), c);
      };
      // The stays first, behind; then the bowsprit, the masts and their yards.
      for (const [i, m] of SHIP.masts.entries()) {
        line(m.x, m.top + 6, m.x - 13, 65, C.rope);
        line(m.x, m.top + 6, i === 2 ? 124 : m.x + 20, i === 2 ? 58 : 64, C.rope);
      }
      line(104, 64, 128, 56, C.mastShade);
      line(104, 63, 128, 55, C.mast);
      for (const m of SHIP.masts) {
        fill(p, m.x - 1, m.top, 2, 66 - m.top, C.mast);
        fill(p, m.x + 1, m.top + 8, 1, 58 - m.top, C.mastShade);
        for (const [y, half] of m.yards) {
          fill(p, m.x - half - 1, y, half * 2 + 3, 1, C.mastShade);
          // The sail, furled on it.
          for (let x = -half; x <= half; x++) put(p, m.x + x, y + 1, x % 3 ? C.sail : C.sailShade);
        }
      }
      // The hull: her sheer up to the bow, a gilt line, a row of ports, the stern's overhang.
      for (let x = 10; x < 112; x++) {
        const rail = 66 - Math.round(x > 74 ? ((x - 74) / 38) ** 2 * 4 : x < 24 ? ((24 - x) / 14) ** 2 * 2 : 0);
        const keel = x < 16 ? 72 + (x - 10) : x > 100 ? 82 - Math.round(((x - 100) / 12) ** 1.4 * 16) : 82;
        for (let y = rail; y < Math.min(keel, 82); y++) put(p, x, y, y === rail ? C.deck : y === rail + 3 ? C.band : y > 79 ? C.green : y > 75 ? C.deep : y > 72 ? C.shade : C.hull);
        if (x > 20 && x < 98 && x % 7 === 3) put(p, x, rail + 6, C.line);
      }
      fill(p, 40, 63, 11, 3, C.shade), fill(p, 40, 62, 11, 1, C.deck), fill(p, 66, 63, 9, 3, C.shade), fill(p, 66, 62, 9, 1, C.deck);
      fill(p, 43, 64, 2, 1, C.line), fill(p, 47, 64, 2, 1, C.line), fill(p, 69, 64, 2, 1, C.line);
      return p;
    }, null);
  /** One mast's sails, full of wind: his or her own. `going`: his, let go of, in softer tones, and they hang still a moment on their way: they flashed (ADR 0098). */
  const sails = (i: number, mine: boolean, going = false) =>
    once(`${mine ? "his" : "her own"} sails ${i}${going ? ", going" : ""}`, () => {
      const p = pix(44, 64);
      const m = SHIP.masts[i];
      for (const [k, [y0, half, deep]] of m.yards.entries())
        for (let y = 0; y < deep - 1; y++) {
          const q = y / (deep - 2);
          // Wider down to the next yard, its foot cut in an arch, the wind in its lee side.
          const reach = half - 0.5 + q * 2.5;
          for (let x = -Math.ceil(reach) - 1; x <= reach + 1 + Math.sin(q * Math.PI) * 2; x++) {
            if (x < -reach + Math.sin(q * Math.PI) * 1.5) continue;
            if (y > deep - 4 && Math.abs(x) < half * (0.34 + (y - deep + 4) * 0.2)) continue;
            const across = x / reach;
            const spot = his.leopard(x + 20 + k * 3, y + k * 5);
            const c = mine ? (spot ? I.d : across > 0.5 ? I.h : across < -0.55 ? I.P : I.H) : across > 0.55 ? C.sailShade : across > 0.1 ? C.sailMid : C.sail;
            put(p, 22 + x, y0 - m.top + 1 + y, c);
          }
        }
      // On his main sail, his star.
      if (mine && i === 1) his.rows(p, 17, 38, ["....L....", "....L....", "...LLL...", "LLLLLLLLL", ".LLLLLLL.", "..LLLLL..", "..LL.LL..", ".LL...LL."], I);
      return going ? his.soft(p) : p;
    }, mine ? undefined : null);
  const pennant = (x: number, y: number, t: number, i: number, c: string, d: string) => {
    for (let k = 0; k < 12; k++) his.R(x - 2 - k, y + Math.round(Math.sin(k * 0.6 + (view.reduced ? 0 : t * 0.1) + i) * k * 0.1), 1, k < 7 ? 2 : 1, k % 5 < 3 ? c : d);
  };
  const HEAD = { x: 110, y: 61 };
  return {
    ahead: [itself, ...[0, 1, 2].flatMap((i) => [() => sails(i, true), () => sails(i, true, true), () => sails(i, false)]), ...his.BOLLARD_PICTURES],
    draw(x: number, y: number, age: number, t: number) {
      const calm = age >= PLAIN;
      const X = x - 60;
      const Y = y - SHIP.h + 3 + (view.reduced ? 0 : Math.round(Math.sin(t * 0.03) * 0.8));
      const wet = his.under(y);
      stamp(itself(), X, Y);
      SHIP.masts.forEach((m, i) => {
        const own = calm ? 1 : his.smooth((age - 74 - i * 9) / 18);
        if (own > 0) {
          // Shaken out from the top down.
          const g = his.under(Math.round(Y + m.top + 58 * own));
          stamp(sails(i, false), X + m.x - 22, Y + m.top);
          g();
        }
        const k = age - 10 - (2 - i) * 11;
        const drop = age < 0 || k < 0 ? 0 : k < 11 ? k * k * 0.2 : k < 26 ? 24 : 24 + (k - 26) ** 2 * 0.12;
        if (drop < 90) stamp(sails(i, true, age >= 0 && k > 0), X + m.x - 22, Math.round(Y + m.top + drop));
        const his1 = age < 0 || k < 0;
        pennant(X + m.x, Y + m.top - 1, t, i, his1 ? I.L : "#f2efe6", his1 ? I.l : "#3f6fa8");
      });
      // His head at the bow: it is off with the first sail; the shades hold a little longer.
      const hx = X + HEAD.x;
      const hy = Y + HEAD.y;
      const k = Math.max(0, age - 8);
      if (age < 0 || age < 60) {
        if (k === 0) stamp(his.onBollard(!view.reduced && t % 80 < 14 ? 1 : 0), hx - 22, hy - 20);
        else stamp(his.tumbling(Math.floor(k / 6) % 8), hx - 20 + Math.round(k * 0.9), hy - 20 - Math.round(k * 0.9 - k * k * 0.055));
        if (k < 24) stamp(his.smallShades(k > 10 ? 24 : 0), hx - 23, hy - 14);
        else stamp(his.smallShades(Math.min(96, 24 + (k - 24) * 8)), hx - 23, hy - 14 + Math.round((k - 24) ** 2 * 0.15));
      }
      wet();
      SHIP.masts.forEach((m, i) => his.splash(X + m.x + 2, y, age < 0 ? -1 : age - 10 - (2 - i) * 11 - 46, 15));
      his.splash(hx + 20, y, age < 0 ? -1 : age - 46, 9);
      his.gull(X + 84, Y + 7, -1, calm ? PLAIN : age - 108, t);
      his.gull(X + 14, Y + 64, 1, calm ? PLAIN : age - 122, t);
      his.glow(X + 43, Y + 64, 2, 1, "window");
      his.glow(X + 47, Y + 64, 2, 1, "window");
      his.glow(X + 69, Y + 64, 2, 1, "window");
    }
  };
}
/**
 * His poster: his hair, his shades, his grin, larger than life; and under them, small, who has paid. The words are Lars's, to the letter
 * (`docs/games/orders/151-the-trail.md`); nobody is named and nobody is drawn but himself.
 */
export const PAID = { nb: "Betalt av en president som ikke fikk prisen.", en: "Paid for by a president who did not get the prize." } as const;
const POSTER = { w: 64, h: 78, picture: 42 } as const;
function poster(his: His) {
  const lang = typeof document !== "undefined" && document.documentElement.lang.startsWith("en") ? "en" : "nb";
  return his.once(`his poster ${lang}`, () => {
    const { w, h, picture } = POSTER;
    const p = his.pix(w, h);
    his.fill(p, 1, 1, w - 2, h - 2, "#efe6d2");
    // The picture, in one print of plum with his rays in it.
    for (let y = 3; y < picture; y++) for (let x = 3; x < w - 3; x++) his.put(p, x, y, Math.floor((Math.atan2(y - 34, x - w / 2) / Math.PI) * 14 + 28) % 2 ? E.plumDark : E.plum);
    const on = (q: ReturnType<His["pix"]>, x: number, y: number, floor: number) => q.c.forEach((c, i) => c && y + Math.floor(i / q.w) < floor && his.put(p, x + (i % q.w), y + Math.floor(i / q.w), c));
    on(his.hairOn(56, 44, 28, 15, 18, { up: 13, side: 14, down: 12 }), 4, 3, picture);
    for (let y = 22; y < 40; y++) for (let x = 23; x < 41; x++) if ((x - 31.5) ** 2 / 81 + (y - 27) ** 2 / 150 < 1) his.put(p, x, y, "#f0b090");
    on(his.shades(25, 9), 20, 21, picture);
    on(his.lips("grin"), 26, 31, picture);
    const lines = inLines(PAID[lang], w - 8);
    lines.forEach((s, i) => small(p, s, Math.round((w - smallWidth(s)) / 2), picture + (lines.length === 3 ? 5 : 2) + i * (lines.length === 3 ? 10 : 8.4), INK));
    return p;
  }, null);
}
function dressed(his: His) {
  const ship = tallShip(his);
  // The near layer's own ground, as it climbs with the view.
  const shore = () => WATER - 2 - up();
  return [
    { name: "boots", flag: 0, at: 0.4, own: true, x: 1311, y: shore, half: 60, ends: his.BOOTS_ENDS, ahead: his.BOOT_PICTURES, draw: (x: number, y: number, age: number, t: number) => his.boots(x, y, age, t, 24, [22, 26]) },
    { name: "tights", flag: 1, at: 0.4, own: true, x: 1905, y: shore, half: 150, ends: his.TIGHTS_ENDS, ahead: his.TIGHTS_PICTURES(1), draw: (x: number, y: number, age: number, t: number) => his.flagstaff(x, y, 104, 1, age, t) },
    { name: "ship", flag: 2, at: 0.4, own: true, x: 2262, y: shore, half: 90, ends: 190, ahead: ship.ahead, draw: ship.draw },
    { name: "boa", flag: 3, at: 0.4, own: true, x: 2873, y: shore, half: 240, ends: his.BOA_ENDS, draw: (x: number, y: number, age: number, t: number) => his.boa(x, y, 130, age, t, 88, false, "back") },
    // A little further out, so its head looks in over the roof's edge at the flag before.
    { name: "lighthouse", flag: 4, at: 0.4, own: true, x: 2979, y: () => shore() - 12, half: 90, ends: his.DYNA_ENDS, ahead: his.DYNA_PICTURES, draw: his.lighthouse },
    // Hung among the bells, by two cords from the ledge under the clock (order 151): whoever waits there may read who has paid for it.
    { name: "poster", flag: 4, at: 1, late: true, x: 3120, y: 340, half: 34, ends: 60, ahead: [() => poster(his)], draw: (x: number, y: number, age: number, t: number) => {
      if (age >= 60) return;
      const f = poster(his);
      // The ring lets go of its cords, and it goes down past them.
      const fall = age < 0 ? 0 : Math.round(age * age * 0.12);
      if (age < 0) for (const dx of [-24, 23]) R(x + dx, y - f.y1 - 18, 1, 19, METAL.chain);
      his.stamp(f, x - 32 + (age > 6 && !view.reduced ? Math.round(Math.sin(t * 0.2) * 3) : 0), y - f.y1 + fall);
    } }
  ] as const;
}

export const RADHUSET: LevelDef = {
  id: "radhuset",
  closer: { down: [{ x0: 28 * TILE, x1: 35 * TILE, y: 41 * TILE, by: 0, short: 16 }, { x0: 197 * TILE, x1: 198 * TILE, y: 6 * TILE, by: 0, short: 48 }, { x0: 199 * TILE, x1: 207 * TILE, y: 8 * TILE, by: 0, short: 32 }] },
  rune: 2,
  name: "Rådhuset",
  landmark: { nb: "Klokkene mellom tårnene", en: "The bells between the towers" },
  place: { nb: "De to tårnene på Rådhusplassen", en: "The two towers on Rådhusplassen" },
  sky: "day",
  // Order 86 (#255): its far view takes its own light, the green slate of rain over the fjord.
  farLight: { day: "#748a88" },
  looks: LOOKS,
  falls: FALLS,
  bed: "harbour",
  places: [{ kind: "sparrow", x: 743, y: 760 }, { kind: "sparrow", x: 1063, y: 760 }],
  map: MAP,
  legend: { solid: "QX#N", oneWay: "=_", water: "~" },
  ramps: [],
  carriers: CARRIERS,
  timed: BELLS,
  grounds: RIDES,
  cannons: [],
  // Every enemy here keeps the box it had before order 18: growing them cost the sloppy player more than 0.3 hearts a run.
  enemies: keepBoxes(ENEMIES),
  flourish: 150,
  flourishLook: 30,
  chime: [0, 2, 4, 1, 3, 0, 2, 4],
  // The raven's places (order 151). He calls on the roof between the towers, not at the first flag: here something answers.
  ravens: {
    perches: [{ x: 974, y: 739 }, { flag: 0 }, { flag: 1 }, { flag: 2 }, { flag: 3 }, { flag: 4 }, { x: 3338, y: 48 }],
    call: 3,
    wet: true,
    answers: answer
  },
  signs: [
    // Where the first bells are, up to the terminal's roof (order 148; it stood on the middle roof, after two rows of them).
    {
      label: { nb: "Taket", en: "The roof" },
      warns: true,
      lines: { nb: ["Klokkene kommer og går.", "Vent på den neste."], en: ["The bells come and go.", "Wait for the next one."] }
    },
    {
      label: { nb: "Rådhusbrygga", en: "Rådhusbrygga" },
      lines: { nb: ["Øybåten går over og tilbake.", "Taket er gratis."], en: ["The island ferry goes across and back.", "The roof rides free."] }
    },
    {
      label: { nb: "Klokkespillet", en: "The carillon" },
      quiet: true,
      lines: { nb: ["49 klokker i østtårnet. De spiller hver hele time,", "og nå også når du lander på dem."], en: ["49 bells in the east tower. They play on the hour,", "and now also when you land on them."] }
    },
    {
      label: { nb: "Heisen", en: "The lift" },
      quiet: true,
      lines: { nb: ["Vinduspussernes heis.", "De er på lunsj."], en: ["The window cleaners' lift.", "They are at lunch."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  art: {
    hangs: { 0.12: () => -up(), 0.2: () => -up(), 0.4: () => -up() },
    dressed,
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): the harbour's blocks and houses, ships at the quay, a tree.
    midground: { kinds: ["block", "house", "ship", "tree", "house"], seed: 52 },
    // The near band along the foot of the view (order 81, `alive/band.ts`): the quay's bollards and railing, rocks at its edge.
    band: { kinds: ["bollard", "railing", "rock", "post"], seed: 23 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the harbour square's lamps, masts at the quay, bollards, a tree and the railing.
    between: { kinds: ["lamp", "mast", "bollard", "trunk", "railing"], seed: 73, near: { kinds: ["bollard", "lamp"] } },
    // Order 86 (`alive/air.ts`): rain veiling the far shore, gulls over the quay, rain falling behind and in front.
    air: { far: ["mist"], mid: ["gulls"], back: "rain", near: "rain", seed: 23, wind: 0.35 },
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
    edge: ["#eef3f2", "#1b242c"],
    ground: () => ({ top: GROUND.paving, dot: GROUND.pavingDot, fill: MASONRY.gatePost, kind: "paving" }),
    sky: (v, top) => skyBand(v, { ...UPRIGHT_SKY, looks: LOOKS }, top),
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
      if (i === RIDE.ferry) {
        bollards();
        ferry(at);
        moored(at, v);
        puffs(Math.round(at.x) + 55, Math.round(at.y) - 12, v.t, (t) => carrierAt(FERRY, stepThen(t, v.t, waiting(v, i))));
      } else if (i === RIDE.lift) gondola(at);
      else if (i === RIDE.swing) {
        tied(at, v);
        swingingBell(at, v);
      } else handTip(i - RIDE.hand, ticking(at, v));
    },
    timed: (i, v) => bell(i, v),
    flourish: (age) => flourish(age)
  }
};

void ROOF;
