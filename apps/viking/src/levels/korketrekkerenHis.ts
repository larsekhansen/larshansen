import { ctx, mix, view } from "@larshansen/pixelkit/paint";
import { ENEMY as E, INK, PLANTS } from "@larshansen/pixelkit/palette";
import * as K from "@larshansen/pixelkit/swatches/sledge";
import { DRESSED, FADE, PLAIN, nightWorn, since, wornIn, type Worn } from "../alive/dressed";
import type { Frame } from "../alive/frames";
import { inkOf, room, written } from "../alive/pixels";
import { Shelf } from "../alive/shelf";
import type { Pix } from "../alive/wig";
import type { LevelDef, View } from "./types";

// What Loki has done to Korketrekkeren (order 140, ADR 0119): he has had himself built in snow at the top, larger than life. The head comes off.

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type XY = readonly [number, number];

// --- Snow: round strokes on one grid, lit from the low sun on the left ------------------------------------------------------------------------------

/** His snow, from the shade under it to where the sun is on it. */
const SNOW = ["#8088ae", "#a3aaca", "#c9cfe2", "#eef1f8", "#ffffff"] as const;
const LIGHT = [-0.52, -0.66, 0.54] as const;
/** The tone at a place on a ball: `nx`, `ny` from its middle, 1 at its edge. */
function toneAt(nx: number, ny: number): number {
  const q = Math.min(1, nx * nx + ny * ny);
  const v = nx * LIGHT[0] + ny * LIGHT[1] + Math.sqrt(1 - q) * LIGHT[2];
  return v > 0.78 ? 4 : v > 0.36 ? 3 : v > 0.02 ? 2 : v > -0.36 ? 1 : 0;
}
type Stroke = readonly [a: XY, b: XY, r0: number, r1?: number];
/** Strokes of snow, the later over the earlier, each round by itself. */
function snow(p: Pix, all: readonly Stroke[]) {
  for (const [[ax, ay], [bx, by], r0, r1 = r0] of all) {
    const [dx, dy] = [bx - ax, by - ay];
    const l2 = dx * dx + dy * dy || 1e-6;
    const r = Math.max(r0, r1);
    for (let y = Math.max(0, Math.floor(Math.min(ay, by) - r)); y <= Math.min(p.h - 1, Math.ceil(Math.max(ay, by) + r)); y++)
      for (let x = Math.max(0, Math.floor(Math.min(ax, bx) - r)); x <= Math.min(p.w - 1, Math.ceil(Math.max(ax, bx) + r)); x++) {
        const u = Math.max(0, Math.min(1, ((x + 0.5 - ax) * dx + (y + 0.5 - ay) * dy) / l2));
        const own = r0 + (r1 - r0) * u;
        const [ex, ey] = [x + 0.5 - ax - dx * u, y + 0.5 - ay - dy * u];
        if (Math.hypot(ex, ey) <= own) p.c[y * p.w + x] = SNOW[toneAt(ex / own, ey / own)];
      }
  }
}

// --- Drawings, a letter a pixel -------------------------------------------------------------------------------------------------------------------------

const wood = (k: number) => (k < 0 ? mix(K.sledgeWood, INK, -k) : mix(K.sledgeWood, "#ffffff", k));
const INKS: Record<string, string> = {
  // His: pinks, plums, limes.
  k: E.line, H: E.hotPink, h: E.magenta, P: E.plumLight, p: E.plum, d: E.plumDark, L: E.lime, l: E.poison, U: E.purple, u: E.purpleDark, F: "#f4fbff", T: "#8fc3dc", t: "#5a93b4",
  // The evening's: snow, spruce, wood, wool, brass.
  W: SNOW[4], V: SNOW[3], w: SNOW[2], v: SNOW[1], x: SNOW[0],
  G: PLANTS.spruce, g: mix(PLANTS.spruce, INK, 0.3), m: mix(PLANTS.spruce, "#ffffff", 0.2),
  B: K.logs, b: K.logsLight, n: mix(K.logs, INK, 0.45), S: wood(0.25), s: wood(0), r: wood(-0.4), j: wood(-0.22), J: wood(-0.42),
  c: "#d9763a", C: "#c9964a", D: "#8f6430", N: "#33506e", M: "#4a7396", O: "#26323f", R: "#7a3b3b", Q: "#9c5148", A: "#e8b899", a: "#b98268", y: "#ffd27a", Y: "#fff0c4", z: "#e49a45", I: "#5c6478", i: "#8e97ab"
};
type Art = readonly string[];
const TAKEN = {
  flag: [
    "UU.....................", "UUHHHHHHHHHHHHHHHHHH...", "UUHLHHHHLLHHLHHLHLHHHH.", "UUHLHHHLHHLHLHLHHLHHHHH", "UUHLHHHLHHLHLLHHHLHHHH.", "UUHLHHHLHHLHLHLHHLHHHHH", "UUHLLLHHLLHHLHHLHLHHHH.",
    "UUhhhhhhhhhhhhhhhhhh...", "uu.....................", "uu.....................", "uu.....................", "uu.....................", "uu.....................", "uu....................."
  ],
  snowman: [
    "....H..H..H.....", "..HHHHHHHHHH....", ".HHPHHHHHHHHH...", "HHPHHHHHHHHHhh..", ".HHHWWWWWWHHh...", "HHkkkkkkkkkkHh..", ".HWkUkWWkUkwh...", "..WWWWccWWWw....", "b.WWWWWccWww..b.", ".b.wWWWWWww..b..", "..bbwWWWwwbbb...", "...WWWWWWWw.....", "..WWWkWWWWWw....", "..WWWWWWWWWw....",
    "..WWWWWWWWwv....", "...WWWWWWwv....."
  ],
  speaker: [
    "LLLLLLLLLLLLLLLL", "LddddddddddddddL", "LdddddHHHHdddddL", "LddddHkkkkHddddL", "LddddHkLLkHddddL", "LddddHkkkkHddddL", "LdddddHHHHdddddL", "LddddHHHHHHddddL", "LddHHHhhhhHHHddL", "LdHHhhkkkkhhHHdL", "LdHhhkkkkkkhhHdL", "LdHhkkkLLkkkhHdL", "LdHhkkkLLkkkhHdL", "LdHhhkkkkkkhhHdL",
    "LdHHhhkkkkhhHHdL", "LddHHHhhhhHHHddL", "LddddHHHHHHddddL", "LddddddddddddddL", "LLLLLLLLLLLLLLLL"
  ],
  spruce: [
    "......G......", ".....WGg.....", ".....mGg.....", "....WmGGg....", "...WWmGGgg...", ".....mGg.....", "....WmGGg....", "...WWGGGGg...", "..WWmGGGGgg..", "....mGGGg....", "...WmGGGGg...", "..WWGGGGGGg..", ".WWmGGGGGGgg.", "....mGGGg....", "...mGGGGGgg..", "..WWGGGGGGgg.", ".WWGGGGGGGGgg", "......bB.....",
    "......bB.....", "......bB.....", "......bB....."
  ],
  tub: [
    "..FFFFFFFFFFFFFFFFFFFFF...", ".FTTTTFFTTTTTFTTTTTFFTTF..", "PPPPPPPPPPPPPPPPPPPPPPPPPP", "pHHpHHHpHHHpHHHpHHHpHHHphh", ".HHpHHHpHHHpHHHpHHHpHHhph.", ".LLLLLLLLLLLLLLLLLLLLLLll.", ".HHpHHHpHHHpHHHpHHHpHHhph.", ".HHpHHHpHHHpHHHpHHHpHHhph.", "..HpHHHpHHHpHHHpHHHpHHhp..",
    "..LLLLLLLLLLLLLLLLLLLLll..", "..HpHHHpHHHpHHHpHHHpHHhp..", "..HpHHHpHHHpHHHpHHHpHHhp..", "...pHHHpHHHpHHHpHHHpHHh..."
  ]
} as const satisfies Record<string, Art>;
type Taken = keyof typeof TAKEN;

/** What the evening has: each its feet on its last row. */
const QUIET = {
  // Two pairs of skis stood in the snow with their poles, a rucksack against them, a flask with its cup off: they will be back in a minute.
  skis: [
    "...S..S.........S.S.....", "..Ss.Ss........Ss.Ss....", "..Ss.Ss........Ss.Ss....", "...s..s.i.....i.s.s.....", "...Ss.SsC..i..CSs.Ss....", "...Ss.Ssi..C..iSs.Ss....", "...Ss.Ssi..i..iSs.Ss....", "...Ss.Ssi..i..iSs.Ss....", "...Ss.Ssi..i..iSs.Ss....", "...Ss.Ssi..i..iSs.Ss....",
    "...Ss.Ssi..i..iSs.Ss....", "...OO.OOi..i..iOO.OO....", "...Ss.SsNNNNNNNOO.OO....", "...Ss.SNMMMMMMNNs.Ss....", "...Ss.SNMMMMMMMNs.Ss....", "...Ss.NMDMMMMDMNs.Ss....", "...Ss.NMDMMMMDMNs.Ss.ii.", "...Ss.NNNNNNNNNNN.Ss.ii.", "...Ss.NMMCMMCMMMNsSs.IiQ", "...Ss.NMMDMMDMMMNsSs.IIQ",
    "...Ss.NMMMMMMMMMNsSs.IIQ", "..wSs.NNMMMMMMNNNsSs.II.", ".VWWWwvNNNNNNNNNvSswvIIv", "vvwwwvvvvvvvvvvvvvvvvvvv"
  ],
  // A hare in its winter coat, sat up to look; and with its ears laid.
  hare: ["....k...k.......", "....Wv..Wv......", "....WWv.WWv.....", "....WWv.WWv.....", ".....WWvWWv.....", ".....WWWWWv.....", ".....VWWWWWw....", "....VWWWkWWWw...", "....VWWWWWWWk...", "....VWWWWWWw....", ".....VWWWww.....", "....VWWWWWw.....", "...VWWWWWWWw....", "..VWWWWVWWWw....", "..VWWWVWWWww....", ".VVWWWVWWWwv....", "WVVWWWWVWWVWw...", ".vvvvvvvvvvvvv.."],
  hareLow: ["................", "................", "................", "................", "................", "................", "................", "................", "................", "................", "kvv.............", ".WWWVVVVww......", "..vWWWWWWWWw....", ".VWWWWWWWkWWw...", "VWWWWWWWWWWWk...", "WWWWWWWWWWWw....", "VVWWWVWWWVWw....", ".vvvvvvvvvvvvv.."],
  hareLeaps: ["................", "................", "................", "................", "................", "................", "kv..............", ".kWWv...........", "...WWWVVVww.....", "..vWWWWWWWWWw...", ".VWWWWWWWWkWWk..", "VWWWWVVVWWWWw...", "WWw.......WWWw..", "Ww..........wWw.", "................", "................", "................", "................"],
  // The snowman the children made: a cap somebody will miss, somebody's scarf.
  snowman: [
    ".......WW.......", "......WWV.......", ".....NMMNN......", "....NMMMMNN.....", "...NMMMMMMNN....", "...CCCCCCCCC....", "...WWWWWWWWw....", "..WWkWWWkWWwv...", "..WWWWccWWWwv...", "..WWWWWcccWwv...", "b..WWkWWkWwv...b", ".b..WWkkWwv..bb.", "..bCCCCCCCDDb...", "...WCDCCCDDv....", "..WWWCDWWWwwv...", ".WWWWCCWkWWwwv..",
    ".WWWWDCWWWWwwv..", ".WWWWWWWkWWwwv..", ".WWWWWWWWWWwvv..", "..WWWWWWWWwwv...", ".vvVVVVVVVvvvvv."
  ],
  // A cabin with its lamp lit.
  cabin: [
    "................................nnn.............", "...............................VWWWw............", "................................nBn.............", ".............VWWWWWWWWWWWWWWWWWVnBnw............", "...........VWWWWWWWWWWWWWWWWWWWWWWWWw...........", ".........VWWWWWWWWWWWWWWWWWWWWWWWWWWWw..........",
    ".......VWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWw.........", ".....VWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWw........", "...VWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWw.......", "..VWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWw......", "..vwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwv.....", "....nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn.......",
    ".....bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbB.......", ".....BBBBBBBBBSSSSSSSSSSSSBBBBBBBrrrrrrBB.......", ".....bbbbbbbbbSyyyyyyyyyySbbbbbbbrBBBBrbB.......", ".....BBBBBBBBBSyYYYyyYYYySBBBBBBBrBBBBrBB.......", ".....nnnnnnnnnSyYYYyyYYYySnnnnnnnrBBBBrnn.......", ".....bbbbbbbbbSyyyyyyyyyySbbbbbbbrBBBBrbB.......",
    ".....BBBBBBBBBSyYYyyyyYYySBBBBBBBrBBCBrBB.......", ".....nnnnnnnnnSyYQQyyyYYySnnnnnnnrBBBBrnn.......", ".....bbbbbbbbbSyyQQyyyyyySbbbbbbbrBBBBrbB.......", ".....BBBBBBBBWWWWWWWWWWWWWWBBBBBBrBBBBrBB.......", ".....nnnnnnnnnnnnnnnnnnnnnnnnnnnnrBBBBrnn.......", "...VWWWwbbbbbbbbbbbbbbbbbbbbbbbbbrBBBBrVWWw.....",
    "..VWWWWWWWwBBBBBBBBBBBBBBBBVWWWwvvvvvvVWWWWWw...", ".vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv."
  ],
  // The winter's wood in its stack under the snow, and an old sledge stood against it.
  stack: [
    "...VWWWWWWWWWWWWWWWWWWWWWWWw....", "..VWWWWWWWWWWWWWWWWWWWWWWWWWw...", "..VWWWWWWWWWWWWWWWWWWWWWWWWWw...", "..vwwwwwwwwwwwwwwwwwwwwwwwwwv...", "...jjnjjjnjjnjjjnjjnjjjnjjnn....", "...jJnjJJnjJnjJJnjJnjJJnjJnn....", "...nnnnnnnnnnnnnnnnnnnnnnnnn....", "...jjjnjjnjjjnSSnnnnnSSnjjnn....", "...jJJnjJnjJnSrrSnnnSrrSjJnn....",
    "...nnnnnnnnnnSrnSnnnSrnSnnnn....", "...jjnjjjnjjnSrSSSSSSSrSjjjn....", "...jJnjJJnjJnnnSsssssSnnjJJn....", "...nnnnnnnnnnnnSnnnnnSnnnnnn....", "...jjjnjjnjjjnnSSSSSSSnnjjnn....", "...jJJnjJnjJJnnSsssssSnnjJnn....", "...nnnnnnnnnnnnSnnnnnSnnnnnn....", "...jjnjjjnjjnjnSSSSSSSnnjjjn....", "...jJnjJJnjJnjnSsssssSnnjJJn....",
    "...nnnnnnnnnnnnSnnnnnSnnnnnn....", "...jjjnjjnjjjnnSSSSSSSnnjjnn....", "...jJJnjJnjJJnnSsssssSnnjJnn....", "...nnnnnnnnnnnnSnnnnnSnnnnnn....", "...jjnjjjnjjnjnSSSSSSSnnjjjn....", "...jJnjJJnjJnjnSsssssSnnjJJn....", "...nnnnnnnnnnnnSnnnnnSnnnnnn....", "...jjjnjjnjjjnnSnnnnnSnnjjnn....", "...jJJnjJnjJJnnSnnnnnSnnjJnn....",
    "...nnnnnnnnnnnnSnnnnnSnnnnnn....", "...jjnjjjnjjnjnSnnnnnSnnjjjn....", "...jJnjJJnjJnjnSnnnnnSnnjJJn....", "...nnnnnnnnnnnnnnnnnnnnnnnnn....", "...jjjnjjnjjjnjjnjjjnjjnjjnn....", "...jJJnjJnjJJnjJnjJJnjJnjJnn...."
  ],
  // A lantern of snowballs with a candle in it; and before anybody has lit it.
  lantern: ["......VW......", ".....VWWw.....", ".....vwwv.....", "....VWvzVw....", "...VWWzzWWw...", "...vwzyyzwv...", "..VWzyYYyzVw..", ".VWWzyYYyzWWw.", ".vwwzzyyzzwwv.", "VWvzWWzzWWzvVw", "WWWVWWWWWWVWWw", "vwwvwwwvwwwvwv"],
  unlit: ["......VW......", ".....VWWw.....", ".....vwwv.....", "....VWvxVw....", "...VWWxxWWw...", "...vwxxxxwv...", "..VWxxxxxxVw..", ".VWWxxiixxWWw.", ".vwwxxiixxwwv.", "VWvxWWxxWWxvVw", "WWWVWWWWWWVWWw", "vwwvwwwvwwwvwv"],
  // The way home: one on foot with the rope over a shoulder, and on the sledge the one who has fallen asleep.
  home: [
    "...............................NNNN.....", "..............................NMMMNN....", "..............................CCCCCC....", "..............................AAAAAa....", "..............................AkAAAa....", "..............................QQQQQQ....", ".............................QQRQQQR....", "............................RRQQRRRRR...",
    "............................RRRRRRRRR...", "............................RRRRRRRRRR..", "............................RRRRRRRRRR..", "...........................CARRRRRRRRR..", "...CC.....................C.RRRRRRRRRR..", "..LLLL...................C..RRRRRRRRR...", ".CCCCCC................CC...RRRRRRRRR...", ".AAAAaMM..............C......OOOOOOOO...",
    ".AkAAaMMMM..........CC.......OOOO.OOO...", "..AAAMMMMMMMM......C.........OOO..OOO...", "..NNMMMMMMMMMMNN.CC..........OOO..OOO...", ".NNNNMMMMMNNNNNOOC...........OOO..OOO...", ".SSSSSSSSSSSSSSSSSS..........OOO..OOO...", ".s.s....s....s..s.s..........DDDD.DDDD..", "rrrrrrrrrrrrrrrrrr...........DDDDDDDDDD.", "vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv"
  ]
} as const satisfies Record<string, Art>;

const artPix = (his: His, art: Art): Pix => {
  const p = his.pix(art[0].length, art.length);
  his.rows(p, 0, 0, art, INKS);
  return p;
};

// --- Himself, in snow -----------------------------------------------------------------------------------------------------------------------------------

const HEAD_W = 30;
/** His head as it was built: a ball of snow, his own hair, his own shades; its middle at the picture's. */
function headPix(his: His, askew = false): Pix {
  const w = HEAD_W;
  const p = his.pix(w, w);
  const m = w / 2;
  his.wig(p, m, m - 1.5, { up: 10.5, side: 10, down: 8.5, big: 0.52, locks: 11 });
  const q = his.pix(w, w);
  snow(q, [[[m, m + 1.4], [m, m + 1.4], 6.1]]);
  // His fringe hangs over the brow.
  q.c.forEach((c, i) => c && Math.floor(i / w) > m - 3.2 + (((i % w) * 5) % 3) && (p.c[i] = c));
  if (askew) his.rows(p, m - 6, m - 2, ["kkkk........", "kUHkkkk.....", "kUUhkkkkkk..", ".kkk..kUHhkk", "......kUUhk.", ".......kkk.."], INKS);
  else his.rows(p, m - 6, m - 1, ["kkkkkkkkkkkk", "kUHhkkkkUHhk", "kUUhk..kUUhk", ".kkk....kkk."], INKS);
  // A smile that thinks well of itself.
  his.rows(p, m - 2, m + 4, ["....h", "h..hh", ".hhh."], INKS);
  return p;
}
const [BODY_W, BODY_FOOT] = [58, 40];
/** Where the head sat: over the picture's foot, and across it. */
const NECK = { x: 26, up: 32 };
/** The rest of him: a hand on a hip, the other to the stars. */
function bodyPix(his: His): Pix {
  const p = his.pix(BODY_W, BODY_FOOT + 2);
  const f = BODY_FOOT;
  // The mound he stands on, his legs apart, his flares.
  snow(p, [[[12, f + 1], [46, f + 1], 4.5]]);
  snow(p, [[[24, 24], [17, 34], 4.2, 5.6], [[28, 24], [37, 34], 4.2, 5.6]]);
  // The arm behind, its elbow out; his chest and hips; the arm that points.
  snow(p, [[[21, 13], [12, 18], 3.2], [[12, 18], [19, 23], 2.9]]);
  snow(p, [[[26, 24], [26, 21], 6.2, 6], [[26, 20], [26, 14], 5.8, 7.6]]);
  snow(p, [[[32, 12], [42, 6.5], 3.5, 3], [[42, 6.5], [49, 2.8], 2.8, 2.1], [[49, 2.8], [53.5, 1.6], 1.1]]);
  // A thumb; the collar; a belt with a star for a buckle.
  snow(p, [[[47, 3], [46.4, 0.8], 1]]);
  his.rows(p, 20, 21, ["hHHHHHLHHHHhh", ".hhHHLLLHhhh.", "......L......"], INKS);
  his.rows(p, 22, 7, ["W.......w", "WW.....ww", ".WWw.www.", "..WWwww..", "....w...."], INKS);
  return p;
}

// --- The ball ----------------------------------------------------------------------------------------------------------------------------------------------

/** Where five points of a pixel are, from its middle: a drawing that is turned keeps its lines by taking what most of them are on. */
const FIVE = [0, 0, -0.33, -0.33, 0.33, -0.33, -0.33, 0.33, 0.33, 0.33];
const five = ["", "", "", "", ""];
/** The colour of a drawing at a place of it (its first pixel 0..1), turned so that a step right is (c, s) of it. */
function most(art: Art, u: number, v: number, c: number, s: number): string | null {
  for (let i = 0; i < 5; i++) {
    const [dx, dy] = [FIVE[i * 2], FIVE[i * 2 + 1]];
    five[i] = art[Math.floor(v - dx * s + dy * c)]?.[Math.floor(u + dx * c + dy * s)] ?? ".";
  }
  let [best, n] = [".", 0];
  for (let i = 0; i < 4 && n < 3; i++) {
    let k = 1;
    for (let j = i + 1; j < 5; j++) if (five[j] === five[i]) k++;
    if (k > n) (best = five[i]), (n = k);
  }
  return best === "." ? null : INKS[best];
}

/** One of the ball's sizes: its radius, what sticks out of it (which, at what angle of its own, how deep in), and whether his lamps are round it. */
interface Size {
  r: number;
  has: readonly (readonly [Taken, angle: number, sunk: number])[];
  lamps?: boolean;
}
/** How many of his lamps go round it. */
const LAMPS_ON = 7;
const RIM = 16;
const boxOf = (z: Size) => Math.ceil(z.r + (z.has.length ? RIM : 8)) + 1;
/** How far each pixel of a box is from its middle, and at what angle: the same for all the turns of one size, so reckoned once (the last three kept). */
const POLAR = new Map<number, { d: Float64Array; w: Float64Array; rows: number }>();
function polar(m: number) {
  let q = POLAR.get(m);
  if (!q) {
    if (POLAR.size > 2) POLAR.delete(POLAR.keys().next().value!);
    POLAR.set(m, (q = { d: new Float64Array(m * m * 4), w: new Float64Array(m * m * 4), rows: 0 }));
  }
  return q;
}
/**
 * The ball, turned `a` (radians, clockwise): his head at its hub, and round it what it has taken. The light does not turn with it. Made a few rows
 * at a time (`rows(n)`, true when it is done), so no one frame has the whole of it to do.
 */
export function ballIn(his: His, z: Size, a: number, head: Pix): { p: Pix; rows(n: number): boolean } {
  const { r } = z;
  const m = boxOf(z);
  const w2 = m * 2;
  const hr = HEAD_W / 2;
  if (r < 7.5) return { p: his.turn(head, (a * 180) / Math.PI, hr, hr, w2, w2, m, m), rows: () => true };
  const p = his.pix(w2, w2);
  const [ca, sa] = [Math.cos(a), Math.sin(a)];
  const things = z.has.map(([what, at, sunk]) => ({ art: TAKEN[what] as Art, c: Math.cos(at + a), s: Math.sin(at + a), from: r - sunk, w: TAKEN[what][0].length }));
  // Farther out than this there is nothing: neither snow, nor his head, nor the end of what sticks out.
  const reach = things.reduce((q, t) => Math.max(q, Math.hypot(t.from + t.art.length + 1, t.w / 2 + 1)), Math.max(r + 1.1, hr * 1.4143)) + 0.01;
  const far = polar(m);
  let y = 0;
  const row = () => {
    const dy = y + 0.5 - m;
    if (far.rows <= y) {
      for (let x = 0; x < w2; x++) (far.d[y * w2 + x] = Math.hypot(x + 0.5 - m, dy)), (far.w[y * w2 + x] = Math.atan2(dy, x + 0.5 - m));
      far.rows = y + 1;
    }
    for (let x = 0; x < w2; x++) {
      const dx = x + 0.5 - m;
      const d = far.d[y * w2 + x];
      if (d > reach) continue;
      // His head, at the hub, small as it was.
      const [hx, hy] = [Math.floor(dx * ca + dy * sa + hr), Math.floor(-dx * sa + dy * ca + hr)];
      const his1 = hx >= 0 && hx < HEAD_W && hy >= 0 && hy < HEAD_W ? head.c[hy * HEAD_W + hx] : null;
      let c = his1;
      if (!c && d < r + 1.1) {
        const w = far.w[y * w2 + x] - a;
        // Its rim is lumpy, and the lumps go round.
        const edge = r + 0.55 * Math.sin(w * 5) + 0.45 * Math.sin(w * 8 + 1.3);
        if (d <= edge) {
          let t = toneAt(dx / edge, dy / edge);
          // A ball that has been rolled is wound: one line of shade from the head out, going round with it.
          const turns = d > 9 && d < edge - 2 ? (d - (w / (Math.PI * 2)) * 8 + 0.7 * Math.sin(w * 3)) / 8 : 0.5;
          if (turns - Math.floor(turns) < 0.13) t = Math.max(0, t - 1);
          c = SNOW[t];
          // His lamps' wire, wound round it, slack between them.
          if (z.lamps) {
            const part = ((w / (Math.PI * 2)) * LAMPS_ON + LAMPS_ON * 2) % 1;
            if (Math.abs(d - (r - 5.5 - 2.2 * Math.sin(part * Math.PI))) < 0.6) c = "#5f5a8a";
          }
        }
      }
      // What it has taken sits in its rim; what it presses under it is in the snow.
      if (!his1 && d > r - 3 && dy <= r + 1)
        for (const q of things) {
          const out = dx * q.c + dy * q.s - q.from;
          const side = -dx * q.s + dy * q.c;
          if (out < -1 || out > q.art.length + 1 || Math.abs(side) > q.w / 2 + 1) continue;
          c = most(q.art, side + q.w / 2, q.art.length - out, -q.s, q.c) ?? c;
        }
      p.c[y * w2 + x] = c;
    }
  };
  return {
    p,
    rows(n) {
      for (; n > 0 && y < w2; n--, y++) row();
      return y >= w2;
    }
  };
}

// --- Its way --------------------------------------------------------------------------------------------------------------------------------------------------

/** What of the level it goes by (handed in: the level's file asks for this one). */
export interface Places {
  /** Where he sits on the sledge, and where it stops. */
  ride: { from: number; to: number };
  gap: { from: number; to: number };
  /** The snow at the top and at Midtstuen; the run's own surface between. */
  top: number;
  end: number;
  trackY(x: number): number | null;
  /** Where the seven flags stand. */
  flags: readonly number[];
}

type P = readonly [x: number, y: number];
/** A line through points, never turning back between two that go the same way (Fritsch and Carlson). */
function curve(ps: readonly P[]): (x: number) => number {
  const n = ps.length;
  const h = ps.slice(1).map((p, i) => p[0] - ps[i][0]);
  const d = ps.slice(1).map((p, i) => (p[1] - ps[i][1]) / h[i]);
  const m = ps.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (3 * (h[i - 1] + h[i])) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i])));
  return (x) => {
    if (x <= ps[0][0]) return ps[0][1];
    if (x >= ps[n - 1][0]) return ps[n - 1][1];
    let i = 0;
    while (x > ps[i + 1][0]) i++;
    const t = (x - ps[i][0]) / h[i];
    const [t2, t3] = [t * t, t * t * t];
    return (2 * t3 - 3 * t2 + 1) * ps[i][1] + (t3 - 2 * t2 + t) * h[i] * m[i] + (3 * t2 - 2 * t3) * ps[i + 1][1] + (t3 - t2) * h[i] * m[i + 1];
  };
}

/**
 * Where the ball is, from where he is: he cannot stop on the ride, so his place is as good as a clock, and nothing has to be remembered. It has a
 * mind of its own: it waits just ahead of him at a flag, throws itself at the next thing of his, is heavy after it, and then in a hurry again.
 */
const WAY: P[] = [
  [500, 600], [532, 606], [600, 690], [680, 746], [712, 768], [760, 852], [806, 922], [838, 951], [880, 1022], [936, 1064], [966, 1080], [1010, 1146], [1080, 1180], [1124, 1196], [1160, 1212], [1205, 1285], [1250, 1345], [1340, 1410], [1400, 1464], [1440, 1522], [1550, 1678], [1680, 1798],
  [1796, 1866], [1828, 1880], [1868, 1955], [1910, 2020], [2000, 2076], [2050, 2124], [2110, 2178], [2160, 2248], [2240, 2362], [2340, 2412], [2370, 2426], [2400, 2474], [2440, 2520], [2520, 2590], [2600, 2650], [2660, 2676], [2682, 2694], [2700, 2730], [2722, 2770],
  [2796, 2836], [2816, 2848], [2906, 2948], [2990, 3052], [3100, 3186], [3200, 3298], [3284, 3348], [3310, 3366], [3340, 3410], [3380, 3462], [3420, 3478], [3450, 3535], [3500, 3610], [3560, 3650], [3640, 3722], [3700, 3784], [3780, 3888], [3908, 3950], [3922, 3963], [3942, 4014], [3961, 4052],
  [3978, 4078], [3994, 4092], [4004, 4094], [4005, 4094]
];
const ballX = curve(WAY);
/** Where he is when it is at x. */
function whenAt(x: number): number {
  let [a, b] = [WAY[0][0], WAY[WAY.length - 1][0]];
  for (let k = 0; k < 24; k++) ballX((a + b) / 2) < x ? (a = (a + b) / 2) : (b = (a + b) / 2);
  return a;
}
/** Its sizes: from where on its way, its radius upright and on its side, how many of the things below it has. */
const SIZES: readonly (readonly [from: number, up: number, side: number])[] = [
  [0, 7, 7], [680, 8.5, 8], [800, 9.5, 9], [951, 10.5, 9.8], [1080, 11.5, 10.5], [1240, 12.7, 11.2], [1283, 14, 12.4], [1600, 15, 13], [1915, 17, 14.3], [1990, 18.3, 15], [2165, 18.6, 15.7], [2457, 21.6, 16.2], [2620, 22.2, 16.4], [2728, 24.2, 18], [3150, 26, 19.3], [3478, 28.6, 20.3], [3750, 30.5, 21]
];
const sizeOf = (x: number) => {
  let i = 0;
  while (i + 1 < SIZES.length && SIZES[i + 1][0] <= x) i++;
  return i;
};
/**
 * What it takes up: which, where it is right over it (upright, and on its side, where it is smaller and has gone further round: a few pixels either
 * way, so that they come to sit well apart), how deep it sits in the snow, and the flag that lets it (the small spruce is nobody's).
 */
const TAKES: readonly { what: Taken; x: { up: number; side: number }; sunk: number; flag: number }[] = [
  { what: "flag", x: { up: 1286, side: 1275 }, sunk: 5, flag: 1 },
  { what: "snowman", x: { up: 1917, side: 1925 }, sunk: 4, flag: 2 },
  { what: "spruce", x: { up: 2160, side: 2171 }, sunk: 8, flag: 2 },
  { what: "speaker", x: { up: 2454, side: 2448 }, sunk: 8, flag: 3 },
  { what: "tub", x: { up: 2723, side: 2729 }, sunk: 5, flag: 4 }
];
/** How much wider it rolls with so many things sticking out of it: upright, and on its side, where they are larger on it. */
const OUT = { up: [0, 5, 7, 8, 9, 10], side: [0, 6, 9, 11, 13, 15] };
const LAMPS_AT = 3478;
/** How far below the run's surface it touches the snow: upright, and on its side, where there is less room under the run. */
const DEEP = {
  up: curve([[560, 60], [760, 50], [1200, 52], [1400, 60], [1900, 65], [2480, 71], [2640, 71], [2740, 74], [2800, 78], [2870, 88], [2960, 90], [3300, 80], [3460, 84], [4094, 88]]),
  side: curve([[560, 56], [700, 48], [1200, 50], [1400, 54], [1900, 56], [2480, 60], [2640, 58], [2740, 59], [2800, 64], [2870, 72], [2960, 71], [3300, 67], [3460, 66], [4094, 68]])
};
const TURNS = 24;

/** What stands on the near slope beside its way: where its middle is, and how far under the run its foot. */
const STATUE = 573;
const BANNER = { x: 1223, w: 60, h: 27 };
const PINS = [[1895, 0], [1909, 4], [1908, -4], [1924, 6], [1923, -1]] as const;
const LEFT_STANDING = 1962;
const BANK = { x: 2165, w: 108, h: 46 };
const STUMP = 1492;
/** Humps in its way, where it is when he goes over the three in the run: they take them together. */
const HUMPS = [766, 951, 1080];
const TUB = 2728;
const LAMPS = { x: 3376, w: 70 };
const TAPE = { x: 3990, w: 22 };
/** The second hare: where it sits, in the ball's way; how near it lets it come; where he is as it turns aside; and where it sits then. */
const HARE = { at: 3724, near: 46, to: 3700, sits: 3874 };
/** Where it stops and falls apart: near enough that he who lets go when the sledge has stopped has all of it in the picture, upright too. */
const HEAP = 4094;
/** Where it stands at each flag with reduced motion (at the last it is the heap). */
const STILL = [606, 1290, 1935, 2470, 2738, 3480];
/** When he falls apart, in steps of the last flag's own clock at the heap; and when his head has come to rest on it. */
const BREAKS = 112;
const RESTS = 164;

export function hisSnow(his: His, at: Places) {
  const { clamp, smooth, R } = his;
  const X0 = 440;
  const X1 = 4360;
  /** The near slope follows the run, but for its steps and its bumps; over the gap it is where the run would be. */
  const flat = (x: number) => (x < at.ride.from ? at.top : x >= at.ride.to ? at.end : (at.trackY(x) ?? at.trackY(at.gap.from - 4)! + ((x - at.gap.from) / (at.gap.to - at.gap.from)) * (at.trackY(at.gap.to)! - at.trackY(at.gap.from - 4)!)));
  const line = Float32Array.from({ length: X1 - X0 }, (_, i) => {
    let [s, w] = [0, 0];
    for (let k = -24; k <= 24; k += 4) (s += flat(X0 + i + k) * (25 - Math.abs(k))), (w += 25 - Math.abs(k));
    return s / w;
  });
  const ground = (x: number) => line[clamp(Math.round(x) - X0, 0, line.length - 1)];
  const way = {
    up: { deep: DEEP.up, turned: new Float32Array(0), at: [] as number[] },
    side: { deep: DEEP.side, turned: new Float32Array(0), at: [] as number[] }
  };
  for (const [k, w] of Object.entries(way) as ["up" | "side", (typeof way)["up"]][]) {
    // How far round it has gone, rolling, at each pixel of its way; and with it where on it each thing sits: it is taken up from under it.
    // What sticks out of it carries it too: the more it has, the slower it turns.
    w.turned = new Float32Array(X1 - X0);
    for (let i = STATUE - X0 + 1; i < w.turned.length; i++) w.turned[i] = w.turned[i - 1] + 1 / (SIZES[sizeOf(X0 + i)][k === "up" ? 1 : 2] + OUT[k][TAKES.filter((q) => q.x[k] < X0 + i).length]);
    w.at = TAKES.map((q) => Math.PI / 2 - w.turned[q.x[k] - X0]);
  }
  const held = () => (view.h > view.w ? "up" : "side");
  const footAt = (x: number, D = way[held()].deep(x)) => Math.round(ground(x) + D);

  // The clock: which flags have let him go. A flag's own count sets out when its ring has come to its thing.
  const THING = [STATUE, BANNER.x + 30, 1920, 2457, TUB, LAMPS.x + 35, TAPE.x + 11];
  /** (Set down on the run by an address, he has touched none of them: whoever is well past a flag has had it all the same.) */
  const had = (i: number, age: number, hx: number) => (age < 0 && hx > at.flags[i] + 100 ? PLAIN : age);
  const ages = (hx: number) => THING.map((x, i) => had(i, since(i, x, flat(x) + 30), hx));
  /** Where he would be by now had he ridden on from flag `i` when its ring came: never further than he is, on the ride. */
  const rode = (i: number, age: number) => (age < 0 ? -1e6 : at.flags[i] + 4 + (age + 16) * 1.2);
  /** The last flag's clock: his own steps once he is off the sledge count too, so whoever runs straight for the rune has seen it all. */
  const last = (age: number, hx: number) => Math.max(age, hx >= at.ride.to && age >= 0 ? 95 + (hx - at.ride.to) * 0.44 : -1);

  const frames = new Map<string, Frame>();
  const kept = (name: string, make: () => Pix): Frame => {
    let f = frames.get(name);
    if (!f) frames.set(name, (f = his.framed(make(), `kt ${name}`, null)));
    return f;
  };
  const put = (f: Frame, x: number, y: number) => his.stamp(f, Math.round(x), Math.round(y));
  const plain = (name: string, art: Art) => kept(name, () => artPix(his, art));
  /** A drawing stood on its foot at (x, y). */
  const stood = (name: string, art: Art, x: number, y: number) => put(plain(name, art), x - Math.floor(art[0].length / 2), y - art.length);
  /** A drawing turned about its own middle, in steps of fifteen degrees. */
  const spun = (name: string, art: Art, deg: number) => {
    const d = (((Math.round(deg / 15) * 15) % 360) + 360) % 360;
    const m = Math.ceil(Math.hypot(art[0].length, art.length) / 2) + 1;
    return kept(`${name} ${d}`, () => his.turn(artPix(his, art), d, (art[0].length - 1) / 2, (art.length - 1) / 2, m * 2, m * 2, m, m));
  };
  const turnedArt = (name: string, art: Art, x: number, y: number, deg: number) => {
    const m = Math.ceil(Math.hypot(art[0].length, art.length) / 2) + 1;
    put(spun(name, art, deg), x - m, y - m);
  };
  const allRound = (name: string, art: Art) => Array.from({ length: 24 }, (_, i) => () => spun(name, art, i * 15));
  /** Snow thrown up: `k` from 0 to 1. */
  const puff = (x: number, y: number, k: number, big: number, seed = 1) => {
    if (k <= 0 || k >= 1 || view.reduced) return;
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * (0.1 + (0.8 * ((i * 7 + seed * 5) % 9)) / 8);
      const far = big * (0.55 + 0.45 * (((i * 5 + seed) % 7) / 6)) * (1 - (1 - k) * (1 - k));
      const s = k < 0.35 ? 3 : k < 0.7 ? 2 : 1;
      R(x - Math.cos(a) * far, y - Math.sin(a) * far * 0.9 + k * k * big * 0.7, s, s, SNOW[i % 3 ? 4 : 2]);
    }
  };

  // --- The ball ---
  type Ball = { x: number; y: number; r: number; size: number; n: number; turn: number; foot: number; lamps: boolean };
  /** The ball as it is with him at hx. */
  function ballAt(hx: number, age: readonly number[]): Ball {
    const w = held();
    const own = way[w];
    const c = last(age[6], hx);
    let x = ballX(Math.max(hx, c > 95 ? at.ride.to + (c - 95) * 0.8 : -1e6));
    let lift = 0;
    // Off his neck: it tips, falls on the slope, bounces, and rolls till it lies; then it is his ride that carries it.
    const a = age[0];
    if (a < 130) {
      const fell = clamp((a - NODS) / 18);
      const lies = STATUE - 1 + 8 * fell + 24 * smooth((a - NODS - 8) / 44);
      x = lies + (x - lies) * smooth((a - 58) / 70);
      lift = fell < 1 ? (NECK.up - 1) * (1 - fell * fell) : Math.max(0, 7 * Math.sin((clamp((a - NODS - 18) / 16) * Math.PI)));
    }
    // It has what it has taken, wherever he is put back to.
    const far = Math.max(x, ...age.map((q, i) => (q < 0 ? 0 : Math.min(ballX(rode(i, q)), i === 1 ? 1300 : i === 2 ? 2000 : i === 3 ? 2480 : i === 4 ? 2800 : i === 5 ? 3500 : 0))));
    const size = sizeOf(far);
    const r = SIZES[size][w === "up" ? 1 : 2];
    const n = TAKES.filter((q) => far >= q.x[w] && age[q.flag] >= 0).length;
    const turn = own.turned[clamp(Math.round(x) - X0, 0, own.turned.length - 1)];
    // Over the gap, beside him, a good deal slower; over a stump.
    const arc = (from: number, to: number, h: number) => (x > from && x < to ? 4 * h * ((x - from) / (to - from)) * (1 - (x - from) / (to - from)) : 0);
    lift += arc(at.gap.from - 2, at.gap.to + 36, w === "up" ? 15 : 9) + arc(STUMP - 28, STUMP + 26, w === "up" ? 17 : 11) + HUMPS.reduce((q, h) => q + arc(h - 10, h + 26, 9), 0);
    // What sticks out of it goes under it too: it limps.
    if (!lift) for (let i = 0; i < n; i++) {
      const p = Math.cos(own.at[i] + turn - Math.PI / 2);
      if (p > 0.8) lift = Math.max(lift, ((p - 0.8) / 0.2) * 3);
    }
    const foot = footAt(x, own.deep(x));
    return { x, y: foot - r - lift, r, size, n, turn, foot, lamps: far >= LAMPS_AT && age[5] >= 0 };
  }
  const sized = (size: number, n: number, lamps = false): Size => {
    const w = held();
    return { r: SIZES[size][w === "up" ? 1 : 2], has: TAKES.slice(0, n).map((q, i) => [q.what, way[w].at[i], q.sunk] as const), lamps };
  };
  /** One of its pictures, and how it is laid with its corner at a place in the world. */
  type Laid = (x: number, y: number) => void;
  /** The ball's own pictures, by how large it is and how far round: made ahead of it, a few rows a step, and let go of once it has outgrown them. */
  const balls = new Shelf<string, Laid>();
  const head = headPix(his);
  const keyOf = (size: number, n: number, lamps: boolean, k: number) => `${held()} ${size} ${n} ${lamps} ${k}`;
  const ballPic = (size: number, n: number, lamps: boolean, k: number) => ballIn(his, sized(size, n, lamps), (k / TURNS) * Math.PI * 2, head);
  /** (On a page its pixels are written in one go, on a canvas of its own: a run at a time took ten times as long as reckoning them. A test's has none to give.) */
  const finished = (key: string, p: Pix): Laid => {
    let lay: Laid;
    if (typeof document === "undefined" || !room(ctx(), 1, 1)) {
      const f = his.framed(p, `kt ball ${key}`, null);
      lay = (x, y) => his.stamp(f, x, y);
    } else {
      const px = new Uint32Array(p.w * p.h);
      let [was, ink]: [string | null, number] = [null, 0];
      for (let i = 0; i < px.length; i++) {
        const c = p.c[i];
        if (!c) continue;
        if (c !== was) (was = c), (ink = inkOf(c));
        px[i] = ink;
      }
      const c = written(px, p.w, p.h);
      lay = (x, y) => ctx().drawImage(c, x - view.camX, y - view.camY);
    }
    balls.set(key, lay);
    return lay;
  };
  /** What it showed last, and for how many pictures it has had to wait for the right one. */
  let shown: { lay: Laid; z: number; size: number; held: string } | null = null;
  let waits = 0;
  /**
   * Its picture, and that picture's half width. A whole one is never made while he looks on: what is not ready yet (it has this moment taken something) is
   * what it showed last, a few steps more, while `ahead` makes the right one before all others. The first of all is made at once.
   */
  function ballFrame(b: Ball, still: boolean): { lay: Laid; z: number } {
    const [k, w] = [angleOf(b.turn), held()];
    const key = keyOf(b.size, b.n, b.lamps, k);
    let lay = balls.get(key);
    if (!lay && !still && typeof document !== "undefined" && shown?.held === w && Math.abs(shown.size - b.size) < 2 && waits < 16) return waits++, shown;
    if (!lay) {
      const now = ballPic(b.size, b.n, b.lamps, k);
      now.rows(1e3);
      lay = finished(key, now.p);
    }
    waits = 0;
    shown = { lay, z: boxOf(sized(b.size, b.n)), size: b.size, held: w };
    return shown;
  }
  let job: (ReturnType<typeof ballIn> & { key: string; of: string }) | null = null;
  /** The step it was last drawn at: whoever draws every other step makes twice as much at a time. */
  let drawn = 0;
  /** After a picture: some rows of the next one it will want; more of them if it is waiting for it. */
  function ahead(b: Ball | null, t: number) {
    const rows = 14 * (t - drawn > 1 ? 2 : 1) * (waits ? 2 : 1);
    drawn = t;
    if (typeof document === "undefined" || view.reduced) return;
    if (waits && b && job && job.of !== `${b.size} ${b.n} ${b.lamps}`) job = null;
    if (!job) {
      const from = b?.x ?? STATUE;
      // What it is now, and what it will be: the next of its sizes, with what it will have by then.
      const now = b ? [b.size, b.n, b.lamps] as const : null;
      const want = [...(now ? [now] : []), ...SIZES.map((_, i) => i).filter((i) => i > (b?.size ?? -1)).slice(0, 3).map((i) => [i, TAKES.filter((q) => q.x[held()] <= Math.max(SIZES[i][0], from) + 12).length, SIZES[i][0] >= LAMPS_AT] as const)];
      find: for (const [size, n, lamps] of want)
        for (let i = 0; i < TURNS; i++) {
          const k = (i + (b ? angleOf(b.turn) : 0)) % TURNS;
          const key = keyOf(size, n, lamps, k);
          if (balls.has(key)) continue;
          job = { ...ballPic(size, n, lamps, k), key, of: `${size} ${n} ${lamps}` };
          break find;
        }
      // (What it has outgrown.)
      if (b && balls.size > TURNS * 5) for (const key of balls.keys()) if (!key.startsWith(held()) || +key.split(" ")[1] < b.size - 1) balls.delete(key);
    }
    if (job?.rows(rows)) {
      if (!balls.has(job.key)) finished(job.key, job.p)(view.camX - 900, view.camY);
      job = null;
    }
  }
  const angleOf = (turn: number) => ((Math.round((turn / (Math.PI * 2)) * TURNS) % TURNS) + TURNS) % TURNS;
  /** Its shade on the snow, down to the right: long, as every shade is this late. */
  function shadeOf(b: Ball) {
    if (b.x > at.gap.from - 14 && b.x < at.gap.to + 14) return;
    const up = b.foot - b.y - b.r;
    const s = 1 - Math.min(0.5, up / 60);
    for (let j = 0; j < 4; j++) {
      const half = b.r * s * [0.75, 1, 0.95, 0.6][j];
      R(b.x - half * 0.7 + 2, b.foot - 2 + j, Math.round(half * 2.3), 1, "rgba(38, 44, 104, 0.34)");
    }
  }
  const BULBS = [E.hotPink, E.lime, E.orange, E.plumLight, E.poison];
  function lampsOn(x: number, y: number, r: number, turn: number, foot: number) {
    for (let i = 0; i < LAMPS_ON; i++) {
      const a = turn + (i / LAMPS_ON) * Math.PI * 2;
      const [bx, by] = [Math.round(x + Math.cos(a) * (r - 5.5)), Math.round(y + Math.sin(a) * (r - 5.5))];
      if (by + 3 > foot) continue;
      R(bx - 1, by - 1, 3, 3, BULBS[i % 5]);
      his.glow(bx - 1, by - 1, 3, 3, "lamp", BULBS[i % 5]);
    }
  }
  function drawBall(b: Ball, fades = false) {
    shadeOf(b);
    const { lay, z } = ballFrame(b, fades || view.reduced);
    lay(Math.round(b.x) - z, Math.round(b.y) - z);
    if (b.lamps && !fades) lampsOn(b.x, b.y, b.r, b.turn, b.foot);
  }
  /** The furrow's stretches of one height, in this picture: from where, how wide, how low, how deep. */
  const furrows: number[] = [];
  /** Where it has gone: a furrow, its far edge in shade, its near one lit. */
  function furrow(to: number) {
    const w = held();
    const a = Math.max(STATUE + 26, view.camX - 2);
    const b = Math.min(to, view.camX + view.w + 2);
    let [from, y, h] = [a, 0, 0];
    furrows.length = 0;
    const run = (x: number) => {
      if (h && x > from) furrows.push(from - view.camX, x - from, Math.round(y) - view.camY, h);
      from = x;
    };
    for (let x = a; x < b; x += 2) {
      const over = (x > at.gap.from - 4 && x < at.gap.to + 34) || (x > STUMP - 26 && x < STUMP + 24) || HUMPS.some((q) => x > q - 10 && x < q + 24);
      const [ny, nh] = over ? [0, 0] : [footAt(x), Math.round(2 + SIZES[sizeOf(x)][w === "up" ? 1 : 2] * 0.16)];
      if (ny !== y || nh !== h) run(x), (y = ny), (h = nh);
    }
    run(b);
    // A colour at a time.
    const [g, q] = [ctx(), furrows];
    g.fillStyle = "#8f9cc0";
    for (let i = 0; i < q.length; i += 4) g.fillRect(q[i], q[i + 2] - q[i + 3] + 1, q[i + 1], 1);
    g.fillStyle = "#b3bed8";
    for (let i = 0; i < q.length; i += 4) g.fillRect(q[i], q[i + 2] - q[i + 3] + 2, q[i + 1], q[i + 3] - 2);
    g.fillStyle = "#eef2fa";
    for (let i = 0; i < q.length; i += 4) g.fillRect(q[i], q[i + 2], q[i + 1], 1);
  }

  // --- What he has standing there, and how it goes ---
  const NODS = 16;
  const HX = { banner: whenAt(BANNER.x - 9), bannerOff: whenAt(BANNER.x + BANNER.w), speaker: whenAt(2457 - 28), tub: whenAt(TUB - 34), lamps: whenAt(LAMPS.x - 26), snap: whenAt(3479), tape: whenAt(TAPE.x - 30) };
  const pins = PINS.map(([x]) => whenAt(x - 13));
  /** Where he is, for a piece of flag `i`: as he is seen, or as far as its own clock says at the least. */
  const hisX = (i: number, age: number, me: View["him"]) => ((age = had(i, age, me.x)) < 0 ? -1e6 : age >= PLAIN ? 1e6 : Math.max(me.x, rode(i, age)));
  const clipped = (x0: number, x1: number, draw: () => void) => {
    const g = ctx();
    g.save();
    g.beginPath();
    g.rect(Math.round(x0) - view.camX, 0, Math.round(x1) - Math.round(x0), 4000);
    g.clip();
    draw();
    g.restore();
  };
  const banner = () => kept("banner", () => {
    const p = his.pix(BANNER.w, 20);
    for (let x = 0; x < BANNER.w; x++) {
      const sag = Math.round(2.4 * Math.sin((x / (BANNER.w - 1)) * Math.PI));
      for (let y = 0; y < 16; y++) his.put(p, x, y + sag, y === 0 ? E.plumLight : y > 13 ? E.magenta : E.hotPink);
    }
    const L = ["LL.......LLLLL..LL...LL.LL", "LL......LL...LL.LL..LL..LL", "LL......LL...LL.LL.LL...LL", "LL......LL...LL.LLLL....LL", "LL......LL...LL.LLLL....LL", "LL......LL...LL.LL.LL...LL", "LL......LL...LL.LL..LL..LL", "LLLLLL...LLLLL..LL...LL.LL"];
    his.rows(p, 17, 6, L, INKS);
    his.rows(p, 6, 6, ["...L...", "...L...", ".LLLLL.", "..LLL..", ".LL.LL.", ".L...L."], INKS);
    his.rows(p, 47, 6, ["...L...", "...L...", ".LLLLL.", "..LLL..", ".LL.LL.", ".L...L."], INKS);
    return p;
  });
  const pole = (x: number, foot: number, h: number, lean = 0) => {
    for (let k = 0; k < h; k++) {
      const dx = Math.round(lean * (k / h) * (k / h));
      R(x + dx, foot - k - 1, 2, 1, k > h - 3 ? E.lime : E.purple);
      R(x + dx + 1, foot - k - 1, 1, 1, k > h - 3 ? E.poison : E.purpleDark);
    }
  };
  /** Pushed over by it: a thing goes down to the right about its far foot, and is under it. */
  const over = (name: string, art: Art, d: number) => {
    const [w, h] = [art[0].length, art.length];
    return kept(`${name} over ${d}`, () => his.turn(artPix(his, art), d, w - 1, h - 1, (w + h) * 2, w + h + 6, w + h, w + h));
  };
  const tipped = (name: string, art: Art, x: number, foot: number, k: number) => {
    if (k <= 0) return stood(name, art, x, foot);
    if (k >= 1) return;
    const [w, m] = [art[0].length, art[0].length + art.length];
    put(over(name, art, Math.round(k * 6) * 13), x + Math.floor(w / 2) - m, foot - m - 1);
  };
  const tips = (name: string, art: Art) => [() => plain(name, art), ...[0, 1, 2, 3, 4, 5, 6].map((i) => () => over(name, art, i * 13))];
  const heapThings = [
    { what: "tub", dx: -29, up: 17, deg: -24, back: true },
    { what: "speaker", dx: 29, up: 19, deg: 21, back: true },
    { what: "spruce", dx: -13, up: 28, deg: -14, back: true },
    { what: "flag", dx: 24, up: 27, deg: 12, back: true },
    { what: "snowman", dx: 41, up: 6, deg: 14, back: false }
  ] as const satisfies readonly { what: Taken; dx: number; up: number; deg: number; back: boolean }[];
  /** The lumps it goes to pieces in: where in it (its radius 1, up from its middle) and how large; and where they lie at last. */
  const LUMPS: readonly (readonly [x: number, up: number, r: number, dx: number, lies: number, big: number])[] = [
    [0, 0.6, 0.4, -47, 1, 7], [0.1, -0.6, 0.4, 48, 0, 8], [-0.45, 0.42, 0.54, -31, 4, 12], [0.45, 0.42, 0.54, 32, 3, 12], [0, 0, 0.72, 2, 13, 13], [-0.45, -0.42, 0.54, -14, 7, 14], [0.45, -0.42, 0.54, 16, 6, 13], [0, 0.1, 0.5, 1, 2, 12]
  ];
  /** The heap's top over its foot, `dx` from its middle. */
  const heapTop = (dx: number) => LUMPS.reduce((m, [, , , x, y, r]) => (Math.abs(dx - x) < r ? Math.max(m, y + Math.sqrt(r * r - (dx - x) * (dx - x))) : m), 0);
  /** The ball giving way: `k` of 10 between round and a heap. */
  const slump = (k: number) => kept(`slump ${held()} ${k}`, () => {
    const { r } = sized(SIZES.length - 1, 0);
    const p = his.pix(124, 74);
    const e = k / 10;
    if (e < 0.35) snow(p, [[[62, 72 - r], [62, 72 - r], r * (1 - e * 0.6)]]);
    LUMPS.forEach(([x, up, own, dx, lies, big], i) => {
      const s = smooth(e * 1.25 - (i % 3) * 0.1);
      const at: XY = [62 + x * r * (1 - s) + dx * s + Math.sign(x) * 5 * Math.sin(s * Math.PI), 72 - ((1 + up) * r * (1 - s) + lies * s)];
      if (k) snow(p, [[at, at, own * r * (1 - s) + big * s]]);
    });
    his.fill(p, 0, 72, 124, 2, null);
    return p;
  });
  const falls = (c: number) => clamp((c - BREAKS) / 38);
  /** Where the ball lay when it gave way. */
  const lay = () => ballAt(1e6, THING.map(() => 1e5));
  /** A thing of his on its way from where it sat on the ball to where it lies in the heap: from the heap's foot, and how far turned. */
  const falling = (i: number, c: number, from: Ball) => {
    const q = heapThings[i];
    const k = TAKES.findIndex((z) => z.what === q.what);
    const a = way[held()].at[k] + from.turn;
    const art: Art = TAKEN[q.what];
    const out = from.r - TAKES[k].sunk + art.length / 2;
    const go = clamp(falls(c) * 1.5 - i * 0.1);
    const [x0, y0] = [Math.cos(a) * out, Math.max(8, from.r + Math.sin(-a) * out)];
    const s = smooth(go);
    const d0 = ((((a * 180) / Math.PI + 90) % 360) + 540) % 360 - 180;
    return { art, x: x0 + (q.dx - x0) * s, up: y0 + (q.up - y0) * s + Math.sin(go * Math.PI) * 7, deg: d0 + (q.deg - d0) * s };
  };
  const headAt = (k: number) => kept(`head ${k}`, () => his.turn(headPix(his), (k / TURNS) * 360, 15, 15, HEAD_W, HEAD_W, 15, 15));
  const askew = () => kept("head askew", () => headPix(his, true));
  /** Falls apart, `c` on the last flag's clock: a heap with everything of his in it, and the small head on top. */
  function drawHeap(c: number) {
    const foot = footAt(HEAP);
    const e = falls(c);
    const from = lay();
    R(HEAP - 48, foot - 1, 112, 3, "rgba(38, 44, 104, 0.30)");
    const thing = (i: number) => {
      const q = falling(i, c, from);
      turnedArt(heapThings[i].what, q.art, HEAP + q.x, foot - q.up, q.deg);
    };
    heapThings.forEach((q, i) => q.back && thing(i));
    put(slump(Math.round(e * 10)), HEAP - 62, foot - 72);
    // The lamps lie where they fell, and burn.
    for (let i = 0; i < 9; i++) {
      const dx = -44 + i * 9 + (i > 4 ? 3 : 0);
      const lie = heapTop(dx) * 0.62 + 2 * Math.sin(i * 2.1);
      const a = from.turn + (i / LAMPS_ON) * Math.PI * 2;
      const [sx, sy] = [Math.cos(a) * (from.r - 5), from.r - Math.sin(a) * (from.r - 5)];
      const s = smooth(e * 1.2);
      const [bx, by] = [Math.round(HEAP + sx + (dx - sx) * s), Math.round(foot - (sy + (lie - sy) * s))];
      if (i < 8 && s >= 1) for (let q = 2; q < 9; q += 2) R(bx + q, by + 1 + (q === 4 || q === 6 ? 1 : 0), 1, 1, E.line);
      R(bx - 1, by - 1, 3, 3, BULBS[i % 5]);
      his.glow(bx - 1, by - 1, 3, 3, "lamp", BULBS[i % 5]);
    }
    heapThings.forEach((q, i) => !q.back && thing(i));
    if (c < BREAKS + 60) puff(HEAP, foot - 14, (c - BREAKS) / 52, 58, 3);
    // His head, up out of the middle of it, and down on the top.
    const h = clamp((c - BREAKS - 8) / 36);
    const top = heapTop(0) + 5;
    const [hy, hd] = h < 1 ? [from.r + (top - from.r) * h + Math.sin(h * Math.PI) * 26, -360 * (1 - h) + 8] : [top + Math.max(0, 3 * Math.sin((clamp((c - BREAKS - 44) / 9) * Math.PI))), 8];
    const k = angleOf((hd * Math.PI) / 180);
    // His shades go last: down over one eye.
    put(c >= RESTS ? askew() : headAt(k), HEAP - 15, foot - hy - 15);
  }

  const steam = (x: number, y: number, t: number) => {
    for (let i = 0; i < 5; i++) {
      const k = view.reduced ? (i + 0.5) / 5 : ((t / 90 + i / 5) % 1);
      const s = 2 + Math.round(k * 3);
      R(x - 9 + ((i * 7) % 18) + Math.round(Math.sin(k * 5 + i) * 2), y - 2 - k * 20, s, s - 1, `rgba(240, 244, 255, ${(0.55 * (1 - k)).toFixed(2)})`);
    }
  };
  const hump = () => kept("hump", () => {
    const p = his.pix(34, 8);
    snow(p, [[[8, 9], [27, 9], 6, 5], [[13, 7.5], [19, 7], 5]]);
    his.fill(p, 0, 7, 34, 1, SNOW[1]);
    return p;
  });
  const stump = () => kept("stump", () => {
    const p = his.pix(20, 14);
    his.rows(p, 0, 0, ["....WWWWWWWWWW......", "..VWWWWWWWWWWWWw....", "..wVWWWWWWWWWWwv....", "...bBbnbBBbBnBn.....", "...bBbnbBBbBnBn.....", "...bBbnbBnbBnBn.....", "...bBbnbBnbBnBn.....", "...bBbnbBBbBnBn.....", "..bbBbnbBBbBnBnn....", ".VWWbBnbBBbBBBnnw...", "VWWWWwbBBbBWWWWWWw.."], INKS);
    return p;
  });
  const bank = () => kept("bank", () => {
    const [w, h] = [BANK.w, BANK.h];
    const p = his.pix(w, h + 14);
    const low = (x: number) => h - 2 + ground(BANK.x - BANK.w / 2 + x) - ground(BANK.x);
    // As the plough left it, and the wind since.
    snow(p, [[[46, h - 20], [68, h - 19], 20, 18], [[24, h - 6], [88, h - 4], 15, 13], [[9, h + 2], [52, h - 2], 8, 13], [[70, h + 2], [99, h + 5], 11, 8]]);
    for (let y = 0; y < p.h; y++) for (let x = 0; x < w; x++) if (y > low(x) + 1.3 * Math.sin(x * 0.4)) his.put(p, x, y, null);
    return p;
  });
  const body = () => kept("body", () => bodyPix(his));
  const headOn = (deg: number) => kept(`head on ${deg}`, () => his.turn(headPix(his), deg, 15, 21, HEAD_W, HEAD_W, 15, 21));
  const NOD = [0, 7, 0, -7, 6, 14];
  const rocked = (deg: number) => (deg ? kept(`own ${deg}`, () => his.turn(artPix(his, QUIET.snowman), deg, 8, 20, 32, 26, 16, 24)) : plain("own", QUIET.snowman));
  const HAIR: Art = TAKEN.snowman.slice(0, 7);
  const worn: Worn[] = [
    {
      name: "himself in snow", flag: 0, at: 1, dark: true, x: STATUE, y: flat(STATUE), half: 40, ends: 190,
      ahead: [body, ...NOD.map((d) => () => headOn(d)), hump, stump, bank, () => plain("tit", TIT.sits), () => plain("tit up 0", TIT.down), () => plain("tit up 1", TIT.up), () => plain("skis", QUIET.skis)],
      draw(_x, _y, clock, t, me) {
        const age = had(0, clock, me.x);
        const foot = footAt(STATUE);
        put(body(), STATUE - NECK.x, foot - BODY_FOOT);
        if (age < NODS) {
          // It nods, once, twice: too heavy for its neck.
          put(headOn(age <= 0 ? 0 : NOD[Math.min(5, Math.floor(age / 3))]), STATUE - 15, foot - NECK.up - 6 - 15);
          if (!view.reduced && age < 0 && t % 210 < 26) his.star(STATUE + 3, foot - NECK.up - 6, (t % 210) / 26, 5);
          return;
        }
        // Somebody finds a new place to sit.
        const k = clamp((age - 96) / 60);
        if (k <= 0) return;
        const [bx, by] = [STATUE - 4 - (1 - smooth(k)) * 52, foot - NECK.up - 4 - (1 - k) * (1 - k) * 22 - Math.sin(k * Math.PI) * 8];
        if (k < 1) stood(`tit up ${Math.floor(age / 4) % 2}`, Math.floor(age / 4) % 2 ? TIT.up : TIT.down, bx, by);
        else stood("tit", TIT.sits, bx, by);
      }
    },
    {
      name: "his name on a banner", flag: 1, at: 1, dark: true, x: BANNER.x + 30, y: flat(BANNER.x + 30), half: 44, ends: 80,
      ahead: [banner, () => plain("hare", QUIET.hare), () => plain("hare low", QUIET.hareLow)],
      draw(_x, _y, age, _t, me) {
        const hx = hisX(1, age, me);
        if (hx >= HX.bannerOff) return;
        const b = ballX(hx);
        const from = hx < HX.banner ? BANNER.x : Math.max(BANNER.x, b + 2);
        const [f0, f1] = [footAt(BANNER.x), footAt(BANNER.x + BANNER.w)];
        const pull = clamp((b - BANNER.x) / BANNER.w);
        if (hx < HX.banner) pole(BANNER.x - 1, f0, BANNER.h);
        pole(BANNER.x + BANNER.w - 1, f1, BANNER.h, -5 * pull);
        clipped(from, BANNER.x + BANNER.w - 1, () => put(banner(), BANNER.x - Math.round(2 * pull), Math.round((f0 + f1) / 2) - BANNER.h + 2));
      }
    },
    {
      name: "a row of him to bowl at", flag: 2, at: 1, dark: true, x: 1920, y: flat(1920), half: 60, ends: 190,
      ahead: [() => plain("pin", TAKEN.snowman), ...allRound("pin", TAKEN.snowman), ...allRound("pin's hair", HAIR), ...[0, 4, -4, 8, -8].map((d) => () => rocked(d)), () => plain("tree", TAKEN.spruce)],
      draw(_x, _y, age, _t, me) {
        const hx = hisX(2, age, me);
        PINS.map((_, j) => j).sort((a, b) => PINS[a][1] - PINS[b][1]).forEach((j) => {
          const [px, dy] = PINS[j];
          const foot = footAt(px) + dy;
          const n = (hx - pins[j]) / 1.4;
          if (n < 0) return stood("pin", TAKEN.snowman, px, foot);
          // The second goes round with the ball from here on.
          if (j === 1 || n > 60) return;
          const [vx, vy] = [[1.5, 2.3], [0, 0], [2.1, 2.9], [1.2, 2.5], [2.4, 2.2]][j];
          const g = 0.11;
          const lands = (2 * vy) / g;
          const x = px + vx * Math.min(n, lands);
          const y = footAt(x) + dy - (vy * n - (g * n * n) / 2);
          if (n < lands) turnedArt("pin", TAKEN.snowman, x, y - 8, n * [9, 0, 13, -8, 11][j]);
          else puff(x, footAt(x) + dy, (n - lands) / 18, 12, j);
        });
        // One of them was somebody else's all the time.
        const n = (hx - whenAt(LEFT_STANDING - 14)) / 1.4;
        const foot = footAt(LEFT_STANDING) - 14;
        if (n < 0) return stood("pin", TAKEN.snowman, LEFT_STANDING, foot);
        const rock = n < 66 ? Math.round((8 * Math.sin(n * 0.24) * (1 - n / 66)) / 4) * 4 : 0;
        if (rock) put(rocked(rock), LEFT_STANDING - 16, foot - 25);
        else stood("own", QUIET.snowman, LEFT_STANDING, foot);
        if (n < 54) {
          const wx = LEFT_STANDING + n * 1.1;
          const wy = foot - 18 - (1.9 * n - 0.055 * n * n);
          if (wy < footAt(wx) - 3) turnedArt("pin's hair", HAIR, wx, wy, n * 11);
        }
      }
    },
    {
      name: "his loudspeaker", flag: 3, at: 1, dark: true, x: 2457, y: flat(2457), half: 40, ends: 90,
      ahead: [...tips("speaker", TAKEN.speaker), () => plain("cabin", QUIET.cabin)],
      draw(_x, _y, age, t, me) {
        const hx = hisX(3, age, me);
        const foot = footAt(2457);
        const k = (hx - HX.speaker) / 20;
        const beat = !view.reduced && k <= 0 && t % 32 < 7 ? 1 : 0;
        tipped("speaker", TAKEN.speaker, 2457, foot - beat, k);
        if (k <= 0) for (const [d, y] of [[12, 13], [15, 11], [12, 25], [-13, 13], [-16, 11], [-13, 25]] as const) if (beat) R(2457 + d, foot - y, 1, 5, E.lime);
        puff(2457, foot, (k - 0.3) / 1.4, 24, 2);
      }
    },
    {
      name: "his hot tub", flag: 4, at: 1, dark: true, x: TUB, y: flat(TUB), half: 40, ends: 100,
      ahead: [...tips("tub", TAKEN.tub), () => plain("stack", QUIET.stack)],
      draw(_x, _y, age, t, me) {
        const hx = hisX(4, age, me);
        const foot = footAt(TUB, way[held()].deep(TUB) + (held() === "up" ? 3 : -3));
        const k = (hx - HX.tub) / 26;
        tipped("tub", TAKEN.tub, TUB, foot, k);
        if (k <= 0) return steam(TUB, foot - 13, t);
        // The water does not come along.
        const s = (hx - HX.tub) / 60;
        if (s < 1 && !view.reduced) for (let i = 0; i < 12; i++) {
          const [vx, vy] = [0.5 + ((i * 5) % 7) * 0.34, 1.3 + ((i * 3) % 5) * 0.32];
          const n = s * 34;
          R(TUB - 2 + ((i * 7) % 16) + vx * n, foot - 11 - vy * n + 0.075 * n * n, i % 3 ? 2 : 3, 2, i % 2 ? "#8fc3dc" : "#e6f6ff");
        }
      }
    },
    {
      name: "his string of lamps", flag: 5, at: 1, dark: true, x: LAMPS.x + 35, y: flat(LAMPS.x + 35), half: 90, ends: 170,
      ahead: [() => plain("unlit", QUIET.unlit), () => plain("lantern", QUIET.lantern), () => plain("hare leaps", QUIET.hareLeaps)],
      draw(_x, _y, age, _t, me) {
        const hx = hisX(5, age, me);
        if (hx >= HX.snap) return;
        const [xa, xb] = [LAMPS.x + 1, LAMPS.x + LAMPS.w];
        const [ya, yb] = [footAt(xa) - 25, footAt(xb) - 25];
        // Seven lamps between the two trees. It runs into them: the far tree lets go, the near one does not, and it is held; until the string gives.
        const string = (x0: number, y0: number, x1: number, y1: number, from: number, to: number, sag: number) => {
          const n = Math.max(2, Math.round((x1 - x0) / 2.5));
          for (let i = 0; i <= n; i++) {
            const u = i / n;
            R(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + 4 * u * (1 - u) * sag, 2, 1, E.line);
          }
          for (let i = from; i < to; i++) {
            const u = to - from === 1 ? 0.5 : (i - from + 0.5) / (to - from);
            const [x, y] = [Math.round(x0 + (x1 - x0) * u) - 1, Math.round(y0 + (y1 - y0) * u + 4 * u * (1 - u) * sag) + 1];
            R(x, y, 3, 3, BULBS[i % 5]);
            his.glow(x, y, 3, 3, "lamp", BULBS[i % 5]);
          }
        };
        if (hx < HX.lamps) return string(xa, ya, xb, yb, 0, 7, 11);
        const b = ballX(hx);
        const r = SIZES[sizeOf(b)][held() === "up" ? 1 : 2];
        const y = footAt(b) - r * 1.25;
        const [left, right] = [b - r + 1, b + r - 1];
        const lost = clamp((left - xa) / 70);
        const pull = !view.reduced && lost > 0.8 ? Math.round(Math.sin(hx * 2.1)) : 0;
        if (left > xa + 4) string(xa, ya, left, y + pull, 0, Math.round(lost * 7), 9 * (1 - lost));
        if (right < xb - 6) string(Math.max(xa, right), right > xa ? y : ya, xb, yb, clamp(7 - Math.round((xb - right) / 10), 0, 6), 7, right > xa ? 5 : 11);
      }
    },
    {
      name: "the tape at his finish", flag: 6, at: 1, dark: true, x: TAPE.x + 11, y: flat(TAPE.x + 11), half: 60, ends: 90,
      ahead: [() => plain("home", QUIET.home), askew, ...Array.from({ length: TURNS }, (_, k) => () => headAt(k))],
      draw(_x, _y, age, _t, me) {
        const hx = hisX(6, age, me);
        const n = (hx - HX.tape) / 1.1;
        const [f0, f1] = [footAt(TAPE.x, way[held()].deep(TAPE.x) - 9), footAt(TAPE.x + TAPE.w, way[held()].deep(TAPE.x) + 5)];
        if (n > 60) return;
        const down = clamp(n / 26);
        if (down < 1) {
          pole(TAPE.x, f0, Math.round(30 * (1 - down)), 14 * down);
          pole(TAPE.x + TAPE.w, f1, Math.round(30 * (1 - down)), 16 * down);
        }
        // Over the line, first of one.
        for (let i = 0; i <= 26; i++) {
          const u = i / 26;
          if (n < 0) R(TAPE.x + 1 + u * TAPE.w, f0 - 21 + u * (f1 - f0), 1, 4, i % 4 < 2 ? E.hotPink : E.lime);
        }
      }
    },
    {
      name: "the heap of him", flag: 6, at: 1, dark: true, way: true, x: HEAP, y: flat(HEAP), half: 80, ends: RESTS + 40,
      ahead: [...Array.from({ length: 11 }, (_, k) => () => slump(k)), ...heapThings.flatMap((q, i) => Array.from({ length: 20 }, (_, k) => () => spun(q.what, TAKEN[q.what], falling(i, BREAKS + k * 2, lay()).deg)))],
      draw(_x, _y, age, _t, me) {
        const c = last(had(6, age, me.x), me.x);
        if (c >= BREAKS) drawHeap(c);
      }
    }
  ];

  // --- What the evening has there ---
  const deepAt = (x: number, d: number) => Math.round(ground(x) + d);
  function quiet(v: View, age: readonly number[], now: Ball | null) {
    const near = (x: number, half: number) => x + half > view.camX && x - half < view.camX + view.w;
    const b = view.reduced ? 1e6 : ballX(v.him.x);
    if (near(664, 20)) stood("skis", QUIET.skis, 664, deepAt(664, 34));
    if (near(1262, 60)) {
      // It has gone over the slope here every evening; tonight it stops.
      const [x, y] = [1258, deepAt(1258, 34)];
      for (let k = 0; k < 9; k++) (R(x - 60 + k * 6, y + 6 - Math.round(k * 0.7) - (k % 2), 2, 1, "#9aa6c8"), R(x - 57 + k * 6, y + 5 - Math.round(k * 0.7) + (k % 2), 1, 1, "#9aa6c8"));
      const low = age[1] >= 0 && b < 1330;
      stood(low ? "hare low" : "hare", low ? QUIET.hareLow : QUIET.hare, x, y);
    }
    // And one that ran before it as far as it dared, and then thought better of it.
    if (!view.reduced && v.him.x < HARE.to + 26) {
      const off = clamp((v.him.x - HARE.to) / 26);
      const x = off ? HARE.sits - (1 - off) * 44 : Math.max(HARE.at, b + HARE.near);
      const lane = way[held()].deep(off ? HARE.sits - 44 : x);
      const foot = footAt(x, lane - 2 - off * (lane - 36));
      // It sits and looks, lies low as the ball comes, and is off.
      const low = b > HARE.at - 110;
      const hop = Math.abs(Math.sin(v.him.x * 0.13)) * 9;
      if (x > HARE.at) stood(hop > 4 ? "hare leaps" : "hare low", hop > 4 ? QUIET.hareLeaps : QUIET.hareLow, x, foot - Math.round(hop + 8 * Math.sin(off * Math.PI)));
      else if (near(x, 12)) stood(low ? "hare low" : "hare", low ? QUIET.hareLow : QUIET.hare, x, foot);
    } else if (near(HARE.sits, 20) && (view.reduced || v.him.x >= HARE.to + 26)) stood("hare", QUIET.hare, HARE.sits, deepAt(HARE.sits, 34));
    if (near(2458, 40)) {
      const y = deepAt(2458, 38);
      stood("cabin", QUIET.cabin, 2458, y);
      // Nobody has had the lamp on, with that before the window.
      if (now && Math.abs(now.x - 2454) < now.r + 14 && now.y - now.r - 12 < y - 5) R(2458 - 24 + 15, y - 12, 10, 7, "#e8b878");
      else if (age[3] >= 0 && (view.reduced || v.him.x > 2405)) his.glow(2458 - 24 + 15, y - 12, 10, 7, "window", "#ffd98c");
      else R(2458 - 24 + 15, y - 12, 10, 7, "#4a4460");
    }
    if (near(2796, 30)) stood("stack", QUIET.stack, 2796, deepAt(2796, 44));
    for (const x of [LAMPS.x, LAMPS.x + LAMPS.w]) if (near(x, 12)) stood("tree", TAKEN.spruce, x, footAt(x) - 3);
    if (near(3412, 60)) for (const [x, d] of [[3392, 30], [3411, 34], [3431, 30]] as const) {
      const lit = age[5] >= 0;
      const y = deepAt(x, d);
      stood(lit ? "lantern" : "unlit", lit ? QUIET.lantern : QUIET.unlit, x, y);
      // (A lamp shines over all that is drawn: not through him.)
      if (lit && !(now && Math.hypot(now.x - x, now.y - y + 6) < now.r + 13)) his.glow(x - 1, y - 6, 2, 3, "lamp", "#ffd28a"), his.glow(x - 5, y - 8, 10, 7, "soft", "rgba(255, 186, 92, 0.32)");
    }
    if (near(4196, 24)) stood("home", QUIET.home, 4196, deepAt(4196, 42));
  }
  /** What stands before its way: a stump under its cap, and the bank the plough has left, with a small spruce on it. */
  function before(age: readonly number[], b: Ball | null) {
    const near = (x: number, half: number) => x + half > view.camX && x - half < view.camX + view.w;
    for (const h of HUMPS) if (near(h + 6, 18)) put(hump(), h - 12, footAt(h + 5) - 5);
    if (near(STUMP, 12)) put(stump(), STUMP - 9, footAt(STUMP) - 9);
    if (!near(BANK.x, 70)) return;
    const foot = footAt(BANK.x) + 7;
    const [l, r] = [BANK.x - BANK.w / 2, BANK.x + BANK.w / 2];
    // The spruce on top of it: it shakes; it is gone.
    const has = b ? !(age[2] >= 0 && (b.n >= 3 || b.x > 2166)) : age[2] < 0;
    if (has) {
      const shake = b && b.x > 2128 && !view.reduced ? Math.round(Math.sin(b.x * 1.3) * 1.4) : 0;
      const sink = b ? Math.round(clamp((b.x - 2150) / 16) * 16) : 0;
      stood("tree", TAKEN.spruce, BANK.x + 4 + shake, foot - BANK.h + 9 + sink);
    }
    put(bank(), l, foot - BANK.h);
    // One sees where it is by the snow it throws up.
    if (b && b.x > l + 18 && b.x < r - 10 && !view.reduced) puff(b.x, foot - BANK.h + 8, ((b.x * 0.09) % 1), 13, Math.floor(b.x * 0.09));
  }

  /** With reduced motion nothing rolls: at each flag it is there, larger, with what it has taken, and fades from the one place to the next. */
  function stillBalls(age: readonly number[]) {
    STILL.forEach((x, i) => {
      if (age[i] < 0 || x + 60 < view.camX || x - 60 > view.camX + view.w) return;
      const g = ctx();
      const a = g.globalAlpha;
      g.globalAlpha = a * clamp(age[i] / FADE);
      const w = held();
      const [size, foot] = [sizeOf(x), footAt(x)];
      const r = SIZES[size][w === "up" ? 1 : 2];
      drawBall({ x, y: foot - r, r, size, n: TAKES.filter((q) => q.x[w] <= x).length, turn: 0, foot, lamps: x >= LAMPS_AT }, age[i] < FADE);
      g.globalAlpha = a;
    });
  }

  /** All of it, on the near slope below the run: `def` the level, once its light has fallen on the snow. */
  function draw(def: LevelDef, v: View) {
    if (!DRESSED.on) return;
    const hx = v.him.x;
    const age = ages(hx);
    const c = last(age[6], hx);
    const b = !view.reduced && age[0] >= NODS && c < BREAKS ? ballAt(hx, age) : null;
    const still = view.reduced ? age.filter((q) => q >= 0).length - 1 : -1;
    furrow(b ? b.x : c >= BREAKS ? HEAP - 20 : still >= 0 ? STILL[Math.min(still, STILL.length - 1)] : 0);
    quiet(v, age, b);
    nightWorn(def, v.t);
    if (b) drawBall(b);
    else if (view.reduced) stillBalls(age);
    before(age, b);
    ahead(b, v.t);
  }
  return { worn, draw, drawBall, ballAt, ages, way, balls, frames, footAt };
}
let made: ReturnType<typeof hisSnow> | null = null;
/** What he has on the slope, a list for the flags. */
export const wornOnTheSlope = (his: His, at: Places) => (made = hisSnow(his, at)).worn;
/** The near slope below the run, drawn by the level once its light has fallen on the snow. */
export function drawSlope(def: LevelDef, v: View) {
  if (!made) wornIn(def);
  made?.draw(def, v);
}
/** A coal tit: on the wing, and sitting. */
const TIT = {
  up: ["i....i...", ".ii.ii...", "..iiikkk.", "kkiVVkWk.", "....VV..."],
  down: [".........", ".....kkk.", "kkiiikWk.", ".iiVVVV..", "ii.ii...."],
  sits: ["...kkk.", "..kkWkk", ".iikWW.", "iiVVV..", "k.VV...", "...k..."]
} as const satisfies Record<string, Art>;

/** For the tools: every drawing by its name. */
export const PICTURES = (his: His): Record<string, () => Pix> => ({
  head: () => headPix(his), askew: () => headPix(his, true), body: () => bodyPix(his),
  ...Object.fromEntries([...Object.entries(TAKEN), ...Object.entries(QUIET)].map(([k, a]) => [k, () => artPix(his, a)]))
});
