import { column, layerWorldX, lit } from "@larshansen/pixelkit/backdrop";
import { across, byWindow, cast, cover, fallOf, farRow, glow, inWater, lamps, lay, mirror, onlyWater, rake, rgba, rnd, road, sheet, stepsOf, thrown, tops, wash, waters, wave } from "../alive/falling";
import { toward } from "../alive/dark";
import { mistBank, mistBy, moonlit, pool as poolOf, poolOn } from "../alive/lamplight";
import type { CarrierDef } from "@larshansen/pixelkit/carrier";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { seen, stamp } from "@larshansen/pixelkit/kept";
import { R, ctx, layerOrigin, light, mix, target, view } from "@larshansen/pixelkit/paint";
import { ENEMY, INK, PALETTE, ROLES, WHITE } from "@larshansen/pixelkit/palette";
import type { Body, Carrier } from "@larshansen/pixelkit/physics";
import type { LedgeLook } from "@larshansen/pixelkit/props";
import * as G from "@larshansen/pixelkit/swatches/ruins";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { EDGE, custom, drawProp, hash, tile as textured, type Grain, type Piece as GroundPiece } from "../alive/ground";
import { box as pbox, carvedWood, dot, dragonHead as carvedHead, lamp, prop, tone, type Grid, type Stuff, KEY } from "../alive/props";
import { DEEP_WATER, inTheGround, skyBand, underBand } from "../alive/upright";
import { keepBoxes, untilThrow, type Enemy, type EnemyDef, type Shot } from "../game/enemies";
import { RUNE_CHARS } from "../game/runes";
import { SERPENT, SERPENT_STEPS, endingAge, headBox, mouth, neckX, neckUp, ringRadius, serpentAwake, serpentBoss, tailBox, type Serpent, type SerpentDef } from "../game/serpent";
import { drawRune } from "../render/actors";
import { tbaneDoor } from "../render/furniture";
import { farDown, standsAt } from "../render/farpass";
import { drawLook } from "../render/looks";
import { clock, moving, step4 } from "../alive/parts";
import { BLOW99, blowFrame, flashing, knock, stage } from "../alive/blow";
import { drawFoe, FOE_INK, foeFrame, mark, seeing, SHADES, type Looks } from "../alive/foes";
import { NOTICE, noticeOf, part, poseGlow, seenFrame, type Poses, type Upper } from "../alive/notice";
import { frame, paint, stamp as stampFrame, type Frame, type Piece } from "../alive/frames";
import { THROWN, calm as calmOutline, outlined } from "../render/sprite";
import { shiver } from "../render/stand";
import { STRUCK_STEPS } from "../render/dusk";
import { mapBuilder } from "./build";
import { besideTheRides, fairCoil, fairInWater, fairOn, fairSky, hisGamlebyen, morning } from "./gamlebyenHis";
import type { Grounds, LevelDef, LevelRules, View } from "./types";
import { STORY } from "../game/story";
import { answers, drawAnswers, grass, tufts } from "../alive/answers";

// Level 16, rune G: Gamlebyen, at night, the finale of line 2. Its one idea: the ruins rebuild as he
// passes. A ruin's missing stones rise out of the ground, as ledges and walls, when he comes within a
// few tiles, and stay; so the way forward shows itself as he goes forward. Twice a wall rises behind him
// and closes the way back (from the side he came it can still be climbed, so a fall that puts him back
// before it never leaves him stuck). By the end the town is a thousand years younger: torches for street
// lamps, a stave-built hall, longships at the quay, and the sea serpent in the harbour.
//
//   #  the street, the park, the banks   R  old stone (the ruins, the walls)   Z  a wall stone that rises
//   z  a ledge stone that rises   =  timber ledges (a stall, the hall's eaves, the prow)   J  the quay's planks
//   ~  water   t  T-banen   b  bench   $  skilling   &  brown cheese
//
// Sections: the street and the medieval park's low walls under street lamps, a dig; St. Clement's ruin,
// its stones rising as he climbs to its gable, a crypt under it; the bishop's wall, its guards stone
// until he comes near; a wall rising behind him; the water mirror where the shore was, its stepping
// stones rising; the tower that builds itself under his feet up the town wall; the archers over the wall
// walk (the shield); a wall rising behind him at the town gate; the market street by torchlight, the
// stave-built hall, a bench; the harbour and two longships to cross on; the serpent's bench, the serpent,
// and the rune G on the prow of the last longship.

const COLS = 272;
const ROWS = 24;
/** The street; the bishop's wall's top; the banks of the water mirror; the town wall's walk; the market; the quay. */
export const STREET = 19;
export const WALL = 15;
export const BANK = 17;
export const TOWN = 10;
export const MARKET = 12;
export const QUAY = 13;
const b = mapBuilder(COLS, ROWS);

// --- The street and the park: low ruined walls, a dig ------------------------------------------------------
b.ground(0, 23, STREET).ground(26, 61, STREET);
b.run(12, 13, STREET - 1, "R");
b.fill(19, 20, STREET - 2, STREET - 1, "R");
// --- St. Clement's ruin: the west wall's stub, the stones that rise inside, the east gable; the crypt -------
b.fill(34, 34, STREET - 2, STREET - 1, "R");
b.run(36, 38, STREET - 4, "z").run(40, 42, STREET - 6, "z").run(44, 46, STREET - 8, "z");
b.fill(48, 49, STREET - 10, STREET - 1, "R");
/** The crypt under the street east of the gable: a hole down, a low room, the cheese. */
export const CRYPT = 55;
b.fill(CRYPT, CRYPT, STREET, STREET + 1, ".").fill(CRYPT + 1, CRYPT + 3, STREET + 1, STREET + 1, ".");
// --- The bishop's wall, and the wall that rises behind him at its end --------------------------------------
b.fill(60, 61, STREET - 2, STREET - 1, "R");
b.ground(62, 92, WALL, "R");
/** The two walls that rise behind him, by column: from the side he came they can still be climbed. */
export const CLOSERS = [93, 176];
b.fill(93, 93, BANK - 4, BANK - 1, "Z");
// --- The water mirror where the shore was: the banks, the pool, its stepping stones ---------------------------
b.ground(93, 98, BANK).fill(99, 126, BANK, BANK + 1, "~").ground(99, 126, BANK + 2).ground(127, 137, BANK);
/**
 * The stepping stones, a row over the water: they rise as he comes. Not all alike: short hops (no gap is a
 * full jump's width), wide stones, one that rises late (only once he is at the edge of the one before, so he
 * goes on from a standstill), and a pair whose first sinks back under him a second after he lands on it.
 */
export const STEPS = [[101, 102], [105, 107], [110, 112], [115, 116], [119, 120], [123, 125]];
for (const [c0, c1] of STEPS) b.run(c0, c1, BANK - 1, "z");
/** The stone that rises late, and the one that sinks under him, by their first column. */
export const LATE = 110;
export const SINKS = 115;
// --- The town wall and its walk, the arches the archers stand on ---------------------------------------------
b.ground(138, 175, TOWN, "R");
b.run(150, 152, TOWN - 3, "R").run(162, 164, TOWN - 3, "R");
b.fill(176, 176, TOWN - 2, MARKET - 1, "Z");
// --- The market street: a stall's roof, the hall's eaves ---------------------------------------------------
b.ground(176, 212, MARKET);
b.run(188, 190, MARKET - 2, "=").run(191, 199, MARKET - 4, "=");
// --- The harbour: the quay, the basin the longships lie in, the serpent's quay, the last longship's prow -----
b.fill(213, COLS - 1, QUAY + 1, ROWS - 1, "~");
b.run(213, 221, QUAY, "J").run(236, COLS - 1, QUAY, "J");
b.run(268, 271, QUAY - 2, "=");

// Marks: the start, the door, signs, flags, benches, the rune, the bracteate, the cheese.
b.put(2, STREET - 1, "t").put(4, STREET - 1, "S");
b.put(7, STREET - 1, "i").put(30, STREET - 1, "i").put(95, BANK - 1, "i").put(239, QUAY - 1, "i");
b.put(16, STREET - 1, "f").put(52, STREET - 1, "f").put(96, BANK - 1, "f").put(139, TOWN - 1, "f").put(182, MARKET - 1, "f").put(216, QUAY - 1, "f").put(244, QUAY - 1, "f");
b.put(205, MARKET - 1, "b").put(243, QUAY - 1, "b");
b.put(270, QUAY - 3, "r").put(195, 3, "o").put(CRYPT + 3, STREET + 1, "&");

// Skilling: over the park's walls and the dig, up the church's rising stones, in the crypt, along the bishop's
// wall, over the stepping stones, up the tower, along the wall walk under the arches, over the market's roofs,
// over the longships, along the quay.
const COINS: [number, number][] = [
  [10, 18], [12, 16], [13, 16], [20, 15], [24, 16], [25, 16],
  [36, 14], [38, 14], [41, 12], [44, 10], [48, 7], [49, 7], [56, 20], [57, 20],
  [64, 13], [68, 13], [72, 13], [76, 13], [80, 13], [84, 13], [88, 13],
  [100, 15], [104, 14], [109, 14], [114, 14], [119, 14], [123, 14],
  [136, 14], [136, 12], [137, 10],
  [143, 9], [147, 9], [151, 9], [155, 9], [159, 9], [163, 9], [167, 9], [171, 9],
  [180, 11], [184, 11], [189, 8], [192, 6], [196, 6], [201, 11],
  [218, 12], [223, 11], [226, 11], [230, 11], [233, 11], [238, 12],
  [249, 12], [255, 12], [261, 12], [266, 12]
];
for (const [c, r] of COINS) b.put(c, r, "$");

export const MAP = b.rows_();

// --- The stones that rise ----------------------------------------------------------------------------------

/** The stepping stone a column belongs to (its first column), or null. */
const stepOf = (c: number) => STEPS.find(([c0, c1]) => c >= c0 && c <= c1)?.[0] ?? null;
/**
 * Every stone of the map that rises: where it is, whether it is a wall (solid) or a ledge, whether it waits for
 * him to pass, how near he must come (tiles across), and whether it sinks under him.
 */
export const STONES = MAP.flatMap((row, r) =>
  [...row].flatMap((ch, c) => (ch === "Z" || ch === "z" ? [{ c, r, wall: ch === "Z", behind: CLOSERS.includes(c), near: stepOf(c) === LATE ? 3.5 : 6, sinks: stepOf(c) === SINKS }] : []))
);
const STONE_AT = new Map(STONES.map((s, i) => [s.r * COLS + s.c, i]));
/** Steps a stone takes to rise; how near he must come up or down (tiles); how far past a wall behind him. */
export const RISE = { steps: 20, up: 7, behind: 3 };
/** The stone that sinks: steps he can stand on it, steps it takes to go under, steps after he has left it before it rises again. */
export const SINK = { firm: 60, down: 20, back: 120 };

/** The tower that builds itself under his feet: where it stands, how low and how high it goes, how fast, how long it waits for him before it sinks back. */
export const TOWER = { x: 136 * TILE, w: 2 * TILE, low: BANK * TILE, high: TOWN * TILE, up: 1, down: 1, wait: 180 };

export interface Ruins {
  /** The step each stone began to rise, or null; whether it has risen (and is ground). */
  at: (number | null)[];
  up: boolean[];
  /** A stone that sinks: the step he stood on it from, and the step it went under, or null. */
  on: (number | null)[];
  down: (number | null)[];
  /** The tower's top now and a step ago, and the last step he stood on it. */
  y: number;
  prevY: number;
  stood: number;
}

const onTower = (s: Ruins, him: Body) => him.onGround && Math.abs(him.y + PLAYER.h - s.y) < 0.01 && him.x + PLAYER.w > TOWER.x && him.x < TOWER.x + TOWER.w;

/** Does a stone's tile hold his body (so it waits before it sets)? */
const inStone = (st: (typeof STONES)[number], him: Body) => him.x < (st.c + 1) * TILE && him.x + PLAYER.w > st.c * TILE && him.y < (st.r + 1) * TILE && him.y + PLAYER.h > st.r * TILE;

export const GROUNDS: Grounds<Ruins> = {
  create: () => ({ at: STONES.map(() => null), up: STONES.map(() => false), on: STONES.map(() => null), down: STONES.map(() => null), y: TOWER.low, prevY: TOWER.low, stood: -999 }),
  carriers: (s) => [{ x: TOWER.x, y: s.y, w: TOWER.w, dx: 0, dy: s.y - s.prevY }],
  after(s, t, him) {
    const hx = him.x + PLAYER.w / 2;
    const feet = him.y + PLAYER.h;
    // The stone that sinks, as a pair: standing on either of its tiles counts for both.
    const onSinking = him.onGround && Math.abs(feet - (BANK - 1) * TILE) < 0.01 && stepOf(Math.floor(hx / TILE)) === SINKS;
    STONES.forEach((st, i) => {
      if (st.sinks && s.up[i]) {
        s.on[i] = onSinking ? s.on[i] ?? t : null;
        if (s.on[i] !== null && t - (s.on[i] as number) >= SINK.firm) {
          s.up[i] = false;
          s.at[i] = null;
          s.on[i] = null;
          s.down[i] = t;
        }
        return;
      }
      if (s.at[i] === null) {
        // Gone under, it comes up again once he has been off it a while.
        if (s.down[i] !== null && (t - (s.down[i] as number) < SINK.back || onSinking)) return;
        const near = st.behind ? hx > (st.c + RISE.behind) * TILE : Math.abs(hx - (st.c * TILE + TILE / 2)) < st.near * TILE && Math.abs(feet - st.r * TILE) < RISE.up * TILE;
        if (near) s.at[i] = t;
      } else if (!s.up[i] && t - (s.at[i] as number) >= RISE.steps && !inStone(st, him)) s.up[i] = true;
    });
    // The tower: up under him while he stands on it, back down once he has been off it a while.
    s.prevY = s.y;
    if (onTower(s, him)) {
      s.stood = t;
      s.y = Math.max(TOWER.high, s.y - TOWER.up);
    } else if (t - s.stood > TOWER.wait) s.y = Math.min(TOWER.low, s.y + TOWER.down);
  },
  everywhere: (): Carrier[] => Array.from({ length: TOWER.low - TOWER.high + 1 }, (_, k) => ({ x: TOWER.x, y: TOWER.high + k, w: TOWER.w, dx: 0, dy: 0 })),
  map(s, base): TileMap {
    const risen = (c: number, r: number, wall: boolean) => {
      const i = STONE_AT.get(r * COLS + c);
      return i !== undefined && STONES[i].wall === wall && s.up[i];
    };
    const isSolid = (c: number, r: number) => base.isSolid(c, r) || (c >= 0 && c < COLS && risen(c, r, true));
    const isOneWay = (c: number, r: number) => base.isOneWay(c, r) || (c >= 0 && c < COLS && risen(c, r, false));
    return {
      ...base,
      isSolid,
      isOneWay,
      supports(b) {
        const feet = b.y + PLAYER.h;
        const c = Math.floor((b.x + PLAYER.w / 2) / TILE);
        const r = Math.round(feet / TILE);
        return Math.abs(feet - r * TILE) < 0.01 && (isSolid(c, r) || isOneWay(c, r));
      }
    };
  },
  // The tower moves; the stone that sinks gives way while it is up.
  stands: (s, t) => [{ x: TOWER.x, y: s.y, w: TOWER.w, how: "moves" as const }, ...STONES.flatMap((st, i) => (st.sinks && s.up[i] ? [{ x: st.c * TILE, y: st.r * TILE, w: TILE, how: "gives" as const, soon: s.on[i] !== null && t - (s.on[i] as number) > SINK.firm / 2 }] : []))]
};

/** The stone a guard was until he came near: within this many tiles it wakes and walks. */
export const WAKE = 5;

/**
 * The ball that burst on him, and the step it did (order 95, #163): the rules take it away the step after, a step before order 76 takes
 * away anything else thrown (`STRUCK_STEPS` in `render/dusk.ts`), so it is drawn where it struck him for as long. Noted on every step
 * (`RULES.after`), as feel's `react` notes anything else thrown, so a frame that draws two steps at once does not miss it. Drawing only:
 * nothing in the rules reads it.
 */
export const spat = { b: null as Serpent["ball"], at: -99 };
export const RULES: LevelRules = {
  after(p) {
    const s = p.boss?.state as Serpent | undefined;
    if (s?.ball && s.burst) Object.assign(spat, { b: { ...s.ball }, at: p.t });
  },
  // The bishop's guards stand as statues, stone and harmless, until he comes near; then they walk.
  enemy(e, p) {
    if (e.def.look !== "guard" || e.n) return false;
    if (Math.abs(p.body.x + PLAYER.w / 2 - e.x) < WAKE * TILE && Math.abs(p.body.y - e.y) < 3 * TILE) {
      e.n = p.t;
      e.calm = false;
      return false;
    }
    e.calm = true;
    return true;
  }
};

/**
 * The serpent's quay (the whole of it, from the planks' first board at the basin to the prow), its three
 * places, where he wakes it (past its bench and its flag).
 */
export const SERPENT_DEF: SerpentDef = {
  floor: QUAY * TILE,
  x0: 236 * TILE,
  x1: COLS * TILE,
  points: [251 * TILE + 8, 258 * TILE + 8, 265 * TILE + 8],
  wakeAt: 246 * TILE
};

/** The two longships he crosses the basin on: their decks, rocking a little on the water. */
export const LONGSHIPS: CarrierDef[] = [
  { kind: "bob", x: 224 * TILE, y: QUAY * TILE + 4, w: 4 * TILE, rise: 2, period: 150 },
  { kind: "bob", x: 230 * TILE, y: QUAY * TILE + 4, w: 4 * TILE, rise: 2, period: 170, offset: 60 }
];

/**
 * A rat by the park's walls, an owl over the street past the dig; three guards on the bishop's wall, stone until he comes
 * near; a rat in the crypt by the cheese; the two archers on the wall walk's arches, who shoot straight down
 * the walk at where a man coming will be (and not at one within four tiles of them, or past them); two
 * geese and a dog in the market.
 */
export const ENEMIES: EnemyDef[] = [
  { kind: "walker", look: "rat", c: 9, r: STREET - 1, range: 2 },
  // The owl over the street past the dig (order 17: it hung over the dig's landing).
  { kind: "flyer", look: "owl", c: 31, r: STREET - 4, range: 1, rise: 6, period: 180 },
  { kind: "walker", look: "guard", c: 70, r: WALL - 1, range: 2, speed: 0.5 },
  { kind: "walker", look: "guard", c: 78, r: WALL - 1, range: 2, speed: 0.5, dir: -1 },
  { kind: "walker", look: "guard", c: 86, r: WALL - 1, range: 2, speed: 0.5 },
  { kind: "walker", look: "rat", c: 57, r: STREET + 1, range: 1 },
  { kind: "thrower", look: "archer", c: 150, r: TOWN - 4, period: 100, straight: true, lead: true, faces: -1, reach: 10, blind: 4 },
  { kind: "thrower", look: "archer", c: 162, r: TOWN - 4, period: 100, offset: 50, straight: true, lead: true, faces: -1, reach: 10, blind: 4 },
  { kind: "walker", look: "goose", c: 195, r: MARKET - 1, range: 2, speed: 0.45 },
  { kind: "walker", look: "goose", c: 200, r: MARKET - 1, range: 1, speed: 0.45, dir: -1 },
  { kind: "walker", look: "dog", c: 210, r: MARKET - 1, range: 1, speed: 0.5 }
];

export const GAMLEBYEN_RULES = { COLS, ROWS };

// --- Art ----------------------------------------------------------------------------------------------------

/** The stones' state as this frame draws it (set in `back`, read by `tile`, which has no view of its own). */
let shown: Ruins | null = null;
let shownT = 0;
/** How far the dawn has come this frame (set in `back`, read by `tile`): the harbour's water stills with it. */
let calm = 0;
/** Where the rune stands on the last longship's prow. */
const RUNE_AT = { x: 270 * TILE, y: (QUAY - 3) * TILE };

/** The harbour's water once the dawn is coming: its surface still, no foam moving on it, a sheen of the sky. */
function calmWater(c: number, r: number, x: number, y: number, map: TileMap): boolean {
  if (calm < 0.3 || c < 213 || map.tileAt(c, r - 1) === "~") return false;
  R(x, y, TILE, 8, PALETTE.water);
  R(x, y + 8, TILE, 8, mix(PALETTE.water, PALETTE.waterDeep, 0.5));
  R(x + ((c * 5) % 9), y, 5, 1, mix(PALETTE.water, PALETTE.foam, 0.45));
  return true;
}

/** How far up a stone has come (0: not at all, 1: risen); one that sinks under him trembles, then goes down. */
function risenBy(c: number, r: number): number {
  const i = STONE_AT.get(r * COLS + c);
  if (i === undefined || !shown) return 0;
  const on = shown.on[i];
  if (shown.up[i]) return on !== null && shownT - on > SINK.firm / 2 && !view.reduced ? 1 - ((shownT >> 2) % 2) * 0.12 : 1;
  const down = shown.down[i];
  const at = shown.at[i];
  if (at === null) return down !== null && shownT - down < SINK.down ? 1 - (shownT - down) / SINK.down : 0;
  return Math.min(0.95, (shownT - at) / RISE.steps);
}

/** Steps since the serpent went under for good (the dawn coming, the rune rising), or null. */
const endOf = (v: View) => (v.boss ? endingAge(v.boss as Serpent, v.t) : null);
/** How far the dawn has come, 0 to 1. */
const dawnOf = (v: View) => {
  const a = endOf(v);
  // With reduced motion and the new light, the morning is there at once (order 126).
  if (a !== null && view.reduced && fallOf(GAMLEBYEN, v.sky.phase)) return 1;
  return a === null ? 0 : Math.min(1, a / SERPENT_STEPS.dawn);
};
/**
 * On an upright screen the far layer is drawn for a view of the usual height round where he stands (`farPass`), so the dawn's sky stopped at its
 * top and the night stood over it with an edge (order 46): over that, on the sky's canvas, its highest colour as the dawn lays it.
 */
function dawnAbove(v: View) {
  const dawn = dawnOf(v);
  if (dawn <= 0 || v.sky.phase === "day") return;
  const g = ctx();
  g.fillStyle = `rgba(${dawnColor(999)}, ${dawn.toFixed(3)})`;
  g.fillRect(0, 0, view.w, farDown(standsAt(v), GAMLEBYEN) + 2);
}
/** The dawn sky's colour at a height over the horizon. */
function dawnColor(h: number): string {
  const stops = G.dawnSky;
  let i = 0;
  while (i < stops.length - 2 && h > stops[i + 1][0]) i++;
  const [h0, c0] = stops[i];
  const [h1, c1] = stops[i + 1];
  const k = Math.max(0, Math.min(1, (h - h0) / (h1 - h0)));
  const a = c0.split(",").map(Number);
  const b = c1.split(",").map(Number);
  return a.map((x, j) => Math.round(x + (b[j] - x) * k)).join(", ");
}

/**
 * The far shore, the fjord in the dark, and (once the serpent is beaten) a real dawn over it: the whole sky
 * turns over five seconds from the night to a dawn's colours (the stars, the moon and the aurora go under
 * it), the sun comes up behind the hills, and the hills stand dark against it with a lit rim. It is drawn
 * after the night's tint, as its own light. With reduced motion the sun is where it ends, and only the
 * colours come.
 */
function far(v: View) {
  const horizon = (QUAY + 1) * TILE - 6;
  const dawn = dawnOf(v);
  const top = (x: number) => {
    const wx = layerWorldX(x, 0.12);
    return horizon - (14 + Math.round(6 * Math.sin(wx * 0.006 + 2) + 4 * Math.sin(wx * 0.021)));
  };
  for (let x = 0; x < view.w; x++) {
    const wx = layerWorldX(x, 0.12);
    column(x, top(x), horizon + 200, mix(G.stoneDark, INK, 0.45));
    if (Math.floor(wx) % 29 === 0 && dawn < 0.6) light(x + view.camX, top(x) + 5, 1, 1);
  }
  ekeberg(horizon, dawn);
  if (dawn <= 0) return;
  const a = dawn.toFixed(3);
  for (let y = Math.min(view.camY, horizon - 240); y < horizon; y += 3) light(view.camX, y, view.w, 3, KEY, `rgba(${dawnColor(horizon - y)}, ${a})`);
  // The sun, rising behind the hills: its glow, then its disc.
  const sx = Math.round(view.w * 0.72);
  const rise = view.reduced ? 1 : dawn * dawn * (3 - 2 * dawn);
  const sy = Math.round(horizon - 2 - 30 * rise);
  for (const [r, al] of [[30, 0.16], [20, 0.3], [9, 1]] as const)
    for (let dy = -r; dy <= r; dy++) {
      const w = Math.round(Math.sqrt(r * r - dy * dy));
      light(sx - w + view.camX, sy + dy, 2 * w + 1, 1, KEY, r === 9 ? G.sun : `rgba(${G.sunGlow}, ${(al * dawn).toFixed(3)})`);
    }
  // The hills against it, and their lit rim.
  for (let x = 0; x < view.w; x++) {
    light(x + view.camX, top(x), 1, horizon + 40 - top(x), KEY, `rgba(58, 53, 82, ${a})`);
    const near = Math.max(0, 1 - Math.abs(x - sx) / 160);
    light(x + view.camX, top(x), 1, 1, KEY, `rgba(${G.dawnRim}, ${(dawn * (0.3 + 0.7 * near)).toFixed(3)})`);
  }
}

/**
 * Ekeberg's slope over the old town, under the far ridge's line (order 20: it was one dark band): woods, a road
 * going up, houses with a window lit here and there. In strips of the far layer drawn once and copied (ADR
 * 0036, 0041), a band from just under the ridge's lowest line down to behind the town; at dawn the hills' dark
 * goes over its upper half and the windows go out.
 */
const SLOPE = { w: 128, h: 76, top: -4, strips: 4 };
const slopeHash = (a: number, b: number) => {
  const n = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return n - Math.floor(n);
};
/** The houses on the slope, by strip: where, in the strip's own pixels, and whether a window is lit. */
const SLOPE_HOUSES = Array.from({ length: SLOPE.strips }, (_, j) =>
  Array.from({ length: 11 }, (_, k) => ({ u: 4 + ((k * 23 + Math.floor(slopeHash(j, k) * 11)) % 118), y: 6 + Math.floor(slopeHash(k, j + 5) * (SLOPE.h - 12)), lit: slopeHash(j + 9, k) < 0.6 }))
);
function drawSlope(j: number) {
  const hill = mix(G.stoneDark, INK, 0.45);
  const wood = mix(G.grassDark, INK, 0.62);
  const house = mix(G.stoneDark, INK, 0.2);
  const roof = mix(G.timberDark, INK, 0.35);
  // Woods in clumps, the road between them in a few long bends.
  for (let u = 0; u < SLOPE.w; u += 3) {
    const U = j * SLOPE.w + u;
    const crown = 3 + Math.floor(slopeHash(U, 1) * 4);
    const y = Math.floor(slopeHash(U, 2) * (SLOPE.h - 6));
    if (slopeHash(U, 3) < 0.55) R(u, y, 3, crown, wood);
    if (slopeHash(U, 4) < 0.25) R(u + 1, y - 1, 1, 1, wood);
  }
  for (let u = 0; u < SLOPE.w; u++) {
    const U = j * SLOPE.w + u;
    R(u, 12 + Math.round(((U % 170) / 170) * 50), 1, 1, mix(hill, house, 0.5));
  }
  for (const h of SLOPE_HOUSES[j]) {
    R(h.u, h.y + 1, 4, 3, house);
    R(h.u - 1, h.y, 6, 1, roof);
    R(h.u + 1, h.y + 2, 1, 1, mix(house, INK, 0.4));
  }
}
function ekeberg(horizon: number, dawn: number) {
  const o = Math.floor(layerOrigin(0.12));
  for (let i = Math.floor(o / SLOPE.w); i * SLOPE.w - o < view.w; i++) {
    const j = ((i % SLOPE.strips) + SLOPE.strips) % SLOPE.strips;
    const sx = i * SLOPE.w - o;
    stamp(`gb-slope ${j}`, sx, horizon + SLOPE.top - view.camY, SLOPE.w, SLOPE.h, () => drawSlope(j));
    if (dawn < 0.6) for (const h of SLOPE_HOUSES[j]) if (h.lit) lit(sx + h.u + 1, horizon + SLOPE.top + h.y + 2, 1, 1);
  }
}

/** Behind the street: the town's roofs in the modern part, then the medieval town, the hall, the masts. */
function mid() {
  const base = STREET * TILE - 10;
  for (let x = -((view.camX >> 2) % 11); x < view.w; ) {
    const wx = layerWorldX(x, 0.2);
    const n = Math.floor(wx / 19);
    const w = 12 + (n % 4) * 3;
    const h = 22 + ((n * 7) % 16);
    const old = wx > 150 * TILE * 0.2;
    const wall = old ? mix(G.timberDark, INK, 0.2) : mix(G.stoneDark, INK, 0.3);
    for (let k = 0; k < w; k++) column(x + k, base - h + (old ? Math.abs(k - w / 2) * 0.8 : 0), base + 200, wall);
    if (n % 3 !== 1) light(x + 3 + view.camX, base - h + 8, 2, 2, old ? "soft" : "window");
    // The modern town's flats have more windows lit, a floor at a time (order 20: its walls were one dark band).
    if (!old)
      for (let y = base - h + 15, f = 0; y < base - 4; y += 7, f++)
        for (let k = 2; k + 2 < w; k += 5) if (slopeHash(n * 7 + f, k) < 0.35) light(x + k + view.camX, y, 2, 2, "window");
    x += w + 2;
  }
}

/** A street lamp of the town (its light on the cobbles is in `pools`). */
/**
 * The near layer (order 81: it had none, so three speeds where every level now has six): the nearer roofs of the town at 0.4 of the
 * camera, in twos and threes with the sky between them, gabled in the medieval town and flat in the modern one, a window lit here
 * and there after dusk.
 */
function near() {
  const base = STREET * TILE - 4;
  const o = Math.floor(layerOrigin(0.4));
  for (let i = Math.floor((o - 60) / 26); ; i++) {
    const x = i * 26 + Math.floor(slopeHash(i + 500, 5) * 8) - o;
    if (x > view.w) break;
    const w = 16 + (((i % 3) + 3) % 3) * 4;
    if (x + w < 0 || slopeHash(i + 500, 3) < 0.4) continue;
    const h = 30 + Math.floor(slopeHash(i + 500, 7) * 14);
    const old = (i * 26) / 0.4 > 150 * TILE;
    const wall = old ? mix(G.timberDark, INK, 0.35) : mix(G.stoneDark, INK, 0.42);
    for (let k = 0; k < w; k++) column(x + k, base - h + (old ? Math.abs(k - w / 2) : 0), base + 220, wall);
    for (let y = base - h + (old ? w / 2 + 6 : 6), f = 0; y < base - 6; y += 8, f++)
      for (let k = 3; k + 3 < w; k += 6) if (slopeHash(i * 5 + f + 500, k + 1) < 0.25 && !(old && f && fairOn())) light(x + k + view.camX, y, 2, 2, old ? "soft" : "window");
  }
}

function streetLamp(x: number, ground: number) {
  // The old town's cast iron (order 28): a lantern on a fluted post.
  lamp("old", x, ground, 26);
}

/** The torches by the harbour, in the order they go out at dawn, and the step of the dawn each goes out at. */
const QUAY_TORCHES = [264, 256, 246, 238, 214];
const torchOut = (c: number) => 40 + Math.max(0, QUAY_TORCHES.indexOf(c)) * 45;
/** True once the torch at column c has gone out (the dawn has come to it). */
let endAge: number | null = null;
const isOut = (c: number) => endAge !== null && endAge >= (QUAY_TORCHES.includes(c) ? torchOut(c) : 60 + (c % 7) * 30);

/** A torch on a post, its flame flickering (still, with reduced motion), its light on the ground; at dawn, out, a thread of smoke. */
function torch(x: number, ground: number, t: number, out = false) {
  R(x, ground - 22, 2, 22, G.torch);
  R(x - 1, ground - 24, 4, 3, G.timberDark);
  if (out) {
    R(x, ground - 25, 2, 1, INK);
    for (let k = 0; k < 4; k++) R(x + (view.reduced ? 0 : Math.round(Math.sin(t * 0.06 + k) * 1.2)) + (k % 2), ground - 27 - k * 3, 1, 2, G.smoke);
    return;
  }
  const flick = view.reduced ? 0 : Math.floor((t + x) / 5) % 3;
  light(x - 1, ground - 30 + flick, 4, 6 - flick, "lamp", G.flame);
  light(x, ground - 28 + flick, 2, 3, "lamp", G.flameHot);
}

/**
 * What answers him in the ruins (order 54, `alive/answers.ts`): grass and weeds grown in the park and on the ruin's top bend aside as
 * he walks through them and spring back. Where the ground or the ruin's top has open air over it, every so often by a hash of the
 * place, from the street's end to the water mirror's bank; never where a stone rises (its row is open air until then, so none
 * stands under a `z` or `Z`). Nothing else: dust off the stones is the closing walls' warning, and rings on the water the sinking
 * stone's.
 */
const RUIN_GRASS = grass("weeds in the ruins", [G.grassDark, G.grass, mix(G.grass, G.stoneLight, 0.25)]);
const WEEDS = (() => {
  const out: { x: number; y: number }[] = [];
  for (let c = 28; c <= 92; c++) {
    const r = MAP.findIndex((row, k) => (row[c] === "#" || row[c] === "R") && k > 0 && MAP[k - 1][c] === ".");
    if (r < 0 || MAP.some((row) => row[c] === "z" || row[c] === "Z")) continue;
    for (const dx of [3, 11]) if (hashOf(c, dx) < 0.45) out.push({ x: c * TILE + dx, y: r * TILE });
  }
  return out;
})();
function hashOf(c: number, k: number) {
  const n = Math.sin(c * 12.9898 + k * 78.233) * 43758.5453;
  return n - Math.floor(n);
}
const ANSWERS = answers("gamlebyen", [tufts("weeds in the park and on the ruin", RUIN_GRASS, WEEDS)]);

/** The street's lamps; the town's, the market's and the quay's torches, by column, each on its ground's row. */
const STREET_LAMPS = [10, 22, 31];
const TORCHES: [number[], number][] = [
  [[140, 158, 170], TOWN],
  [[179, 185, 203, 210], MARKET],
  [QUAY_TORCHES, QUAY]
];

/**
 * The light of the lamps and the torches on the ground under them, and of the market hall's door on the street (order 32, ADR
 * 0054): registered in front, over the tiles, so it lies on the cobbles and the planks (registered with the lamps behind the
 * lane, the tiles covered it); a torch gone out at dawn has none.
 */
function pools() {
  // Each a rectangle a column after dusk, so only those on the screen (a light is drawn whether it is or not).
  const pool = (x: number, y: number, w: number) => x + w >= view.camX && x <= view.camX + view.w && light(x, y, w, 4, "pool");
  for (const c of STREET_LAMPS) pool(c * TILE + 8 - 14, STREET * TILE, 30);
  for (const [cs, row] of TORCHES) for (const c of cs) if (!isOut(c)) pool(c * TILE + 6 - 16, row * TILE, 34);
  pool(191 * TILE + 50, MARKET * TILE, 50);
}

/**
 * St. Clement's ruin behind its stones (order 67: it was a mass of one dark grey in two-pixel columns with a ragged top, a joint line
 * every ten pixels and a paler block now and then; beside the tower's and the town wall's textured stone the plainest thing in the
 * level). Now one piece of the props kit, kept and copied while on the screen: what is left of its walls, broken off at different
 * heights, of rubble laid in rough courses, each stone its own size and shade, lit along its top and left and in shade at its foot and
 * right, the lime mortar dark between them in the night; the broken top lit along its stones with weeds and grass growing out of it;
 * two arched windows of dressed stone, their voussoirs lit on the left of the arch, the night through them, a sill; the gable's window
 * high up the same. Its outline is the old one; its top is no ledge, as before.
 */
/** The ruin's old stone, darker than the risen stones: the mortar's dark, the shade, the face, the lit edge, a highlight. */
const RUIN_BACK = mix(G.stoneDark, INK, 0.3);
const RUIN: Stuff = { name: "ruin stone", ramp: [mix(RUIN_BACK, INK, 0.38), mix(RUIN_BACK, INK, 0.12), RUIN_BACK, mix(RUIN_BACK, G.stone, 0.3), mix(RUIN_BACK, G.stone, 0.55)] };
/** Its dressed stone round the windows, a little paler. */
const DRESSED: Stuff = { name: "ruin dressed", ramp: [mix(RUIN_BACK, INK, 0.3), RUIN_BACK, mix(RUIN_BACK, G.stone, 0.4), mix(RUIN_BACK, G.stoneLight, 0.6)] };
/** The weeds on its broken top. */
const RUIN_WEED: Stuff = { name: "ruin weeds", ramp: [mix(G.grassDark, INK, 0.3), G.grassDark, mix(G.grassDark, G.grass, 0.6)] };
const CHURCH_X0 = 34 * TILE;
const CHURCH_X1 = 48 * TILE;
const CHURCH_TOP = 9 * TILE - 6;
/** The ruin's broken top at x (as the old drawing had it, a column every two pixels). */
const churchTop = (x: number) => {
  const xx = x - ((x - CHURCH_X0) % 2);
  const k = (xx - CHURCH_X0) / (CHURCH_X1 - CHURCH_X0);
  return Math.round(9 * TILE + 70 * (1 - k) * (1 - k) + 10 * Math.abs(Math.sin(xx * 0.11)) + (Math.floor(xx / 6) % 3) * 3);
};
function churchPiece(gr: Grid) {
  const g = STREET * TILE;
  const at = (x: number, y: number, c: string | null) => dot(gr, x - CHURCH_X0, y - CHURCH_TOP, c);
  const S = (i: number) => tone(RUIN, i);
  const D = (i: number) => tone(DRESSED, i);
  const Wd = (i: number) => tone(RUIN_WEED, i);
  // The rubble: courses three to five pixels deep, each stone in a course four to eleven wide, a stone's shade its own.
  const course: { y: number; h: number }[] = [];
  for (let y = g, n = 0; y > CHURCH_TOP; n++) {
    const h = 3 + Math.floor(hash(n, 1, 2, 72) * 3);
    course.push({ y: y - h, h });
    y -= h;
  }
  for (const [n, c] of course.entries()) {
    let x = CHURCH_X0 - Math.floor(hash(n, 3, 4, 72) * 8);
    let k = 0;
    while (x < CHURCH_X1) {
      const w = 4 + Math.floor(hash(n, k, 5, 72) * 8);
      const shade = hash(n, k, 6, 72);
      for (let i = 0; i < w; i++)
        for (let r = 0; r < c.h; r++) {
          const px = x + i;
          const py = c.y + r;
          if (px < CHURCH_X0 || px >= CHURCH_X1 || py < churchTop(px)) continue;
          let t: number;
          if (i === w - 1 || r === c.h - 1) t = 0;
          else if (r === 0 || i === 0) t = shade < 0.3 ? 2 : 3;
          else if (r === c.h - 2 || i === w - 2) t = 1;
          else t = shade < 0.3 ? 1 : shade > 0.85 ? 3 : 2;
          if (t === 3 && shade > 0.9 && r === 0 && i === 1) t = 4;
          at(px, py, S(t));
        }
      x += w;
      k++;
    }
  }
  // The broken top: its edge stones lit, weeds and grass growing out of it here and there.
  for (let x = CHURCH_X0; x < CHURCH_X1; x++) {
    const top = churchTop(x);
    at(x, top, hash(x >> 1, 7, 8, 72) < 0.5 ? S(4) : S(3));
    const tuft = hash(x >> 2, 9, 10, 72);
    if (tuft < 0.22) {
      const h = 1 + Math.floor(hash(x, 11, 12, 72) * 3);
      for (let r = 1; r <= h; r++) at(x + (r === h && x % 2 ? 1 : 0), top - r, r === h ? Wd(2) : Wd(1));
    } else if (tuft < 0.3) at(x, top - 1, Wd(0));
  }
  // The arched windows in dressed stone, the night through them, a sill.
  const arch = (wx: number, wy: number, w: number, h: number) => {
    const r0 = w / 2;
    for (let y = wy - r0 - 3; y < wy + h + 3; y++)
      for (let x = wx - 3; x < wx + w + 3; x++) {
        const cx = x - (wx + r0 - 0.5);
        const inArch = y < wy ? Math.hypot(cx, y - wy) <= r0 : x >= wx && x < wx + w && y < wy + h;
        const inFrame = y < wy ? Math.hypot(cx, y - wy) <= r0 + 3 : x >= wx - 3 && x < wx + w + 3 && y < wy + h;
        if (inArch) at(x, y, mix(INK, RUIN_BACK, 0.25));
        else if (inFrame && y < wy + h) {
          // The voussoirs round the head, each a wedge: lit on the arch's left, shaded on its right; the jambs' stones in courses.
          const ang = y < wy ? Math.atan2(y - wy, cx) : 0;
          const wedge = y < wy ? Math.floor(((ang + Math.PI) / Math.PI) * 7) : Math.floor((y - wy) / 5);
          const edge = y < wy ? Math.abs(((ang + Math.PI) / Math.PI) * 7 - Math.round(((ang + Math.PI) / Math.PI) * 7)) < 0.12 : (y - wy) % 5 === 4;
          at(x, y, edge ? D(0) : cx < 0 ? (wedge % 2 ? D(3) : D(2)) : wedge % 2 ? D(2) : D(1));
        }
      }
    for (let x = wx - 2; x < wx + w + 2; x++) at(x, wy + h, D(3)), at(x, wy + h + 1, D(0));
  };
  arch(38 * TILE + 4, 13 * TILE, 10, 22);
  arch(43 * TILE + 4, 13 * TILE, 10, 22);
}
/** The ruin, while it is on the screen; and the gable's window high up past its end, by the tower, as before. */
function church() {
  const g = STREET * TILE;
  // Off the screen it is not drawn (ADR 0041).
  if (!seen(CHURCH_X0, 48 * TILE + 18)) return;
  prop("church ruin", [RUIN, DRESSED, RUIN_WEED], "", CHURCH_X1 - CHURCH_X0, g - CHURCH_TOP, CHURCH_X0, CHURCH_TOP, churchPiece);
  R(48 * TILE + 8, 12 * TILE, 10, 20, mix(INK, G.stoneDark, 0.2));
  for (let k = 0; k < 5; k++) R(48 * TILE + 8 + k, 12 * TILE - k, 10 - k * 2, 1, mix(INK, G.stoneDark, 0.2));
}

/** The bishop's wall's crenellations behind its walk, and the water mirror's old shore line. */
function bishop() {
  for (let x = 62 * TILE; x < 93 * TILE; x += 12) R(x, WALL * TILE - 8, 6, 8, mix(G.stone, INK, 0.3));
}

/** The town wall's arches: the posts under each slab, the walk's parapet. */
function townWall() {
  for (const c of [150, 162]) {
    R(c * TILE, (TOWN - 2) * TILE, 3, 2 * TILE, G.stoneDark);
    R((c + 3) * TILE - 3, (TOWN - 2) * TILE, 3, 2 * TILE, G.stoneDark);
  }
  for (let x = 138 * TILE; x < 176 * TILE; x += 10) R(x, TOWN * TILE - 6, 5, 6, mix(G.stone, INK, 0.3));
}

/** The market: stalls with cloth awnings, the stave-built hall with its dragon heads and shingles. */
function market(t: number) {
  const g = MARKET * TILE;
  if (!seen(188 * TILE, 201 * TILE + 14)) return;
  // Order 51: the stall, the hall's walls and its roof are pieces drawn once and copied, and its dragon heads the props kit's (they were
  // rectangles of one or two tones, the heads two-pixel sticks: the plainest thing in the level).
  marketStall(188 * TILE, g - 2 * TILE);
  const x0 = 191 * TILE;
  const x1 = 201 * TILE;
  hallWall(x0, g - 4 * TILE);
  hallRoof(x0 - 4, g - 8 * TILE);
  carvedHead(HALL_CARVED, x0 + 24, g - 8 * TILE + 2, -1);
  carvedHead(HALL_CARVED, x1 - 25, g - 8 * TILE + 2, 1);
  light(x0 + 66, g - 28, 14, 26, "soft", "rgba(255, 190, 120, 0.35)");
  // Firelight from inside: slits in the plank wall, and the light from the door on the street.
  for (const wx of [x0 + 18, x0 + 40, x0 + 110, x0 + 140]) light(wx, g - 44, 3, 10, "window");
  // The shingles catch the torches' light along their lower edge.
  for (let x = x0 + 8; x < x1 - 8; x += 6) light(x, g - 4 * TILE - 1, 3, 1, "soft", "rgba(255, 190, 120, 0.4)");
  void t;
}

/** The hall's tarred timber, greyed by the weather on its lit side (order 51; a lighter, warmer brown came within 7 of a coin's copper). */
const HALL: Stuff = { name: "tarred timber", ramp: [mix(G.timberDark, INK, 0.3), G.timberDark, G.timber, mix(G.timber, G.stoneLight, 0.3)] };
/** Its shingles: tarred pine, greying where the weather reaches. */
const SHINGLE: Stuff = { name: "shingle", ramp: [mix(G.shingle, INK, 0.4), G.shingle, mix(G.shingle, G.stoneLight, 0.22), mix(G.shingle, G.stoneLight, 0.42)] };
/** Its footing and the threshold: the old town's grey stone. */
const FOOTING: Stuff = { name: "footing", ramp: [mix(G.stoneDark, INK, 0.3), G.stoneDark, G.stone, G.stoneLight] };
/** Its carving: weathered as Frognerseteren's, on its own tarred timber. */
const HALL_CARVED: Stuff = carvedWood("#6a5a48", G.timberDark);
/** The stall's awning: the market's red cloth in stripes with a sail's cream. */
const CLOTH: Stuff = { name: "awning red", ramp: [mix(G.cloth, INK, 0.3), mix(G.cloth, INK, 0.15), G.cloth] };
const CANVAS: Stuff = { name: "awning cream", ramp: [mix(G.sail, INK, 0.3), mix(G.sail, INK, 0.15), G.sail] };

/**
 * The hall's long wall, 160 x 64 (order 51): upright boards with battens over their joints, each batten lit down its left and throwing
 * a line of shade on the board beside it, the boards' grain; heavy corner posts; the shade under the eaves; a sill beam on a footing of
 * grey stones in two courses; slits where the firelight shows after dark, each with its little sill; the doorway open on the dark inside,
 * its posts and lintel carved. Kept and copied.
 */
function hallWall(x: number, y: number) {
  prop("market hall", [HALL, FOOTING], "wall", 160, 64, x, y, (g) => {
    const H = (i: number) => tone(HALL, i);
    const F = (i: number) => tone(FOOTING, i);
    for (let r = 0; r < 64; r++)
      for (let i = 0; i < 160; i++) {
        let c: string;
        if (r >= 59) {
          // The footing: two courses of stones, lit on their tops and left ends, a joint between them.
          const course = r < 61 ? 0 : 1;
          const sx = (i + course * 5) % 10;
          c = r === 61 ? F(0) : sx === 0 ? F(0) : r === 59 || r === 62 ? F(3) : sx === 1 ? F(3) : sx === 9 ? F(1) : F(2);
        } else if (r >= 56) c = r === 56 ? H(2) : r === 57 ? H(1) : H(0);
        else if (i < 4) c = i === 0 ? H(3) : i === 3 ? H(0) : H(2);
        else if (i >= 156) c = i === 156 ? H(3) : i === 159 ? H(1) : H(2);
        else {
          const k = (i - 4) % 7;
          c = k === 0 ? H(3) : k === 1 ? H(2) : k === 2 ? H(0) : hash(Math.floor((i - 4) / 7), k, Math.floor((r + k * 2) / 3), 51) < 0.08 ? H(1) : H(2);
          if (r < 2) c = H(0);
          else if (r < 4 && k > 1) c = H(1);
        }
        dot(g, i, r, c);
      }
    // The slits, dark, a sill under each lit along its top.
    for (const sx of [18, 40, 110, 140]) {
      pbox(g, sx, 20, 3, 10, H(0));
      dot(g, sx - 1, 20, H(1));
      pbox(g, sx - 1, 30, 5, 1, H(3));
      pbox(g, sx - 1, 31, 5, 1, H(0));
    }
    // The doorway: the dark inside, its carved posts lit down their left, the lintel over it with a row of cut notches.
    pbox(g, 64, 34, 18, 25, H(0));
    for (const px of [61, 82]) {
      pbox(g, px, 31, 3, 28, H(2));
      pbox(g, px, 31, 1, 28, H(3));
      for (let r = 36; r < 58; r += 5) dot(g, px + 1, r, H(1));
    }
    pbox(g, 60, 29, 26, 3, H(2));
    pbox(g, 60, 29, 26, 1, H(3));
    for (let k = 61; k < 85; k += 3) dot(g, k, 30, H(0));
    pbox(g, 60, 32, 26, 1, H(0));
  });
}

/**
 * The hall's roof, 168 x 64 (order 51), as a stave-built hall's: two tiers of shingles, each course of round-ended shingles overlapping
 * the one below, a band of upright boards with small round windows between the tiers, the ridge with a crest of little crosses; the
 * hips lit on the left and shaded on the right, a barge board down each. Nothing on it is a flat lit top: he stands on its eaves only.
 */
function hallRoof(x: number, y: number) {
  prop("market hall", [SHINGLE, HALL], "roof", 168, 64, x, y, (g) => {
    const S = (i: number) => tone(SHINGLE, i);
    const H = (i: number) => tone(HALL, i);
    const shingles = (r: number, k: number, left: number, right: number) => {
      const course = Math.floor(k / 3);
      const within = k % 3;
      for (let i = left; i <= right; i++) {
        const sx = (i + (course % 2) * 2) % 4;
        let n = within === 0 ? (sx === 0 ? 0 : sx === 2 ? 2 : 1) : within === 1 ? (sx === 0 ? 1 : 2) : sx === 0 ? 0 : 1;
        // The hips: the left one faces the light, the right one away from it.
        if (i - left < 9 && n > 0) n++;
        else if (right - i < 9 && n > 0) n--;
        let c = S(Math.max(0, Math.min(3, n)));
        if (i === left) c = S(3);
        else if (i === left + 1) c = H(2);
        else if (i === right) c = S(0);
        dot(g, i, r, c);
      }
    };
    // The lower tier, from the eaves up.
    for (let k = 0; k < 26; k++) shingles(63 - k, k, Math.floor(k / 2), 167 - Math.floor(k / 2));
    // The band between the tiers: upright boards, the upper eaves' shade along its top, small round windows.
    for (let r = 30; r < 38; r++)
      for (let i = 20; i < 148; i++) dot(g, i, r, r === 30 ? H(0) : r === 31 ? H(1) : i === 20 ? H(3) : i === 147 ? H(0) : (i - 20) % 4 === 0 ? H(1) : H(2));
    for (let wx = 30; wx < 140; wx += 16) {
      pbox(g, wx, 33, 3, 3, H(0));
      dot(g, wx - 1, 34, H(1));
      dot(g, wx + 1, 32, H(3));
    }
    // The upper tier.
    for (let k = 0; k < 26; k++) shingles(29 - k, k, 16 + Math.floor(k / 2), 151 - Math.floor(k / 2));
    // The ridge: a board in shade, and its crest of crosses.
    pbox(g, 28, 2, 112, 2, S(1));
    pbox(g, 28, 3, 112, 1, S(0));
    for (let cx = 34; cx < 136; cx += 8) {
      dot(g, cx, 0, S(2));
      dot(g, cx, 1, S(3));
      dot(g, cx - 1, 1, S(2));
      dot(g, cx + 1, 1, S(1));
    }
  });
}

/**
 * The stall before the hall, 48 x 32 (order 51): its awning (the ledge he stands on is its top) in red and cream stripes with a scalloped
 * edge, two posts lit down their left, stockfish hung from the awning's rail, a counter with a barrel and a basket on it.
 */
function marketStall(x: number, y: number) {
  prop("market stall", [CLOTH, CANVAS, HALL, SHINGLE], "", 48, 32, x, y, (g) => {
    const H = (i: number) => tone(HALL, i);
    for (let i = 0; i < 48; i++) {
      const red = Math.floor(i / 6) % 2 === 0;
      const s = red ? CLOTH : CANVAS;
      for (let r = 2; r < 10; r++) dot(g, i, r, tone(s, r === 2 ? 1 : i % 6 === 0 ? 1 : 2));
      if (i % 6 > 0 && i % 6 < 5) dot(g, i, 10, tone(s, i % 6 === 1 ? 1 : 2));
      dot(g, i, 1, H(1));
    }
    // The posts.
    for (const px of [0, 46]) {
      pbox(g, px, 1, 2, 31, H(2));
      pbox(g, px, 1, 1, 31, H(3));
    }
    // Stockfish hung by their tails from the rail, two by two, dried pale (order 55: in the shingle's grey-brown, two pixels wide,
    // they read as dark sticks against the hall's tarred wall): the tail's fork tied with string, the tail, the body widening and lit
    // down its left, its far side in shade, the head down, darker.
    const F = (i: number) => tone(CANVAS, i);
    // Clear of the barrel and the basket, which hid the left pair's heads.
    for (const fx of [19, 23, 31, 35]) {
      dot(g, fx, 11, tone(SHINGLE, 1));
      dot(g, fx - 1, 12, F(2)), dot(g, fx + 1, 12, F(2));
      dot(g, fx, 13, F(1));
      dot(g, fx, 14, F(2)), dot(g, fx + 1, 14, F(1));
      for (let r = 15; r < 18; r++) dot(g, fx - 1, r, F(2)), dot(g, fx, r, F(2)), dot(g, fx + 1, r, F(r < 16 ? 1 : 0));
      // The head, hung down: the gill's line, an eye, the mouth open at the bottom.
      dot(g, fx - 1, 18, F(1)), dot(g, fx, 18, tone(SHINGLE, 0)), dot(g, fx + 1, 18, F(0));
      dot(g, fx - 1, 19, F(1)), dot(g, fx + 1, 19, F(0));
    }
    // The counter: boards, the near one in shade under the goods; a barrel with its hoops, a basket.
    pbox(g, 3, 24, 42, 8, H(2));
    for (let i = 3; i < 45; i += 7) pbox(g, i, 24, 1, 8, H(1));
    pbox(g, 3, 24, 42, 1, H(1));
    pbox(g, 3, 31, 42, 1, H(0));
    pbox(g, 8, 17, 8, 7, H(2));
    pbox(g, 8, 17, 1, 7, H(3));
    pbox(g, 15, 17, 1, 7, H(1));
    pbox(g, 8, 18, 8, 1, H(0)), pbox(g, 8, 22, 8, 1, H(0));
    pbox(g, 28, 20, 10, 4, tone(SHINGLE, 2));
    for (let i = 28; i < 38; i += 2) dot(g, i, 21, tone(SHINGLE, 3));
    pbox(g, 28, 20, 10, 1, tone(SHINGLE, 1));
  });
}

/**
 * The lights on the water, after the night's tint: each torch by the harbour and the moon laid on the
 * water in broken streaks, moving a little (still, with reduced motion); the pool takes the street lamps'.
 */
function reflections(v: View) {
  // In the light's own look the moon, the torches and the dawn lie on the water themselves (`FALLS`).
  if (fallOf(GAMLEBYEN, v.sky.phase)) return;
  const dawn = dawnOf(v);
  // The water stills as the dawn comes.
  const tt = view.reduced ? 0 : v.t;
  const still = 1 - dawn;
  const streak = (x: number, y0: number, n: number, rgb: string, a = 0.5) => {
    for (let k = 0; k < n; k++) {
      const w = 6 - Math.min(4, k);
      light(Math.round(x - w / 2 + Math.sin(tt * 0.05 + k) * 2 * still), y0 + 3 + k * 4, w, 1, KEY, `rgba(${rgb}, ${((a - k * 0.07) * (a / 0.5)).toFixed(2)})`);
    }
  };
  const water = (QUAY + 1) * TILE;
  for (const c of QUAY_TORCHES) if (!isOut(c)) streak(c * TILE + 7, water, 6, "255, 190, 110");
  streak(117 * TILE, BANK * TILE, 4, "200, 220, 255");
  if (dawn < 1) for (let x = Math.max(213 * TILE, view.camX); x < view.camX + view.w; x += 37) light(x, water + 6 + ((x * 7) % 9), 3, 1, "soft", `rgba(170, 200, 255, ${(0.25 * still).toFixed(3)})`);
  if (dawn <= 0) return;
  // The dawn on the still water: the sky's colour along it, and the sun's path under the sun.
  const sun = view.camX + Math.round(view.w * 0.72);
  light(Math.max(213 * TILE, view.camX), water, view.w, 2, KEY, `rgba(${G.sunGlow}, ${(0.35 * dawn).toFixed(3)})`);
  for (let k = 0; k < 9; k++) {
    const w = 18 - k * 2;
    light(sun - w / 2, water + 3 + k * 3, w, 1, KEY, `rgba(${G.sunGlow}, ${((0.7 - k * 0.06) * dawn).toFixed(3)})`);
  }
  // And a little of its warmth on the street, over the night.
  light(view.camX, view.camY, view.w, water - view.camY, KEY, `rgba(255, 176, 128, ${(0.1 * dawn).toFixed(3)})`);
}

/**
 * The last longship, moored at the quay's end: its hull rising out of the water along the quay to the
 * raised deck at its prow, strakes of tarred planking following its sheer, round shields along its side,
 * and the stem rising from the prow and curling over into a carved dragon's head.
 */
function lastLongship(t: number) {
  const g = QUAY * TILE;
  const deck = (QUAY - 2) * TILE;
  const x0 = 261 * TILE;
  const x1 = COLS * TILE;
  if (!seen(x0, x1)) return;
  const bob = view.reduced ? 0 : Math.round(Math.sin(t * 0.03));
  const keel = g + TILE + 8;
  /** The top of its side at x: level with the quay amidships, sweeping up to the prow's deck. */
  const sheer = (x: number) => {
    const k = Math.max(0, Math.min(1, (x - 264 * TILE) / (4 * TILE)));
    return Math.round(g + 2 - (g + 2 - deck) * k * k * (3 - 2 * k));
  };
  // Its colours mixed once, and only the columns on the screen (order 90, #248: two mixes and seven rectangles a column, the whole hull).
  const [rim, seam] = [mix(G.hull, WHITE, 0.25), mix(G.hull, INK, 0.4)];
  for (let x = Math.max(x0, view.camX - 1), end = Math.min(x1, view.camX + view.w); x < end; x++) {
    const top = sheer(x) + bob;
    // The hull's run in from the stern end, rounded under the water.
    const bottom = keel - Math.round(Math.max(0, 1 - (x - x0) / 24) * 10);
    R(x, top, 1, bottom - top, G.hull);
    R(x, top, 1, 1, rim);
    for (let k = 1; k < 6; k++) {
      const y = top + Math.round(((bottom - top) * k) / 6);
      R(x, y, 1, 1, seam);
    }
  }
  // Its shields along the side, overlapping, red and cream, under the sheer.
  for (let x = x0 + 4; x < 268 * TILE; x += 9) {
    const y = sheer(x + 4) + bob + 2;
    const c = x % 18 < 9 ? G.sailStripe : G.sail;
    for (const [dy, w] of [[0, 4], [1, 6], [2, 8], [3, 8], [4, 8], [5, 8], [6, 6], [7, 4]]) R(x + (8 - w) / 2, y + dy, w, 1, dy < 2 ? mix(c, WHITE, 0.3) : c);
    R(x + 3, y + 3, 2, 2, PALETTE.ironDark);
  }
  // The prow's raised deck: its planks, the rail.
  R(268 * TILE, deck, 4 * TILE, 3, G.plank);
  R(268 * TILE, deck, 4 * TILE, 1, G.plankLight);
  dragonHead(COLS * TILE - 6, deck);
}

/**
 * Under the old town and the harbour on an upright screen (order 45): its stones and roots, darkening; order 46: the earth to dark wet
 * earth, the harbour's water to its deep with its depth strips.
 */
const IN_GROUND = inTheGround({ stone: PALETTE.rock, root: mix(PALETTE.woodDark, INK, 0.3), every: 64 });
/** Columns with the harbour over their ground: no old town's layer under them. */
const WET = Array.from(MAP[0], (_, c) => MAP.some((row) => row[c] === "~"));
const UNDER = {
  letters: "#~",
  from: 2,
  over: 110,
  dark: "#0d0f18",
  most: 0.85,
  deep: { "#": [mix(G.earth, INK, 0.38)], "~": DEEP_WATER },
  things(c: number, d: number, x: number, y: number) {
    IN_GROUND(c, d, x, y);
    // Order 58: the medieval town's own layer under the old town's ground, three tiles down: four columns one piece where their ground
    // lies level (one copy where four were), else a tile at a time.
    if (d !== 3 || WET[c]) return;
    const c0 = c - (c % 4);
    if (LEVEL4[c0]) {
      // Drawn from its first column, or from the first on the screen where its first is off it.
      const first = Math.max(0, Math.floor(view.camX / TILE));
      if (c === c0 || (c === first && first > c0)) drawProp(oldGroup(c0), c0 * TILE, y + 4, 4 * TILE);
    } else drawProp(oldLayer(oldKind(c), c % 3), x, y + 4, TILE);
  }
};
/** Which of the layer's tiles a column has: 1 the buried stones (four columns at a time), 2 a pile, 0 the layer. */
const oldKind = (c: number) => (hash(c >> 2, 7, 5, 61) < 0.3 ? 1 : hash(c, 11, 5, 61) < 0.12 ? 2 : 0);
/** The old town's ground's top row, a column (the run of `#` down to the map's foot); and the groups of four whose ground lies level and dry. */
const TOPS = Array.from(MAP[0], (_, c) => {
  let r = MAP.length - 1;
  if (MAP[r][c] !== "#") return -1;
  while (r > 0 && MAP[r - 1][c] === "#") r--;
  return r;
});
const LEVEL4 = TOPS.map((t, c) => c % 4 === 0 && t >= 0 && [1, 2, 3].every((i) => TOPS[c + i] === t && !WET[c + i]) && !WET[c]);
/** Four columns of the layer as one piece: the same pixels as their four tiles. */
function oldGroup(c0: number): GroundPiece {
  const kinds = [0, 1, 2, 3].map((i) => `${oldKind(c0 + i)}${(c0 + i) % 3}`).join("");
  return custom(`gb old group ${kinds}`, 4 * TILE, 22, (x, y) => oldLayerAt(oldKind(c0 + (x >> 4)), (c0 + (x >> 4)) % 3, x & 15, y));
}
/**
 * The medieval town under the old town (order 58), what Gamlebyen's ground truly holds: a layer darker than the earth over it, with
 * charcoal, bone and a sherd of pot in it and a line of sand under it; for four tiles now and then a course of old foundation stones,
 * fieldstones in two rows, dull and buried (the stones that rise are pale and stand in the lane); once in a while a wooden pile's stump.
 * `kind` 0 the layer, 1 the stones, 2 a pile; `k` which of three, so no two neighbours are alike. Kept.
 */
function oldLayer(kind: number, k: number): GroundPiece {
  return custom(`gb old layer ${kind} ${k}`, TILE, 22, (x, y) => oldLayerAt(kind, k, x, y));
}
function oldLayerAt(kind: number, k: number, x: number, y: number): string | null {
  const soil = mix(G.earth, INK, 0.22);
  if (y === 21) return mix(G.earth, G.mortar, 0.3);
  if (y === 0) return mix(soil, INK, 0.2);
  if (kind === 1 && y >= 5 && y <= 18) {
    // Two rows of fieldstones, the upper staggered half a stone: each rounded at its corners, lit on its top left, shaded under.
    const row = y < 12 ? 0 : 1;
    const top = row ? 12 : 5;
    const sx = (x + k * 16 + (row ? 4 : 0)) % 8;
    const sy = y - top;
    const corner = (sx === 0 || sx === 6) && (sy === 0 || sy === 6);
    if (sx === 7 || sy === 7 || corner) return mix(G.mortar, soil, 0.6);
    if (sy === 0 || sx === 0) return mix(G.stone, soil, 0.2);
    if (sy >= 5 || sx === 6) return mix(G.stoneDark, soil, 0.35);
    return mix(G.stoneDark, soil, 0.12);
  }
  // A pile's stump: the old timber driven down, lit on its left, its top rotted ragged.
  if (kind === 2 && x >= 6 && x <= 9 && y >= 2 + (x % 2)) return x === 6 ? mix(G.timberLight, soil, 0.35) : mix(G.timberDark, soil, 0.2);
  const h = hash(k * 17 + x, y, 9, 62);
  if (h < 0.03) return mix(INK, soil, 0.3);
  if (h < 0.045) return mix(G.mortar, soil, 0.35);
  if (h < 0.055 && x < 15) return mix(G.cloth, soil, 0.55);
  return soil;
}
/** The last longship's mooring (order 46): a chain from under its bow down into the harbour's dark, its links lit on their left. */
const chain = () => custom("gb mooring", 22, 170, (x, y) => {
  const cx = Math.round(17 - y * 0.08 + Math.sin(y * 0.045) * 1.5);
  const link = Math.floor(y / 3) % 2;
  const iron = mix(PALETTE.ironDark, PALETTE.waterDeep, 0.25);
  const lit = mix(PALETTE.iron, PALETTE.waterDeep, 0.15);
  if (link === 0) return x === cx - 1 ? lit : x === cx || x === cx + 1 ? iron : null;
  return x === cx && y % 3 !== 1 ? lit : null;
});
/** On an upright screen only, where the longship's foot is in view: the chain under its stem, drawn before the water's dark goes over it. */
function mooring() {
  const x = 269 * TILE;
  if (seen(x - 4, x + 26)) drawProp(chain(), x, QUAY * TILE + TILE + 9, 22);
}

/**
 * The carved dragon on the last longship's stem: the stem rising from the prow and curling over, a long
 * head on it looking back along the quay with its jaws open, carved scales picked out in red and gold, an
 * eye, horns, a mane of curls down its neck.
 */
function dragonHead(x: number, deck: number) {
  const wood = G.dragon;
  const dark = mix(G.dragon, INK, 0.45);
  const lit = mix(G.dragon, WHITE, 0.3);
  const gold = PALETTE.runeGlow;
  // The stem: up from the prow, curving back over the deck.
  for (let k = 0; k < 40; k++) {
    const f = k / 40;
    const cx = x - Math.round(Math.sin(f * Math.PI * 0.6) * 8);
    const w = 6 - Math.round(f * 2);
    R(cx - w, deck - k, w, 1, k % 4 === 0 ? dark : wood);
    R(cx - w, deck - k, 1, 1, lit);
    if (k % 6 === 3) R(cx - w + 2, deck - k, 2, 1, G.sailStripe);
  }
  // The mane: carved curls down the back of its neck.
  for (let k = 0; k < 5; k++) {
    const y = deck - 14 - k * 5;
    const cx = x - Math.round(Math.sin(((14 + k * 5) / 40) * Math.PI * 0.6) * 8);
    R(cx, y, 3, 3, G.sailStripe);
    R(cx + 1, y + 1, 1, 1, gold);
  }
  // The head, looking back along the quay: skull, horns, a long snout with flared nostrils, open jaws, teeth.
  const hx = x - 14;
  const hy = deck - 50;
  R(hx, hy, 12, 9, wood);
  R(hx, hy, 12, 1, lit);
  R(hx + 9, hy - 5, 2, 5, wood);
  R(hx + 6, hy - 7, 2, 7, wood);
  R(hx + 6, hy - 8, 2, 1, gold);
  R(hx - 11, hy + 2, 12, 5, wood);
  R(hx - 11, hy + 2, 12, 1, lit);
  R(hx - 13, hy + 1, 3, 4, wood);
  R(hx - 13, hy + 1, 1, 1, dark);
  // The lower jaw, dropped open, its tongue curling out.
  R(hx - 9, hy + 10, 14, 3, wood);
  R(hx - 9, hy + 7, 14, 3, mix(G.cloth, INK, 0.4));
  for (let k = 0; k < 4; k++) {
    R(hx - 9 + k * 3, hy + 7, 1, 2, G.tooth);
    R(hx - 8 + k * 3, hy + 9, 1, 1, G.tooth);
  }
  R(hx - 14, hy + 11, 5, 1, G.sailStripe);
  R(hx - 15, hy + 10, 1, 1, G.sailStripe);
  // The carved eye, red-rimmed with a gold pupil, and carved scales along its jaw.
  R(hx + 1, hy + 2, 4, 3, G.sailStripe);
  R(hx + 2, hy + 3, 2, 1, gold);
  for (let k = 0; k < 3; k++) R(hx - 6 + k * 4, hy + 4, 2, 1, dark);
}

/** A longship in the basin: hull, shields, a furled sail on its yard; its deck the carrier. */
function longship(x: number, y: number, w: number) {
  // Order 51: the two at the harbour drawn as the last one is, a piece kept and copied (they were a bar of a hull, squares for shields,
  // a mast and a yard of one line each, and their stems two-pixel strokes).
  if (!seen(x - 9, x + w + 9)) return;
  prop("longship", [KEEL, CANVAS, CLOTH], String(w), w + 18, 52, x - 9, y - 36, (g) => {
    const K = (i: number) => tone(KEEL, i);
    const W = w + 18;
    const deck = 36;
    // The hull, clinker-built: strakes two rows each, every one's lower edge in the lap's shade, lit along its top; the sheer rising to
    // the stems, the keel's line curving up under them.
    for (let r = deck; r < 52; r++)
      for (let i = 0; i < W; i++) {
        const m = Math.min(i, W - 1 - i);
        const rise = m < 14 ? Math.round(((14 - m) * (14 - m)) / 18) : 0;
        const keel = 49 - (m < 22 ? Math.round(((22 - m) * (22 - m)) / 40) : 0);
        if (r < deck - rise || r > keel) continue;
        const k = (r - deck + 40) % 2;
        dot(g, i, r, r === keel ? K(0) : k === 1 ? K(1) : i < W / 2 ? K(3) : K(2));
      }
    for (let r = deck - 14; r < deck; r++)
      for (let i = 0; i < W; i++) {
        const m = Math.min(i, W - 1 - i);
        const rise = m < 14 ? Math.round(((14 - m) * (14 - m)) / 18) : 0;
        if (r >= deck - rise && m < 14) dot(g, i, r, r === deck - rise ? K(3) : (r - deck + 40) % 2 ? K(1) : i < W / 2 ? K(3) : K(2));
      }
    // The stems: the stern curls back into a spiral, the prow rises into a dragon's head with its jaws open.
    for (const [cx, d] of [[2, -1], [W - 3, 1]] as const) {
      for (let k = 0; k < 9; k++) dot(g, cx + d * (k > 5 ? 1 : 0), deck - 14 - k, K(k % 3 === 0 ? 3 : 2)), dot(g, cx - d, deck - 14 - k, K(1));
    }
    // The stern's spiral, on the left.
    for (const [i, r] of [[1, 12], [0, 12], [0, 13], [1, 14], [2, 13], [2, 12]] as const) dot(g, i, r, K(3));
    dot(g, 1, 13, K(0));
    // The prow's dragon, on the right: a head, an eye, open jaws, a crest.
    for (let i = 0; i < 6; i++) dot(g, W - 6 + i, 12, K(3)), dot(g, W - 6 + i, 13, K(2));
    dot(g, W - 3, 12, K(0));
    dot(g, W - 1, 14, K(2)), dot(g, W - 2, 15, K(1));
    dot(g, W - 6, 11, K(3)), dot(g, W - 7, 10, K(2));
    // The shields along the gunwale, red and cream, round, a boss in each, lit at their top left.
    for (let k = 0, sx = 12; sx + 5 < W - 12; k++, sx += 8) {
      const sh = k % 2 ? CLOTH : CANVAS;
      for (const [i, r] of [[1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [0, 2], [1, 2], [3, 2], [4, 2], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [1, 4], [2, 4], [3, 4]] as const)
        dot(g, sx + i, deck + 3 + r, tone(sh, r === 0 || i === 0 ? 2 : r === 4 || i === 4 ? 0 : 1));
      dot(g, sx + 2, deck + 5, K(0));
    }
    // The mast, lit down its left; the yard with the sail furled on it in its stripes; the stays down to the stems.
    const mx = Math.floor(W / 2);
    for (let r = 0; r < deck; r++) dot(g, mx, r, K(3)), dot(g, mx + 1, r, K(1));
    for (let i = 10; i < W - 10; i++) {
      const sh = Math.floor((i - 10) / 6) % 2 ? CLOTH : CANVAS;
      dot(g, i, 3, tone(sh, 2));
      dot(g, i, 4, tone(sh, 1));
      dot(g, i, 5, tone(sh, 0));
    }
    for (let k = 0; k < 18; k++) {
      dot(g, mx - 2 - k * 2, 6 + Math.round((k * (deck - 20)) / 18), K(0));
      dot(g, mx + 3 + k * 2, 6 + Math.round((k * (deck - 20)) / 18), K(0));
    }
  });
}
/** The longships' tarred timber, greyed by the weather on its lit side. */
const KEEL: Stuff = { name: "tarred oak", ramp: [mix(G.hull, INK, 0.4), G.hull, mix(G.hull, G.stoneLight, 0.25), mix(G.hull, G.stoneLight, 0.45)] };

/** A rising stone: from the ground up as it comes (dust at its foot), and set, paler than the old stone. */
function stoneTile(c: number, r: number, x: number, y: number, wall: boolean) {
  const k = risenBy(c, r);
  if (k <= 0) return;
  const h = wall ? TILE : 6;
  const shown = Math.round(h * k);
  const top = y + (wall ? TILE : h) - shown;
  R(x, top, TILE, shown, G.risen);
  R(x, top, TILE, 1, G.risenLight);
  // After dark, the new stone keeps a little light of its own along its top, so it reads as ground.
  light(x, top, TILE, 1, KEY, "rgba(236, 230, 214, 0.55)");
  if (k < 1 && !view.reduced) light(x, top - 1, TILE, 1, "soft", "rgba(236, 230, 214, 0.3)");
  if (wall) for (let yy = top + 5; yy < y + TILE; yy += 6) R(x, yy, TILE, 1, G.mortar);
  else {
    R(x, top + shown - 1, TILE, 1, mix(G.risen, INK, 0.3));
    // A stepping stone stands on its own pillar down into the water.
    if (k >= 1) R(x + 2, y + 6, TILE - 4, TILE - 6, mix(G.risen, G.stone, 0.5));
  }
  R(x + (c % 2) * 8, top, 1, shown, mix(G.risen, INK, 0.25));
  if (k < 1 && !view.reduced) for (let i = 0; i < 3; i++) R(x + 2 + i * 5, top + shown - 1 - ((shownT + i * 3) % 4), 1, 1, G.risenLight);
}

/** Each wall that closes behind him: its column, and the ground at its foot (the bottom of its lowest stone). */
const CLOSING = CLOSERS.map((c) => ({ c, foot: (Math.max(...STONES.filter((st) => st.behind && st.c === c).map((st) => st.r)) + 1) * TILE, stones: STONES.flatMap((st, i) => (st.behind && st.c === c ? [i] : [])) }));

/**
 * A wall about to close behind him: from the moment he is past it until it starts to rise (three tiles on),
 * the ground where it will stand trembles, cracks with its stones' tops showing through, and throws up dust
 * (order 20; larger since order 40). Drawing only, in the time that is there; with reduced motion a still crack and the stones' tops.
 */
function closing(v: View) {
  const s = v.grounds as Ruins | null;
  if (!s) return;
  for (const w of CLOSING) {
    if (v.him.x <= w.c * TILE + TILE / 2 || w.stones.some((i) => s.at[i] !== null || s.up[i])) continue;
    const x = w.c * TILE + shiver(v.t);
    // Order 40: the tops of its two stones showing through, two rows each, pale as a risen stone is (they were a pixel high and
    // a few wide, the smallest tell in the game), a joint between them and the crack across the tile; the dust thrown higher.
    const crack = mix(G.stoneDark, INK, 0.4);
    R(x, w.foot - 1, TILE, 1, crack);
    for (const sx of [1, 9]) {
      R(x + sx, w.foot - 3, 6, 1, G.risenLight);
      R(x + sx, w.foot - 2, 6, 1, G.risen);
      R(x + sx + 5, w.foot - 2, 1, 1, G.stoneDark);
    }
    R(x + 7, w.foot - 3, 2, 2, crack);
    if (!view.reduced) for (let k = 0; k < 6; k++) R(x + 1 + k * 3, w.foot - 4 - ((v.t + k * 5) % 9), 1, 1, G.risenLight);
  }
}

/**
 * The stone that sinks, about to go (order 41, as order 40 mended a lily pad about to sink): the water stirring round its pillar's
 * foot, a glint each side and a broken line of them on the surface, for the whole of its last half second, still. Its tremble alone
 * was its tell, and with reduced motion only the paint's dashes joined.
 */
function sinking(v: View) {
  const s = v.grounds as Ruins | null;
  if (!s) return;
  STONES.forEach((st, i) => {
    const on = s.on[i];
    if (!st.sinks || !s.up[i] || on === null || v.t - on <= SINK.firm / 2) return;
    const x = st.c * TILE;
    const y = (st.r + 1) * TILE;
    const foam = mix(PALETTE.water, PALETTE.foam, 0.7);
    R(x, y, 2, 1, foam);
    R(x + TILE - 2, y, 2, 1, foam);
    for (let k = -3; k < TILE + 3; k += 4) R(x + k, y + 2, 2, 1, mix(PALETTE.water, PALETTE.foam, 0.5));
  });
}

/** Old stone (order 26, from the textured set): rubble in courses, mortar, a block split here and there, moss in the shadowed joints and on top where it is open to the sky. */
const OLD_STONE: Grain = { name: "gb-stone", kind: "blocks", ramp: [G.stoneDark, mix(G.stone, G.stoneDark, 0.5), G.stone, G.stoneLight], h: 8, w: 16, off: 6, split: 0.45, kerb: [G.stoneLight, G.stoneLight], accent: { moss: G.moss, tuft: G.moss } };
function oldStone(c: number, r: number, x: number, y: number, map: TileMap) {
  textured(OLD_STONE, c, r, x, y, map, null);
}

/** The quay's planks on their piles over the dark water (order 26: planks with grain and nails). */
// Order 28: the joints between its boards quietened toward the plank (7.1 of lightness between neighbours against a band of 6.4).
const QUAY_PLANKS: Grain = { name: "gb-planks", kind: "planks", ramp: [mix(G.plankDark, G.plank, 0.35), G.plank, G.plankLight, mix(G.plankLight, WHITE, 0.2)], h: 5, rows: 5 };
function quayPlank(c: number, r: number, x: number, y: number, map: TileMap) {
  textured(QUAY_PLANKS, c, r, x, y, map, null, (!map.isSolid(c, r - 1) ? EDGE.TOP : 0) | (map.tileAt(c - 1, r) !== "J" ? EDGE.LEFT : 0) | (map.tileAt(c + 1, r) !== "J" ? EDGE.RIGHT : 0));
  if (c % 3 === 0) R(x + 6, y + 6, 4, TILE - 6, G.plankDark);
}

/** The water under the quay's deck, below its top: where the ring of foam shows, and the tail's tip breaks it. */
const WATERLINE = TILE + 6;
/** The moonlit rim on the serpent after dark, as an enemy's (ADR 0023), and the torches' warm light on it. */
const RIM = "rgba(214, 228, 255, 0.7)";
const BELLY = "rgba(220, 230, 180, 0.4)";

/** How near the nearest burning torch on the quay is (0: none within five tiles, 1: right beside it), and which side. */
function torchlit(x: number): { k: number; side: 1 | -1 } {
  let best = { k: 0, side: 1 as 1 | -1 };
  for (const c of QUAY_TORCHES) {
    if (isOut(c)) continue;
    const d = c * TILE + 7 - x;
    const k = Math.max(0, 1 - Math.abs(d) / (5 * TILE));
    if (k > best.k) best = { k, side: d < 0 ? -1 : 1 };
  }
  return best;
}

// The serpent's pixels (order 25; way 3, ADR 0045): five tones of scale from a moonlit ridge to the shadow, its belly's
// plates in three, its crest's spines in three, an eye with its slit; shaded pixel by pixel, lit from above and from the
// side its back is on. Every tell is where it was: the ring of foam and the swelling throat in the "now" violet, the fin
// breaking the water before its tail, the stars over its dazed head.
const SCALE: Record<string, string> = {
  R: mix(G.serpentLight, WHITE, 0.3),
  L: G.serpentLight,
  M: mix(G.serpent, G.serpentLight, 0.45),
  B: G.serpent,
  S: G.serpentDark,
  D: mix(G.serpentDark, INK, 0.4),
  P: mix(G.serpentBelly, WHITE, 0.3),
  Q: G.serpentBelly,
  q: G.serpentBellyDark,
  C: G.crestLight,
  c: G.crest,
  k: mix(G.crest, INK, 0.3),
  Y: G.eye,
  y: mix(G.eye, G.crest, 0.45),
  n: INK,
  T: G.tooth,
  m: mix(G.cloth, INK, 0.45),
  t: mix(G.cloth, WHITE, 0.2),
  // Its glam (order 27): a neon crest in the level's two neons, shades (their lens the near-black, their glint the eye's).
  Z: ENEMY.hotPink,
  z: ENEMY.blue,
  K: ENEMY.line,
  E: ENEMY.eye
};

/** Kelp off the fjord's floor (order 48): its brown-olive and a lit frond. */
const KELP = ["#3e3a1c", "#7a7438"];

/** A row's runs: `tone(b)` for b from 0 to w - 1, joined where they agree, drawn from x0 left to right or mirrored. */
function runs(x0: number, y: number, w: number, dir: 1 | -1, tone: (b: number) => string) {
  let start = 0;
  let c = tone(0);
  for (let b = 1; b <= w; b++) {
    const k = b < w ? tone(b) : "";
    if (k === c) continue;
    const n = b - start;
    R(dir > 0 ? x0 + start : x0 + w - start - n, y, n, 1, SCALE[c]);
    start = b;
    c = k;
  }
}

/**
 * The tone of a scale at `b` across a body from its back (0) and `n` along it: the back's edge in shadow, a moonlit
 * ridge two pixels wide, then scales four wide and three long (each lit at its crown, shaded at its edges, its lower
 * rim in shadow; every other row of them two pixels on), a tone darker toward the belly.
 */
const SCALE_ROWS = ["SMLM", "SBMB", "BSSS"];
const DEEPER: Record<string, string> = { L: "M", M: "B", B: "S", S: "D" };
function scaleTone(b: number, w: number, n: number): string {
  if (b === 0) return "S";
  if (b <= 2) return (n + b) % 3 === 0 ? "M" : b === 1 ? "R" : "L";
  const ch = SCALE_ROWS[n % 3][(b + (Math.floor(n / 3) % 2 ? 2 : 0)) % 4];
  return (b - 3) / Math.max(1, w - 7) > 0.55 ? DEEPER[ch] : ch;
}

/**
 * One row of its body, `w` wide round cx, its belly on the side `dir`: a dark edge along its back, a moonlit ridge,
 * scales in rows, and the pale plates of its belly (lit, then shaded, a line between plates). `n` is the row's number
 * along the body.
 */
function bodyRow(cx: number, y: number, w: number, dir: 1 | -1, n: number) {
  const x0 = cx - Math.floor(w / 2);
  runs(x0, y, w, dir, (b) => (b >= w - 4 ? (b === w - 1 || n % 3 === 0 ? "q" : b === w - 4 ? "Q" : "P") : scaleTone(b, w, n)));
  // After the night's tint: a little of its own colour back, a moonlit back, its pale belly.
  light(x0 + 1, y, w - 2, 1, KEY, "rgba(96, 160, 128, 0.16)");
  if (n % 2 === 0) light(dir > 0 ? x0 : x0 + w - 1, y, 1, 2, KEY, RIM);
  if (n % 3 === 1) light(dir > 0 ? x0 + w - 4 : x0, y, 3, 1, KEY, BELLY);
}

/** A spine of its crest from (x, y), `h` long, leaning back from the way it faces: lit on its leading edge, its tip pale. */
function spine(x: number, y: number, h: number, dir: 1 | -1) {
  for (let i = 0; i < h; i++) {
    const sx = x - dir * Math.round(i * 0.5);
    if (i === h - 1) R(sx, y - i, 1, 1, SCALE.C);
    else {
      R(sx, y - i, 2, 1, SCALE.c);
      R(dir > 0 ? sx + 1 : sx, y - i, 1, 1, i % 2 ? SCALE.k : SCALE.C);
    }
  }
}

/** Its head's frames, made once: the jaw shut or dropped open (1 to 4), the eye open or shut (dazed), the spines up or flat. */
const HEADS = new Map<string, Frame>();
/** Its head as a map 40 wide and 26 tall, facing right: column 24 is the head's x, row 10 its skull's top. */
function headFrame(open: number, dazed: boolean, glammed = true, flash = false): Frame {
  const key = `${open} ${dazed} ${glammed} ${flash}`;
  const had = HEADS.get(key);
  if (had) return had;
  const g = Array.from({ length: 26 }, () => Array<string>(40).fill("."));
  const put = (dx: number, dy: number, ch: string) => {
    const r = dy + 10;
    const c = dx + 24;
    if (r >= 0 && r < 26 && c >= 0 && c < 40) g[r][c] = ch;
  };
  // The fan of spines behind the skull (flat back along it when dazed).
  if (dazed) for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) put(-14 - k * 3 + i, 2 + (k % 2), i === 0 ? "C" : i === 3 ? "k" : "c");
  else
    for (const [dx, h] of [[-10, 7], [-7, 10], [-4, 8], [-1, 5]] as const)
      for (let i = 0; i < h; i++) {
        const sx = dx - Math.round(i * 0.5);
        if (i === h - 1) put(sx, 1 - i, glammed ? "z" : "C");
        else {
          put(sx, 1 - i, glammed ? "Z" : "c");
          put(sx + 1, 1 - i, i % 2 ? "k" : glammed ? "z" : "C");
        }
      }
  // Skull and cheek: its ridge lit, the back of its skull in shadow, scales, a lit cheek over the jaw.
  for (let dy = 0; dy < 8; dy++)
    for (let dx = -12; dx <= 1; dx++) {
      if (dy === 0 && (dx < -10 || dx > 0)) continue;
      let ch = dy === 0 ? "R" : dy === 1 ? "L" : dy === 2 ? (dx < -5 ? "M" : "B") : "B";
      if (dx === -12) ch = dy < 2 ? "." : "S";
      else if (dx === -11 && dy > 1) ch = "M";
      else if (dy >= 5 && dx >= -8 && dx <= -3) ch = dy === 5 ? "L" : "M";
      else if (ch === "B" && (dx * 3 + dy * 5 + 70) % 7 === 0) ch = "S";
      else if (dy === 7 && ch === "B") ch = "S";
      if (ch !== ".") put(dx, dy, ch);
    }
  // Brow, and the eye under it (shut: a dark curve).
  for (let dx = -2; dx <= 3; dx++) for (let dy = 1; dy <= 2; dy++) put(dx, dy, dy === 1 && dx < 1 ? "B" : "S");
  if (dazed) {
    for (let dx = -1; dx <= 2; dx++) put(dx, 4, "n");
    put(-2, 3, "n");
  } else for (let dx = -1; dx <= 2; dx++) for (let dy = 3; dy <= 5; dy++) put(dx, dy, dx === 0 ? "n" : dx === 2 || dy === 5 ? "y" : "Y");
  // Under the glamour, awake, it wears shades: a dark lens over its eye, a glint at its front, the arm back along its skull.
  if (glammed && !dazed) {
    for (let dx = -2; dx <= 3; dx++) for (let dy = 3; dy <= 4; dy++) put(dx, dy, dx === 2 && dy === 3 ? "E" : "K");
    for (let dx = -6; dx <= -3; dx++) put(dx, 3, "Z");
  }
  // The snout, tapering to its tip, lit along its top; a nostril.
  for (let dx = 2; dx <= 13; dx++) {
    const top = dx > 10 ? 4 : 3;
    for (let dy = top; dy <= 7; dy++) put(dx, dy, dy === top ? "L" : dy === 4 ? "M" : dy === 7 ? "S" : (dx * 5 + dy * 3) % 9 === 0 ? "S" : "B");
  }
  for (let dy = 5; dy <= 7; dy++) put(14, dy, "D");
  put(12, 4, "n");
  // The jaw: shut under the snout, or dropped open with the teeth and the pale inside showing.
  const jy = 8 + open;
  for (let dx = -9; dx <= 12; dx++) {
    put(dx, jy, dx < 2 ? "P" : "Q");
    put(dx, jy + 1, "Q");
    put(dx, jy + 2, "q");
  }
  put(13, jy, "Q");
  put(13, jy + 1, "q");
  if (open > 0) {
    for (let dx = -2; dx <= 12; dx++) for (let dy = 8; dy < 8 + open; dy++) put(dx, dy, "m");
    for (let k = 0; k < 4; k++) {
      put(1 + k * 3, 8, "T");
      if (open > 1) put(1 + k * 3, 9, "T");
      put(2 + k * 3, jy - 1, "T");
    }
  } else for (let k = 0; k < 3; k++) put(4 + k * 3, 8, "T");
  if (dazed) for (let dx = 13; dx <= 15; dx++) put(dx, jy + 1, "t");
  const f = frame(`serpent's head${dazed ? ", dazed" : ""}${open ? `, jaw open ${open}` : ""}${glammed ? "" : ", itself"}${flash ? ", flashing" : ""}`, flash ? SCALE_FLASH : SCALE, [g.map((r) => r.join(""))]);
  HEADS.set(key, f);
  return f;
}

/**
 * Its head, `dir` the way it faces, (x, y) the top of its skull's middle: a long skull with a fan of spines behind it, a
 * brow, a yellow eye with a slit, a long snout with a nostril, a jaw that drops open to spit with its teeth and the pale
 * inside showing; after the night's tint, eye-shine and a moonlit rim. Shut-eyed and slack-jawed (`dazed`), the same head
 * lies on the quay.
 */
function serpentHead(x: number, y: number, dir: 1 | -1, open: number, dazed = false, glammed = true, flash = false) {
  paint(headFrame(open, dazed, glammed, flash), dir > 0 ? x - 24 : x - 16, y - 10, dir, 40);
  const lt = (dx: number, dy: number, w: number, h: number, c: string) => light(dir > 0 ? x + dx : x - dx - w, y + dy, w, h, KEY, c);
  if (!dazed) lt(-1, 3, 4, 3, G.eye);
  // Its rim in the dark: along the skull and the snout.
  lt(-10, -1, 11, 1, RIM);
  lt(1, 2, 13, 1, RIM);
}

/**
 * Its neck from the water up to its head at (x + lean, top): broad at the waterline, narrower under the
 * head, in an S as a serpent holds itself, scaled, its pale belly on the side it faces, a crest of spines
 * down its back; lit by the moon along its back and by a torch on the side it stands.
 */
function serpentNeck(x: number, top: number, base: number, dir: 1 | -1, lean: number, sway: number) {
  const lit = torchlit(x);
  const n = base - top;
  for (let y = top; y < base; y++) {
    const f = (y - top) / n;
    const w = Math.round(12 + 8 * f);
    const cx = x + Math.round(lean * (1 - f) ** 1.5 + 6 * Math.sin(f * Math.PI * 1.5 + 0.3) * (1 - 0.5 * f) + sway * (1 - f));
    bodyRow(cx, y, w, dir, y - top);
    // The fjord's own (order 48; ADR 0058): barnacles crusted on its back's scales now and then, kelp hanging off it under its jaw.
    const k = y - top;
    const x0 = cx - Math.floor(w / 2);
    if (f > 0.2 && f < 0.85 && k % 9 === 4) {
      // Two shells, pale and round, each with its dark mouth.
      const bx = dir > 0 ? x0 + 3 + ((k >> 3) % 2) * 2 : x0 + w - 7 - ((k >> 3) % 2) * 2;
      for (const [sx, sy] of [[0, 0], [3, 1]] as const) {
        R(bx + sx, y + sy, 2, 1, SCALE.P);
        R(bx + sx, y + sy + 1, 1, 1, SCALE.Q);
        R(bx + sx + 1, y + sy + 1, 1, 1, SCALE.D);
      }
    }
    if (k >= 2 && k < 20) {
      // Two strands of kelp off its chin, swaying a pixel as they hang, a lit frond now and then.
      const belly = dir > 0 ? x0 + w : x0 - 2;
      const sway = (k >> 2) % 2;
      R(belly + dir * sway, y, 1, 1, k % 4 === 1 ? KELP[1] : KELP[0]);
      if (k < 14) R(belly + dir * (1 + sway), y, 1, 1, KELP[0]);
    }
    if ((y - top) % 6 === 3 && f > 0.06 && f < 0.85) spine(dir > 0 ? cx - Math.floor(w / 2) - 1 : cx + Math.ceil(w / 2), y, 4, dir);
    if (lit.k > 0.05 && y % 2 === 0) light(lit.side > 0 ? cx + Math.ceil(w / 2) - 1 : cx - Math.floor(w / 2), y, 1, 2, "soft", `rgba(255, 190, 120, ${(0.6 * lit.k).toFixed(2)})`);
  }
}

/** Water off its body as it comes up: drops falling from its jaw and down its neck, and the splash at the waterline. */
function streaming(x: number, top: number, base: number, age: number, n: number) {
  if (view.reduced) return;
  for (let k = 0; k < n; k++) {
    const fall = (age * 3 + k * 17) % (base - top + 10);
    R(x - 8 + ((k * 7) % 17), top + 6 + fall, 1, 2, G.foam);
  }
  for (let k = 0; k < 5; k++) R(x - 12 + k * 6, base - 3 - ((age + k * 2) % 4), 2, 2, G.foam);
}

/** A hump of its coils, 23 wide, `h` high out of the water and a pixel under it: lit on its crown, scaled, three spines. */
function coilFrame(h: number): Frame {
  const g = Array.from({ length: h + 4 }, () => Array<string>(23).fill("."));
  const base = h + 2;
  for (let i = -11; i <= 11; i++) {
    const top = base - Math.round(h * Math.sqrt(1 - (i / 12) ** 2));
    for (let y = top; y <= base + 1; y++) {
      const k = y - top;
      g[y][i + 11] = k === 0 ? (i < 3 ? "R" : "L") : k === 1 ? (i < 0 ? "L" : "M") : y >= base ? "S" : scaleTone(k + 1, 9, i + 11);
    }
  }
  for (const i of [-2, 0, 2]) {
    g[base - h - 2][i + 11] = "C";
    g[base - h - 1][i + 11] = "c";
  }
  return frame(`serpent's coil, ${h} high`, SCALE, [g.map((r) => r.join(""))]);
}
const COILS = [coilFrame(5), coilFrame(6)];

/** Its coils between rises: humps of its back arching out of the water under the quay, moving on to where it will come up. */
function coils(s: Serpent, v: View, more?: (x: number, water: number, h: number) => void) {
  const floor = s.def.floor;
  const water = floor + TILE;
  const go = view.reduced ? 0 : v.t * 0.35;
  for (let k = 0; k < 2; k++) {
    const x = Math.round(neckX(s) - (k + 1) * 34 * (s.dir || 1) + Math.sin(go * 0.05 + k) * 6);
    const h = 5 + k;
    stampFrame(COILS[k], x - 11, water - h - 2);
    for (let i = -11; i <= 11; i += 2) light(x + i, water - Math.round(h * Math.sqrt(1 - (i / 12) ** 2)) - 1, 1, 1, KEY, RIM);
    R(x - 14, water, 4, 1, G.foam);
    R(x + 11, water, 4, 1, G.foam);
    more?.(x, water, h);
  }
}

/** Its tail's fin: a fan, ribbed, broad at the top, leaning back from the way it sweeps, lit along its leading edge; `h` tall from (x, y). */
function fin(x: number, y: number, h: number, d: 1 | -1) {
  for (let i = 0; i < h; i++) {
    const w = 2 + Math.round(i * 0.7);
    const x0 = x - d * Math.round(i * 0.45) - (d > 0 ? w : 0);
    R(x0, y - i, w, 1, SCALE.c);
    for (let k = 1; k < w; k += 2) R(x0 + k, y - i, 1, 1, SCALE.k);
    R(d > 0 ? x0 + w - 1 : x0, y - i, 1, 1, SCALE.C);
  }
  const tw = 2 + Math.round((h - 1) * 0.7);
  R(x - d * Math.round((h - 1) * 0.45) - (d > 0 ? tw : 0), y - h, tw, 1, SCALE.C);
  light(x - d * Math.round((h - 1) * 0.45) - (d > 0 ? tw : 0), y - h - 1, tw, 1, KEY, RIM);
}

/**
 * Its tail's body behind the fin, sweeping right: thirty columns low over the planks and down into the water behind,
 * its back lit, scaled, its belly pale; and the fin's root. Column 36 is the fin's x, row 8 the quay's top.
 */
const TAIL_BODY = (() => {
  const g = Array.from({ length: 29 }, () => Array<string>(40).fill("."));
  for (let i = 0; i < 30; i++) {
    const top = -7 + Math.round(Math.max(0, i - 10) ** 2 / 14);
    for (let y = top; y < Math.min(TILE + 4, top + 8); y++) {
      const k = y - top;
      g[y + 8][36 - 4 - i] = k <= 1 ? "RL"[k] : k >= 6 ? "Qq"[k - 6] : scaleTone(k + 1, 10, i);
    }
  }
  for (let y = -7; y < 0; y++) for (let dx = -3; dx <= 3; dx++) g[y + 8][36 + dx] = y === -7 ? "R" : y === -1 ? "S" : dx === 3 ? "S" : dx === -3 ? "L" : (dx + y) % 3 === 0 ? "M" : "B";
  return frame("serpent's tail", SCALE, [g.map((r) => r.join(""))]);
})();

/** Its tail along the quay: a hump of its body out of the water over the planks, the fin leading, spray. */
function tailArt(s: Serpent, v: View) {
  const t = s.tail!;
  const floor = s.def.floor;
  const water = floor + TILE;
  const tb = tailBox(s, v.t);
  const d = t.dir;
  if (!tb) {
    // The warning: its fin breaks the water at the quay, growing for a second, with spray round it.
    const k = Math.min(1, (v.t - t.at) / SERPENT_STEPS.tailWarn);
    const x = Math.round(t.x);
    fin(x, water + 2, Math.round(4 + 12 * k), d);
    R(x - 12, water, 24, 2, G.foam);
    if (!view.reduced) for (let i = 0; i < 8; i++) R(x - 14 + i * 4, water - 2 - ((v.t + i * 5) % 7), 2, 2, G.foam);
    else for (let i = 0; i < 4; i++) R(x - 12 + i * 8, water - 4, 2, 2, G.foam);
    return;
  }
  const x = Math.round(tb.x + tb.w / 2);
  paint(TAIL_BODY, d > 0 ? x - 36 : x - 3, floor - 8, d, 40);
  for (let i = 0; i < 30; i += 2) light(x - d * (4 + i), floor - 8 + Math.round(Math.max(0, i - 10) ** 2 / 14), 1, 1, KEY, RIM);
  for (let i = 2; i < 30; i += 5) {
    const top = floor - 7 + Math.round(Math.max(0, i - 10) ** 2 / 14);
    if (top < water - 4) spine(x - d * (4 + i), top, 3, d);
  }
  fin(x + d * 3, floor - 4, 14, d);
  if (!view.reduced) for (let k = 0; k < 6; k++) R(x + d * 6 - d * k * 5, floor - 3 - ((v.t + k * 2) % 6), 2, 2, G.foam);
}

/**
 * Its head on the quay, its jaw on the planks, the snout towards him, the eye shut, the tongue out, the spines flat; its neck arching up
 * out of the water behind it and over the quay's edge. Beaten (order 77), `back` pixels slid back off the planks and `down` sunk, what is
 * under the water's line not drawn.
 */
function lying(s: Serpent, open: number, rock: number, back = 0, down = 0, flash = false, shut = true) {
  const floor = s.def.floor;
  const base = floor + WATERLINE - 2;
  const h = headBox(s);
  const d = s.dir;
  const hx = h.x + h.w / 2 - d * 2 - d * back;
  const bx = h.x + h.w / 2 - d * 2 - d * 18;
  const hy = h.y - 1 - Math.max(0, rock) + Math.max(0, -rock) + down;
  outlined(() => {
    for (let y = floor - 9; y + down < base; y++) {
      const f = (y - floor + 9) / (base - floor + 9);
      bodyRow(bx + Math.round(d * 6 * (1 - f) ** 2), y + down, Math.round(12 + 6 * f), d, y);
    }
    for (let i = 0; i < 10 - Math.min(10, back); i++) {
      const y = floor - 9 + Math.round(i * 0.3) + (i > 6 ? Math.min(0, rock) : 0) + down;
      if (y < base) bodyRow(hx - d * (14 - i - back), y, 9, d, i);
    }
    if (hy + 2 < base) serpentHead(hx, hy, d, open, shut, s.hits < 3, flash);
    // Dazed it cannot hurt him: the calm pale round it, the "now" violet over it where to hit (order 22).
  }, undefined, ROLES.calm);
}

/**
 * Its tail along the quay is drawn over its neck (order 77): it sweeps over the planks he stands on, and his side of its neck, as he
 * is; under its neck it struck him unseen, from behind it, when he stood at its neck. `false` undoes it.
 */
const TAIL_OVER_NECK = true;
/**
 * Beaten, it sinks (order 77: its words say so, and it was gone in a step): its head slides back off the planks in `slide` steps and goes
 * down into the water with its neck by the end of its dive's steps, then the water settles in foam until `foam`. Gone in a step with reduced
 * motion, as before. `steps: 0` undoes it.
 */
const SINKING = { slide: 12, steps: SERPENT_STEPS.dive, foam: 60 };
/**
 * Its blow and its end (order 99, G45, ADR 0081). A stomp on its dazed head: the head is driven down onto the planks and bounces (2 px,
 * order 94's shake; none with reduced motion), its jaw wide and its scales flashing a tone lighter, its own (`SCALE_FLASH`, not the
 * enemies' white); then a beat of its head lolling, eyes shut, before its tail comes (the rules' 50 steps of `reel`). Beaten, it sinks
 * as its words say, in `SINK99`'s frames (the steps into its `beaten`): it lies as it reeled; its head lifts off the planks with its
 * jaw open, a last hiss; it
 * drops back, eyes shut; it slides back off the quay's edge; it goes under with its neck, its snout last, bubbles rising; then a ring of
 * foam spreads and the water goes still. Gone in a step with reduced motion, as before. `?debug&blow=0`: as order 98 left it (`SINKING`).
 */
export const SINK99 = { lies: 0, rear: 2, drop: 8, slide: 11, under: 18, snout: 34, gone: 46, still: 96 };
/** Its scales a tone lighter, for the flash of a blow (order 99). */
const SCALE_FLASH: Record<string, string> = { ...SCALE, L: SCALE.R, M: SCALE.L, B: SCALE.M, S: SCALE.B, D: SCALE.S };

/** The serpent: its ring of foam, rising, rearing, spitting, ducking its own ball, dazed on the quay, its tail, its coils. */
function serpentArt(s: Serpent, v: View) {
  // Asleep it has been two of the fair's humps the whole time (order 143).
  if (s.phase === "asleep") return fairOn() ? coils(s, v, fairCoil) : undefined;
  if (s.phase === "beaten") return sinkingArt(s, v);
  // Outlined as every enemy is (order 18); its tail, which hurts, with its rim in the warning colour, since
  // it is dark on the dark water; its fin breaking the water before it is not outlined.
  const out = s.tail && tailBox(s, v.t);
  if (s.tail && !(out && TAIL_OVER_NECK)) {
    if (out) outlined(() => tailArt(s, v), undefined, ENEMY.warning);
    else tailArt(s, v);
  }
  serpentBody(s, v);
  if (out && TAIL_OVER_NECK) outlined(() => tailArt(s, v), undefined, ENEMY.warning);
}

/** Beaten: sinking (`SINKING`), then the foam settling where it went. */
function sinkingArt(s: Serpent, v: View) {
  const age = endingAge(s, v.t) ?? 0;
  if (BLOW99.on) return sinking99(s, age);
  if (view.reduced || age >= SINKING.foam) return;
  const floor = s.def.floor;
  const base = floor + WATERLINE - 2;
  const back = Math.round(14 * Math.min(1, age / SINKING.slide));
  const k = Math.max(0, Math.min(1, (age - SINKING.slide / 2) / (SINKING.steps - SINKING.slide / 2)));
  const down = Math.round(k * k * (base - floor + 14));
  if (age < SINKING.steps) lying(s, 2, 0, back, down);
  // Where it went under: foam thrown up, then less of it, lower, until the water is still.
  const x = Math.round(headBox(s).x + headBox(s).w / 2 - s.dir * (2 + back));
  const left = 1 - Math.max(0, age - SINKING.slide) / (SINKING.foam - SINKING.slide);
  if (down > 0) for (let i = 0; i < 8; i++) R(x - 14 + i * 4, base + 1 - Math.round(left * ((age + i * 3) % 8)), 2, 1 + (i % 2), G.foam);
}

/** Beaten (order 99): `SINK99`'s frames. */
function sinking99(s: Serpent, age: number) {
  if (view.reduced || age >= SINK99.still) return;
  const base = s.def.floor + WATERLINE - 2;
  const { k, into } = stage(Object.values(SINK99), age);
  const back = k < 3 ? 0 : Math.round(14 * (k === 3 ? into : 1));
  const down = k < 4 ? 0 : Math.round((k === 4 ? into * into : 1) * (base - s.def.floor + 9));
  // As it reeled; its last hiss, the head up off the planks, the jaw open; then down again, eyes shut; then it slides back and goes under.
  if (k === 0) lying(s, 2, 0);
  else if (k === 1) lying(s, 3, 3, 0, 0, false, false);
  else if (k < 5) lying(s, 1, 0, back, down);
  const h = headBox(s);
  const x = Math.round(h.x + h.w / 2 - s.dir * 16);
  // Its snout last above the water, then bubbles rising where it went, then a ring of foam spreading, settling.
  if (k === 5) R(x + s.dir * 4 - 3, base - 2 + Math.round(into * 2), 7, 2 - Math.round(into * 2) || 1, G.serpentDark);
  if (k >= 5) for (let i = 0; i < 4; i++) R(x - 6 + i * 4, base - 2 - ((age * 2 + i * 5) % 10), 1 + (i % 2), 1 + (i % 2), G.foam);
  if (k >= 4) {
    const r = 6 + Math.round((age - SINK99.under) / 3);
    const left = 1 - Math.max(0, age - SINK99.gone) / (SINK99.still - SINK99.gone);
    for (let i = -r; i <= r; i += 3) if (left > 0.15 || (i + age) % 2 === 0) R(x + i, base + 1 - (Math.abs(i) > r - 3 ? 0 : 1), 2, 1, G.foam);
  }
}

/** Its body when up, dazed or reeling: its ring of foam, rising, rearing, spitting, ducking its own ball, dazed on the quay, its coils. */
function serpentBody(s: Serpent, v: View) {
  const t = v.t;
  const floor = s.def.floor;
  const age = t - s.since;
  const x = neckX(s);
  const base = floor + WATERLINE - 2;
  const sway = view.reduced ? 0 : Math.round(Math.sin(t * 0.07) * 2);
  if (s.phase === "ring" || s.phase === "rest" || s.phase === "dive" || s.phase === "duck") coils(s, v);
  if (s.phase === "ring") {
    // A dark shape under the water, and a ring of foam over it.
    const r = ringRadius(age, view.reduced);
    R(x - r + 3, floor + WATERLINE - 1, 2 * r - 6, 3, mix(PALETTE.waterDeep, INK, 0.4));
    for (let k = -r; k <= r; k++) {
      const dy = Math.round(Math.sqrt(Math.max(0, r * r - k * k)) * 0.35);
      // Where it will rise, its tell: the ring in the bosses' "now" colour (order 18).
      light(x + k, floor + WATERLINE + dy, 1, 1, KEY, ROLES.now);
      light(x + k, floor + WATERLINE - dy, 1, 1, KEY, ROLES.now);
    }
    return;
  }
  if (neckUp(s)) {
    const rising = s.phase === "rise" ? Math.min(1, age / SERPENT_STEPS.rise) : 1;
    const spit = s.phase === "spit";
    // Reared high through its tell; lowered and leaning out at him to spit; leaning his way, watching, after
    // its ball has hit him and while its tail lashes.
    const low = s.phase === "lash" || s.phase === "watch";
    // Reared, it breathes (order 24): its head and neck down a pixel every other half second, on its own clock (kept
    // with reduced motion: it is how it reads as alive); not while it spits.
    const breath = spit || s.phase === "rise" ? 0 : Math.floor(t / 30) % 2;
    const headY = (spit ? mouth(s).y - 8 : low ? floor - SERPENT.rear + 10 : floor - Math.round((SERPENT.rear + 4) * rising)) + breath;
    const lean = spit ? s.dir * 12 : low ? s.dir * 6 : -s.dir * 3;
    const tellK = s.phase === "rear" ? age / Math.max(1, SERPENT_STEPS.tell[Math.min(s.hits, 2)]) : 0;
    const open = spit ? 4 : s.phase === "rear" && tellK > 0.5 ? (tellK > 0.8 ? 3 : 1) : 0;
    outlined(() => {
      serpentNeck(x, headY + 6, base, s.dir, lean, sway);
      serpentHead(x + lean + sway, headY, s.dir, open, false, s.hits < 3);
      // Its tell, plain to see: the throat swells pale as it gathers the brine.
      if (s.phase === "rear" && tellK > 0.3 && !view.reduced) R(x + lean + sway + s.dir * 2 - 3, headY + 11, 7, 3, ROLES.now);
      if (s.phase === "rear" && view.reduced) R(x + lean + s.dir * 2 - 3, headY + 11, 7, 3, ROLES.now);
      // Its neck never hurts (it stands in his way): outlined in the calm pale; its ball and its tail in the red (order 22).
    }, undefined, ROLES.calm);
    if (s.phase === "rise" || (s.phase === "rear" && age < 40)) streaming(x, headY, base, age + (s.phase === "rear" ? SERPENT_STEPS.rise : 0), 10);
    return;
  }
  if (s.phase === "dazed" || s.phase === "reel") {
    const h = headBox(s);
    const hx = h.x + h.w / 2 - s.dir * 2;
    // Dazed, its head rocks on the planks (order 24): lifted a pixel and back, groggily, its tongue in and out (held still
    // with reduced motion, as anything that shakes is: order 30).
    const rock = s.phase === "dazed" && !view.reduced ? [0, 0, 1, 0, 0, -1][Math.floor(t / 12) % 6] : 0;
    // Order 99: a stomp drives its head down and it bounces, flashing; then its head lolls, before the tail comes.
    const fr = s.phase === "reel" ? blowFrame(age) : null;
    const k = fr ? knock(2, 16, age) : 0;
    const loll = fr === "stagger" && !view.reduced ? [0, 1, 0, -1][Math.floor(age / 7) % 4] : 0;
    if (fr) lying(s, fr === "stagger" ? 1 : 4, k < 0 ? -k : loll, 0, Math.max(0, k), flashing(age));
    else lying(s, s.phase === "reel" ? 2 : rock > 0 ? 2 : 1, rock);
    if (s.phase === "dazed") for (let k = 0; k < 3; k++) {
      const a = view.reduced ? k * 2.1 : t * 0.1 + k * 2.1;
      // Its dazed head is where to hit it: the stars over it in the bosses' "now" colour (order 18).
      R(hx + Math.round(Math.cos(a) * 11), h.y - 8 + Math.round(Math.sin(a) * 2), 2, 2, ROLES.now);
      light(hx + Math.round(Math.cos(a) * 11), h.y - 8 + Math.round(Math.sin(a) * 2), 2, 2, KEY, "rgba(220, 240, 255, 0.6)");
    }
    return;
  }
  if ((s.phase === "dive" || s.phase === "duck") && !view.reduced) for (let k = 0; k < 8; k++) R(x - 14 + k * 4, floor + WATERLINE - ((age + k * 3) % 10), 2, 2, G.foam);
}

/** The rune coming up out of the water at the prow's foot and rising to its place, once the dawn has come (still, with reduced motion). */
function runeRising(s: Serpent, v: View, rune: { x: number; y: number }) {
  const age = endingAge(s, v.t);
  if (age === null || s.free || age < SERPENT_STEPS.dawn) return;
  const k = Math.min(1, (age - SERPENT_STEPS.dawn) / SERPENT_STEPS.rune);
  const e = view.reduced ? 1 : k * k * (3 - 2 * k);
  const from = s.def.floor + WATERLINE;
  const y = Math.round(from + (rune.y - from) * e);
  drawRune(rune.x, y, RUNE_CHARS[15], "lit", v.t, 15);
  light(rune.x - 4, y - 4, 24, 24, "soft", `rgba(255, 224, 140, ${(0.25 * (view.reduced ? 1 : k)).toFixed(2)})`);
  if (!view.reduced) for (let i = 0; i < 4; i++) R(rune.x + 3 + i * 3, y + 16 + ((v.t + i * 4) % 10), 1, 2, G.foam);
}

/** The ball of brine, 8 x 8, in the poison green, lit at its top left with a pale glint and foam on it, sloshing in two frames. */
const BALL = [
  frame("ball of brine", FOE_INK, [["..GGgg..", ".GaGggg.", "GGGggWgg", "GGgggggg", "gggggggl", "gWggggl.", ".gggggl.", "..ggll.."]]),
  frame("ball of brine, sloshing", FOE_INK, [["..GGgg..", ".GGaggg.", "GGGggggg", "GGggWggg", "gggggggl", "ggggggl.", ".gWgggl.", "..ggll.."]])
];
/** The ball of brine, flying at him (what it throws, in the enemy's colours, outlined); sent back by the shield, going home; and for
 * `STRUCK_STEPS` steps where it struck him (`spat`, noted by the rules' `after` on the step it burst). */
export function ballArt(s: Serpent, t: number) {
  const b = s.ball ?? (spat.b && t - spat.at >= 0 && t - spat.at < STRUCK_STEPS ? spat.b : null);
  if (!b) return;
  const x = Math.round(b.x);
  const y = Math.round(b.y);
  if (!view.reduced) for (let k = 1; k < 4; k++) R(x - Math.sign(b.vx) * k * 4, y - 1 + ((t + k) % 2), 2, 1, G.foam);
  outlined(() => paint(BALL[view.reduced ? 0 : Math.floor(t / 4) % 2], x - 4, y - 4, 1, 8), THROWN);
  light(x - 4, y - 4, 8, 8, KEY, "rgba(190, 240, 120, 0.5)");
}

// --- The town's own, drawn as frames (order 25; way 3, ADR 0045) ----------------------------------------------------
// Every enemy here keeps the box it had before order 18, so each is drawn pixel by pixel for that box (`fit`), not
// squashed to it: a pixel or two of head over the box at most, as before.

/**
 * The bishop's guard, 15 x 10 with his halberd (order 39, redrawn: order 38 found a round hood over a tabard, a blob with a
 * spike at phone size). A kettle hat, its dome lit and its brim wider than his head; his face in its shadow with an eye; a
 * tabard with the bishop's pale cross lit across the shoulders; mail on his legs. While he is a statue: grey stone with moss
 * in its folds, his halberd upright beside him, outlined in the calm pale (stone does not bite). Woken: a plum tabard over pink
 * mail, his hat steel (the white), walking in four frames by the distance he covers, his halberd levelled at him in both fists
 * (order 19: a change of outline), its axe-blade across the shaft and its spike before it, outlined in the warning red. Told
 * from Akershus's guard (a tall cap, his weapon upright) by the brim and the levelled halberd.
 */
const GUARD_BODY = [
  "...KKKk....",
  "..KKKKkk...",
  ".kkkkkkkk..",
  "...SOOE....",
  "..LLXLLBS..",
  "..LXXXBBS..",
  "..LBXBBBS..",
  "..QBBBBBS.."
];
const GUARD_LEGS = [["...QP..QP..", "..llQ..llQ."], ["....QPQP...", "...llQlQ..."], ["..QP....QP.", ".llQ...llQ."], ["....QPQP...", "...llQlQ..."]];
const HALBERD = {
  upright: [".b..", ".b..", "bbbb", ".Fbc", ".Fc.", ".F..", ".F..", ".F..", ".F..", ".F..", ".F..", ".F..", ".F..", ".F.."],
  level: [".......b..", ".......bb.", "OFFOFFFbFb", ".......bb.", ".......bc.", "........c."]
};
const STONE_GUARD = { H: mix(G.statue, WHITE, 0.3), L: mix(G.statue, WHITE, 0.12), B: G.statue, S: mix(G.statue, INK, 0.25), P: mix(G.statue, WHITE, 0.08), Q: mix(G.statue, INK, 0.15), X: G.moss, E: mix(G.statue, INK, 0.45), l: mix(G.statue, INK, 0.4), F: mix(G.statue, INK, 0.1), b: mix(G.statue, WHITE, 0.2), c: mix(G.statue, INK, 0.3), K: mix(G.statue, WHITE, 0.3), k: mix(G.statue, WHITE, 0.08), O: mix(G.statue, WHITE, 0.12) };
const WOKEN_GUARD = { H: ENEMY.plumLight, L: ENEMY.plumLight, B: ENEMY.plum, S: ENEMY.plumDark, P: ENEMY.pink, Q: ENEMY.plum, X: ENEMY.pale, E: ENEMY.eye, l: ENEMY.line, F: ENEMY.orange, b: ENEMY.pale, c: ENEMY.whiteShade, K: ENEMY.white, k: ENEMY.whiteShade, O: ENEMY.orangeLight, N: FOE_INK.N, n: FOE_INK.n };
/** Woken, its glam (order 27): shoulder pads squared out past his tabard in neon. */
const guardFrame = (name: string, ink: Record<string, string>, legs: number, halberd: Piece, dy = 0) =>
  frame(name, ink, [GUARD_BODY, 0, dy], [GUARD_LEGS[legs], 0, 8], halberd, ...(ink === WOKEN_GUARD ? [mark(["NN.....NN", "n.......n"], 1, 4 + dy)] : []));
const GUARD_FRAMES = {
  stone: guardFrame("the bishop's guard as stone", STONE_GUARD, 0, [HALBERD.upright, 9, -4]),
  // His halberd goes down with him as he steps (it crossed his face on the frames his body dropped a row).
  walk: [0, 1, 2, 3].map((k) => guardFrame(`the bishop's guard, walking ${k + 1}`, WOKEN_GUARD, k, [HALBERD.level, 5, k % 2 ? 2 : 3], k % 2 ? 0 : 1)),
  still: [guardFrame("the bishop's guard, woken", WOKEN_GUARD, 0, [HALBERD.level, 5, 2]), guardFrame("the bishop's guard, woken, breathing", WOKEN_GUARD, 0, [HALBERD.level, 5, 3], 1)]
};
/**
 * What he shows when he has seen him, woken (order 132): his face lifted out of his hat's shadow, two wide eyes that go after him; his halberd
 * stays where it is held, for it is his edge. Startled, his hat hops; one beside him stomped, he is down in his collar under it. He has hit
 * him: his eyes shut.
 */
const KETTLE = ["..KKKKkk", ".kkkkkkkk"];
const guardSeen = (face: readonly string[], hat = 0): Upper => (k) => {
  const dy = [0, 1, 0, 1, 0][k];
  return [[GUARD_BODY.slice(4), 0, 4 + dy], part(face, 3, 2 + dy), part(KETTLE, 0, hat + dy), [HALBERD.level, 5, dy ? 3 : 2], mark(["NN.....NN", "n.......n"], 1, 4 + dy)];
};
const GUARD_SEEN: Poses = {
  legs: (k) => [[GUARD_LEGS[[0, 0, 1, 2, 3][k]], 0, 8]],
  level: guardSeen(["bElbEl", "bKlbKl"]),
  up: guardSeen(["bElbEl", "bKKbKK"]),
  down: guardSeen(["bKKbKK", "bElbEl"]),
  back: guardSeen(["lEblEb", "lKblKb"]),
  backUp: guardSeen(["lEblEb", "KKbKKb"]),
  start: [guardSeen(["KKKKKK", "ElEElE"]), guardSeen(["bElbEl", "bKlbKl"])],
  startBack: [guardSeen(["KKKKKK", "ElEElE"]), guardSeen(["lEblEb", "lKblKb"])],
  flinch: [guardSeen(["bbbbbb"], 2), guardSeen(["bbbbbb", "bElbEl"], 1)],
  pleased: [guardSeen(["blbblb", "lbllbl"]), guardSeen(["bbbbbb", "lbllbl"], 1)]
};
seeing({ "guard (Gamlebyen)": { w: 13, h: 10, idle: GUARD_FRAMES.still, move: GUARD_FRAMES.walk, seen: GUARD_SEEN, ink: WOKEN_GUARD } });
function guardArt(e: Enemy) {
  // Stone, it is calm: outlined in the calm pale (from the first frame, before the rules have said so); woken, in the
  // warning red (order 22).
  if (!e.n) {
    calmOutline();
    return drawFoe(e, GUARD_FRAMES.stone, 13, 10, true);
  }
  const own = moving(e) ? GUARD_FRAMES.walk[step4(e)] : GUARD_FRAMES.still[Math.floor((clock.t + (e.def.offset ?? 0)) / 60) % 2];
  const f = seenFrame(e, clock.t, GUARD_SEEN, WOKEN_GUARD, "the bishop's guard") ?? own;
  drawFoe(e, f, 13, 10, true);
}

/**
 * An archer on the wall walk, 11 x 14: a plum hood lit at its crown, a face with an eye, a pink coat shaded to its back
 * with a belt, a quiver over his shoulder, a bow at his side. Drawing (order 19), the bow comes up and bends, the arrow on
 * the string and his arm back.
 */
const ARCHER_BODY = [
  "...dMMd....",
  "..dMmmmd...",
  "..dOOOeO...",
  "..dOOOOO...",
  "...dOOO....",
  "..ppppppp..",
  ".pppppppmm.",
  ".pppppppmm.",
  ".ooooOoooo.",
  ".pppppppmm.",
  "..ppppppm..",
  "..dd..dd...",
  "..dd..dd...",
  ".lll..lll.."
];
const QUIVER = ["MlM", ".dd", ".dm", ".dd", "..d"];
const ARCHER_BAND = (dy: number) => mark(["NNnN"], 3, 1 + dy);
const BOW = { rest: [".O.", "..o", "..o", "..o", "..o", "..o", "..o", "..o", ".o.", "o.."], drawn: ["O.....", ".o....", "..o...", "..a.o.", "..a..o", "..a..o", "..a..o", "..a.o.", "..ao..", "Wao...", "o....."] };
const ARCHER: Looks = {
  w: 11,
  h: 14,
  // Its glam (order 27): a neon headband round its hood.
  idle: [frame("archer", FOE_INK, [QUIVER, 0, 4], [ARCHER_BODY], [BOW.rest, 8, 4], ARCHER_BAND(0)), frame("archer, breathing", FOE_INK, [QUIVER, 0, 5], [ARCHER_BODY, 0, 1], [BOW.rest, 8, 5], ARCHER_BAND(1))],
  move: [frame("archer", FOE_INK, [QUIVER, 0, 4], [ARCHER_BODY], [BOW.rest, 8, 4], ARCHER_BAND(0))],
  windup: frame("archer, drawing", FOE_INK, [QUIVER, 0, 4], [ARCHER_BODY], [["ppp.", "app."], -1, 4], [["aaaaaaaaaaaW"], 0, 3], [["ppp"], 7, 4], [BOW.drawn, 9, -2], ARCHER_BAND(0))
};
// Order 143: they have seen him (order 132), and there are two of them, who shoot by turns. He who has just shot says with an open hand whose turn it is
// (the other's), and then finds himself an arrow. At one who is too near to be shot at, or past, he cannot do anything: his bow goes on his back and his
// palms come up, and he who has got by is waved off. Nothing of it reaches as high or as far as the bent bow, which is the wind-up's alone.
const HOOD: Record<string, readonly string[]> = {
  level: ["...dMMd", "..dMmmmd", "..dOOeel", "..dOOeeO", "...dOOO"],
  up: ["..dMMmd", "..dmmmeel", "..dmOOeeO", "..dOOOOO", "...dOO"],
  down: ["....dMMd", "...dMmmmd", "...dmmOOO", "...dOOeeO", "....OOeel"],
  under: ["", "....dMMd", "...dMmmmd", "...dmmOOO", "....OOeeO", "....OOeel"],
  back: ["...dMMd", "..dmmmMd", "..leeOOd", "..OeeOOd", "...OOOd"],
  backUp: ["...dmMMd", ".leemmmd", ".OeeOOmd", "..OOOOOd", "...OOOd"],
  backDown: ["..dMMd", ".dmmmMd", ".OOOmmd", ".OeeOOd", ".leeOO"],
  wide: ["...dMMd", "..dMmmmd", "..deeeee", "..deleel", "...dOOO"],
  shut: ["", "...dMMd", "..dMmmmd", "..dOlOlO", "..dOOOO"],
  smug: ["...dMMd", "..dMmmmd", "..dOlOlO", "..dOOOOO", "...dllO"],
  nose: ["", "...dMMd", "..dMmmmd", "..dmmOOO", "...dOleO", "...OOO"]
};
type Arms = "bow" | "you, there" | "you, here" | "arrow" | "palms" | "palms up" | "bye" | "bye, bye";
/** His bow over his back, his coat with his arms away from it, and his arms for each thing he does with them. */
const SLUNG = part(["..o", ".o.", "o..", "o..", "o..", "o..", ".o.", "..o"], 0, 5);
const COAT = part(["...ppppp", "...ppppm", "...ppppm", "...oOOoo", "...ppppm", "...ppppm"], 0, 5);
const ARCHER_ARMS: Record<Arms, Piece[]> = {
  bow: [part(ARCHER_BODY.slice(5, 11), 0, 5), part(QUIVER, 0, 4), part(BOW.rest, 8, 4)],
  "you, there": [COAT, SLUNG, part(["pp...", ".ppO.", "..OOO"], 8, 6)],
  "you, here": [COAT, part(["...pp", ".Opp.", "OOO.."], -2, 6), part(BOW.rest, 8, 4)],
  arrow: [COAT, SLUNG, part(["W", "W", "a", "a", "a", "a", "a", "X", "X"], 10, 2), part(["ppO", "..O"], 8, 6)],
  palms: [COAT, part(["OOO.", ".p..", ".ppp"], -2, 6), part([".OOO", "..p.", "ppp."], 8, 6)],
  "palms up": [COAT, part(["OOO.", ".p..", ".ppp"], -2, 4), part([".OOO", "..p.", "ppp."], 8, 4)],
  bye: [COAT, part(["O.O.", "OOO.", ".p..", ".ppp"], -2, 4), part(BOW.rest, 8, 4)],
  "bye, bye": [COAT, part([".O.O", ".OOO", "..p.", ".ppp"], -2, 4), part(BOW.rest, 8, 4)]
};
const archerPose = (arms: Arms, hood: string): Piece[] => [...ARCHER_ARMS[arms], part(HOOD[hood], 0, 0), ARCHER_BAND(["under", "shut", "nose"].includes(hood) ? 1 : 0)];
const ARCHER_SEEN: Poses = {
  glow: "o",
  legs: () => [part(ARCHER_BODY.slice(11), 0, 11)],
  ...(Object.fromEntries((["level", "up", "down", "under", "back", "backUp", "backDown"] as const).map((h) => [h, archerPose("bow", h)])) as unknown as Pick<Poses, "level">),
  start: [archerPose("bow", "wide"), archerPose("bow", "level")],
  flinch: [archerPose("bow", "shut"), archerPose("bow", "level")],
  pleased: [archerPose("bow", "smug"), archerPose("bow", "shut")]
};
ARCHER.seen = ARCHER_SEEN;
const does = (name: string, arms: Arms, hood: string) => {
  const f = frame(`archer, ${name}`, FOE_INK, part(ARCHER_BODY.slice(11), 0, 11), ...archerPose(arms, hood));
  poseGlow.set(f, FOE_INK.o);
  return f;
};
const TURNS = {
  /** After his shot: "after you" (the other is ahead of him, or behind), then an arrow out of the quiver. */
  there: does("your turn, there", "you, there", "level"),
  here: does("your turn, here", "you, here", "back"),
  arrow: does("finding an arrow", "arrow", "nose"),
  /** He is too near to be shot at: what can one do; and past: goodbye. */
  palms: [does("palms", "palms", "down"), does("palms up", "palms up", "down")],
  bye: [does("goodbye", "bye", "backDown"), does("goodbye, goodbye", "bye, bye", "backDown")]
};
seeing({ archer: ARCHER });
/** How many of his forty free steps the open hand has; how far off (tiles) he shows any of it, and past him. */
export const TURN = { you: 20, reach: 11, past: 7 };
export function archerFrameAt(e: Enemy, t: number, hx: number): Frame {
  const own = foeFrame(e, t, ARCHER);
  if (!NOTICE.on || !e.alive || own === ARCHER.windup) return own;
  const n = noticeOf(e, t);
  if (n && n.show !== "look") return own;
  const ahead = ((hx - e.x) * e.dir) / TILE;
  if (ahead > TURN.reach || ahead < -TURN.past || (!n && ahead <= (e.def.blind ?? 4))) return own;
  // How many of his free steps have gone.
  const gone = (e.def.period ?? 100) - untilThrow(e, t);
  const k = view.reduced || gone % 24 < 12 ? 0 : 1;
  if (ahead <= 0) return TURNS.bye[k];
  if (ahead <= (e.def.blind ?? 4)) return TURNS.palms[k ? 0 : 1];
  return gone < TURN.you ? (e.def.offset ? TURNS.there : TURNS.here) : TURNS.arrow;
}
function archerArt(e: Enemy, v: View) {
  drawFoe(e, archerFrameAt(e, v.t, v.him.x + PLAYER.w / 2), ARCHER.w, ARCHER.h, true);
}

/** A market goose, 14 x 10: white, lit along its back and shaded under its wing, its neck up, an eye, an orange bill and feet; its head bobs as it walks. */
const GOOSE_BODY = [
  "....WWWWWW..",
  "wWWWWwwWWWW.",
  ".wwWWWwwWWWw",
  "..wwwwwwwww."
];
const GOOSE_NECK = [".WWW..", ".WelOo", ".wWW..", ".WW...", "WWw...", "WWw..."];
const GOOSE_FEET = [["...o...o......"], ["....o.o......."], ["..oo...oo....."], ["....o.o......."]];
/** Its glam (order 27): a studded collar round its neck. */
const gooseFrame = (name: string, feet: number, nod: number, dy = 0) => frame(name, FOE_INK, [GOOSE_BODY, 0, 5 + dy], [GOOSE_NECK, 8 + nod, nod + dy], [GOOSE_FEET[feet], 0, 9], mark(["NaN"], 8 + nod, 3 + nod + dy));
/**
 * What it shows when it has seen him (order 132): its head up and after him, its neck round over its back. Startled, its neck straight up; one
 * beside it stomped, its head low and its feathers on end. It has hit him: its eyes shut, its bill going.
 */
const GOOSE_FLUFFED = [".W.W.W.W.W..", "WWWWWWWWWWW.", "wWWWWwwWWWWW", ".wwWWWwwWWWw", "w.wwwwwwwww."];
const gooseSeen = (head: readonly string[], x: number, y: number, body: readonly string[] = GOOSE_BODY, collar = 9): Upper => [part(body, 0, 9 - body.length), part(head, x, y), part(["NaN"], collar, 5, true)];
const GOOSE_AHEAD = [".WWWW", "WWleW", "WWllWOO", ".WWWWo", ".WWw", "WWw"];
const GOOSE_BEHIND = ["..WWWW", "..WleWW", "aaWllWW", ".aWWWW", "...WWw", "..WWw"];
const GOOSE_SEEN: Poses = {
  glow: "N",
  legs: (k) => [[GOOSE_FEET[[1, 0, 1, 2, 3][k]], 0, 9]],
  level: gooseSeen(GOOSE_AHEAD, 8, 0),
  up: gooseSeen([".WWW.O", "WWleOO", "WWllW", ".WWWW", ".WWw", "WWw"], 8, 0),
  over: gooseSeen([".WOOW", "WWleWW", "WWllWW", ".WWWW", ".WWw", "WWw"], 8, 0),
  down: gooseSeen(["", ".WWWW", "WWWWWW", "WWWleW", "WWwllOo", "WWw..OO"], 8, 0),
  back: gooseSeen(GOOSE_BEHIND, 6, 0),
  backUp: gooseSeen(["a.WWW", "aaleWW", "..llWW", "..WWWW", "...WWw", "..WWw"], 6, 0),
  start: [gooseSeen(["WWWWW", "WeeeWOO", "WelleW", "WeeeWOO", ".WWw", ".WWw"], 8, 0), gooseSeen(GOOSE_AHEAD, 8, 0)],
  startBack: [gooseSeen(["..WWWWW", "aaWeeeW", "..WelleW", "aaWeeeW", "...WWw", "...WWw"], 6, 0), gooseSeen(GOOSE_BEHIND, 6, 0)],
  flinch: [gooseSeen(["W.W.W", "WeeeWW", "WelleOO", "WeeeWo", ".WWW"], 8, 2, GOOSE_FLUFFED), gooseSeen(GOOSE_AHEAD, 8, 1, GOOSE_FLUFFED)],
  pleased: [gooseSeen([".WWWWOO", "WWlWWo", "WlWlWOO", ".WWWW", ".WWw", "WWw"], 8, 0), gooseSeen([".WWWW", "WWlWWOO", "WlWlWoo", ".WWWW", ".WWw", "WWw"], 8, 0)]
};
const GOOSE: Looks = {
  w: 14,
  h: 10,
  seen: GOOSE_SEEN,
  idle: [gooseFrame("goose", 1, 0), gooseFrame("goose, looking down", 1, 1)],
  move: [gooseFrame("goose, walking 1", 0, 1, 1), gooseFrame("goose, walking 2", 1, 0), gooseFrame("goose, walking 3", 2, 1, 1), gooseFrame("goose, walking 4", 3, 0)]
};

/** A market dog, 17 x 10: a plum coat lit along its back, ears up, an eye, a pink tongue, a tail that wags; it trots in four frames. */
const DOG_BODY = [
  "...........d.d...",
  "...........dmd...",
  "..........mmmeMM.",
  "..........mmmmMMl",
  "..mMMMMMMMMmmmp..",
  "..mmmmmmmmmmm....",
  "..dmmmmmmmmmd...."
];
const DOG_TAIL = [["l.", "m.", ".m"], [".l", ".m", ".m"]];
const DOG_LEGS = [["..dd.d....d.dd..", ".dd...d..d...dd.", "ll....ll.ll...ll"], ["...ddd....ddd...", "...d.d....d.d...", "..ll.ll..ll.ll.."], ["..d.dd....dd.d..", "..d..dd..dd..d..", ".ll...ll.ll..ll."], ["...ddd....ddd...", "...d.d....d.d...", "..ll.ll..ll.ll.."]];
/** Its glam (order 27): shades and a studded collar. */
const dogFrame = (name: string, legs: number, tail: number, dy = 0) =>
  frame(name, FOE_INK, [DOG_BODY, 0, dy], [DOG_TAIL[tail], 0, 1 + dy], [DOG_LEGS[legs].map((r) => r.padEnd(17, ".")), 0, 7], mark(SHADES, 10, 2 + dy), mark(["N", "a", "N"], 10, 3 + dy));
/**
 * What it shows when it has seen him (order 132): its head after him, a white eye in it. Startled, its ears and its tail straight up; one
 * beside it stomped, its back on end and its tail under it. It has hit him: its tongue out, its tail going.
 */
const DOG_TRUNK = ["...MMMMMMMMMm", "..mMMMMMMMMmm", "..mmmmmmmmmmm", "..dmmmmmmmmmd"];
const DOG_BRISTLED = ["..M.M.M.M.M.", "..MMMMMMMMMmm", "..mMMMMMMMMmm", "..mmmmmmmmmmm", "..dmmmmmmmmmd"];
const DOG_UP = ["l", "m", "m", "m"];
const dogSeen = (head: readonly string[], x: number, y: number, tail: readonly string[] = DOG_TAIL[0], trunk = DOG_TRUNK): Upper => [part(trunk, 0, 7 - trunk.length), part(tail, tail === DOG_UP ? 1 : 0, tail === DOG_UP ? 0 : 1), part(head, x, y), part(["N", "a", "N"], x < 9 ? 12 : 9, 4, true)];
const DOG_AHEAD = [".d..d", ".dmmd", ".meelM", ".mWWlMMl", ".mmmmMM", ".mmmp"];
const DOG_BEHIND = ["...d..d", "...dmmd", "..Mleem", "lMMlWWm", ".MMmmmm", "...pmmm"];
const DOG_SEEN: Poses = {
  glow: "m",
  legs: (k) => [[DOG_LEGS[[1, 0, 1, 2, 3][k]].map((r) => r.padEnd(17, ".")), 0, 7]],
  level: dogSeen(DOG_AHEAD, 9, 0),
  up: dogSeen(["..d.dMMl", ".deelMM", ".mWWlMM", ".mmmmm", ".mmmp", ".mmm"], 9, 0),
  over: dogSeen([".dMlMd", ".dMMMd", ".elele", ".WWmWW", ".mmmp", ".mmm"], 9, 0),
  down: dogSeen(["", ".d..d", ".dmmd", ".mmmmm", ".meelM", ".mWWlMM", ".mmmMMl"], 9, 0),
  back: dogSeen(DOG_BEHIND, 7, 0),
  backUp: dogSeen(["lMMd.d", ".MMleed", "..MlWWm", "...mmmm", "...pmmm", "....mmm"], 7, 0),
  start: [dogSeen([".d...d", ".dmmmd", ".WWWWWM", ".elleMMl", ".WWWWMM", ".mmmll"], 9, 0, DOG_UP), dogSeen(DOG_AHEAD, 9, 0, DOG_UP)],
  startBack: [dogSeen(["..d...d", "..dmmmd", ".MWWWWW", "lMMelle", ".MMWWWW", "..llmmm"], 7, 0, DOG_UP), dogSeen(DOG_BEHIND, 7, 0, DOG_UP)],
  flinch: [dogSeen(["dd..dd", ".WWWWW", ".elleMM", ".WWWWMMl", ".mmmMM"], 9, 2, ["", "", "m", "l"], DOG_BRISTLED), dogSeen(DOG_AHEAD, 9, 1, ["", "", "m", "l"], DOG_BRISTLED)],
  pleased: [dogSeen([".d..d", ".dmmd", ".mmlmM", ".mlmlMMl", ".mmmmMM", ".mmmppp"], 9, 0), dogSeen([".d..d", ".dmmd", ".mmlmM", ".mlmlMMl", ".mmmmpp", ".mmm.pp"], 9, 0, DOG_TAIL[1])]
};
const DOG: Looks = {
  w: 16,
  h: 10,
  seen: DOG_SEEN,
  idle: [dogFrame("dog", 1, 0), dogFrame("dog, wagging", 1, 1)],
  move: [dogFrame("dog, trotting 1", 0, 0, 1), dogFrame("dog, trotting 2", 1, 1), dogFrame("dog, trotting 3", 2, 0, 1), dogFrame("dog, trotting 4", 3, 1)]
};
seeing({ goose: GOOSE, dog: DOG });

/** An arrow in flight, along its way: a pale head, a shaft lit on its upper side, fletching; stopped by the shield, it tumbles. */
const TUMBLE = [frame("arrow, tumbling", FOE_INK, [["Ma....", ".Oo...", "..oO..", "...oO.", "....oM"]]), frame("arrow, tumbling over", FOE_INK, [["....aM", "...Oo.", "..oO..", ".oO...", "Mo...."]])];
function arrowArt(s: Shot, t: number) {
  const x = Math.round(s.x);
  const y = Math.round(s.y);
  if (s.spent !== undefined) return paint(TUMBLE[view.reduced ? 0 : Math.floor(t / 3) % 2], x - 3, y - 2, 1, 6);
  const d = Math.hypot(s.vx, s.vy) || 1;
  const ux = s.vx / d;
  const uy = s.vy / d;
  for (let k = 0; k < 10; k++) R(x - Math.round(ux * k), y - Math.round(uy * k), 1, 1, k === 0 ? ENEMY.pale : k === 1 ? ENEMY.white : k % 2 ? ENEMY.orangeLight : ENEMY.orange);
  // The fletching: a feather either side of its end.
  const fx = x - Math.round(ux * 9);
  const fy = y - Math.round(uy * 9);
  R(fx - Math.round(uy), fy + Math.round(ux) - 1, 1, 1, ENEMY.plumLight);
  R(fx + Math.round(uy), fy - Math.round(ux) + 1, 1, 1, ENEMY.plum);
  R(fx - Math.round(ux), fy - Math.round(uy), 1, 1, ENEMY.plumLight);
}

const BOARDS: LedgeLook = { body: G.timber, top: G.timberLight, edge: G.timberDark, joint: G.timberDark };

// --- The light (order 126, ADR 0104) ----------------------------------------------------------------------------------------------------
// The moon over the old town: cold on the right side of every stone that is left standing and in the wet cobbles, its road on the
// harbour. The mist lies low between the walls, blue, and turns warm where a lamp or a torch stands in it. When the serpent is gone the
// sky opens over the fjord, and the light comes over the water to him: first its road, then the pier, then the trees, the ruins and the
// longship's head.
const MOON = "#cfdcff";
const SHEEN = "#8c9ed6";
const NIGHT_BLUE = "#0b1236";
const WARM = "#ffd6a4";
const DAWN = "#ffd9ae";
const DAWN_ROSE = "#ffb39c";
const MOON_X = 0.78;
const SUN_X = 0.72;
const between = (k: number, a: number, b: number) => Math.max(0, Math.min(1, (k - a) / (b - a)));

/** The torches and the street's lamps that burn: their flame's place, and their ground's row. */
function flames(draw: (x: number, y: number, ground: number) => void) {
  for (const c of STREET_LAMPS) if (seen(c * TILE - 50, c * TILE + 60)) draw(c * TILE + 8, STREET * TILE - 24, STREET * TILE);
  for (const [cs, row] of TORCHES) for (const c of cs) if (!isOut(c) && seen(c * TILE - 50, c * TILE + 60)) draw(c * TILE + 7, row * TILE - 27, row * TILE);
}
/** The morning on the edges of what a canvas shows, each side of the sun lit toward it. */
function sunward(g: CanvasRenderingContext2D, y: number, h: number, a: number, wide: number) {
  toward(g, 0, y, view.w, h, Math.round(view.w * SUN_X), DAWN, a, wide);
}
/** The dawn's own colours down in the water: rose far out, gold where it meets the light. */
const dawnWater = () =>
  sheet("dawn water", 256, 88, [rgba(DAWN, 0.46), rgba(DAWN, 0.32), rgba(DAWN_ROSE, 0.28), rgba(DAWN_ROSE, 0.18), rgba(DAWN_ROSE, 0.09)], (x, y) => {
    const e = y + (wave(x / 21, 3) - 0.5) * 9;
    return (y & 1) === 1 && rnd(x >> 3, y) > 0.55 ? 0 : e < 3 ? 1 : e < 11 ? 2 : e < 26 ? 3 : e < 48 ? 4 : e < 78 ? 5 : 0;
  });

const FALLS: LevelDef["falls"] = {
  night: {
    edges: {
      far: { side: 1, top: true, lit: rgba(MOON, 0.34), shade: [[rgba(NIGHT_BLUE, 0.3), 5]] },
      mid: { side: 1, top: true, lit: rgba(MOON, 0.44), soft: [rgba(MOON, 0.12), 2], shade: [[rgba(NIGHT_BLUE, 0.3), 7], [rgba(NIGHT_BLUE, 0.24), 3]] },
      between: { side: 1, top: true, lit: rgba(MOON, 0.5), soft: [rgba(MOON, 0.14), 1], shade: [[rgba(NIGHT_BLUE, 0.3), 3]] },
      back: { side: 1, top: true, lit: rgba(MOON, 0.52), soft: [rgba(MOON, 0.16), 2], shade: [[rgba(NIGHT_BLUE, 0.26), 6], [rgba(NIGHT_BLUE, 0.22), 3]], under: rgba(NIGHT_BLUE, 0.4) }
    },
    him: {
      colour: WARM,
      shade: NIGHT_BLUE,
      side: 1,
      at(l, x, y) {
        let k = dawnOf(l.v);
        flames((fx, fy, ground) => (k = Math.max(k, y < ground + 4 && y > fy - 40 ? 0.9 * (1 - Math.abs(fx - x) / 46) : 0)));
        return Math.max(k, 0.8 * byWindow(x, y, 30));
      }
    },
    most: {
      air: [[SHEEN, 0.36], [WARM, 0.42], [DAWN, 0.74], ["#8a6a8c", 0.24]],
      wall: [[SHEEN, 0.38], [WARM, 0.46], [NIGHT_BLUE, 0.5], [DAWN, 0.8], [MOON, 0.5]],
      ground: [[MOON, 0.54], ["#a8b8e8", 0.66], ["#9aa9dc", 0.7], [SHEEN, 0.7], [NIGHT_BLUE, 0.54], [WARM, 0.7], [DAWN, 0.85], [DAWN_ROSE, 0.28], ["#0a0e20", 0.94], ["#ffb8dc", 0.5]]
    },
    air(l) {
      const d = dawnOf(l.v);
      const low = QUAY * TILE;
      if (!l.keep?.has(0.2)) {
        // The town's warmth over the ground he walks on: the harbour's lies higher than the street's, and one goes over into the other.
        const out = between(view.camX + view.w / 2, 176 * TILE, 212 * TILE);
        for (const [row, a] of [[STREET, 1 - out], [QUAY, out]] as const) lay(l.stage.depth(0.2), wash("old town", "#8a6a8c", 0.24, 0.2, 100, 10), 0, farRow(row * TILE, 0.2) - (row === STREET ? 84 : 104), a * (1 - d), false);
      }
      const near = l.stage.depth(0.8);
      // Mist down between the houses.
      const drift = l.lively ? l.t * 0.05 : 0;
      if (!l.keep?.has(0.4)) across(l.stage.depth(0.4), mistBank("far", stepsOf(SHEEN, 5, 0.34, 0.05), 44), -layerOrigin(0.4) + drift, farRow(STREET * TILE, 0.4) - 40, 1 - 0.5 * d);
      for (const w of lamps) {
        if (w.kind !== "lamp") continue;
        const x = w.x + w.w / 2;
        lay(near, glow("old lamp", 14, stepsOf(WARM, 6, 0.42, 0.03), 1, 0.06), x - 14, w.y + w.h / 2 - 14, 1 - d, false);
        lay(near, mistBy("lamp", stepsOf(WARM, 4, 0.3, 0.06), 34, 24), x - 34, w.y + w.h + 2, 1 - d, false);
      }
      if (d <= 0) return;
      // The town he walked through, as it was (order 143).
      if (!l.keep?.has(0.4)) {
        const was = ctx();
        target(l.stage.depth(0.4));
        morning(d, l.t, farRow(low, 0.4) + 3, COLS * TILE - view.w);
        target(was);
      }
      // The morning on the trees and the houses, from the sun's side.
      const k = between(d, 0.4, 1);
      if (k <= 0) return;
      for (const f of [0.6, 0.8]) {
        if (l.keep?.has(f)) continue;
        // The live edge on the nearest row alone: each layer's costs a millisecond.
        const tall = l.tall ? 84 : 54;
        const y = Math.max(0, Math.round(farRow(low, f)) - tall);
        const h = Math.min(view.h - y, tall + 6);
        if (h > 0 && f === 0.8) sunward(l.stage.depth(f), y, h, 0.74 * k, 3);
        if (f === 0.6) lay(l.stage.depth(f), wash("dawn low", DAWN, 0.3, 0.24, 90, 6), 0, Math.round(farRow(low, f)) - 84, k);
      }
    },
    wall(l, g) {
      const d = dawnOf(l.v);
      cast(l, g, { colour: NIGHT_BLUE, a: 0.46, gone: 0.6, deep: 22, long: 0.34, lean: -0.8 });
      // Low mist along the ground, and warm where a flame stands in it.
      const drift = l.lively ? l.t * 0.09 : 0;
      const bank = mistBank("near", stepsOf(SHEEN, 5, 0.36, 0.05), 30);
      for (const s of tops(l.map)) if (s.deep > TILE * 2) across(g, bank, drift - view.camX, s.y - 29 - view.camY, 1 - d, false, Math.max(0, s.x0 - view.camX), Math.min(view.w, s.x1 - view.camX));
      flames((x, y, ground) => {
        lay(g, glow("torch", 24, stepsOf(WARM, 8, 0.44, 0.02), 1, 0.05), x - 24 - view.camX, y - 24 - view.camY, 1, false);
        lay(g, mistBy("torch", stepsOf(WARM, 5, 0.34, 0.05), 40, 26), x - 40 - view.camX, ground - 25 - view.camY, 1, false);
      });
      // The market hall's door.
      if (seen(191 * TILE, 191 * TILE + 150)) lay(g, glow("hall door", 40, stepsOf(WARM, 5, 0.36, 0.05), 0.8, 0.1), 191 * TILE + 75 - 40 - view.camX, MARKET * TILE - 48 - view.camY, 1, false);
      const k = between(d, 0.35, 0.95);
      if (k > 0) {
        const y = Math.max(0, QUAY * TILE - (l.tall ? 80 : 56) - view.camY);
        const h = Math.min(view.h, (QUAY + 1) * TILE + 6 - view.camY) - y;
        if (h > 0) sunward(g, y, h, 0.8 * k, 2);
      }
    },
    ground(l, g) {
      const d = dawnOf(l.v);
      const seenNow = tops(l.map);
      // The moon's own light goes as the morning comes.
      g.globalAlpha = 1 - d;
      if (d < 1) cover(g, moonlit("old town", [MOON, 0.5], SHEEN, NIGHT_BLUE, 0.3), seenNow, rgba(NIGHT_BLUE, 0.54));
      g.globalAlpha = 1;
      besideTheRides(g, 1 - d, (c, r) => { const i = STONE_AT.get(r * COLS + c); return i === undefined || !!shown?.up[i]; });
      rake(g, l, tops(l.map, "R"), "old walls", "#9aa9dc", NIGHT_BLUE, 1, 60, 200);
      thrown(g);
      const spot = poolOf("torch", 34, 15, stepsOf(WARM, 5, 0.5, 0.08));
      flames((x, y) => poolOn(g, seenNow, spot, x, y + 4));
      for (const w of lamps) if (w.kind === "lamp") poolOn(g, seenNow, spot, Math.round(w.x + w.w / 2 + view.camX), w.y + view.camY, 0.6 * (1 - d));
      poolOn(g, seenNow, poolOf("hall", 46, 15, stepsOf(WARM, 5, 0.5, 0.08)), 191 * TILE + 75, MARKET * TILE - 4);
      const w = waters(l.map);
      if (w.length) {
        const rows = l.tall ? 104 : 60;
        const gone = 1 - between(d, 0, 0.4);
        onlyWater(g, w, rows, (y) => {
          // What stands over it, turned over in it.
          mirror(g, y, 44, 1, 0.42, l.t);
          road(g, l.t, view.w * MOON_X, y + 1, y + rows, [7, 26], [0.22, 0.38, 0.54, 0.66].map((a) => rgba("#a8b8e8", a)), 31, 2, true, gone);
          flames((x, _y, ground) => ground + TILE === y + view.camY && road(g, l.t, x - view.camX, y + 1, y + Math.min(rows, 46), [2, 6], stepsOf(WARM, 4, 0.66, 0.2), 7 + (x % 5), 2));
        });
        // And in the pool the whole of the fair on the other side, once more (order 143).
        const still = w.filter((s) => s.y === BANK * TILE);
        if (still.length) onlyWater(g, still, view.h, (y) => fairInWater(g, l.stage.depth(0.4), y, l.tall, l.t));
        inWater(l, g, rgba(WARM, 0.42), w);
        if (d > 0)
          onlyWater(g, w, rows, (y) => {
            // The morning comes over the water: its colour first, then the sun's road, from far out in to him.
            across(g, dawnWater(), -(view.camX % 256), y, between(d, 0.05, 0.6), true);
            const near = between(d, 0.12, 0.7);
            if (near > 0) road(g, l.t, view.w * SUN_X, y + 1, y + 1 + Math.round((near * rows) / 8) * 8, [15, 46], [0.34, 0.54, 0.7, 0.84].map((a) => rgba(DAWN, a)), 41, 2);
          });
      }
      const k = between(d, 0.3, 0.8);
      if (k > 0) {
        // Onto the pier and the street: the crest gold, a warm sheen under it.
        g.globalAlpha = k;
        cover(g, sheet("dawn ground", 192, 26, [rgba(DAWN, 0.84), rgba(DAWN, 0.5), rgba(DAWN, 0.32), rgba(DAWN, 0.16)], (x, y) => {
          const e = y + (wave(x / 15, 3) - 0.5) * 6;
          return y < 2 ? 1 : e < 6 ? 2 : e < 13 ? 3 : e < 22 ? 4 : 0;
        }), seenNow);
        g.globalAlpha = 1;
      }
    }
  }
};

export const GAMLEBYEN: LevelDef = {
  id: "gamlebyen",
  rune: 15,
  name: "Gamlebyen",
  landmark: { nb: "Ruinene", en: "The ruins" },
  place: { nb: "Gamlebyen", en: "Gamlebyen" },
  sky: "night",
  bed: "street",
  fight: "serpent",
  places: [{ kind: "torch", x: 2246, y: 136 }, { kind: "torch", x: 2726, y: 136 }, { kind: "torch", x: 3814, y: 184 }],
  /**
   * The raven (order 156): on the street's first lamp, in the middle of a sentence; by the board in the market; on the flag by the serpent's bench; and from there
   * on the dragon's head of the last longship, out of the way of them both, where he looks on.
   */
  ravens: {
    quiet: true,
    mutters: true,
    perches: [
      { x: 10 * TILE + 9, y: STREET * TILE - 39 }, { flag: 0 }, { flag: 1 }, { flag: 3 }, { x: 205 * TILE + 12, y: MARKET * TILE - 13, talk: "bench" }, { flag: 6 },
      { x: COLS * TILE - 14, y: (QUAY - 2) * TILE - 50, watches: (boss) => (serpentAwake(boss as Serpent) ? { x: neckX(boss as Serpent), up: neckUp(boss as Serpent) } : null) }
    ]
  },
  map: MAP,
  legend: { solid: "#RJ", oneWay: "=", water: "~" },
  risen: { solid: "Z", oneWay: "z" },
  ramps: [],
  carriers: LONGSHIPS,
  timed: [],
  cannons: [],
  // The card's last line: line 2's runes, and with all six, what is left to find.
  cardLine: {
    nb: (n, left) => (n === 6 ? `Seks av seks runer: VIKING. Igjen å finne: ${left === 0 ? "bedre tider." : `${left === 1 ? "én brakteat" : `${left} brakteater`} og bedre tider.`}` : `${["Null", "Én", "To", "Tre", "Fire", "Fem"][n] ?? n} av seks runer på linje 2. Resten ligger langs linja.`),
    en: (n, left) => (n === 6 ? `Six of six runes: VIKING. Still to find: ${left === 0 ? "better times." : `${left === 1 ? "one bracteate" : `${left} bracteates`}, and better times.`}` : `${["None", "One", "Two", "Three", "Four", "Five"][n] ?? n} of six runes on line 2. The rest are along the line.`)
  },
  // Every enemy here keeps the box it had before order 18: growing them cost the sloppy player more than 0.3 hearts a run.
  enemies: keepBoxes(ENEMIES),
  grounds: GROUNDS,
  rules: RULES,
  boss: serpentBoss(SERPENT_DEF),
  // Order 99: its burst when a stomp lands, in its scales' own light.
  bossFlash: SCALE.R,
  // Order 83 (ADR 0065): the serpent's quay framed while it is up; its name on a plate.
  falls: FALLS,
  arena: { x0: SERPENT_DEF.x0, x1: SERPENT_DEF.x1, from: SERPENT_DEF.x0 },
  plate: { name: { nb: "Sjøormen", en: "The sea serpent" }, line: { nb: "Fjordens egen, med neonkam", en: "The fjord's own, neon crest" }, glam: ENEMY.hotPink },
  bossWords: {
    // Its arrival (order 27): the story's line for it (`game/story.ts`).
    wake: { nb: `Vannet ved kaia rører seg.\nDet er noe stort der nede.\n${STORY.nb.boss.serpent}`, en: `The water by the quay stirs.\nSomething large is down there.\n${STORY.en.boss.serpent}` },
    hit: { nb: "Rett i hodet.", en: "Right on the head." },
    beaten: { nb: "Ormen synker. Vannet blir stille.", en: "The serpent sinks. The water goes still." },
    // Shown beside it, each only when it is true; again after ten seconds of nothing, unless he has done it since.
    // Its ball hit him facing it, or went past him: the shield was not up.
    miss: { nb: "Løft skjoldet mens den reiser seg.\nDa går kula tilbake dit den kom fra.", en: "Raise the shield while it rears.\nThe ball goes back where it came from." },
    // Its ball hit his back.
    missTurn: { nb: "Snu deg mot den med skjoldet.\nDet tar bare det som kommer forfra.", en: "Face it with the shield.\nIt only stops what comes from in front." },
    missHead: { nb: "Den ligger svimeslått på kaia.\nHopp opp på hodet dens.", en: "It lies stunned on the quay.\nJump on its head." },
    missTail: { nb: "Halen kommer langs kaia.\nHopp over den.", en: "Its tail comes along the quay.\nJump it." }
  },
  floor: (x) => {
    const c = Math.floor(x / TILE);
    return (c < 138 ? STREET + 2 : c < 176 ? TOWN + 6 : c < 213 ? MARKET + 3 : QUAY + 3) * TILE;
  },
  signs: [
    {
      label: { nb: "Gamlebyen", en: "Gamlebyen" },
      quiet: true,
      lines: { nb: ["Her lå Oslo i seks hundre år.", "Så brant det, og byen flyttet."], en: ["Oslo stood here for six hundred years.", "Then it burned, and the town moved."] }
    },
    {
      label: { nb: "Ruinene", en: "The ruins" },
      lines: { nb: ["Steinene ligger der de falt.", "De fleste."], en: ["The stones lie where they fell.", "Most of them."] }
    },
    {
      label: { nb: "Vannspeilet", en: "The water mirror" },
      quiet: true,
      lines: { nb: ["Her gikk strandkanten.", "Fjorden har flyttet seg siden."], en: ["The shore was here.", "The fjord has moved since."] }
    },
    {
      label: { nb: "Havna", en: "The harbour" },
      lines: { nb: ["Fiskerne snakker om noe i vannet.", "Ingen har sett det tørt."], en: ["The fishermen speak of something in the water.", "No one has seen it dry."] }
    }
  ],
  doors: [{ id: "tbane", tile: "t", sign: "T-banen", href: "#kart" }],
  art: {
    // The mid-ground at 0.6 of the camera (order 81, `alive/midground.ts`), a farther row at 0.5 (order 103): the old town's houses, a church, trees.
    midground: { kinds: ["house", "tree", "church", "house", "tree"], seed: 65, farther: { kinds: ["house", "tree", "house"], stage: [[4112, 4170]] }, old: 168 * TILE, stage: [[4108, 4160, -80], [4280, 4330]] },
    // The near band along the foot of the view (order 81, `alive/band.ts`): the churchyard's stones and grave rails, its grass.
    band: { kinds: ["headstone", "graverail", "grass", "headstone"], seed: 35 },
    // The layer between at 0.8 of the camera, a few nearer at 0.9 (order 103, `alive/between.ts`): the churchyard's trees, its wall and a lamp.
    between: { kinds: ["trunk", "wall", "lamp", "trunk", "birch"], seed: 86, near: { kinds: ["trunk", "lamp"] } },
    // Order 86 (`alive/air.ts`): mist over the ruins, bats and chimney smoke, moths.
    air: { far: ["mist"], mid: ["bats", "smoke"], back: "moths", near: "moths", seed: 36, wind: 0.05 },
    dressed: (his) => hisGamlebyen(his, { street: STREET * TILE, wall: WALL * TILE, bank: BANK * TILE, town: TOWN * TILE, market: MARKET * TILE, quay: QUAY * TILE, flags: [16, 52, 96, 139, 182, 216, 244].map((c) => c * TILE) }),
    // And what a fair does to the night over it (order 143, ADR 0122).
    overhead: () => fairSky([[16, STREET], [52, STREET], [96, BANK], [139, TOWN], [182, MARKET], [216, QUAY], [244, QUAY]].map(([c, r]) => [c * TILE + 4, r * TILE - 30] as const)),
    far: (v) => far(v),
    mid: () => mid(),
    near: () => near(),
    back(v) {
      shown = v.grounds as Ruins | null;
      shownT = v.t;
      endAge = endOf(v);
      calm = dawnOf(v);
      tbaneDoor(v.doors.get("tbane"));
      // The modern street's lamps; the medieval town's torches from the town wall on.
      for (const c of STREET_LAMPS) streetLamp(c * TILE + 8, STREET * TILE);
      church();
      bishop();
      townWall();
      for (const [cs, row] of TORCHES) for (const c of cs) torch(c * TILE + 6, row * TILE, v.t, isOut(c));
      market(v.t);
      drawAnswers(ANSWERS, v, "back");
      // The dig in the park: a rope round it on stakes.
      for (const x of [23 * TILE + 12, 26 * TILE + 2]) R(x, STREET * TILE - 10, 2, 10, G.timber);
      R(23 * TILE + 12, STREET * TILE - 9, 2 * TILE + 6, 1, G.rope);
      // The tower that builds itself: courses of stone under its top, down to the bank.
      const s = v.grounds as Ruins | null;
      if (s) for (let y = s.y + 6; y < TOWER.low; y += 8) R(TOWER.x + 2, y, TOWER.w - 4, 7, (y >> 3) % 2 ? G.risen : mix(G.risen, G.stone, 0.4));
      lastLongship(v.t);
    },
    front(v) {
      pools();
      reflections(v);
      closing(v);
      sinking(v);
      const s = v.grounds as Ruins | null;
      if (s) {
        R(TOWER.x, s.y, TOWER.w, 6, G.risen);
        R(TOWER.x, s.y, TOWER.w, 1, G.risenLight);
      }
      const sp = v.boss as Serpent | null;
      if (sp) {
        ballArt(sp, v.t);
        runeRising(sp, v, RUNE_AT);
      }
    },
    carrier(i, at) {
      longship(at.x, at.y, LONGSHIPS[i].w);
    },
    edge: ["#f1eee6", "#0c0f1c"],
    ground: (c) => (c < 99 ? { top: G.grass, dot: G.grassDark, fill: G.earth } : { top: G.cobble, dot: G.cobbleDark, fill: G.earth, kind: "setts" }),
    // On an upright screen (order 45): the night: stars thinning toward the horizon, the northern lights' curtains rising, a
    // cloud or two; under the old town, its stones and roots, darkening.
    sky: (v, top) => {
      skyBand(v, { stars: 80, curtains: ROWS * TILE - 4 * TILE - 34, streaks: 3, far: 2, haze: 80, windows: 30, glow: "#5a4868", bands: 5, plane: true, low: 2, near: 2, seed: 13, cirrus: 2 }, top);
      dawnAbove(v);
    },
    under: (_v, m) => {
      mooring();
      underBand(m, UNDER);
    },
    tile(t, c, r, x, y, map) {
      if (t === "~") return calmWater(c, r, x, y, map);
      if (t === "Z" || t === "z") stoneTile(c, r, x, y, t === "Z");
      else if (t === "R") oldStone(c, r, x, y, map);
      else if (t === "J") quayPlank(c, r, x, y, map);
      else return false;
      return true;
    },
    ledges: { "=": BOARDS },
    enemy(e, v) {
      if (!e.alive) return false;
      if (e.def.look === "guard") guardArt(e);
      else if (e.def.look === "archer") archerArt(e, v);
      else if (e.def.look === "goose") drawFoe(e, foeFrame(e, v.t, GOOSE), GOOSE.w, GOOSE.h, true);
      else if (e.def.look === "dog") drawFoe(e, foeFrame(e, v.t, DOG), DOG.w, DOG.h, true);
      else return drawLook(e, v.t);
      return true;
    },
    shot(s, v) {
      arrowArt(s, v.t);
      return true;
    },
    boss: (state, v) => serpentArt(state as Serpent, v)
  }
};

