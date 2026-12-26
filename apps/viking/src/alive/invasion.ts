import { R, ctx, light, view } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { TILE } from "@larshansen/pixelkit/config";
import { frame, stamp, type Frame } from "./frames";
import { DRESSED, PLAIN, flagOf, since, worn } from "./dressed";
import { SIGN_ENDS, billOf, flamingoGoes, hook, posterGoes, signGoes } from "./plain";
import { ring } from "./ring";

// What the Neon Invaders left in Oslo (order 27, section 3; ADR 0050): evidence of the glamour that he cannot touch,
// standing in the scenery behind the lane (ADR 0039, 0044), a few in each level, never near a jump he must read (the test
// holds it: `invasion.test.ts`), each a picture painted once and copied. A pink flamingo on a lawn; a neon sign on a pole,
// a heart in tubes that buzzes now and then; a poster on its stand for the Invaders' front man (LOKI over a striped
// sunset and his silhouette, horned and with the hair); a mirror ball turning on a cable from one of Bjørvika's cranes.
// Over the line map, a mirror ball over every station still under the glamour (`kartArt.ts`). Loki is seen no nearer
// than his poster; meeting him is for later.

const INK: Record<string, string> = {
  N: ENEMY.hotPink,
  n: ENEMY.blue,
  X: ENEMY.magenta,
  V: ENEMY.purple,
  v: ENEMY.purpleDark,
  O: ENEMY.orange,
  L: ENEMY.lime,
  l: ENEMY.line,
  a: ENEMY.pale,
  /** The dark of a sign's board and the poster's night. */
  D: "#1c1030",
  /** A mirror ball's silvers, light to dark, and its glint. */
  S: "#d6dce8",
  s: "#9aa3b4",
  t: "#5f6878",
  W: "#ffffff",
  /** Metal of a pole or a stand. */
  m: "#4a4e58"
};
const make = (name: string, rows: readonly string[]) => frame(name, INK, [rows]);

/** A pink plastic flamingo on one leg, its head turned, 8 x 14 from its foot. */
export const FLAMINGO = make("flamingo", [
  "...NN...",
  "..NNNl..",
  "..N..ll.",
  "...N....",
  "...N....",
  "..N.....",
  ".NNNNN..",
  "NNXNNNN.",
  ".vNNNNv.",
  "...l....",
  "...l....",
  "..ll....",
  "...l....",
  "..lll..."
]);

/** A neon sign on a pole, 12 x 18: a heart in tubes on a dark board; now and then a tube flickers. */
const HEART = ["llllllllllll", "lD.NN..NN.Dl", "lDN..NN..NDl", "lDN......NDl", "lD.N....N.Dl", "lD..N..N..Dl", "lDD..NN..DDl", "llllllllllll"].map((r) => r.replace(/\./g, "D"));
const POLE = [".....mm.....", ".....mm.....", ".....mm.....", ".....mm.....", ".....mm.....", ".....mm.....", ".....mm.....", ".....mm.....", "....mmmm....", "...mmmmmm..."];
const SIGN_ROWS = [HEART, HEART.map((r, i) => (i === 2 || i === 3 ? r.replace(/N/g, (_m, k: number) => (k < 6 ? "X" : "N")) : r))];
export const SIGNS = SIGN_ROWS.map((rows, k) => make(k ? "neon sign, a tube flickering" : "neon sign", [...rows, ...POLE]));
/**
 * The sign's tubes, run by run in each frame (x, y, width, colour): after dark they are lit, their own neon over the dark (order 32,
 * ADR 0054). A sign in tubes gives light; it is the glamour's, as the encore's stage and its stop on the map are.
 */
const TUBES = SIGN_ROWS.map((rows) =>
  rows.flatMap((row, y) => [...row.matchAll(/N+|X+/g)].map((m) => ({ x: m.index ?? 0, y, w: m[0].length, c: INK[m[0][0]] })))
);

/** The Invaders' poster on its stand, 16 x 21: LOKI in lime, a striped sunset, his silhouette (horns, the hair). */
export const POSTER = make("poster", [
  "llllllllllllllll",
  "lDLDDLLLDLDLDLDl",
  "lDLDDLDLDLDLDLDl",
  "lDLDDLDLDLLDDLDl",
  "lDLDDLDLDLDLDLDl",
  "lDLLDLLLDLDLDLDl",
  "lDDDDDDDDDDDDDDl",
  "lDDDDDXXXXDDDDDl",
  "lDDDXXlXXlXXDDDl",
  "lDDXXlllllXXXDDl",
  "lDDOOlllllllOODl",
  "lDDDDlllllllDDDl",
  "lDOOllllllllOODl",
  "lDDDlllllllllDDl",
  "lDOlllllllllllDl",
  "llllllllllllllll",
  "..m..........m..",
  "..m..........m..",
  "..m..........m..",
  "..m..........m..",
  ".mmm........mmm."
]);

/** What hangs on the poster's stand on any day (order 128, Langkaia before Loki): the Opera's evening, its curtain and two lines of small print. */
const BILL_OF_THE_DAY = frame("the Opera's own poster", { ...INK, P: "#e9e2d2", p: "#c9c0ae", i: "#6a6258", c: "#8a4a44", C: "#6e3a38" }, [
  [
    "mmmmmmmmmmmmmmmm",
    "mPPPPPPPPPPPPPPm",
    "mPPiiiiiiiiiiPPm",
    "mPPPPPPPPPPPPPPm",
    "mPcCcCcccccCcCPm",
    "mPcCccPPPPccCcPm",
    "mPcCcPPPPPPcCcPm",
    "mPcCcPPiiPPcCcPm",
    "mPcCcPPiiPPcCcPm",
    "mPcCPPPiiPPPCcPm",
    "mPcCPPPiiPPPCcPm",
    "mPCCppppppppCCPm",
    "mPPPPPPPPPPPPPPm",
    "mPPiiiiiiiiPPPPm",
    "mPPPPPPPPPPPPPPm",
    "mpppppppppppppPm",
    "..m..........m..",
    "..m..........m..",
    "..m..........m..",
    "..m..........m..",
    ".mmm........mmm."
  ]
]);

/** A mirror ball, 9 x 9, turning: its facets light and dark in a check, a glint and a neon glint going round (three frames). */
const BALL: Frame[] = [0, 1, 2].map((k) =>
  make(
    `mirror ball ${k + 1}`,
    Array.from({ length: 9 }, (_, r) =>
      Array.from({ length: 9 }, (_, c) => {
        const d = Math.hypot(c - 4, r - 4);
        if (d > 4.4) return ".";
        if (r === [2, 4, 6][k] && c === [3, 5, 2][k]) return "W";
        if (r === [6, 2, 3][k] && c === [5, 3, 6][k]) return "N";
        return d > 3.6 ? "t" : (c + r + k) % 2 ? "S" : "s";
      }).join("")
    )
  )
);

export type Piece = "flamingo" | "sign" | "poster" | "ball";
/** The pieces' sizes: their width, and their height from where they stand. */
export const SIZE: Record<Piece, { w: number; h: number }> = { flamingo: { w: 8, h: 14 }, sign: { w: 12, h: 18 }, poster: { w: 16, h: 21 }, ball: { w: 9, h: 9 } };

/**
 * Where they stand, by level: a column and the row of the ground they stand on (their foot on its top), chosen with
 * `tools/glance/invasion.ts`. A mirror ball's row is where it hangs, its cable going up `cable` tiles to the jib.
 */
export const PLACES: Record<string, { c: number; r: number; kind: Piece; cable?: number; dressed?: { c: number; r: number; flag?: number } }[]> = {
  // `dressed`: where it stands once the city is dressed up (order 129): here the bollard in his hair has the heart's old place.
  langkaia: [{ c: 18, r: 16, kind: "poster" }, { c: 181, r: 16, kind: "sign", dressed: { c: 184, r: 16 } }],
  akershus: [{ c: 50, r: 35, kind: "poster" }, { c: 132, r: 35, kind: "sign" }],
  radhuset: [{ c: 46, r: 48, kind: "poster" }, { c: 100, r: 48, kind: "sign" }],
  // Between two flags nobody sees them turn back (order 131). `flag`: the one whose ring finds the piece in view, though it stands further on.
  slottet: [{ c: 66, r: 25, kind: "sign", dressed: { c: 207, r: 19, flag: 4 } }, { c: 113, r: 23, kind: "poster", dressed: { c: 113, r: 23, flag: 2 } }, { c: 195, r: 20, kind: "flamingo" }],
  holmenkollen: [{ c: 63, r: 10, kind: "sign", dressed: { c: 63, r: 10, flag: 0 } }, { c: 155, r: 16, kind: "poster" }, { c: 218, r: 25, kind: "flamingo" }],
  akerselva: [{ c: 83, r: 12, kind: "flamingo" }, { c: 124, r: 12, kind: "poster" }, { c: 166, r: 26, kind: "sign" }],
  nordmarka: [{ c: 67, r: 18, kind: "sign" }, { c: 118, r: 18, kind: "flamingo" }, { c: 182, r: 18, kind: "poster" }],
  stortinget: [{ c: 58, r: 18, kind: "poster" }, { c: 149, r: 18, kind: "sign" }, { c: 230, r: 16, kind: "poster" }],
  ekeberg: [{ c: 60, r: 12, kind: "flamingo" }, { c: 130, r: 12, kind: "sign" }, { c: 199, r: 8, kind: "poster" }],
  nabolaget: [{ c: 115, r: 10, kind: "poster" }, { c: 181, r: 17, kind: "flamingo" }],
  bygdoy: [{ c: 66, r: 19, kind: "flamingo" }, { c: 204, r: 11, kind: "poster" }],
  vigelandsparken: [{ c: 64, r: 20, kind: "flamingo" }, { c: 120, r: 20, kind: "poster" }, { c: 195, r: 12, kind: "sign" }],
  korketrekkeren: [{ c: 28, r: 12, kind: "sign" }, { c: 252, r: 35, kind: "flamingo" }],
  ostensjovannet: [{ c: 15, r: 19, kind: "poster" }, { c: 131, r: 19, kind: "flamingo" }, { c: 208, r: 19, kind: "sign" }],
  // The mirror ball hangs on its cable from the second crane's jib (row 3), over the site.
  bjorvika: [{ c: 60, r: 18, kind: "poster" }, { c: 147, r: 14, kind: "sign" }, { c: 158, r: 7, kind: "ball", cable: 3 }],
  gamlebyen: [{ c: 80, r: 15, kind: "poster" }, { c: 136, r: 17, kind: "sign" }, { c: 188, r: 12, kind: "flamingo" }]
};

/** Draws a mirror ball turning, its middle at (x, y), on a cable `up` pixels long. */
export function mirrorBall(x: number, y: number, t: number, up = 0) {
  if (up > 0) R(Math.round(x), Math.round(y - 4 - up), 1, up, INK.t);
  stamp(BALL[view.reduced ? 0 : Math.floor(t / 8) % 3], Math.round(x - 4), Math.round(y - 4));
}

/** Where a level's neon signs' boards are (world x, y, w, h): their tubes are lit after dark, and a level's own dark lets them through (order 32). */
export function signBoards(level: string): { x: number; y: number; w: number; h: number; lit: () => boolean }[] {
  return (PLACES[level] ?? []).filter((p) => p.kind === "sign").map((p) => ({ x: p.c * TILE + TILE / 2 - Math.floor(SIZE.sign.w / 2), y: p.r * TILE - SIZE.sign.h, w: SIZE.sign.w, h: HEART.length, lit: () => since(flagOf(p.c * TILE + TILE / 2 - Math.floor(SIZE.sign.w / 2)), p.c * TILE + TILE / 2, p.r * TILE - SIZE.sign.h / 2) < SIGN_ENDS }));
}

// --- Langkaia (order 49) ---------------------------------------------------------------------------------------------------------
// Order 48 found Langkaia's glamour small against the quay: a poster and a sign. It is the first script's level, so what Loki laid
// over the place is drawn here, in feel's file, which the first scene waits for before its first frame (no pop-in; the first script
// carries none of it): his name in neon on a billboard on stilts on the Opera's roof, and the saunas' tarred cabins in neon, a hot
// pink tube round each window and down each corner.

/** The Opera's roof (Langkaia's ramp): from the stage tower at column 7, row 9, down to the quay at column 21, its water line. */
const ROOF = { x0: 7 * TILE, y0: 9 * TILE, x1: 21 * TILE, y1: 16 * TILE };
const roofAt = (x: number) => Math.round(ROOF.y0 + ((ROOF.y1 - ROOF.y0) * (x - ROOF.x0)) / (ROOF.x1 - ROOF.x0));
/**
 * The billboard: its top left in the world, standing on the roof behind his walk down it, clear of where he drops onto the roof. Order 136: a step
 * further on and a tile and more higher, so he and the skilling go by under it; he stood before it, his own dark on its dark.
 */
export const BILL = { x: 13 * TILE, y: 9 * TILE + 8, w: 42, h: 17 };
/** LOKI in tubes two pixels thick, each letter a few strokes (x, y, w, h from the letter's top left), 11 tall. */
const LETTERS: [number, [number, number, number, number][]][] = [
  [7, [[0, 0, 2, 11], [0, 9, 7, 2]]],
  [7, [[0, 0, 7, 2], [0, 9, 7, 2], [0, 2, 2, 7], [5, 2, 2, 7]]],
  [7, [[0, 0, 2, 11], [2, 4, 2, 2], [3, 3, 2, 2], [4, 2, 2, 2], [5, 0, 2, 3], [2, 5, 2, 2], [3, 6, 2, 2], [4, 7, 2, 2], [5, 8, 2, 3]]],
  [6, [[0, 0, 6, 2], [0, 9, 6, 2], [2, 2, 2, 7]]]
];
/** Its tubes, from the board's top left: the letters in hot pink, and a lime tube along the board's foot. */
const BILL_TUBES: [number, number, number, number, string][] = [];
for (let i = 0, x = 3; i < LETTERS.length; x += LETTERS[i][0] + 3, i++) for (const [sx, sy, sw, sh] of LETTERS[i][1]) BILL_TUBES.push([x + sx, 3 + sy, sw, sh, "N"]);
BILL_TUBES.push([2, BILL.h - 2, BILL.w - 4, 1, "L"]);
/** How many of its tubes are each letter's, in order, and the one along the foot: where each part ends in the list (order 128). */
const PARTS: number[] = LETTERS.map((_l, i) => LETTERS.slice(0, i + 1).reduce((n, [, strokes]) => n + strokes.length, 0)).concat(BILL_TUBES.length);
/** The billboard, one piece: its dark board in a steel frame, its tubes, and its two legs down to the sloping marble. */
const board = (name: string, tubes: typeof BILL_TUBES, ink = INK) => {
  const rect = (x: number, y: number, w: number, h: number, ch: string): [string[], number, number] => [Array.from({ length: h }, () => ch.repeat(w)), x, y];
  const legs = [6, BILL.w - 8].map((lx) => rect(lx, BILL.h, 2, roofAt(BILL.x + lx + 1) - BILL.y - BILL.h, "m"));
  return frame(name, ink, ...legs, rect(0, 0, BILL.w, BILL.h, "m"), rect(1, 1, BILL.w - 2, BILL.h - 2, "D"), ...tubes.map(([x, y, w, h, c]) => rect(x, y, w, h, c)));
};
const BILLBOARD = board("the billboard on the Opera's roof", BILL_TUBES);
/** Before Loki (order 128): the same board with its glass tubes out. */
const UNLIT = board("the billboard, unlit", BILL_TUBES, { ...INK, D: "#2a2834", N: "#454352", L: "#454352" });
const LIT: Frame[] = [];
const tubesTo = (n: number) => frame(`the billboard's tubes to ${n}`, INK, ...BILL_TUBES.slice(0, PARTS[n - 1]).map(([x, y, w, h, c]): [string[], number, number] => [Array.from({ length: h }, () => c.repeat(w)), x, y]));
function billboard() {
  if (BILL.x + BILL.w < view.camX || BILL.x > view.camX + view.w) return;
  // Behind a raised flag its tubes are out, letter by letter (order 129): a dark board on the Opera's roof.
  const free = since(flagOf(BILL.x), BILL.x + 21, BILL.y);
  if (free >= 0) {
    const n = view.reduced ? 0 : PARTS.length - Math.floor(free / 6);
    stamp(UNLIT, BILL.x, BILL.y);
    if (n > 0) stamp((LIT[n] ??= tubesTo(n)), BILL.x, BILL.y);
    return;
  }
  // The first time he is here they come on one after another (order 128, `quay.ts`): the letters, then the tube along the foot.
  const lit = ring.on ? Math.min(PARTS.length, ring.tubes) : PARTS.length;
  if (lit < PARTS.length || ring.fade < 1) stamp(UNLIT, BILL.x, BILL.y);
  if (!lit || !ring.fade) return;
  const n = PARTS[lit - 1];
  const g = ctx();
  const a = g.globalAlpha;
  if (ring.fade < 1) g.globalAlpha = a * ring.fade;
  stamp(lit < PARTS.length ? (LIT[lit] ??= tubesTo(lit)) : BILLBOARD, BILL.x, BILL.y);
  g.globalAlpha = a;
  // Lit after dark, its own neon over the dark (ADR 0054): the glamour's own, as the invaders' signs are.
  if (ring.fade === 1) for (const [x, y, w, h, c] of BILL_TUBES.slice(0, n)) light(BILL.x + x, BILL.y + y, w, h, "window", INK[c]);
}

/**
 * A sauna cabin's neon (Langkaia's rafts and the club's hut, drawn with them: `alive/props.ts`): a hot pink tube round its window
 * (`wx`, `wy`, `ww` x `wh` from the cabin's top left, the frame's outside) and down its two corners from under the roof to the
 * deck. Only while it is on the screen; one piece, copied, lit after dark.
 */
const NEON_PIECES = new Map<string, { f: Frame; tubes: number[][] }>();
export function saunaNeon(x: number, top: number, w: number, h: number, wx: number, wy: number, ww: number, wh: number) {
  if (x + w < view.camX || x > view.camX + view.w || ring.calm(x, top)) return;
  const key = `${w} ${h} ${wx} ${wy} ${ww} ${wh}`;
  let p = NEON_PIECES.get(key);
  if (!p) {
    const tubes = [[wx, wy, ww, 1], [wx, wy + wh - 1, ww, 1], [wx, wy + 1, 1, wh - 2], [wx + ww - 1, wy + 1, 1, wh - 2], [1, 3, 1, h - 4], [w - 2, 3, 1, h - 4]];
    NEON_PIECES.set(key, (p = { tubes, f: frame("a sauna's neon", INK, ...tubes.map(([tx, ty, tw, th]): [string[], number, number] => [Array.from({ length: th }, () => "N".repeat(tw)), tx, ty])) }));
  }
  // Behind a raised flag (order 129) they come off one by one, and drop in the water.
  const free = since(flagOf(x + w / 2), x + w / 2, top + h / 2);
  if (free >= 0) {
    if (free < 70 && !view.reduced)
      p.tubes.forEach(([tx, ty, tw, th], i) => {
        const k = free - i * 5;
        const drop = k < 0 ? 0 : k * k * 0.1;
        if (top + ty + drop < top + h + 6) R(x + tx + (k > 0 ? (i % 2 ? 1 : -1) * Math.round(k * 0.2) : 0), Math.round(top + ty + drop), tw, th, k < 0 ? INK.N : INK.X);
      });
    return;
  }
  stamp(p.f, x, top);
  for (const [tx, ty, tw, th] of p.tubes) light(x + tx, top + ty, tw, th, "window", INK.N);
}

/** One of his pieces as it stands, for its fading away with reduced motion. */
function his(p: { kind: Piece; cable?: number }, x: number, foot: number, t: number) {
  if (p.kind === "ball") return mirrorBall(x + 4, foot - 4, t, (p.cable ?? 3) * TILE);
  stamp(p.kind === "flamingo" ? FLAMINGO : p.kind === "sign" ? SIGNS[0] : POSTER, x, foot - SIZE[p.kind].h);
}
/** The mirror ball lets go of its cable and is off down behind the ground, turning; the crane's hook comes down where it hung. */
function ballGoes(x: number, y: number, up: number, age: number, t: number) {
  hook(x, y, up, age);
  if (age < 60 && age < PLAIN) stamp(BALL[Math.floor(t / 4) % 3], Math.round(x - 4), Math.round(y - 4 + (age < 8 ? 0 : (age - 8) ** 2 * 0.09)));
}

/** The level's evidence of the invasion, behind the lane: what is on the screen, each one copy. */
export function invasion(level: string, t: number) {
  if (level === "langkaia") billboard();
  const list = PLACES[level];
  if (!list) return;
  for (const p of list) {
    const s = SIZE[p.kind];
    const at = (DRESSED.on && p.dressed) || p;
    const x = at.c * TILE + TILE / 2 - Math.floor(s.w / 2);
    const foot = at.r * TILE;
    if (x + s.w < view.camX - 8 || x > view.camX + view.w + 8) continue;
    // Behind a raised flag it is the place's own again (order 129), each going its own way.
    const free = since((at === p.dressed ? p.dressed.flag : undefined) ?? flagOf(x), x + s.w / 2, foot - s.h / 2);
    if (free >= 0) {
      worn(free, (age) => {
        if (age < 0) his(p, x, foot, t);
        else if (p.kind === "flamingo") flamingoGoes(FLAMINGO, level, x, foot, age);
        else if (p.kind === "sign") signGoes(SIGNS[0], level, x, foot - s.h, age);
        else if (p.kind === "poster") posterGoes(POSTER, level === "langkaia" ? BILL_OF_THE_DAY : billOf(level), x, foot - s.h, age);
        else ballGoes(x + 4, foot - 4, (p.cable ?? 3) * TILE, age, t);
      });
      continue;
    }
    if (p.kind === "flamingo") stamp(FLAMINGO, x, foot - s.h);
    else if (p.kind === "sign") {
      const k = !view.reduced && Math.floor(t / 7) % 23 === 0 ? 1 : 0;
      stamp(SIGNS[k], x, foot - s.h);
      if (ring.calm(x, foot)) continue;
      for (const u of TUBES[k]) light(x + u.x, foot - s.h + u.y, u.w, 1, "window", u.c);
    }
    else if (p.kind === "poster") {
      if (ring.on && (ring.fade < 1 || ring.calm(x, foot))) stamp(BILL_OF_THE_DAY, x, foot - s.h);
      if (ring.calm(x, foot)) continue;
      const g = ctx();
      const a = g.globalAlpha;
      if (ring.fade < 1) g.globalAlpha = a * ring.fade;
      stamp(POSTER, x, foot - s.h);
      g.globalAlpha = a;
    }
    else mirrorBall(x + 4, foot - 4, t, (p.cable ?? 3) * TILE);
  }
}
