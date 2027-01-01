import { column, layerWorldX } from "@larshansen/pixelkit/backdrop";
import { across, byWindow, cover, fallOf, farAt, farRow, glow, inWater, lay, mirror, onlyWater, rgba, rnd, road, sheet, soon, stepsOf, tops, wash, waters, wave, whole, windows } from "../alive/falling";
import { facing } from "../alive/dark";
import { mistBank, moonlit, onto } from "../alive/lamplight";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { seen, stamp } from "@larshansen/pixelkit/kept";
import { R, ctx, layerOrigin, layerX, light, mix, view } from "@larshansen/pixelkit/paint";
import { FACADE, INK, LAND, PALETTE, ROLES, STONE, WHITE } from "@larshansen/pixelkit/palette";
import type { Body, Carrier } from "@larshansen/pixelkit/physics";
import type { LedgeLook } from "@larshansen/pixelkit/props";
import { SINK, padState, padY, padsEverywhere, padsGround, stepPads, type PadState, type SinkPad } from "@larshansen/pixelkit/sink";
import * as L from "@larshansen/pixelkit/swatches/lake";
import { EDGE, custom, drawProp, edgesAt, hash, tile as textured, type Grain } from "../alive/ground";
import { answers, drawAnswers, leanOf, paddle, plant, swimmer, tufts, type Tufts } from "../alive/answers";
import { dot, prop, sculpt, silhouette, tone, type Grid, type Stuff, KEY } from "../alive/props";
import { skyBand } from "../alive/upright";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { windingUp, type Enemy, type EnemyDef, type Shot } from "../game/enemies";
import type { Play } from "../game/play";
import { tbaneDoor } from "../render/furniture";
import { clock, forced, step4, turnAge, turnsAs } from "../alive/parts";
import { FOE_INK, SHADES, drawFoe, foeFrame, mark, seeing, type Looks } from "../alive/foes";
import { NOTICE, part, seenFrame, type Poses, type Upper } from "../alive/notice";
import { frame, paint, type Piece } from "../alive/frames";
import { drawLook } from "../render/looks";
import { plane } from "../alive/depth";
import { DRESSED } from "../alive/dressed";
import { crown } from "../alive/crown";
import { rampOf } from "../alive/ramp";
import { darker, drawFar, farPiece, lighter } from "../alive/far";
import { outlined, plain } from "../render/sprite";
import { shiver } from "../render/stand";
import { mapBuilder } from "./build";
import { hisOstensjovannet } from "./ostensjovannetHis";
import type { Grounds, LevelDef, LevelRules, View } from "./types";

// Level 14, rune I: Østensjøvannet, in the early morning, quiet. Its one idea: lily pads that sink
// under him, and swans that mind their water. A swan glides along its stretch of the lake and lets him
// be, but once he has been in its stretch four seconds it comes for him: for the last second before
// that it lowers its neck and hisses (drawn still, with reduced motion). Leaving its stretch calms it,
// and so does catching him. A lily pad holds him a second and two thirds before it goes under.
// So the level asks him to keep moving over pads that will not hold him long, without rushing blind.
//
//   #  the paths and the island   P  the boardwalk over the shallows   K  a stone in the water
//   =  the bird hides' decks and roofs   ~  the lake   t  T-banen   b  bench   $  skilling   &  brown cheese
//
// Sections: the path from the metro and the first bird hide (the sign about the lake); reeds and the
// boardwalk, ducks on it; the first pads over shallow water, firm stones between them; the first swan's
// stretch, its pads wide apart; the mist, and the heron that stands as a tall step up to the second
// hide's deck and flies off a second after he lands on it; the island, with coots and a row of nesting
// gulls that dive at him (the shield), and the bench; the long crossing, two swans whose stretches overlap,
// and more pads past them to the stone; the far shore, and the rune at the far hide with the sun coming up.

const COLS = 263;
const ROWS = 24;
/** The water line and the ground: the top of row 19. */
export const W = 19;
const FLOOR = W * TILE;
const b = mapBuilder(COLS, ROWS);
const water = (c0: number, c1: number) => b.fill(c0, c1, W, W + 1, "~").ground(c0, c1, W + 2);

// --- The path from the metro, the first hide ---------------------------------------------------------
b.ground(0, 17, W);
b.run(10, 13, W - 2, "=").run(9, 14, W - 4, "=");
// --- The boardwalk over the shallows ---------------------------------------------------------------------
water(18, 41);
b.run(18, 41, W, "P");
// --- The first pads, stones between them --------------------------------------------------------------
water(42, 55);
for (const c of [42, 46, 50, 54]) b.fill(c, c, W, W + 1, "K");
b.ground(56, 62, W);
// --- The first swan's stretch ----------------------------------------------------------------------------
water(63, 80);
b.ground(81, 85, W);
// --- The mist, the heron, the second hide's deck ------------------------------------------------------
water(86, 100);
b.run(91, 101, W - 4, "=");
// --- The island -------------------------------------------------------------------------------------------
b.ground(101, 140, W);
// --- The long crossing: two swans whose waters overlap, more pads past them, a stone near the end -------------
water(141, 196);
b.fill(186, 188, W, W + 1, "K");
// --- The far shore and the far hide ------------------------------------------------------------------
b.ground(197, COLS - 1, W);
b.run(241, 243, W - 2, "=").run(245, 254, W - 4, "=");

// Marks: the start, the door, signs, flags, the bench, the rune, the bracteate, the cheese.
b.put(2, W - 1, "t").put(4, W - 1, "S");
b.put(7, W - 1, "i").put(60, W - 1, "i").put(84, W - 1, "i");
for (const c of [29, 57, 83, 103, 138, 205, 235]) b.put(c, W - 1, "f");
b.put(188, W - 1, "f");
b.put(137, W - 1, "b");
b.put(251, W - 5, "r").put(187, W - 6, "o").put(11, W - 5, "&");

// Skilling: over the path and the hide, along the boardwalk, over the pads and stones, up to the deck,
// round the island, across the long crossing, along the far shore and up the far hide.
const COINS: [number, number][] = [
  [6, 18], [11, 16], [12, 16], [13, 16],
  [20, 18], [23, 18], [26, 18], [32, 18], [36, 18], [40, 17],
  [44, 17], [48, 17], [52, 17],
  [65, 17], [68, 16], [72, 17], [75, 16], [79, 17],
  [87, 17], [90, 15], [94, 14], [97, 14], [100, 14],
  [106, 18], [114, 18], [120, 18], [126, 18], [132, 18],
  [144, 17], [148, 16], [151, 17], [158, 16], [162, 17], [165, 16], [172, 17], [176, 16], [180, 17], [183, 16],
  [191, 17], [194, 16],
  [203, 18], [208, 18], [216, 18], [224, 18], [233, 18],
  [242, 16], [247, 14], [249, 14], [253, 14]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

// --- The pads, the heron, the swans -------------------------------------------------------------------

/**
 * How long a lily pad holds him before it starts to go under: a second and two thirds, longer than a
 * bundle of balsa (two thirds of a second), so a man who stops to look on one has time to see it go.
 */
export const LILY_FIRM = 100;
/** A lily pad: its left end and its width (two tiles, or two and a half on a swan's water), its top on the water. */
const pad = (x: number, w = 40): SinkPad => ({ x, y: FLOOR, w, firm: LILY_FIRM });
/** Pads in a row from x, each `w` wide, every `step` pixels. */
const row = (x: number, n: number, w = 40, step = 60) => Array.from({ length: n }, (_, i) => pad(x + i * step, w));
/**
 * The first three pads, between the stones; the first swan's, from the shore's edge; the one in the mist
 * at the shore's edge, before the heron; the long crossing's, smaller, from the island's edge to the
 * stone, and on to the far shore.
 */
export const PADS: SinkPad[] = [
  ...[44, 48, 52].map((c) => pad(c * TILE - 8, 32)),
  ...row(63 * TILE, 5, 32, 56),
  pad(86 * TILE),
  ...row(141 * TILE, 14, 24, 52),
  ...row(190 * TILE, 2, 24, 56)
];

/**
 * The heron: it stands in the shallows, a tall step from the pad before it up to the second hide's deck,
 * and flies off a second after he lands on it; it is back three seconds later.
 */
export const HERON = { x: 89 * TILE + 8, y: FLOOR - 28, w: 12, stay: 60, away: 180 };

interface Lake {
  pads: PadState[];
  /** The step he landed on the heron, or null; the step it flew off, or null. */
  landed: number | null;
  gone: number | null;
}

const onHeron = (s: Lake, him: Body) => s.gone === null && him.onGround && Math.abs(him.y + PLAYER.h - HERON.y) < 0.01 && him.x + PLAYER.w > HERON.x && him.x < HERON.x + HERON.w;

export const GROUNDS: Grounds<Lake> = {
  create: () => ({ pads: PADS.map(padState), landed: null, gone: null }),
  carriers: (s, t) => [...padsGround(PADS, s.pads, t), ...(s.gone === null ? [{ x: HERON.x, y: HERON.y, w: HERON.w, dx: 0, dy: 0 }] : [])],
  after(s, t, him) {
    stepPads(PADS, s.pads, t, him);
    if (s.gone !== null) {
      if (t - s.gone >= HERON.away) s.gone = null;
      return;
    }
    if (s.landed === null && onHeron(s, him)) s.landed = t;
    if (s.landed !== null && t - s.landed >= HERON.stay) {
      s.gone = t;
      s.landed = null;
    }
  },
  everywhere: (): Carrier[] => [...padsEverywhere(PADS), { x: HERON.x, y: HERON.y, w: HERON.w, dx: 0, dy: 0 }],
  // The lily pads give way; so does the heron, which flies off.
  // About to go (order 19): a pad he has stood on long enough that it will soon sink, the heron about to fly off.
  stands: (s, t) => [...PADS.map((p, i) => ({ x: p.x, y: padY(p, s.pads[i], t), w: p.w, how: "gives" as const, soon: padSoon(p, s.pads[i]) })), ...(s.gone === null ? [{ x: HERON.x, y: HERON.y, w: HERON.w, how: "gives" as const, soon: heronSoon(s, t) }] : [])]
};

/** Half a second before a pad starts to sink under him, it trembles (order 19). */
const padSoon = (p: SinkPad, s: PadState) => s.sinkAt === null && s.on > 0 && s.on >= (p.firm ?? SINK.firm) - 30;
/** Half a second before the heron flies off, it shifts its feet. */
const heronSoon = (s: Lake, t: number) => s.landed !== null && t - s.landed >= HERON.stay - 30;

/** The swans' clock: four seconds in a swan's stretch and it comes; for the last second it tells him so. */
export const SWAN = { tell: 180, come: 240, glide: 0.3, near: 1, speed: 1.3 };

/** The water line a swan swims on: the floor of its tile. */
const waterOf = (e: Enemy) => (e.def.r + 1) * TILE;

/** He is in this swan's stretch of water: over it, on it or jumping over it (not up on a hide). */
export const inStretch = (e: Enemy, him: Body) => {
  const x = him.x + PLAYER.w / 2;
  const range = (e.def.range ?? 0) * TILE;
  return x > e.home - range && x < e.home + range && him.y + PLAYER.h > waterOf(e) - 4 * TILE;
};

/**
 * One step of a swan. Calm, it glides along its stretch, harmless; after three seconds of him there it
 * turns to him, lowers its neck and hisses, drawing nearer; after four it comes at him along the water
 * (its touch hurts, and it cannot be landed on), as far as its stretch goes. Out of its stretch, he is
 * forgotten and it calms.
 */
function swan(e: Enemy, p: Play) {
  const range = (e.def.range ?? 0) * TILE;
  const lo = e.home - range + e.w / 2;
  const hi = e.home + range - e.w / 2;
  e.n = inStretch(e, p.body) ? (e.n ?? 0) + 1 : 0;
  e.y = waterOf(e) + 2;
  if (e.n >= SWAN.come) {
    e.calm = false;
    const hx = p.body.x + PLAYER.w / 2;
    e.dir = hx < e.x ? -1 : 1;
    if (Math.abs(hx - e.x) > SWAN.speed) e.x = Math.max(lo, Math.min(hi, e.x + e.dir * SWAN.speed));
    return;
  }
  e.calm = true;
  // Telling him: its neck down, facing him, drawing nearer.
  if (e.n >= SWAN.tell) {
    const hx = p.body.x + PLAYER.w / 2;
    e.dir = hx < e.x ? -1 : 1;
    if (Math.abs(hx - e.x) > SWAN.near) e.x = Math.max(lo, Math.min(hi, e.x + e.dir * SWAN.near));
    return;
  }
  e.x += e.dir * SWAN.glide;
  if (e.x < lo || e.x > hi) {
    e.x = Math.max(lo, Math.min(hi, e.x));
    e.dir = (e.dir * -1) as 1 | -1;
  }
}

/** The swan is telling him it is about to come: neck down, hissing. */
export const telling = (e: Enemy) => (e.n ?? 0) >= SWAN.tell && (e.n ?? 0) < SWAN.come;

export const RULES: LevelRules = {
  enemy(e, p) {
    if (e.def.look !== "swan") return false;
    swan(e, p);
    return true;
  },
  // A swan that has caught him has made its point: while he blinks it lets him be, and starts counting again.
  after(p) {
    if (p.t >= p.safeUntil) return;
    for (const e of p.enemies) if (e.def.look === "swan" && (e.n ?? 0) >= SWAN.come) e.n = 0;
  }
};

/**
 * Ducks on the boardwalk; the first swan; a coot on the island and gulls on their nests along its shore,
 * that dive at him straight (the shield); the two swans of the long crossing; a coot and a duck on the far shore.
 */
export const ENEMIES: EnemyDef[] = [
  { kind: "walker", look: "duck", c: 22, r: W - 1, range: 2, speed: 0.3 },
  { kind: "walker", look: "duck", c: 229, r: W - 1, range: 2, speed: 0.3 },
  { kind: "spiky", look: "swan", c: 70.5, r: W - 1, range: 8, w: 16, h: 12 },
  { kind: "walker", look: "coot", c: 110, r: W - 1, range: 2, speed: 0.4, small: true },
  // The gulls' beats chosen (by a search) so that a man who walks on along the shore is dived at nearly every time.
  { kind: "thrower", look: "nester", c: 117, r: W - 3, period: 110, straight: true, lead: true, faces: -1 },
  { kind: "thrower", look: "nester", c: 123, r: W - 3, period: 110, offset: 10, straight: true, lead: true, faces: -1 },
  { kind: "thrower", look: "nester", c: 129, r: W - 3, period: 110, offset: 40, straight: true, lead: true, faces: -1 },
  // The long crossing's two swans: their waters overlap by four tiles and a half, where both mind him.
  { kind: "spiky", look: "swan", c: 149.5, r: W - 1, range: 8.25, w: 16, h: 12 },
  { kind: "spiky", look: "swan", c: 161.5, r: W - 1, range: 8.25, w: 16, h: 12, dir: -1 },
  { kind: "walker", look: "coot", c: 213, r: W - 1, range: 2, speed: 0.4 },
  { kind: "walker", look: "duck", c: 222, r: W - 1, range: 2, speed: 0.3 }
];

export const OSTENSJO_RULES = { COLS, ROWS };

// --- Art ----------------------------------------------------------------------------------------------
const P = PALETTE;

/**
 * Where the sun stands across the view: far off to the right, and in the picture from the far hide on. With reduced motion no layer lags, and
 * there it would have stood a view and more ahead of him to the end (#492): it stands on the view itself, where he otherwise has it at the rune.
 */
export const sunAcross = () => (view.reduced ? Math.round(view.w * (view.w < view.h ? 0.9 : 0.71)) : layerX(297 * TILE, 0.12));
/** How far the sun is up, by how near he is to the far hide (and more once the rune is taken). */
const sunUp = (v: View) => Math.max(0, Math.min(1, (v.him.x - 203 * TILE) / (44 * TILE))) + (v.flourish != null ? Math.min(0.5, v.flourish / 120) : 0);

/** The low sun's own colours, after the twilight's tint: its glow over the hills, gold high up to red low down, and its disc. */
const GLOW = ["255, 214, 150", "255, 204, 140", "255, 192, 128", "255, 180, 118", "255, 166, 108", "255, 152, 100", "255, 138, 94", "255, 126, 90"];
const DISC = ["#fff0c0", "#ffe2a0", "#ffd28a", "#ffbe72", "#ffa860", "#ff9452"];

/** How high Østmarka's forest line stands over the far shore, beyond the ridge (order 44). */
const OSTMARKA = 20;
/**
 * How much higher the sun's glow lies than before order 44: Østmarka's even line stands where the old hills' tops were jagged, and
 * the glow's warmest bands lay in the dips between them; they lie along the line now.
 */
const GLOW_LIFT = OSTMARKA - 10;
/** Where the trees along the bank stand back over the long crossing, in world x, so the far shore shows (order 44). */
const OPEN = [2330, 3050] as const;

/**
 * Where nothing stands between the lane and what the birds do on the near bank (order 141): a birch before his audience, two birches and a tree before
 * his tutus, a tree, a house and a bush before his last bow and his applause, and a house, a tree and a fence before the two that dance.
 */
const STAGE = [[540, 575], [1675, 1820], [3000, 3200], [3300, 3360], [4092, 4267]] as const;

/**
 * The far shore (order 44): across the lake its reed beds at the water, the eastern ridge with its rows of blocks from the 1950s and
 * 1960s among trees, a window lit here and there in the twilight, and beyond the ridge the dark forest of Østmarka, a long even line.
 * No famous building. At the far end the sun comes up behind them.
 */
function farShore(v: View) {
  const base = FLOOR - 22;
  const k = sunUp(v);
  const ridgeTop = (x: number) => {
    const wx = layerWorldX(x, 0.12);
    return base - (12 + Math.round(3 * Math.sin(wx * 0.006) + 1.5 * Math.sin(wx * 0.031)));
  };
  // What stands in front of the sun as it comes up: Østmarka's line over the ridge, or the ridge where it is higher.
  const hillTop = (x: number) => Math.min(ridgeTop(x), base - OSTMARKA);
  if (k > 0) {
    // The sun's disc rising over the far hills, a warm band along the sky above them.
    // Off to the right of the far hide as he stands at the rune, so the hide does not hide it.
    const sx = sunAcross();
    const sy = base - 8 - Math.round(k * 34);
    const r = 11;
    for (let x = -r; x <= r; x++) {
      const h = Math.round(Math.sqrt(r * r - x * x));
      column(sx + x, sy - h, sy + h, x * x + 4 < r * r ? L.sun : mix(L.sun, WHITE, 0.4));
    }
    for (let x = 0; x < view.w; x++) column(x, base - 40 - GLOW_LIFT, base - 30 - GLOW_LIFT, `rgba(${L.sunGlow}, ${(0.18 * k * Math.max(0, 1 - Math.abs(x - sx) / 260)).toFixed(3)})`);
    // The twilight's tint goes over the layer, and would leave the sun a grey disc: its own light comes
    // on after it, as a window's does. A glow over the hills, red low down and gold higher, and the
    // disc, gold, redder at its foot; none of it over the hills that stand in front of it.
    // Eight bands, warmer and stronger down to the hills. Order 122 (ADR 0101): each band's columns of one colour and height side by
    // side are one light (the bands never meet, nor do a band's columns: every pixel gets the same one fill), a few hundred lights fewer.
    const tops = Array.from({ length: view.w }, (_, x) => hillTop(x));
    for (let i = 0; i < 8; i++) {
      const y0 = base - 80 - GLOW_LIFT + i * 10;
      let from = 0;
      let h = 0;
      let colour = "";
      for (let x = 0; x <= view.w; x++) {
        const near = k * Math.max(0, 1 - Math.abs(x - sx) / 240);
        const bottom = x < view.w && near > 0.01 ? Math.min(y0 + 10, tops[x]) : y0;
        const c = bottom > y0 ? `rgba(${GLOW[i]}, ${(0.05 * (i + 1) * near).toFixed(3)})` : "";
        if (c === colour && bottom - y0 === h) continue;
        if (colour) light(from + view.camX, y0, x - from, h, KEY, colour);
        [from, h, colour] = [x, bottom - y0, c];
      }
    }
    // The disc: pale gold at the top, orange at its foot, none of it over the hills; a column's pieces of one colour as one light.
    for (let x = -r; x <= r; x++) {
      const h = Math.round(Math.sqrt(r * r - x * x));
      const foot = Math.min(sy + h, hillTop(sx + x));
      for (let y = sy - h; y < foot; ) {
        const colour = DISC[Math.min(DISC.length - 1, Math.floor(((y - sy + r) / (2 * r + 1)) * DISC.length))];
        let to = y;
        while (to < foot && DISC[Math.min(DISC.length - 1, Math.floor(((to - sy + r) / (2 * r + 1)) * DISC.length))] === colour) to += Math.min(3, foot - to);
        light(sx + x + view.camX, y, 1, to - y, KEY, colour);
        y = to;
      }
    }
  }
  // Østmarka beyond the ridge: one piece laid end to end along the layer, an even line whichever way he goes.
  const forest = ostmarka();
  for (let x = -(((Math.floor(layerOrigin(0.12)) % forest.w) + forest.w) % forest.w); x < view.w; x += forest.w) drawFar(forest, x, base);
  for (let x = 0; x < view.w; x++) column(x, ridgeTop(x), base, mix(LAND.forest, LAND.farHills, 0.5));
  // The blocks along the ridge, three kinds in turn, each standing on the ridge where it is, where the ridge is seen: over the long
  // crossing and the far shore, where the bank's trees end.
  for (let i = 0; i < 5; i++) {
    const f = blocks(i % 3);
    const x = layerX(1500 + i * 700, 0.12) - f.w / 2;
    if (x + f.w < 0 || x > view.w) continue;
    drawFar(f, x, ridgeTop(Math.max(0, Math.min(view.w - 1, Math.round(x + f.w / 2)))) + 4);
  }
  // The reed beds where the far shore shows, across the long crossing (elsewhere the bank's trees hide them): one piece.
  drawFar(reedBeds(), layerX(2690, 0.12) - 48, base + 1);
  // The lake from the far shore to the bank he walks along, as a plane running away from him (order 23): still water,
  // so its strips drift only a little.
  plane({ layer: 0.12, top: base, bottom: FLOOR, from: 0.12, to: 0.36, tones: [mix(L.still, L.glint, 0.3), L.still, L.stillDeep], glint: L.glint, drift: 0.04, strip: 2, near: 4 }, v.t);
}

/** Østmarka's forest beyond the ridge: dark spruce in an even line, their tips a pixel or two over it. */
const ostmarka = () =>
  farPiece("ostensjovannet ostmarka", 512, OSTMARKA + 2, (b) => {
    const wood = mix(LAND.forestDark, LAND.farHills, 0.15);
    for (let x = 0; x < 512; x++) {
      const tip = (x * 7) % 5 === 0 ? 2 : (x * 3) % 4 === 0 ? 1 : 0;
      b.fill(x, 1, 1, OSTMARKA + tip - 1, wood);
      if (tip) b.dot(x, OSTMARKA + tip - 1, darker(wood, 0.15));
    }
  });

/**
 * Blocks on the ridge, of the 1950s and 1960s: long low slabs in pale render with rows of windows, now and then a taller one,
 * trees among them and in front; three kinds, laid along the ridge in turn. In one row of each a window in three can come on.
 */
const blocks = (kind: number) =>
  farPiece(`ostensjovannet blocks ${kind}`, 72, 26, (b) => {
    const tree = mix(LAND.forest, LAND.farHills, 0.35);
    const slabs: [number, number, number][] =
      kind === 0 ? [[4, 22, 9], [30, 18, 8], [52, 16, 10]] : kind === 1 ? [[2, 18, 8], [26, 7, 21], [40, 26, 9]] : [[6, 26, 8], [36, 20, 10], [60, 8, 17]];
    slabs.forEach(([x, w, h], i) => {
      const c = mix(FACADE.blocks[(kind * 2 + i) % FACADE.blocks.length], LAND.farHills, 0.15);
      b.block(x, w, 3, h + 2, c);
      // Rows of small windows; in one row a window in three can come on after dusk, a pane at a time (a lit row would read as paint).
      for (let u = 5; u < h + 1; u += 2) for (let k = x + 1; k < x + w - 1; k += 2) (u === h - 1 && (k - x) % 6 === 1 ? b.pane : b.fill)(k, 1, u, u, darker(c, 0.3));
    });
    // Trees in front of their feet and between them.
    for (let x = 0; x < 72; x++) {
      const h = 3 + Math.round(2 * Math.sin(x * 0.7) + ((x * 5) % 3));
      b.fill(x, 1, 1, h, (x * 3) % 7 < 2 ? darker(tree, 0.12) : tree);
    }
    for (const [cx, r] of [[kind ? 25 : 28, 4], [kind === 2 ? 33 : 47, 3], [68, 4]] as const)
      for (let dy = -r; dy <= r; dy++) {
        const half = Math.round(Math.sqrt(r * r - dy * dy));
        b.fill(cx - half, half * 2 + 1, 4 + r + dy, 4 + r + dy, dy < 0 ? lighter(tree, 0.1) : tree);
      }
  });

/** The reed beds at the far shore's water: three beds with open water between, brown heads over green stalks. */
const reedBeds = () =>
  farPiece("ostensjovannet reeds", 96, 5, (b) => {
    for (const [x0, w, k] of [[0, 30, 0], [37, 24, 1], [68, 28, 0]] as const)
      for (let x = 0; x < w; x++) {
        const h = Math.round(3 + Math.sin(x * (k ? 0.5 : 0.35)) - Math.abs(x - w / 2) / 10);
        if (h < 1) continue;
        b.fill(x0 + x, 1, 1, h, (x + k) % 3 ? L.reed : L.reedDark);
        if ((x * 7 + k) % 4 === 0) b.dot(x0 + x, h, L.reedHead);
      }
  });

/** The far bank's leaves: the lily pads' green, five tones that shift hue (order 88). */
const BANK_LEAF = rampOf(L.pad, 2, 2, 7, { turnBy: 14, chroma: 0.9 });
/** Birches and willows along the far bank, low, in rows. */
function bankTrees(factor: number, foot: number, n: number, fade: number) {
  for (let i = 0; i < n; i++) {
    const wx = i * 36 + ((i * 23) % 17);
    // Over the long crossing they stand back, and the far shore shows across the open water (order 44).
    if (wx > OPEN[0] && wx < OPEN[1]) continue;
    const x = layerX(wx, factor);
    if (x < -24 || x > view.w + 24) continue;
    const h = 14 + ((i * 11) % 12);
    const r = 7 + ((i * 5) % 4);
    // Order 88 (ADR 0070): its crown in clumps lit on their upper left (`alive/crown.ts`), in a ramp that shifts hue, drawn once and copied.
    stamp(`ov-bank ${fade} ${i}`, Math.round(x) - r, foot - h - 2 * r - view.camY, 2 * r + 1, 2 * r + 1, () => {
      const leaf = BANK_LEAF.map((c) => mix(c, LAND.farHills, fade));
      const g = crown(2 * r + 1, 2 * r + 1, i * 3 + 2, { clump: 0.85 });
      for (let yy = 0; yy <= 2 * r; yy++) for (let xx = 0; xx <= 2 * r; xx++) if (g[yy * (2 * r + 1) + xx] >= 0) R(xx, yy, 1, 1, leaf[g[yy * (2 * r + 1) + xx]]);
    });
    R(x + view.camX, foot - h, 1, h, mix(P.wool, LAND.farHills, fade));
  }
}

/**
 * Reeds along the water's edge, swaying a little; heads of brown. Since order 55 they part as he walks through them: each stem leans
 * away from him, most at its head and not at all at its foot, and springs back (its lean remembered by the props kit's tufts).
 */
function reeds(c0: number, c1: number, t: number) {
  const part = REEDS.get(c0);
  for (let x = c0 * TILE, i = 0; x < c1 * TILE; x += REED_STEP, i++) {
    const h = 10 + ((x * 7) % 9);
    const sway = view.reduced ? 0 : Math.round(Math.sin(t * 0.03 + x * 0.2));
    const lean = part ? leanOf(part, i) : 0;
    for (let k = 0; k < h; k++) {
      const up = k / (h - 1);
      R(x + (k > h - 4 ? sway : 0) + Math.round(lean * up * up), FLOOR - k, 1, 1, k > h - 3 ? L.reedHead : (x * 3) % 5 ? L.reed : L.reedDark);
    }
  }
}

/**
 * What answers him (order 55, `alive/answers.ts`): the reeds along the path part as he walks through them and spring back (each stem
 * `reeds` draws leans away from his middle, by the props kit's tufts, which remember how far; still with reduced motion); and a pair of
 * mallards on the water under the second bird hide, a drake and a duck, paddle off from under its deck when he comes onto it, and back
 * once he has long gone. No wake: a glint on the water is the heron's and a sinking pad's warning here. No rings either: the pads' water
 * stirring is a ring.
 */
const REED_STEP = 3;
/** The stems `reeds` draws between two columns, as tufts that remember their lean (the plant is never drawn: `reeds` draws them). */
const reedStems = (c0: number, c1: number) => {
  const out: { x: number; y: number }[] = [];
  for (let x = c0 * TILE; x < c1 * TILE; x += REED_STEP) out.push({ x, y: FLOOR });
  return out;
};
const REED = plant("reeds that part", [{ dx: 0, h: 12 }], [L.reedDark, L.reed, "#5d5340"], "reeds");
const REEDS = new Map<number, Tufts>([15, 56, 81, 197].map((c0, i) => [c0, tufts(`reeds along the path ${i + 1}`, REED, reedStems(c0, [18, 62, 85, 239][i]), "back", true, 13)]));
/** A mallard drake (its head bottle green, a white collar, a grey-brown breast, grey flanks, a black tail) and a duck (mottled brown), afloat: their foot two pixels down in the water. */
const DUCK_INK = { g: "#2f5a40", G: "#3f6f50", w: "#d8d8d0", c: "#6e5a50", b: "#9a9a94", B: "#aaa9a2", d: "#7d7a6e", t: "#25272c", k: "#a89a4a", e: "#1a1a1a", h: "#7a6650", H: "#8a7560", s: "#4a3c30", m: "#9c8870" };
const DRAKE = swimmer(
  "a mallard drake",
  DUCK_INK,
  ["......Gg...", "......ggekk", ".......wc..", "tt.BBBBbcc.", ".tbbbbbbcc.", "..dddddddd."],
  ["...........", "...........", "tt.........", ".tBBBBBbb..", "..bbbbbbbcG", "..ddddddddg"],
  ""
);
const HEN = swimmer(
  "a mallard duck",
  DUCK_INK,
  ["......Hh...", "......hsekk", ".......hm..", "hh.HmHmhmm.", ".hhmhmhmmm.", "..dddddddd."],
  ["...........", "...........", "hh.........", ".hHmHmHhm..", "..hmhmhmhmH", "..ddddddddh"],
  ""
);
const ANSWERS = answers("ostensjovannet", [
  ...REEDS.values(),
  paddle("mallards under the second hide", [DRAKE, HEN], [{ x: 1500, y: FLOOR + 2, facing: -1, bird: 0 }, { x: 1527, y: FLOOR + 2, facing: 1, bird: 1 }], { layer: "front", reach: 48, height: 5 * TILE, dist: 34 })
]);

/** A bird hide: a hut of weathered boards on legs, a slot to look out of, steps up; its deck and roof the map's ledges. */
/**
 * The birdwatchers' hides at the start and the end, and the platform over the shallows (order 67: they were a box of boards in one brown
 * with a line every five pixels, a black slit, legs as bars, a rail of bars). Each one piece of the props kit, kept and copied while on the
 * screen: weathered boards upright with their joints and grain, the left edge lit and the eaves' shade under the roof's ledge; the
 * viewing slit with its flap hinged up over it, its sill lit; the legs as posts lit down their left, braced in an X, wet and darker at the
 * water; the platform's rail on its posts, lit along its top. The deck and the roof he stands on are the map's, where they were.
 */
const HIDE_BOARDS: Stuff = { name: "hide boards", ramp: [mix(L.boardDark, INK, 0.3), L.boardDark, L.board, L.boardLight] };
function hidePiece(g: Grid, w: number, deck: number, roof: number | null) {
  const B = (i: number) => tone(HIDE_BOARDS, i);
  const top = roof ?? deck - 10;
  const at = (x: number, y: number, c: string | null) => dot(g, x, y - top, c);
  // The legs: posts lit down their left, wet and darker toward the water, an X of braces between them.
  for (const lx of [4, w - 8])
    for (let y = deck; y < FLOOR + 8; y++)
      for (let i = 0; i < 4; i++) {
        const wet = y > FLOOR - 4;
        at(lx + i, y, i === 0 ? (wet ? B(1) : B(3)) : i === 3 ? B(0) : wet ? B(0) : B(1));
      }
  const brace = (y0: number, y1: number) => {
    for (let x = 8; x < w - 8; x++) {
      const k = (x - 8) / (w - 17);
      at(x, Math.round(y0 + (y1 - y0) * k), B(1));
      at(x, Math.round(y1 + (y0 - y1) * k), B(0));
    }
  };
  if (FLOOR - deck > 12) brace(deck + 3, FLOOR - 4);
  if (roof !== null) {
    // The walls: boards upright, four pixels wide, their joints, a streak of grain now and then; the eaves' shade under the roof.
    for (let y = roof + 4; y < deck; y++)
      for (let x = 2; x < w - 2; x++) {
        let c = (x - 2) % 5 === 4 ? B(0) : (x - 2) % 5 > 0 && hash(x, (y - roof) >> 3, 3, 74) < 0.08 ? B(1) : x === 2 || (x - 2) % 5 === 0 ? B(3) : B(2);
        if (y < roof + 7) c = y === roof + 4 ? B(0) : B(1);
        if (x === w - 3) c = B(0);
        at(x, y, c);
      }
    // The viewing slit: dark, the flap hinged up over it, its sill lit.
    for (let x = 8; x < w - 8; x++) {
      at(x, roof + 8, B(3));
      at(x, roof + 9, B(1));
      for (let y = roof + 10; y < roof + 13; y++) at(x, y, x === 8 ? mix(INK, L.boardDark, 0.4) : INK);
      at(x, roof + 13, B(3));
      at(x, roof + 14, B(0));
    }
  } else {
    // A rail round the platform: posts lit down their left, the rail lit along its top.
    for (let x = 0; x < w; x++) at(x, deck - 10, B(3)), at(x, deck - 9, B(0));
    for (let x = 0; x < w; x += 8) for (let y = deck - 8; y < deck; y++) at(x, y, B(3)), at(x + 1, y, B(1));
  }
}
function hide(c0: number, c1: number, deckRow: number, roofRow: number | null) {
  const x0 = c0 * TILE;
  const x1 = (c1 + 1) * TILE;
  if (!seen(x0 - 2, x1 + 2)) return;
  const deck = deckRow * TILE;
  const roof = roofRow === null ? null : roofRow * TILE;
  const top = roof ?? deck - 10;
  prop("bird hide", [HIDE_BOARDS], String(c0), x1 - x0, FLOOR + 8 - top, x0, top, (g) => hidePiece(g, x1 - x0, deck, roof));
}

/** The boardwalk's planks over the shallows, on posts (order 26: planks with their grain and nails). */
const BOARDS: Grain = { name: "ov-boards", kind: "planks", ramp: [L.boardDark, L.board, L.boardLight, mix(L.boardLight, WHITE, 0.2)], h: 5, rows: 5 };
function boardwalk(c: number, r: number, x: number, y: number, map: TileMap) {
  textured(BOARDS, c, r, x, y, map, null, (edgesAt(map, c, r, null) & EDGE.TOP) | (map.tileAt(c - 1, r) !== "P" ? EDGE.LEFT : 0) | (map.tileAt(c + 1, r) !== "P" ? EDGE.RIGHT : 0));
  if (c % 3 === 0) R(x + 6, y + 5, 3, 22, L.boardDark);
}

const BANK_TOP = mix(L.padLight, L.reed, 0.4);
const BANK: Grain = { name: "ov-bank", kind: "earth", ramp: [mix(L.reedDark, L.mud, 0.4), mix(mix(L.mud, L.reed, 0.35), INK, 0.15), mix(L.mud, L.reed, 0.35), mix(STONE.base, L.mud, 0.3)], band: [L.reedDark, mix(BANK_TOP, L.reedDark, 0.5), BANK_TOP, mix(BANK_TOP, WHITE, 0.15)], top: "reed" };
/** The banks and the island: grass and reed stubble on top, then mud with roots and pebbles, darker deeper down. */
function bank(c: number, r: number, x: number, y: number, map: { isSolid(c: number, r: number): boolean }) {
  const depth = r - W;
  if (!map.isSolid(c, r - 1)) {
    // Its top from the textured set (order 26): reed stubble over the edge of grass, mud with roots and a stone under it.
    textured(BANK, c, r, x, y, map as TileMap, null);
    return;
  }
  // Under the grass: the lake's old bed in layers (order 20), each tile drawn once and copied (ADR 0036, 0041).
  // Reed roots near the top, then mud with a band of peat running on from tile to tile, pebbles, a lens of
  // pale clay, an old root, a freshwater mussel's shell; darker deeper down.
  const d = Math.min(4, depth);
  const n = Math.sin(c * 12.9898 + r * 78.233) * 43758.5453;
  const kind = Math.floor((n - Math.floor(n)) * 9);
  const band = (r * 5) % 7;
  stamp(`ov-bed ${d} ${band} ${kind}`, x - view.camX, y - view.camY, TILE, TILE, () => {
    const soil = mix(mix(L.mud, L.reed, 0.25), INK, Math.min(0.3, depth * 0.07));
    R(0, 0, TILE, TILE, soil);
    R(0, 3 + band, TILE, 2, mix(soil, INK, 0.25));
    R(0, 5 + band, TILE, 1, mix(soil, L.reed, 0.2));
    if (d <= 1) for (let k = 0; k < 3; k++) R(2 + k * 5, 0, 1, 3 + ((k + kind) % 3), mix(L.reedDark, soil, 0.4));
    if (kind === 0) {
      R(3, 10, 4, 3, mix(STONE.base, soil, 0.35));
      R(9, 12, 2, 2, mix(STONE.base, soil, 0.5));
    } else if (kind === 1) {
      R(2, 11, 9, 2, mix(soil, STONE.light, 0.3));
      R(4, 13, 5, 1, mix(soil, STONE.light, 0.2));
    } else if (kind === 2) for (let k = 0; k < 6; k++) R(1 + k * 2, 9 + (k % 3), 2, 1, mix(L.reedHead, soil, 0.5));
    else if (kind === 3) {
      R(6, 11, 4, 2, mix(STONE.light, soil, 0.45));
      R(7, 10, 2, 1, mix(STONE.light, soil, 0.6));
    } else if (kind === 4) R(11, 9, 2, 2, mix(STONE.base, soil, 0.4));
  });
}

/**
 * Under the lake on an upright screen (order 58): past the map's foot the bed's one tile went on repeating down to the screen's, a dim
 * blue that read as deep water under a shallow lake. The lake's old mud goes on down there instead, as the island's old bed does
 * (order 20): each run of the lake's columns one piece deeper than any screen shows, kept and copied, darker deeper; mud with a band
 * of peat now and then and a paler line under it, pebbles, a lens of pale clay, a freshwater mussel's shell, each column its own of
 * three, so no two neighbours are alike. The island's ground is as it was.
 */
const LAKE = Array.from(MAP[0], (_, c) => MAP.some((row) => row[c] === "~"));
const FOOT = MAP.length * TILE;
const MUD = mix(mix(L.mud, L.reed, 0.25), INK, 0.3);
/** The lake's runs of columns, each from its first to its last. */
const RUNS: [number, number][] = [];
for (let c = 0; c < LAKE.length; c++) if (LAKE[c] && !LAKE[c - 1]) RUNS.push([c, c]);
else if (LAKE[c]) RUNS[RUNS.length - 1][1] = c;
function lakeMud() {
  if (view.camY + view.h <= FOOT) return;
  for (const [a, b] of RUNS)
    if ((b + 1) * TILE > view.camX && a * TILE < view.camX + view.w) drawProp(mudRun(a, b), a * TILE, FOOT, (b - a + 1) * TILE);
}
/** A run of the lake's mud, one piece, a column's tones by its own column (`c % 3`), so no two neighbours are alike. */
function mudRun(a: number, b: number) {
  return custom(`ov-mud ${a} ${b}`, (b - a + 1) * TILE, 320, (xx, y) => {
    const c = a + (xx >> 4);
    const x = xx & 15;
    const k = c % 3;
    const soil = mix(MUD, INK, Math.min(0.45, y / 500));
    // Its layers as the island's bed has them (order 20's `bank`): in every tile's height a band of peat and a paler line under it, at a
    // height of its own, running on from column to column.
    const r = (FOOT + y) >> 4;
    const band = (y & 15) - (3 + ((r * 5) % 7));
    if (band === 0 || band === 1) return mix(soil, INK, 0.25);
    if (band === 2) return mix(soil, L.reed, 0.2);
    const h = hash(k * 31 + (x >> 1), y >> 1, 7, 58);
    if (h < 0.02) return mix(STONE.base, soil, 0.4);
    if (h < 0.03) return mix(soil, STONE.light, 0.3);
    if (y % 97 === 40 + k * 9 && x > 4 && x < 9) return mix(L.reedHead, soil, 0.3);
    return soil;
  });
}

/** A stone in the water (order 26): wet facets, a light edge where the dawn catches it, moss at the water line; dark under the water. */
const STONE_TOP: Grain = { name: "ov-stone", kind: "rock", ramp: [STONE.mortar, STONE.dark, STONE.base, mix(STONE.base, WHITE, 0.15)], band: [STONE.base, mix(STONE.light, WHITE, 0.25)], accent: { moss: STONE.moss } };
const STONE_SUNK: Grain = { name: "ov-stone under", kind: "rock", ramp: [mix(STONE.mortar, L.stillDeep, 0.5), mix(STONE.dark, L.stillDeep, 0.5), mix(STONE.base, L.stillDeep, 0.5), mix(STONE.light, L.stillDeep, 0.5)] };
function stone(c: number, r: number, x: number, y: number, map: TileMap) {
  textured(r === W ? STONE_TOP : STONE_SUNK, c, r, x, y, map, null, edgesAt(map, c, r, null) & ~EDGE.WET);
  if (r === W) R(x, y + 12, TILE, 2, STONE.moss);
}

/** A lily pad: a green disc with its notch, the flower on some; going under, it darkens and bubbles. */
function lilyPad(p: SinkPad, s: PadState, t: number, i: number) {
  const y = padY(p, s, t);
  const under = y - p.y;
  if (under >= 10) return;
  const x = p.x + (padSoon(p, s) ? shiver(t) : 0);
  const c = under > 0 ? mix(L.pad, L.stillDeep, under / 12) : L.pad;
  R(x + 2, y, p.w - 4, 1, mix(c, L.padLight, 0.5));
  R(x, y + 1, p.w, 2, c);
  R(x + 2, y + 3, p.w - 4, 1, L.padDark);
  R(x + Math.floor(p.w / 2), y, 2, 3, L.still);
  if (i % 3 === 1 && under === 0) {
    R(x + 5, y - 3, 4, 3, L.lily);
    R(x + 6, y - 2, 2, 1, L.sun);
  }
  if (s.sinkAt !== null && !view.reduced) for (let k = 0; k < 3; k++) R(x + 4 + k * 7, FLOOR - 2 - ((t + k * 5) % 6), 1, 1, L.glint);
  // About to go (order 40: its tremble alone was a pixel to and fro, and nothing with reduced motion): the water stirring at its
  // rim, a glint at each end and a broken line of it along its foot, there for the whole of the half second, still.
  if (padSoon(p, s)) {
    R(x - 2, y + 2, 2, 1, L.glint);
    R(x + p.w, y + 2, 2, 1, L.glint);
    for (let k = 1; k < p.w - 1; k += 3) R(x + k, y + 4, 2, 1, L.glint);
  }
}

// --- What moves at the lake, drawn as frames (order 25; way 3, ADR 0045) -------------------------------------------

/**
 * The heron, standing in the shallows, in its own greys (it moves and cannot hurt him, so the page outlines it in the calm
 * pale): its back, which he stands on, lit along its top and shaded down its folded wings, a pale neck with its dark
 * stripe folded up in front, a white head with its black crest, a dark eye, the long bill; its legs down into the water.
 * Still it turns its head now and then; once he is on it, it shifts and raises its neck over three quarters of a second
 * (four frames) before it flies; flying off it beats its wings in two frames, its neck drawn in and its legs trailing.
 */
const HERON_INK: Record<string, string> = { H: mix(L.heron, WHITE, 0.45), L: mix(L.heron, WHITE, 0.2), B: L.heron, S: L.heronDark, D: mix(L.heronDark, INK, 0.35), N: mix(L.heron, WHITE, 0.7), n: mix(L.heron, WHITE, 0.45), W: WHITE, k: INK, y: L.swanBeak, Y: mix(L.swanBeak, WHITE, 0.3) };
const HERON_BODY = [
  "HHHHLLLLLLLL",
  "LLBBBBBBBBBS",
  "LBBBSBBBBBSS",
  "BBSSBSSBBSSD",
  "BSSDSSDSSSDD",
  ".SDDSDDSSDD.",
  "..DSD..DDD..",
  "...D....D..."
];
/** Its neck folded up over the front of its back, `lift` pixels higher, and its head (looking ahead, or back over its back). */
const HERON_NECK = ["nN.", "nNk", ".nN", ".nN", "nNk", "nN.", ".nN", ".nN"];
const heronNeck = (lift: number, back: boolean): Piece[] => [
  [[...Array<string>(lift).fill("nN."), ...HERON_NECK], 11, -6 - lift],
  back ? [["...kkkk", "..WWWW.", "yYWkWW.", "....WN."], 7, -10 - lift] : [["kkkk....", ".WWWW...", ".WWkWYyy", "..WWN..."], 10, -10 - lift]
];
const heronStill = (name: string, lift: number, back = false) => frame(name, HERON_INK, [HERON_BODY, 0, 0], ...heronNeck(lift, back));
const HERON_FRAMES = {
  still: [heronStill("heron", 0), heronStill("heron, looking back", 0, true)],
  ready: [1, 2, 3].map((k) => heronStill(`heron, making ready ${k}`, k)),
  // Flying (to the right as drawn; mirrored as it goes): its neck drawn in, its head close to its body, its legs trailing.
  fly: [
    frame("heron, flying, wings up", HERON_INK, [["......HL.........", ".....HLBS........", "....LBBS.........", "...LBSD.....nNWk.", "..LBBBBBBBBnNWWyy", "SSSSSDDDDDn......"]]),
    frame("heron, flying, wings down", HERON_INK, [["............nNWk.", "...LBBBBBBBBnNWWy", "SSSSLBBBBSSn.....", ".....LBBSDD......", "......LBSD.......", ".......SD........"]])
  ]
};

export function heronArt(s: Lake | null, t: number) {
  const x = HERON.x;
  const y = HERON.y;
  if (s?.gone !== null && s?.gone !== undefined) {
    // Flying off, up and away to the left, for a second; then gone.
    const k = t - s.gone;
    if (k < 60) paint(HERON_FRAMES.fly[view.reduced ? 0 : Math.floor(k / 5) % 2], x - k * 2 - 3, y - 10 - k, -1, 12);
    return;
  }
  const ready = s?.landed !== null && s?.landed !== undefined;
  // Legs down into the water, lit down their left.
  R(x + 3, y + 8, 1, FLOOR - y - 8, L.heronDark);
  R(x + 8, y + 8, 1, FLOOR - y - 8, HERON_INK.D);
  const lift = ready && !view.reduced ? Math.min(3, Math.floor((t - (s!.landed as number)) / 15)) : 0;
  // Still, it looks back over its shoulder for a second in every seven (on its own clock; held still with reduced motion).
  const f = lift > 0 ? HERON_FRAMES.ready[lift - 1] : HERON_FRAMES.still[!view.reduced && t % 420 > 360 ? 1 : 0];
  paint(f, x, y, 1, HERON.w);
}

/**
 * A swan on its stretch, its feet at the water: white, lit along its back and shaded to the water, its wings folded on
 * its back; at peace its neck up in an S, the head high, a dark eye and the black knob at its orange bill; it glides with a
 * slow nod of its head (four frames by the distance it covers). Telling him (order 19: a change of outline) its wings
 * half rise, its neck goes down low over the water and it hisses, its head shaking (still with reduced motion); coming
 * at him, its neck stretched out forward, its bill open, its wings raised. 20 wide, its head and bill past that.
 */
const SWAN_BODY = [
  "......WWWWWWW.....",
  "....WWWWWWWWWWW...",
  "..wWWWWwwWWWWWWW..",
  "wwWWWWwwWWWWWWWWW.",
  ".wwwwWWWWWWWWWWWw.",
  "..wwwwwwwwwwwwwww.",
  "....wwwwwwwwwww..."
];
const SWAN_WINGS = [".....WWWWWW......", "...WWWWWWWWWW....", "..wWWWWWWWWWWW...", "...wwwwwwwwwww...", "......wwwww......"];
const SWAN_NECK = ["..WWW...", ".WWWelOo", ".WWWw...", "..WWw...", ".WWw....", ".WWw....", ".WWw....", ".WWWw...", "..WWWw..", "..WWWWw.", "...WWWw."];
const SWAN_HISS = ["WW.......", ".WW......", "..WW.....", "...WW.WW.", "....WWelo", "....wWWol"];
const SWAN_COME = ["......WWW..", ".....WWWel.", "WWWWWWWw.oo", ".wwwwww....", "........oo."];
const SWAN_RAISED = ["..W......W.......", ".WWW....WWW......", "..WWWWWWWWWWW....", "..wWWWWWWWWWWW...", "...wwwwwwwwwww...", "......wwwww......"];
/** Its breast, from the foot of an upright neck into the body (order 141: a row of water showed between them). */
const SWAN_BREAST = ["..WWWw", ".WWWWw", ".WWWw."];
/** Its glam (order 27): shades over its eye, wherever its neck puts its head. */
const swanShades = ([rows, x = 0, y = 0]: Piece): Piece => (rows === SWAN_HISS ? mark(SHADES, x + 3, y + 4) : rows === SWAN_COME ? mark(SHADES, x + 5, y + 1) : mark(SHADES, x + 1, y + 1));
const swanFrame = (name: string, neck: Piece, wings = false, dy = 0) => frame(name, FOE_INK, [SWAN_BODY, 0, 12 + dy], ...(wings ? [[SWAN_WINGS, 1, 9 + dy] as Piece] : []), ...(neck[0] === SWAN_NECK ? [[SWAN_BREAST, neck[1], 12] as Piece] : []), neck, swanShades(neck));
const SWAN_FRAMES = {
  glide: [0, 1, 0, -1].map((k, i) => swanFrame(`swan, gliding ${i + 1}`, [SWAN_NECK, 13 + k, 1 + Math.abs(k)])),
  still: [swanFrame("swan, still", [SWAN_NECK, 13, 1]), swanFrame("swan, still, its head low", [SWAN_NECK, 13, 2], false)],
  tell: [swanFrame("swan, hissing", [SWAN_HISS, 15, 9], true), swanFrame("swan, hissing, its head shaking", [SWAN_HISS, 16, 9], true)],
  come: swanFrame("swan, coming", [SWAN_COME, 16, 7], true, 0),
  // Coming at him: its wings beating high and half up, its neck out, churning along the water (four frames by the distance).
  charge: [0, 1, 2, 3].map((k) => {
    const neck: Piece = [SWAN_COME, 16 + (k === 1 ? 1 : 0), 7 + (k % 2)];
    return frame(`swan, coming ${k + 1}`, FOE_INK, [SWAN_BODY, 0, 12 + (k % 2)], k % 2 ? [SWAN_WINGS, 1, 9 + (k % 2)] : [SWAN_RAISED, 0, 6], neck, swanShades(neck));
  }),
  wait: [swanFrame("swan, coming, waiting", [SWAN_COME, 16, 7], true), frame("swan, coming, its wings up", FOE_INK, [SWAN_BODY, 0, 12], [SWAN_RAISED, 0, 6], [SWAN_COME, 16, 7], swanShades([SWAN_COME, 16, 7]))]
};

/**
 * What it thinks of him before it says so (order 141, ADR 0111): a swan's clock, to be seen. For as long as he is in its water it draws itself up, a
 * neck longer for each second, looks at him wherever he is, looks away as if he were not worth it, looks again. All of it goes up: the hiss goes down,
 * its wings half out, and nothing before it does. Out of its water, or bitten, it is pleased.
 */
const SWAN_TAIL = [
  [],
  ["w.....WWWWWWW.....", "Ww..WWWWWWWWWWW...", "wWwWWWWwwWWWWWWW.."],
  ["Ww................", "WWw...WWWWWWW.....", ".WWwWWWWWWWWWWW...", "wwWWWWWwwWWWWWWW.."]
];
const swanBody = (tail: 0 | 1 | 2): Piece => (tail ? [[...SWAN_TAIL[tail], ...SWAN_BODY.slice(3)], 0, tail === 2 ? 11 : 12] : [SWAN_BODY, 0, 12]);
const SWAN_FOOT = ["..WWWw..", "..WWWWw.", "...WWWw."];
/** Its head, five rows; the crown of it is where its glam is while it has its shades off. */
const SWAN_HEADS = {
  ahead: [["..WWWW..", ".WWWWWW.", ".WWWllW.", ".WWWlelO", "..WWWWOo"], 13, 3],
  back: [["..WWWW..", ".WWWWWW.", ".WllWWW.", "OlelWWW.", "oOWWWW.."], 11, 3],
  // Looking down its bill at him, its brow drawn down.
  cross: [["..WWWW..", ".WlWWWW.", ".WWlllW.", ".WWWlelO", "..WWWWOO", "......o."], 13, 3],
  crossBack: [["..WWWW..", ".WWWWlW.", ".WlllWW.", "OlelWWW.", "OOWWWW..", ".o......"], 11, 3],
  // Not worth a look: its bill in the air, its eye shut.
  away: [["....WWoO", "..WWWWlo", ".WWWllW.", ".WWWWWW.", "..WWWW.."], 13, 2],
  awayBack: [["OoWW....", "olWWWW..", ".WllWWW.", ".WWWWWW.", "..WWWW.."], 11, 4],
  glad: [["..WWWW..", ".WWWlWW.", ".WWlWlWl", ".WWWWWOO", "..WWWWo."], 13, 3]
} as const satisfies Record<string, readonly [readonly string[], number, number]>;
/** Its head up on a straight neck, its crown's row `top`. */
const swanUp = (name: string, head: keyof typeof SWAN_HEADS, top: number, tail: 0 | 1 | 2) => {
  const [rows, x, crown] = SWAN_HEADS[head];
  const neck = Array.from({ length: 9 - top - 4 }, () => "WWw");
  return frame(`swan, ${name}`, FOE_INK, swanBody(tail), [neck, 15, top + 4], [SWAN_FOOT, 13, 9], [SWAN_BREAST, 13, 12], [rows, x, top], mark(["nn.n"], x + crown - 1, top - 1));
};
const SWAN_TOPS = [0, -3, -6] as const;
const SWAN_SEES = {
  look: SWAN_TOPS.map((y, i) => swanUp(`drawn up ${i + 1}`, i === 2 ? "cross" : "ahead", y, i as 0 | 1 | 2)),
  back: SWAN_TOPS.map((y, i) => swanUp(`drawn up ${i + 1}, looking back`, i === 2 ? "crossBack" : "back", y, i as 0 | 1 | 2)),
  away: SWAN_TOPS.map((y, i) => swanUp(`drawn up ${i + 1}, looking away`, "away", y, i as 0 | 1 | 2)),
  awayBack: SWAN_TOPS.map((y, i) => swanUp(`drawn up ${i + 1}, looking away behind it`, "awayBack", y, i as 0 | 1 | 2)),
  glad: ([1, 2] as const).map((tail) => frame(`swan, pleased ${tail}`, FOE_INK, swanBody(tail), [SWAN_BREAST, 13, 12], [SWAN_NECK.slice(3), 13, 4], [SWAN_HEADS.glad[0], 13, 0], mark(["nn.n"], 15, -1)))
};
/** Within each second of three: how long it looks at him before it looks away, in steps. The third it does not look away. */
const STARES = [40, 42, 60] as const;
const SECOND = SWAN.tell / 3;
/** How long it is pleased, and how long one shake of its tail is. */
const GLAD = { long: 96, shake: 12 };
/** What each has made of him, by the drawing alone: its clock as last seen, which side he was on, and when it was rid of him. */
const swanMinds = new WeakMap<Enemy, { n: number; t: number; side: 1 | -1; rid: number; bit: boolean }>();
function swanSees(e: Enemy, t: number, hx: number) {
  if (!NOTICE.on || forced.state) return null;
  const n = e.n ?? 0;
  let m = swanMinds.get(e);
  if (!m || t < m.t) swanMinds.set(e, (m = { n: 0, t, side: hx < e.x ? -1 : 1, rid: -999, bit: false }));
  if (n < m.n && m.n >= 30 && t - m.t < 30) (m.rid = t), (m.bit = m.n >= SWAN.come);
  (m.n = n), (m.t = t);
  if (Math.abs(hx - e.x) > 4) m.side = hx < e.x ? -1 : 1;
  const since = t - m.rid;
  // Rid of him it is pleased, unless he comes straight back; when it has bitten him it is pleased all the same.
  if (since < GLAD.long && (n === 0 || (m.bit && n < SECOND)) && !view.reduced) return SWAN_SEES.glad[Math.floor(since / GLAD.shake) % 2];
  if (n < 1 || n >= SWAN.tell) return null;
  const i = Math.min(2, Math.floor(n / SECOND));
  // (On the first step of a turn it is drawn facing as before.)
  const dir = turnAge(e) === 0 && !view.reduced ? -e.dir : e.dir;
  const away = n % SECOND >= STARES[i];
  return (m.side === dir ? (away ? SWAN_SEES.awayBack : SWAN_SEES.look) : away ? SWAN_SEES.away : SWAN_SEES.back)[i];
}

function swanArt(e: Enemy, t: number, hx: number) {
  const at = turnsAs({ ...e, y: waterOf(e) }, e);
  const F = SWAN_FRAMES;
  const sees = e.calm && !telling(e) ? swanSees(e, t, hx) : (swanSees(e, t, hx), null);
  if (sees) return drawFoe(at, sees, 20, 19);
  // At peace it is always gliding (its still frames are for the census, which draws every look standing).
  const f = !e.calm ? (forced.state === "idle" ? F.wait[Math.floor((clock.t + (e.def.offset ?? 0)) / 60) % 2] : F.charge[step4(e)]) : telling(e) ? F.tell[view.reduced ? 0 : Math.floor(t / 3) % 2] : forced.state !== "idle" ? F.glide[step4(e)] : F.still[Math.floor((clock.t + (e.def.offset ?? 0)) / 60) % 2];
  drawFoe(at, f, 20, 19);
}

/**
 * A coot, 13 x 10 (order 39, redrawn: order 38 found it a dark round blob at phone size, its white lost): a plump black bird
 * (the plum's darkest, its back lit) with its head up, the white shield up its brow and its short white bill, an eye, long
 * grey-green legs on big lobed toes; it nods as it goes. The white is drawn in the pale, which neither the glamour's sheen nor
 * a level's lean touches, so it stays a light mark on its head glammed and natural. Drawn for its box, not squashed to it (one
 * coot keeps the box it had before order 18).
 */
const COOT_BODY = [
  "...dmMm...",
  "..dmmmmmd.",
  ".ddddddddd",
  "dddddddddd",
  ".ldddddddl",
  "...lllll.."
];
const COOT_HEAD = [".dd..", "ddda.", "dedaa", "dddaa", ".dd.."];
const COOT_LEGS = [
  ["....g..g.....", "..GGg.GGg...."],
  [".....g.g.....", "...GGgGGg...."],
  ["...g....g....", ".GGg...GGg..."],
  [".....g.g.....", "...GGgGGg...."]
];
/** Its glam (order 27): a neon cap of feathers on its crown (shades would not show on its black head). */
const cootFrame = (name: string, legs: number, nod: number) => frame(name, FOE_INK, [COOT_BODY, 0, 2], [COOT_HEAD, 8 + nod, nod], [COOT_LEGS[legs], 0, 8], mark(["NN"], 9 + nod, nod));
/** What it shows when it has seen him (order 132): as the duck does, on a coot's short neck; pleased, its head goes, as a coot's does. */
const COOT_FLUFFED = [".d.d.d.d..", "d.dmMmdd.d", "ddmmmmmdd.", ".ddddddddd", "dddddddddd", "ldddddddl.", ".l.lllll.l"];
const cootSeen = (head: readonly string[], x: number, y: number, body: readonly string[] = COOT_BODY): Upper => [part(body, 0, 8 - body.length), part(head, x, y), part(["NN"], x < 7 ? 8 : 8, y, true)];
const COOT_AHEAD = [".dddd", "ddeela", "ddWWlaa", "dddddaa", ".ddd"];
const COOT_BEHIND = ["...dddd", "..aleedd", "..alWWdd", ".aaddddd", "....ddd"];
const COOT_SEEN: Poses = {
  glow: "g",
  legs: (k) => [[COOT_LEGS[[1, 3, 1, 2, 1][k]], 0, 8]],
  level: cootSeen(COOT_AHEAD, 7, 0),
  up: cootSeen([".dddaa", "ddeela", "ddWWW", "ddddd", ".ddd"], 7, 0),
  over: cootSeen([".daad", "delled", "dWWWWd", ".dddd", ".ddd"], 7, 0),
  back: cootSeen(COOT_BEHIND, 4, 0),
  backUp: cootSeen(["..aaddd", "...leedd", "...WWWdd", "...ddddd", "....ddd"], 4, 0),
  start: [cootSeen(["dWWWWa", "delleaa", "dWWWW", ".ddddaa", ".ddd", ".ddd"], 7, 0), cootSeen(COOT_AHEAD, 7, 0)],
  startBack: [cootSeen(["..aWWWWd", ".aaelled", "...WWWWd", ".aadddd", "....ddd", "....ddd"], 4, 0), cootSeen(COOT_BEHIND, 4, 0)],
  flinch: [cootSeen(["d.d.d", "dWWWWa", "delleaa", "dWWWWa", ".ddd"], 7, 1, COOT_FLUFFED), cootSeen(COOT_AHEAD, 7, 0, COOT_FLUFFED)],
  pleased: [cootSeen([".ddddaa", "ddWdda", "dWdWd", "ddddd", ".ddd"], 7, 0), cootSeen([".dddd", "ddWdda", "dWdWdaa", "ddddda", ".ddd"], 7, 1)]
};
const COOT: Looks = {
  w: 13,
  h: 10,
  seen: COOT_SEEN,
  idle: [cootFrame("coot, still", 0, 0), cootFrame("coot, pecking", 0, 1)],
  move: [cootFrame("coot, walking 1", 3, 1), cootFrame("coot, walking 2", 1, 0), cootFrame("coot, walking 3", 2, 1), cootFrame("coot, walking 4", 1, 0)]
};
seeing({ coot: COOT });

/**
 * A gull on its nest in the reeds (the nest is not outlined: it does not bite), 11 x 16: white, its folded wings grey-white
 * with black tips, a dark eye, an orange bill; it breathes on the nest. Winding up to dive it rises off the nest, its
 * wings beating over its back in two frames (one with reduced motion), its bill open.
 */
const NESTER_SIT = [
  ".......WWW..",
  "......WWWelO",
  "......wWWW..",
  ".......WW...",
  "......WWW...",
  "..wwwwWWWW..",
  ".lwWWWWWWWW.",
  "llwwWWWWWWw.",
  ".lwwwwwwwww.",
  "..wwwwwwwww.",
  "...wwwwwww..",
  "....wwwww..."
];
const NESTER_UP = [
  [".l..........", "lww......ww.", ".wWw....wWWl", "..wWw..wWWl.", "...wWWWWwl..", "....wWWw....", "....WWWW.WWW", "...WWWWWWWelO", "...wWWWWWwW..", "....wwwwww...", ".....pp.pp..."],
  ["............", "............", "............", "............", "............", "..wwWWWWww..", "lwWWWWWWWWwl", "l..WWWWWWWelO", "...wWWWWWwW..", "....wwwwww...", ".....pp.pp..."]
];
/** Its head after him (order 141): up off its neck, larger than it carries it at rest, over its back when he has gone by; and down to rest again. */
const nesterHead = (head: readonly string[], x = 6, y = 0): Upper => [[NESTER_SIT.slice(4), 0, 5], part(head, x, y), part(["NNn"], x + 1, y - 1, true)];
const NESTER_SEEN: Poses = {
  legs: () => [],
  level: nesterHead([".WWWW", "WWllW", "WWllW", "WWlleO", ".WWWOo"]),
  up: nesterHead([".WWW.O", "WWllOO", "WWlleo", "WWllW", ".WWW"]),
  over: nesterHead([".WOOW", "WWleWW", "WWllWW", "WWWWWW", ".WWWW"]),
  down: nesterHead([".WWW", "WWWWW", "WWWleW", "WWWllW", "WWWllO", "..WWoO"]),
  back: nesterHead(["..WWWW", "..WllWW", "..WllWW", ".OellWW", ".oOWWW"], 2),
  backUp: nesterHead([".O.WWW", ".OOllWW", ".oellWW", "..WllWW", "...WWW"], 2),
  backDown: nesterHead(["...WWW", "..WWWWW", "..WelWW", "..WllWW", ".OllWW", ".OoWW"], 2)
};
const NESTER = {
  // Its glam (order 27): a teased crest swept back off its crown.
  sit: [frame("gull on its nest", FOE_INK, [NESTER_SIT, 0, 1], mark(["n.N.", ".NNN"], 6, -1)), frame("gull on its nest, breathing", FOE_INK, [NESTER_SIT, 0, 2], mark(["n.N.", ".NNN"], 6, 0))],
  up: NESTER_UP.map((rows, k) => frame(`gull rising to dive ${k + 1}`, FOE_INK, [rows.map((r) => r.padEnd(13, ".")), -1, 1]))
};
/** His pink, gone pale among the straws. */
const HIS_STRAW = mix("#f07cc8", L.reedHead, 0.25);
function nesterArt(e: Enemy, t: number) {
  const x = Math.round(e.x - 5);
  const y = Math.round(e.y);
  plain(() => {
    R(x - 3, y - 2, 16, 3, L.reedHead);
    R(x - 3, y - 2, 16, 1, mix(L.reedHead, WHITE, 0.2));
    for (let k = 0; k < 5; k++) R(x - 2 + k * 3, y - 3 - (k % 2), 2, 1, mix(L.reedHead, INK, 0.15));
    // A straw or two of Loki's in it, like every nest on the lake tonight (order 141).
    if (DRESSED.on) for (const [dx, dy, w] of e.def.offset === 10 ? [[-2, -1, 2], [8, 0, 3]] : [[1, 0, 3], [9, -1, 2], [11, 0, 1]]) R(x + dx, y + dy, w, 1, HIS_STRAW);
  });
  const f = windingUp(e, t) ? NESTER.up[view.reduced ? 0 : Math.floor(t / 4) % 2] : (seenFrame(e, t, NESTER_SEEN, FOE_INK) ?? NESTER.sit[Math.floor((clock.t + (e.def.offset ?? 0)) / 60) % 2]);
  // After dark a white gull glows in its crest's neon, the level's first (order 50): rising, its wing beat made the sheen's two
  // neons the commonest in turn, and on its nest the second.
  drawFoe(e, f, 11, 16, false, FOE_INK.N);
}

/** The rocks the gulls nest on, behind the island's path: broad at the foot, lumpy, lit on top. */
function nestRocks() {
  // Order 51: each a boulder of the lake's grey granite, drawn from its outline and lit from the top left, cracked, with grey-green lichen
  // and the gulls' white down its sides from the nest on its flat top; one piece, kept and copied (they were grey trapezoids of one tone).
  for (const c of [117, 123, 129]) {
    const y = (W - 2) * TILE;
    const h = FLOOR - y;
    if (!seen(c * TILE - 9, c * TILE + 25)) continue;
    prop("nest rock", [NEST_ROCK], String(c), 34, h, c * TILE - 9, y, (g) => {
      const s = silhouette(34, h);
      for (let r = 0; r < h; r++) {
        const half = r === 0 ? 6 : r === 1 ? 7 : Math.min(16, Math.round(7 + 9 * Math.sin(((r - 1) / (h - 2)) * (Math.PI / 2))) + (hash(c, r >> 2, 1, 76) < 0.3 ? 1 : 0));
        s.rect(17 - half, r, half * 2, 1);
      }
      for (let k = 0; k < 7; k++) s.mark(21 + Math.round(k * 0.6), 9 + k * 2, "x"), s.mark(22 + Math.round(k * 0.6), 10 + k * 2, "s");
      for (let k = 0; k < 4; k++) s.mark(9 + k, 22 + k, "x");
      sculpt(g, s.rows(), NEST_ROCK);
      // Lichen in patches, the gulls' white run down from the top.
      for (const [lx, ly] of [[8, 16], [9, 17], [10, 16], [24, 24], [25, 25], [26, 24], [13, 27], [14, 27]] as const) dot(g, lx, ly, LICHEN);
      for (const [gx, len] of [[12, 6], [15, 9], [19, 5], [22, 7]] as const) for (let r = 1; r < len; r++) dot(g, gx + (r > 4 ? (gx < 17 ? -1 : 1) : 0), r, GUANO);
    });
  }
}
/** The nest rocks' granite (the old drawing's own grey, the face of its ramp), its lichen, and what the gulls leave. */
const NEST_ROCK: Stuff = (() => {
  const rock = mix(STONE.base, L.stillDeep, 0.2);
  return { name: "nest rock", ramp: [mix(rock, INK, 0.35), mix(rock, INK, 0.18), rock, mix(rock, WHITE, 0.2)] };
})();
const LICHEN = "#7f8f62";
const GUANO = mix(WHITE, mix(STONE.base, L.stillDeep, 0.2), 0.25);

/** A nesting gull's dive, 15 x 7 from its middle: its wings swept back, its bill out; stopped by the shield, it beats away. */
const DIVE = [
  frame("gull diving", FOE_INK, [["ll.............", ".lwwW..........", "...wwWWWWWWe...", "....WWWWWWWWlOo", "...wwwwWWWw....", ".lww...........", "l.............."]]),
  frame("gull diving, its wings tucked", FOE_INK, [["...............", ".llwwW.........", "...wwWWWWWWe...", "....WWWWWWWWlOo", "...wwwwWWWw....", ".llww..........", "..............."]])
];
const BEATEN_OFF = [
  frame("gull beating away, wings up", FOE_INK, [["l...............l", "lw.............wl", ".ww...........ww.", "..wwW.WWWW.Www...", "....WWWWWWWWe....", ".....wwwwwwWlO...", "........pp......."]]),
  frame("gull beating away, wings down", FOE_INK, [[".................", ".................", ".................", "....WWWWWWWWe....", "..wwWWWWWWWWlO...", ".wwww.wwww.www...", "l...........ll..."]])
];
function diveArt(s: Shot, t: number) {
  const d = s.vx < 0 ? -1 : 1;
  const k = view.reduced ? 0 : Math.floor(t / 3) % 2;
  if (s.spent !== undefined) return paint(BEATEN_OFF[k], Math.round(s.x) - 8, Math.round(s.y) - 4, d, 17);
  paint(DIVE[k], Math.round(s.x) - 8, Math.round(s.y) - 3, d, 15);
}

/**
 * The mist over the water past the first swan: it hides the far bank, but never what is close to him. Order 63: it lies on the water,
 * from `MIST_TOP` over it (its top edge soft) to the water's top (its foot soft); it hung from the view's top to its foot, and on an
 * upright phone (order 45) it was a curtain from the stars down through the water and the lake's mud (order 58), its edge a seam.
 */
const MIST_TOP = 88;
function mist(v: View) {
  const x0 = 80 * TILE;
  const x1 = 104 * TILE;
  const alpha = (x: number) => Math.max(0, Math.min(0.78, (Math.abs(x - v.him.x) - 56) / 110)) * Math.min(1, (x - x0) / 48, (x1 - x) / 48);
  const top = FLOOR - MIST_TOP;
  for (let x = Math.max(x0, view.camX - 4); x < Math.min(x1, view.camX + view.w + 4); x += 4) {
    const a = alpha(x);
    if (a <= 0) continue;
    const drift = view.reduced ? 0 : Math.round(Math.sin(v.t * 0.01 + x * 0.05) * 3);
    R(x, top, 4, FLOOR + 2 - top, `rgba(${L.mist}, ${(a * 0.85).toFixed(3)})`);
    R(x, FLOOR - 26 + drift, 4, 30, `rgba(${L.mist}, ${(a * 0.25).toFixed(3)})`);
  }
  // Its soft top in two steps and its soft foot in one, eight pixels at a time (order 63).
  for (let x = Math.floor(Math.max(x0, view.camX - 8) / 8) * 8; x < Math.min(x1, view.camX + view.w + 8); x += 8) {
    const a = alpha(x + 4);
    if (a <= 0) continue;
    for (let j = 0; j < 2; j++) R(x, top - 24 + j * 12, 8, 12, `rgba(${L.mist}, ${((a * 0.85 * (j + 1)) / 3).toFixed(3)})`);
    R(x, FLOOR + 2, 8, 6, `rgba(${L.mist}, ${((a * 0.85) / 2).toFixed(3)})`);
  }
}

/** The sun coming up over the lake at the far end: its light along the water and warm on the near side of things. */
function sunrise(v: View) {
  const k = sunUp(v);
  if (k <= 0) return;
  const g = ctx();
  g.globalCompositeOperation = "lighter";
  const cx = 255 * TILE;
  for (let x = Math.max(203 * TILE, view.camX); x < Math.min(COLS * TILE, view.camX + view.w); x += 4) {
    const near = Math.max(0, 1 - Math.abs(x - cx) / 700);
    R(x, view.camY, 4, FLOOR - view.camY, `rgba(${L.sunGlow}, ${(0.08 * k * near).toFixed(3)})`);
    // The light's own look has the sun's road out on the lake, where it lies (order 126).
    if (x % 8 === 0 && !fallOf(OSTENSJOVANNET, v.sky.phase)) {
      R(x, FLOOR + 3 + ((x * 3) % 5), 6, 1, `rgba(${L.sunGlow}, ${(0.35 * k * near).toFixed(3)})`);
      // The sun's path on the water, its own light after the twilight's tint.
      if (near > 0.3) light(x, FLOOR + 3 + ((x * 3) % 5), 6, 1, KEY, `rgba(255, 200, 130, ${(0.5 * k * near).toFixed(3)})`);
    }
  }
  g.globalCompositeOperation = "source-over";
}

const DECK: LedgeLook = { body: L.board, top: L.boardLight, edge: L.boardDark, joint: L.boardDark };

// --- The light (order 126, ADR 0104) ----------------------------------------------------------------------------------------------------
// The short night by the lake: the last band of the evening low on the left, rose, and the mist over the still water lit from it; every
// birch with one pale edge toward it, the reeds dark in front. He walks toward the other end of the night. By the far hide the sun comes
// up over the lake: its road on the water, the mist gold, the tower's posts and boards lit from the side and their shade out over the bank.
const LAST = "#e6ccd8";
const PALE_BLUE = "#c4cfee";
const SHEEN = "#8c9ed6";
const DUSK = "#101a40";
const WARM = "#ffd6a4";
const DAWN = "#ffd9ae";
const between = (k: number, a: number, b: number) => Math.max(0, Math.min(1, (k - a) / (b - a)));
/** How far the morning's own light has come, from a little before the far hide to a breath after the rune. */
const morningOf = (v: View) => (view.reduced ? (v.him.x > 225 * TILE ? 1 : 0) : between(sunUp(v), 0.12, 1.4));
const TOWER = { x0: 245 * TILE, x1: 255 * TILE };

/** The band of evening low over the far shore, seen through the mist: widest and strongest at its foot. */
const afterglow = () =>
  sheet("afterglow", view.w, 86, [rgba("#b48ab8", 0.07), rgba("#c49ab8", 0.12), rgba("#d8a8b4", 0.17), rgba("#e6b4b0", 0.23), rgba("#f0c0a8", 0.3), rgba("#f6cca8", 0.37)], (x, y) => {
    const u = Math.abs(x / view.w - 0.26);
    const k = (y / 86) ** 1.25 * (1.08 - u * 0.95) + (wave(x / 34 + y / 9, 4) - 0.5) * 0.09;
    return Math.max(0, Math.min(6, Math.round(k * 6.4)));
  });
/** The same band down in the still lake: long level strokes, thinning toward him. */
const lakeGlow = (key: string, colour: string, most: number, side: number, wide: number) =>
  sheet(`lake glow ${key}`, view.w, 26, stepsOf(colour, 4, most), (x, y) => {
    const u = Math.abs(x / view.w - side) / wide;
    if (u >= 1) return 0;
    const n = rnd(Math.floor((x + ((y * 37) % 23)) / (5 + (y % 4) * 3)), y);
    const k = (1 - u) * (1 - y / 34) + (n - 0.62) * 0.9;
    return k <= 0.05 ? 0 : Math.min(4, Math.ceil(k * 4));
  });
const SHADE_H = 74;
/** The far hide's shade over the bank, long and leaning toward him: its posts, the brace between them, its deck and its boards. */
const towerShade = () => {
  const w = TOWER.x1 - TOWER.x0;
  return sheet("tower shade", w + 80, SHADE_H, [rgba(DUSK, 0.3), rgba(DUSK, 0.46), rgba(DUSK, 0.6)], (x, y) => {
    const u = x - 78 + y * 1.02;
    if (u < 0 || u >= w || y < 1) return 0;
    // One row of the ground is two of the tower's.
    const up = y * 1.55;
    const deck = 62;
    const soft = up > deck + 26 ? 1 : 2;
    if (up > deck && up < deck + 5) return 3;
    if (up >= deck + 5) return u % 9 === 0 ? 1 : soft;
    if (u < 4 || u >= w - 4) return 3;
    const k = up / deck;
    return Math.abs(u - w * k) < 1.6 || Math.abs(u - w * (1 - k)) < 1.6 ? 2 : 0;
  });
};

/** The far hide's edges toward the sun, taken once from the piece itself (`hidePiece`): each board, post and brace that has nothing to its right. */
const TOWER_TOP = (W - 7) * TILE;
const towerEdge = () => {
  const [w, h] = [TOWER.x1 - TOWER.x0, FLOOR + 8 - TOWER_TOP];
  let c: Grid["c"] | null = null;
  return sheet("tower edge", w, h, [rgba(DAWN, 0.8)], (x, y) => {
    if (!c) hidePiece({ w, h, c: (c = new Array(w * h).fill(null)), from: 0, to: w }, w, (W - 4) * TILE, TOWER_TOP);
    const at = (px: number, py: number) => px < w && py >= 0 && !!c![py * w + px];
    return at(x, y) && !at(x + 2, y - 1) ? 1 : 0;
  });
};
/** The morning's own sheets. They were all made in the frame it began in, 14 to 22 ms of it (#492): a strip a frame now, on the way there. */
const MORNING = {
  sun: () => glow("lake sun", 96, stepsOf(DAWN, 9, 0.42, 0.03), 0.6, 0.04),
  far: () => wash("morning far", DAWN, 0.3, 0.8, 96, 9),
  water: () => lakeGlow("morning", DAWN, 0.62, 0.76, 0.8),
  ground: () =>
    sheet("lake morning", 192, 40, [rgba(DAWN, 0.74), rgba(DAWN, 0.42), rgba(DAWN, 0.28), rgba(DAWN, 0.15)], (x, y) => {
      const e = y + (wave(x / 17, 3) - 0.5) * 9 + (wave(x / 5, 6) - 0.5) * 3;
      return y < 2 ? 1 : e < 8 ? 2 : e < 18 ? 3 : e < 32 ? 4 : 0;
    }),
  near: () => wash("morning near", DAWN, 0.34, 0.86, 84, 8),
  shade: () => towerShade(),
  edge: () => towerEdge(),
  tower: () =>
    sheet("tower lit", TOWER.x1 - TOWER.x0, 12 * TILE, stepsOf(DAWN, 5, 0.52, 0.08), (x, y) => {
      const u = (TOWER.x1 - TOWER.x0 - 1 - x) / (TOWER.x1 - TOWER.x0);
      return Math.max(0, Math.ceil((1 - u * 1.25 + (wave(x / 6 + (y >> 4), 5) - 0.5) * 0.3) * 5 * (x % 9 < 2 ? 1.25 : 0.8)));
    }),
  mist: () => goldMist()
};
const goldMist = () => mistBank("gold", stepsOf(DAWN, 5, 0.36, 0.06), 30);

const FALLS: LevelDef["falls"] = {
  twilight: {
    edges: {
      far: { side: -1, top: true, lit: rgba(LAST, 0.4), shade: [[rgba(DUSK, 0.22), 4]] },
      mid: { side: -1, top: true, lit: rgba(LAST, 0.62), soft: [rgba(LAST, 0.18), 2], shade: [[rgba(DUSK, 0.3), 6], [rgba(DUSK, 0.24), 3]] },
      between: { side: -1, lit: rgba(LAST, 0.5), shade: [[rgba(DUSK, 0.52), 5], [rgba(DUSK, 0.3), 3]] },
      back: { side: -1, top: true, lit: rgba(LAST, 0.5), soft: [rgba(LAST, 0.14), 2], shade: [[rgba(DUSK, 0.28), 6], [rgba(DUSK, 0.24), 3]], under: rgba(DUSK, 0.4) }
    },
    him: { colour: "#ffcf90", shade: DUSK, side: 1, at: (l, x, y) => Math.max(morningOf(l.v), 0.8 * byWindow(x, y, 30)) },
    most: {
      air: [["#f6cca8", 0.37], ["#f0c0a8", 0.3], ["#e6b4b0", 0.23], ["#d8a8b4", 0.17], ["#c49ab8", 0.12], ["#b48ab8", 0.07], [LAST, 0.44], [PALE_BLUE, 0.5], [SHEEN, 0.3], [DUSK, 0.3], [DAWN, 0.84], [WARM, 0.4]],
      wall: [[LAST, 0.5], [SHEEN, 0.24], [DUSK, 0.5], [WARM, 0.4], [DAWN, 0.8]],
      ground: [[PALE_BLUE, 0.5], [LAST, 0.4], ["#d8d0ec", 0.5], [SHEEN, 0.4], [DUSK, 0.6], [WARM, 0.6], [DAWN, 0.8]]
    },
    air(l) {
      const d = morningOf(l.v);
      const far = l.stage.depth(0.12);
      const near = l.stage.depth(0.4);
      const shore = farAt(l, 0.12, () => FLOOR - 22);
      const foot = Math.round(farRow(FLOOR, 0.4)) - 6;
      const drift = l.lively ? l.t * 0.04 : 0;
      if (!l.keep?.has(0.12)) {
        lay(far, afterglow(), 0, shore - 84, 1 - 0.75 * d, false);
        // The evening's light has gone from the water by the time half the morning is there.
        lay(far, lakeGlow("evening", LAST, 0.44, 0.26, 0.62), 0, shore + 1, 1 - between(d, 0, 0.6));
        road(far, l.t, view.w * 0.78, shore + 1, shore + 24, [2, 7], [0.2, 0.34, 0.5].map((a) => rgba(PALE_BLUE, a)), 21, 2, true, 1 - between(d, 0, 0.6));
        if (d > 0) {
          const x = sunAcross();
          lay(far, MORNING.sun(), x - 96, shore - 70, d, false);
          lay(far, MORNING.far(), 0, shore - 92, d);
          lay(far, MORNING.water(), 0, shore + 1, d);
          road(far, l.t, x, shore + 1, shore + 26, [9, 26], [0.36, 0.56, 0.72, 0.84].map((a) => rgba(DAWN, a)), 23, 1, true, between(d, 0, 0.4));
        }
      }
      // The mist on the lake: between the far shore and the bank's trees, and thinner in among the trunks.
      const gold = d > 0.5;
      const lit = gold ? goldMist() : mistBank("evening", stepsOf(LAST, 5, 0.34, 0.06), 30);
      if (!l.keep?.has(0.2)) across(l.stage.depth(0.2), lit, drift - layerOrigin(0.2), farRow(FLOOR, 0.2) - 38, gold ? between(d, 0.5, 0.9) : 1 - between(d, 0, 0.5));
      if (!l.keep?.has(0.4)) {
        across(near, mistBank("blue", stepsOf(SHEEN, 4, 0.26, 0.05), 26), 90 - drift - layerOrigin(0.4), foot - 24, 1 - 0.5 * d);
        // The crowns take the last light on their left, a breath of it.
        lay(near, wash("evening near", LAST, 0.2, 0.1, 90, 5), 0, foot - 84, 1 - between(d, 0, 0.6));
      }
      if (d <= 0) {
        if (l.v.him.x > 188 * TILE) Object.values(MORNING).some((made) => soon(made()));
        return;
      }
      const k = between(d, 0.2, 0.9);
      // The nearest trees' right edge, cut live (one layer alone: each costs a millisecond on its side), and the gold low among the farther.
      if (k > 0 && !l.keep?.has(0.8)) {
        const tall = l.tall ? 84 : 54;
        const y = Math.max(0, Math.round(farRow(FLOOR, 0.8)) - tall);
        const h = Math.min(view.h - y, tall + 6);
        if (h > 0) facing(l.stage.depth(0.8), 0, y, view.w, h, 1, DAWN, 0.72 * k, 2);
      }
      if (!l.keep?.has(0.4)) lay(near, MORNING.near(), 0, Math.round(farRow(FLOOR, 0.4)) - 82, k);
    },
    wall(l, g) {
      const d = morningOf(l.v);
      const drift = l.lively ? l.t * 0.07 : 0;
      // A thin mist lies on the bank and out over the pads.
      const lying = mistBank("low", stepsOf(SHEEN, 3, 0.2, 0.05), 18);
      across(g, lying, drift - view.camX, FLOOR - 16 - view.camY, 1 - 0.6 * d);
      for (const w of windows) if (!w.own && w.kind === "window" && w.w > 3 && w.h > 3) lay(g, glow("room", 14, stepsOf(WARM, 5, 0.32, 0.03), 1, 0.15), w.x + w.w / 2 - 14 - view.camX, w.y + w.h / 2 - 14 - view.camY);
      const k = between(d, 0.2, 0.9);
      if (k <= 0) return;
      // The far hide from its side: every board's and post's right edge, and a sheen going in over the boards.
      if (seen(TOWER.x0 - 4, TOWER.x1 + 4)) {
        lay(g, MORNING.tower(), TOWER.x0 - view.camX, FLOOR - 12 * TILE - view.camY, k);
      }
      if (seen(TOWER.x0 - 2, TOWER.x1 + 2)) lay(g, towerEdge(), TOWER.x0 - view.camX, TOWER_TOP - view.camY, k);
    },
    ground(l, g) {
      const d = morningOf(l.v);
      const seenNow = tops(l.map);
      g.globalAlpha = 1 - 0.6 * d;
      cover(g, moonlit("lake bank", ["#d8d0ec", 0.42], SHEEN, DUSK, 0.24), seenNow, rgba(DUSK, 0.54));
      g.globalAlpha = 1;
      const w = waters(l.map);
      if (w.length) {
        const rows = l.tall ? 70 : 46;
        const trees = l.stage.depth(0.4).canvas;
        const foot = Math.round(farRow(FLOOR, 0.4)) - 6;
        onlyWater(g, w, rows, (y) => {
          // The bank's trees and the mist stand on their heads in the still water.
          mirror(g, y + 1, 58, 0.8, 0.5, l.t, trees, foot);
          lay(g, lakeGlow("near", LAST, 0.4, 0.26, 0.7), 0, y + 1, 1 - between(d, 0, 0.6));
          road(g, l.t, view.w * 0.78, y + 1, y + rows, [4, 14], [0.18, 0.3, 0.42, 0.5].map((a) => rgba(PALE_BLUE, a)), 25, 2, true, 1 - between(d, 0, 0.6));
        });
        inWater(l, g, rgba(WARM, 0.4), w);
      }
      if (d <= 0) return;
      const k = between(d, 0.15, 0.85);
      g.globalAlpha = k;
      cover(g, MORNING.ground(), seenNow);
      g.globalAlpha = 1;
      onto(g, seenNow, whole(towerShade()), TOWER.x0 - 78 - view.camX, FLOOR - view.camY, k);
    }
  }
};

export const OSTENSJOVANNET: LevelDef = {
  id: "ostensjovannet",
  closer: {},
  rune: 13,
  name: "Østensjøvannet",
  short: "Østensjø",
  landmark: { nb: "Fuglevannet", en: "The bird lake" },
  place: { nb: "Østensjø", en: "Østensjø" },
  sky: "twilight",
  falls: FALLS,
  bed: "lake",
  places: [{ kind: "reeds", x: 930, y: 304 }, { kind: "reeds", x: 3500, y: 304 }],
  // The mist over the lake: the far layers fade into a grey-white (order 22).
  air: "#dde4e8",
  // The raven (order 156): by the board on the island he looks out over the water, and sits there till the viking has gone.
  ravens: { quiet: true, perches: [{ flag: 0 }, { flag: 1 }, { flag: 2 }, { x: 137 * TILE + 12, y: FLOOR - 13, talk: true, stays: 1, out: 1 }, { flag: 5 }, { flag: 6 }, { flag: 7 }] },
  map: MAP,
  legend: { solid: "#PK", oneWay: "=", water: "~" },
  ramps: [],
  carriers: [],
  timed: [],
  cannons: [],
  enemies: ENEMIES,
  grounds: GROUNDS,
  rules: RULES,
  floor: () => (W + 4) * TILE,
  signs: [
    {
      label: { nb: "Østensjøvannet", en: "Østensjøvannet" },
      quiet: true,
      lines: { nb: ["Et naturreservat midt i byen.", "Fuglene var her først."], en: ["A nature reserve in the middle of the city.", "The birds were here first."] }
    },
    {
      label: { nb: "Svanene", en: "The swans" },
      lines: { nb: ["Svanene eier ikke vannet.", "De har bare ikke hørt det."], en: ["The swans do not own the water.", "They have just not heard."] }
    },
    {
      label: { nb: "Hegren", en: "The heron" },
      lines: { nb: ["Hegren står stille lenge.", "Ikke så lenge som du tror."], en: ["The heron stands still for a long time.", "Not as long as you think."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  art: {
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`): birches, trees and houses round the lake.
    midground: { kinds: ["birch", "tree", "house", "birch", "spruce"], seed: 63, stage: STAGE },
    // The near band along the foot of the view (order 81, `alive/band.ts`): reeds at the lake, its grass and stones.
    band: { kinds: ["reeds", "reeds", "grass", "rock"], seed: 27 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): reeds at the water, birches, a tree and a fence.
    between: { kinds: ["reeds", "birch", "trunk", "reeds", "fence"], seed: 84, near: { kinds: ["reeds", "birch"] }, stage: STAGE },
    // Order 86 (`alive/air.ts`): mist over the lake, a chimney smoking, moths in the blue hour.
    air: { far: ["mist"], mid: ["smoke"], back: "moths", near: "moths", seed: 34, wind: 0.05 },
    far: (v) => farShore(v),
    mid: () => bankTrees(0.2, FLOOR - 16, 110, 0.35),
    near: () => bankTrees(0.4, FLOOR - 6, 90, 0.12),
    // What Loki has put on round the lake (order 141, ADR 0120).
    dressed: (his) => hisOstensjovannet(his, { bank: FLOOR - 6 }),
    back(v) {
      tbaneDoor(v.doors.get("tbane"));
      hide(10, 13, W - 2, W - 4);
      hide(92, 101, W - 4, null);
      hide(245, 254, W - 4, W - 7);
      reeds(15, 18, v.t);
      reeds(56, 62, v.t);
      reeds(81, 85, v.t);
      reeds(197, 239, v.t);
      nestRocks();
      drawAnswers(ANSWERS, v, "back");
    },
    front(v) {
      const s = v.grounds as Lake | null;
      if (s) PADS.forEach((p, i) => lilyPad(p, s.pads[i], v.t, i));
      // The heron moves and cannot hurt him: outlined in the calm pale (order 22).
      outlined(() => heronArt(s, v.t), undefined, ROLES.calm);
      // About to fly (order 41, as a lily pad about to sink since order 40): the water stirring round its legs, a glint at each and a
      // broken line of them on the surface, for the whole of its last half second, still. It shifted its feet a pixel, and with
      // reduced motion only the paint's dashes joined.
      if (s && s.gone === null && heronSoon(s, v.t)) {
        for (const lx of [HERON.x + 2, HERON.x + 7]) R(lx, FLOOR, 3, 1, L.glint);
        for (let k = -4; k < HERON.w + 4; k += 3) R(HERON.x + k, FLOOR + 2, 2, 1, L.glint);
      }
      drawAnswers(ANSWERS, v, "front");
      mist(v);
      sunrise(v);
    },
    edge: ["#eeeef0", "#14182a"],
    ground: () => ({ top: mix(L.reed, L.padLight, 0.5), dot: L.reedDark, fill: mix(mix(L.mud, L.reed, 0.25), INK, 0.3) }),
    // On an upright screen (order 46): the twilight before the sunrise over the lake: the last stars thinning toward the horizon, a
    // high streak, small clouds far off over Østmarka, the air thick toward the horizon, a skein of geese. Order 58: under the lake the
    // bed had only its one tile, repeated down past the map's foot to the screen's (a dim blue that read as deep water); now the
    // lake's old mud goes on down under it, darker deeper (`lakeMud`).
    sky: (v, top) => skyBand(v, { stars: 40, streaks: 3, far: 3, birds: "skein", haze: 90, windows: 18, bands: 5, plane: true, near: 2, seed: 12, cirrus: 2, low: 3, glow: "#5a4868", horizon: ROWS * TILE - 4 * TILE - 34 }, top),
    under: () => lakeMud(),
    tile(t, c, r, x, y, map) {
      if (t === "P") boardwalk(c, r, x, y, map);
      else if (t === "K") stone(c, r, x, y, map);
      else if (t === "#" && !map.isWater(c, r - 1) && !map.isWater(c, r - 2)) bank(c, r, x, y, map);
      else return false;
      return true;
    },
    ledges: { "=": DECK },
    enemy(e, v) {
      if (!e.alive) return false;
      if (e.def.look === "swan") swanArt(e, v.t, v.him.x);
      else if (e.def.look === "duck") return drawLook(e, v.t);
      else if (e.def.look === "coot") drawFoe(e, foeFrame(e, v.t, COOT), COOT.w, COOT.h, true);
      else if (e.def.look === "nester") nesterArt(e, v.t);
      else return false;
      return true;
    },
    shot: (s, v) => {
      diveArt(s, v.t);
      return true;
    }
  }
};
