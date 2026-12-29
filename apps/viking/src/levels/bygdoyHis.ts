import { ENEMY as E } from "@larshansen/pixelkit/palette";
import { view } from "@larshansen/pixelkit/paint";
import { DRESSED, FADE, PLAIN as LONG, since, type Worn } from "../alive/dressed";
import { Shelf } from "../alive/shelf";
import type { LevelDef } from "./types";

// What Loki has done to Bygdøy (order 137, ADR 0107, 0112): three museums, and all of them have the same new exhibition, him. A gate with his tongue for
// a carpet on the pier, a banner on Fram's hall, himself in wax and furs on her deck, his face on the balsa raft's sail, a bust in the longship's hall, his
// portrait behind the prow, and the way out through the shop. Under each stands what the place really keeps, plain and old and better. Bygdøy's own, in its
// file's own chunk; what they are made of is his wardrobe's (`his`). Nothing of his is on the Oseberg ship: it is a grave.

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type Pix = ReturnType<His["pix"]>;
type Point = { x: number; y: number };

/** What the level says of its own. */
export interface Places {
  /** The paths' top. */
  floor: number;
  /** Where the balsa raft is at a step: its deck's left end. */
  raft: (t: number) => Point;
  /** Its mast, its yard and its own sail there. */
  rig: (at: Point) => void;
}

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 91.7 + k * 217.3) * 43758.5453;
  return v - Math.floor(v);
};
const GOLD = ["#5e3f1c", "#93692c", "#c79a48", "#ecd08a", "#fff6d6"] as const;
const CHOC = ["#2c1912", "#47291c", "#643c28", "#835238", "#a9745a"] as const;
const WOOD = ["#3b2a1d", "#5d432d", "#7f6042", "#a58460", "#c9ab84"] as const;
const IRON = ["#23282f", "#3a414b", "#59626f", "#8590a0", "#b9c3cf"] as const;
const SKIN = ["#c48a63", "#e2af86", "#f4cda8"] as const;
const VELVET = ["#5a1f4a", "#8b2f63", "#b8487f"] as const;
/** A cloth on the move: its lights and its darks near each other, or every fold of it flashes (ADR 0098). */
const CLOTH = ["#4a2a86", "#5a349c", "#6b41b2"] as const;

const light = (c: string) => (parseInt(c.slice(1, 3), 16) * 0.3 + parseInt(c.slice(3, 5), 16) * 0.59 + parseInt(c.slice(5, 7), 16) * 0.11) / 255;
/** The same picture cast in one stuff: every colour by how light it is. */
const cast = (p: Pix, ramp: readonly string[]): Pix => ({ ...p, c: p.c.map((c) => c && ramp[Math.min(ramp.length - 1, Math.floor(light(c) * ramp.length * 1.08))]) });

type Mood = "grin" | "oh" | "kiss" | "wide";
interface Head {
  /** His face's width, and the hair round it. */
  face: number;
  up: number;
  side: number;
  down: number;
  mood?: Mood;
  locks?: number;
  /** No shades on. */
  bare?: boolean;
}
/** A figure several pictures are made from, worked out once. */
const figures = new Shelf<string, Pix>();
const figure = (name: string, make: () => Pix): Pix => {
  let p = figures.get(name);
  if (!p) figures.set(name, (p = make()));
  return p;
};
/** His head: the brow's middle at (cx, brow). */
function headOn(his: His, w: number, h: number, cx: number, brow: number, o: Head): Pix {
  const hair = figure(`hair ${w} ${h} ${cx} ${brow} ${o.face}`, () => his.hairOn(w, h, cx, brow, o.face, { up: o.up, side: o.side, down: o.down, big: Math.max(0.55, o.face / 24), locks: o.locks ?? 17 }));
  const p: Pix = { ...hair, c: [...hair.c] };
  const half = o.face / 2;
  const tall = o.face * 1.12;
  for (let y = 0; y <= tall; y++) {
    const v = y / tall;
    const r = half * (v < 0.45 ? 1 : Math.sqrt(Math.max(0, 1 - ((v - 0.45) / 0.57) ** 2)));
    for (let x = Math.ceil(cx - r); x < cx + r; x++) {
      const at = Math.floor(brow + 2 + y) * w + x;
      const u = (x + 0.5 - cx) / half;
      if (x >= 0 && x < w && brow + 2 + y < h && !(p.c[at] && y < 3)) p.c[at] = u > 0.62 || v > 0.93 ? SKIN[0] : u < -0.3 ? SKIN[2] : SKIN[1];
    }
  }
  const put = (q: Pix, x: number, y: number) => q.c.forEach((c, i) => c && his.put(p, Math.round(x) + (i % q.w), Math.round(y) + Math.floor(i / q.w), c));
  if (!o.bare) {
    const sw = Math.round(o.face * 0.98) | 1;
    put(his.shades(sw, Math.max(4, Math.round(o.face * 0.32))), cx - (sw - 1) / 2, brow + Math.max(3, o.face * 0.2));
  }
  const my = brow + o.face * 0.8;
  if (o.mood === "wide") {
    for (let y = -4; y <= 5; y++) for (let x = -9; x <= 9; x++) {
      const d = (x / 9.5) ** 2 + (y / 5.5) ** 2;
      if (d < 1) his.put(p, cx + x, my + y, d > 0.62 ? (y < 0 ? E.hotPink : E.magenta) : y < -2 ? "#ffffff" : E.plumDark);
    }
  } else if (o.face >= 22) put(his.lips(o.mood ?? "grin"), cx - 6, my - 3);
  else if (o.mood === "oh") his.fill(p, cx - 1, my - 1, 3, 3, E.magenta), his.put(p, cx, my, E.line);
  else his.fill(p, cx - 3, my, 7, 1, E.magenta), his.fill(p, cx - 2, my + 1, 5, 1, E.white), his.fill(p, cx - 1, my + 2, 3, 1, E.hotPink);
  return p;
}
/** A picture laid flat, or let down: `k` of its height, its foot where it was. */
function squashed(his: His, p: Pix, k: number): Pix {
  const o = his.pix(p.w, p.h);
  const tall = Math.max(1, Math.round(p.h * k));
  for (let y = 0; y < tall; y++) for (let x = 0; x < p.w; x++) o.c[(p.h - tall + y) * p.w + x] = p.c[Math.floor(((y + 0.5) / tall) * p.h) * p.w + x];
  return o;
}
/** A small white plate on its stick, with a line that is not letters. */
function plate(his: His, x: number, foot: number, his2 = false) {
  const { R } = his;
  R(x, foot - 11, 1, 11, IRON[1]);
  R(x - 4, foot - 17, 9, 7, IRON[1]), R(x - 3, foot - 16, 7, 5, his2 ? "#f7d3ea" : "#f2efe4");
  if (his2) R(x - 2, foot - 16, 2, 2, E.hotPink), R(x - 2, foot - 14, 5, 1, E.line), R(x + 1, foot - 15, 2, 1, E.magenta), R(x - 1, foot - 12, 3, 1, E.magenta);
  else R(x - 2, foot - 15, 5, 1, "#8b8a80"), R(x - 2, foot - 13, 4, 1, "#8b8a80");
}
/** The same on a wall: his with his hair and his shades on it until the flag, and then the museum's own. */
function label(his: His, x: number, y: number, mine: boolean) {
  const { R } = his;
  R(x, y, 11, 8, IRON[1]), R(x + 1, y + 1, 9, 6, mine ? "#f7d3ea" : "#f2efe4");
  if (mine) R(x + 2, y + 1, 3, 2, E.hotPink), R(x + 2, y + 3, 3, 1, E.line), R(x + 3, y + 4, 1, 1, SKIN[2]), R(x + 6, y + 2, 3, 1, E.magenta), R(x + 6, y + 4, 2, 1, E.magenta);
  else R(x + 2, y + 2, 7, 1, "#8b8a80"), R(x + 2, y + 4, 5, 1, "#8b8a80");
}
/** A rope of velvet between two brass posts. */
function velvet(his: His, x0: number, x1: number, foot: number) {
  const { R } = his;
  for (let x = x0 + 1; x < x1; x++) {
    const u = (x - x0) / (x1 - x0);
    const y = Math.round(foot - 12 + 18 * u * (1 - u));
    R(x, y, 1, 1, VELVET[2]), R(x, y + 1, 1, 1, VELVET[0]);
  }
  for (const x of [x0, x1]) R(x - 1, foot - 14, 3, 14, GOLD[1]), R(x - 1, foot - 14, 1, 14, GOLD[3]), R(x - 2, foot - 16, 5, 3, GOLD[2]), R(x - 1, foot - 16, 2, 1, GOLD[4]), R(x - 3, foot - 1, 7, 1, GOLD[0]);
}

// --- 1. The pier: the way in ------------------------------------------------------------------------------------------------------------------

/** A gate for who comes by boat: his head on a door of leopard, and the red carpet is his tongue. It is sucked in like spaghetti; he has a mouthful; and he falls flat. Behind it lay an anchor. */
function gate(his: His) {
  const { once, stamp, smooth, clamp, R, PLAIN } = his;
  const [W, H, CX, BROW] = [70, 92, 35, 27];
  const whole = (mood: Mood) => {
    const p = his.pix(W, H);
    // The door: his spots on plum, two posts of brass.
    for (let y = 56; y < H; y++) for (let x = CX - 19; x <= CX + 19; x++) his.put(p, x, y, his.leopard(x, y) ? E.plumDark : y < 60 ? E.plumDark : E.plum);
    for (const s of [-1, 1]) for (let y = 50; y < H; y++) for (let i = 0; i < 5; i++) his.put(p, CX + s * 19 - 2 + i, y, GOLD[i === 0 ? 3 : i < 3 ? 2 : 1]);
    for (const s of [-1, 1]) his.fill(p, CX + s * 19 - 3, H - 3, 7, 3, GOLD[1]), his.fill(p, CX + s * 19 - 3, H - 3, 7, 1, GOLD[3]);
    const head = headOn(his, W, H, CX, BROW, { face: 32, up: 25, side: 31, down: 25, mood });
    head.c.forEach((c, i) => c && (p.c[i] = c));
    return p;
  };
  const front = (mood: Mood) => once(`the way in, ${mood}`, () => whole(mood));
  const down = (k: number) => once(`the way in, falling ${k}`, () => squashed(his, figure("the way in, soft", () => his.soft(whole("oh"))), [0.8, 0.5, 0.22, 0.07][k]));
  const anchor = () =>
    once("an old anchor", () => {
      const p = his.pix(34, 36);
      for (let y = 5; y < 32; y++) his.fill(p, 15, y, 4, 1, IRON[2]), his.put(p, 15, y, IRON[3]), his.put(p, 18, y, IRON[1]);
      // Its ring, its stock of oak, its arms and flukes.
      for (let a = 0; a < 24; a++) his.put(p, 16.5 + Math.cos((a / 24) * 6.283) * 3.6, 3.5 + Math.sin((a / 24) * 6.283) * 3.4, IRON[a > 12 && a < 21 ? 3 : 1]);
      his.fill(p, 6, 8, 22, 4, WOOD[2]), his.fill(p, 6, 8, 22, 1, WOOD[4]), his.fill(p, 6, 11, 22, 1, WOOD[0]), his.fill(p, 13, 8, 2, 4, IRON[1]), his.fill(p, 19, 8, 2, 4, IRON[1]);
      for (let x = -13; x <= 13; x++) {
        const y = 33 - Math.round((x * x) / 17);
        his.fill(p, 16 + x, y - 2, 2, 4, IRON[x < 0 ? 2 : 1]), his.put(p, 16 + x, y - 2, IRON[3]);
      }
      for (const s of [-1, 1]) for (let i = 0; i < 7; i++) his.fill(p, 16.5 + s * (13 - i * 0.2) - (s < 0 ? 0 : i * 0.7), 19 + i, 2 + i * 0.7, 1, IRON[s < 0 ? 3 : 2]);
      // Rust where the sea had it longest.
      for (const [x, y] of [[16, 20], [17, 21], [16, 26], [9, 30], [23, 31], [24, 30], [16, 14], [17, 29], [11, 32]]) his.put(p, x, y, "#8d5f43");
      return p;
    }, IRON[0]);
  const LEN = 92;
  /** The carpet, `n` px of it out of his mouth: down over the door, and along the pier towards who comes. */
  const carpet = (x: number, foot: number, n: number) => {
    const top = foot - H + BROW + 29;
    const drop = Math.min(n, foot - 2 - top);
    for (let i = 0; i < drop; i++) R(x - 6, top + i, 13, 1, VELVET[1]), R(x - 6, top + i, 1, 1, GOLD[2]), R(x + 6, top + i, 1, 1, GOLD[2]), R(x - 1, top + i, 2, 1, VELVET[0]);
    const along = n - drop;
    if (along > 0) R(x - 6 - along, foot - 3, along + 13, 1, VELVET[2]), R(x - 6 - along, foot - 2, along + 13, 2, VELVET[1]);
    // Its end, still rolled up.
    if (along > 0) R(x - 9 - along, foot - 7, 6, 7, VELVET[1]), R(x - 8 - along, foot - 7, 4, 1, VELVET[2]), R(x - 8 - along, foot - 5, 3, 3, VELVET[0]), R(x - 7 - along, foot - 4, 1, 1, VELVET[2]);
    else if (drop > 0) R(x - 7, top + drop - 2, 15, 3, VELVET[0]);
  };
  return {
    ahead: [() => front("wide"), () => front("kiss"), () => front("oh"), ...[0, 1, 2, 3].map((k) => () => down(k)), anchor],
    draw(x: number, foot: number, age: number, _t: number) {
      const put = (f: ReturnType<typeof front>, dy = 0) => stamp(f, x - CX, foot - H + dy);
      if (age >= 52) stamp(anchor(), x - 17, foot - 36), plate(his, x + 24, foot);
      if (age >= PLAIN) return;
      if (age < 34) {
        velvet(his, x - 44, x - 24, foot);
        put(front("wide"));
        return carpet(x, foot, age < 0 ? LEN : LEN * (1 - smooth(clamp((age - 3) / 28))));
      }
      if (age < 44) return put(front("kiss"), age % 6 < 3 ? 0 : -1);
      if (age < 52) return put(front("oh"));
      const k = Math.floor((age - 52) / 4);
      if (k < 4) put(down(k));
      // The dust he raises.
      const q = age - 66;
      if (q >= 0 && q < 24) for (let i = 0; i < 10; i++) {
        const s = i < 5 ? -1 : 1;
        const far = 12 + (i % 5) * 6 + q * (0.5 + rnd(i, 3) * 0.5);
        const r = Math.max(0, Math.round((1 - q / 24) * (4 - (i % 3))));
        if (r) R(Math.round(x + s * far) - r, Math.round(foot - 2 - r - q * 0.12 * (i % 3)), r * 2, r + 1, "#d9cfba");
      }
    }
  };
}

// --- 2. Fram's hall: a banner ------------------------------------------------------------------------------------------------------------------

/** Himself as high as the hall. The foot of it comes loose, the wind gets in under, and it is off over the roof like a carpet out of a tale. Behind it hung the ship's own drawing. */
function banner(his: His) {
  const { once, stamp, R, PLAIN } = his;
  const [W, H] = [46, 94];
  const flat = (soft: boolean) => {
    const p = his.pix(W, H);
    for (let y = 0; y < H - 5; y++) for (let x = 0; x < W; x++) {
      // Rays from behind him.
      const a = Math.atan2(y - 50, x - W / 2);
      his.put(p, x, y, (Math.floor(((a + 3.2) / 6.4) * 26) & 1) === 0 ? CLOTH[1] : soft ? CLOTH[1] : CLOTH[2]);
    }
    for (let y = 0; y < H - 5; y++) for (const x of [0, 1, W - 2, W - 1]) his.put(p, x, y, soft ? CLOTH[2] : x === 0 || x === W - 1 ? E.magenta : E.hotPink);
    // Three lines that are not letters, a star.
    for (const [y, l] of [[6, 30], [12, 34], [18, 22]]) for (let i = 0; i < l; i++) if ((i * 7 + y) % 9 > 1) his.fill(p, W / 2 - l / 2 + i, y + (((i >> 1) + y) % 3 === 0 ? -1 : 0), 1, 3, soft ? CLOTH[2] : E.lime);
    // His shoulders: a jacket with points, a chain.
    for (let y = 0; y < 14; y++) for (let x = -20 + Math.max(0, 5 - y); x <= 20 - Math.max(0, 5 - y); x++) his.put(p, W / 2 + x, 75 + y, Math.abs(x) < 6 - y * 0.6 ? SKIN[1] : his.leopard(x + 40, y) ? (soft ? "#d726a4" : E.plumDark) : E.hotPink);
    const head = headOn(his, W, H, W / 2, 47, { face: 24, up: 23, side: 21, down: 18, locks: 15 });
    (soft ? his.soft(head) : head).c.forEach((c, i) => c && (p.c[i] = c));
    for (let x = 0; x < W; x++) his.fill(p, x, H - 5, 1, x % 3 ? 5 : 3, GOLD[soft ? 2 : x % 3 === 1 ? 3 : 2]);
    return p;
  };
  const hung = () => once("his banner", () => flat(false), E.plumDark);
  /** In the wind: `k` how far it has got in under (0 to 3); the foot first. */
  const blown = (k: number) =>
    once(`his banner, in the wind ${k}`, () => {
      const p = figure("his banner, soft", () => flat(true));
      const o = his.pix(84, H + 4);
      const most = [5, 13, 20, 17][k];
      for (let y = 0; y < H; y++) {
        const v = y / H;
        const dx = most * v * v + Math.sin(v * 5 + k * 1.7) * (1 + k * 1.6) * v;
        const up = Math.round([1, 5, 11, 15][k] * v * v);
        for (let x = 0; x < W; x++) his.put(o, 8 + x + dx, y - up + 4, p.c[y * W + x]);
      }
      return o;
    }, null);
  const plan = () =>
    once("Fram's own drawing", () => {
      const p = his.pix(46, 58);
      his.fill(p, 0, 0, 46, 58, WOOD[1]), his.fill(p, 0, 0, 46, 1, WOOD[3]), his.fill(p, 0, 0, 1, 58, WOOD[3]), his.fill(p, 2, 2, 42, 54, "#f1ead6"), his.fill(p, 2, 2, 42, 1, "#cfc4a8");
      const L = "#46627c";
      const l = "#8fa3b0";
      // Her hull, round as half a nut, the ice's own shape; three masts, their yards, the sails in outline; a measure under her.
      for (let x = 6; x <= 40; x++) his.put(p, x, 38 - Math.round(((x - 23) / 17) ** 2 * 3), L), his.put(p, x, 38 + Math.round(8 * Math.sqrt(Math.max(0, 1 - ((x - 23) / 17.4) ** 4))), L);
      for (let x = 9; x <= 37; x++) his.put(p, x, 42, l);
      for (let x = 12; x <= 34; x += 4) his.put(p, x, 44, l);
      for (const [x, top] of [[13, 12], [23, 8], [33, 14]]) his.fill(p, x, top, 1, 37 - top - Math.round(((x - 23) / 17) ** 2 * 3), L);
      for (const [x, y, n] of [[13, 16, 5], [13, 24, 6]]) his.fill(p, x - n, y, n * 2 + 1, 1, L);
      for (let y = 17; y < 24; y++) his.put(p, 8, y, l), his.put(p, 18, y, l);
      for (const [x, y0, y1, n] of [[24, 12, 34, 8], [34, 17, 34, 7]]) for (let y = y0; y < y1; y++) his.put(p, x + ((y - y0) / (y1 - y0)) * n, y, l);
      for (const [x, n] of [[24, 8], [34, 7]]) his.fill(p, x, 34, n, 1, L);
      for (let i = 0; i < 16; i++) his.put(p, 12 - i * 0.55, 13 + i * 1.5, l);
      his.fill(p, 7, 51, 32, 1, L);
      for (let x = 7; x <= 39; x += 4) his.fill(p, x, 50, 1, 3, x % 8 === 7 ? L : l);
      return p;
    }, WOOD[0]);
  return {
    ahead: [hung, ...[0, 1, 2, 3].map((k) => () => blown(k)), plan],
    draw(x: number, foot: number, age: number, t: number) {
      const top = foot - 152;
      // (Uncovered as it goes: the lower half first.)
      if (age >= 0) stamp(plan(), x - 23, foot - 114);
      label(his, x - 5, foot - 50, age < 30);
      if (age >= PLAIN) return;
      if (age < 24) for (const s of [-1, 1]) R(x + s * 20, top - 5, 1, 6, "#6f6350");
      if (age < 0) R(x - 25, top - 1, 50, 2, GOLD[1]);
      if (age < 6) return stamp(hung(), x - W / 2, top + (age < 0 ? 0 : Math.round(age / 4)));
      const k = age < 12 ? 0 : age < 18 ? 1 : age < 24 ? 2 : 2 + (Math.floor((age - 24) / 12) % 2);
      const q = Math.max(0, age - 22);
      if (q < 58) stamp(blown(k), Math.round(x - W / 2 - 8 + q * 0.6 + q * q * 0.045), Math.round(top - 4 - q * 0.8 - q * q * 0.11));
      void t;
    }
  };
}

// --- 3. Fram's deck: himself in wax -----------------------------------------------------------------------------------------------------------

/** Himself in polar furs in the ship's boat, that hangs in its tackle over the deck: a hand over his shades, looking for land. He is wax, and it is July. He goes down into himself, his hair last; and what the boat had in it was a sledge and a pair of skis. */
function wax(his: His) {
  const { once, stamp, smooth, clamp, R, PLAIN } = his;
  const [W, H, CX] = [44, 60, 21];
  const FUR = ["#6e4a34", "#9a6f4e", "#c29a72", "#ece0cc"] as const;
  const him = () => {
    const p = his.pix(W, H);
    // A coat of furs to the knee, its hem and its front white; boots in leopard.
    for (const x of [-7, 1]) for (let y = 0; y < 9; y++) for (let i = 0; i < (y > 6 ? 8 : 7); i++) his.put(p, CX + x + i, 51 + y, y === 8 ? E.line : his.leopard(i + x, y) ? E.plumDark : i < 2 ? E.plumLight : E.hotPink);
    for (let y = 0; y < 22; y++) for (let x = -9 - Math.round(y * 0.16); x <= 9 + y * 0.16; x++) his.put(p, CX + x, 30 + y, x < -6 ? FUR[2] : x > 6 || (x * 3 + y * 5) % 13 === 0 ? FUR[0] : FUR[1]);
    for (let x = -13; x <= 13; x++) his.fill(p, CX + x, 49 + ((x & 3) === 0 ? 1 : 0), 1, 3, FUR[3]);
    his.fill(p, CX - 1, 32, 3, 17, FUR[3]), his.fill(p, CX - 11, 41, 23, 2, FUR[0]), his.fill(p, CX - 1, 41, 3, 2, GOLD[3]);
    // The hood's white rim, down on his shoulders.
    for (let x = -12; x <= 12; x++) his.fill(p, CX + x, 28 + Math.round((1 - (x / 12) ** 2) * 3), 1, 4, FUR[3]);
    // One arm in his side.
    for (let i = 0; i < 10; i++) his.fill(p, CX - 11 - (i < 5 ? i : 10 - i), 32 + i, 4, 1, FUR[i < 5 ? 2 : 1]);
    const head = headOn(his, W, H, CX, 13, { face: 16, up: 11, side: 15, down: 14, locks: 15 });
    head.c.forEach((c, i) => c && (p.c[i] = c));
    // The other hand over his shades, against the sun.
    for (let i = 0; i < 9; i++) his.fill(p, CX + 9 + (i < 5 ? i : 9 - i) * 0.9, 33 - i * 1.7, 5, 2, i < 2 ? FUR[1] : FUR[2]);
    his.fill(p, CX + 1, 15, 12, 3, FUR[3]), his.fill(p, CX + 1, 17, 12, 1, "#cbbca4");
    return p;
  };
  const stands = () => once("himself in wax", him);
  const DOWN = [3, 8, 14, 20, 27, 33, 38, 48] as const;
  /** Going: so far down into himself, and what stands in the pool broader for it, and running. */
  const going = (k: number) =>
    once(`himself in wax, going ${k}`, () => {
      const p = figure("himself in wax, soft", () => his.soft(him()));
      const o = his.pix(W, H);
      for (let y = DOWN[k]; y < H; y++) {
        const near = Math.max(0, 1 - (H - y) / 12);
        const wide = 1 + near * near * 0.5;
        for (let x = 0; x < W; x++) {
          const sx = Math.round((x - CX) / wide + CX + (k > 1 ? Math.sin(y / 4 + k) * 0.6 : 0));
          if (sx >= 0 && sx < W) o.c[y * W + x] = p.c[(y - DOWN[k]) * W + sx];
        }
      }
      return o;
    }, null);
  const sledge = () =>
    once("a sledge on end and a pair of skis", () => {
      const p = his.pix(34, 56);
      // The sledge: two runners that turn up at the top, its slats, the lashings of hide.
      for (const x of [2, 15]) for (let y = 6; y < 56; y++) his.fill(p, x - (y < 10 ? (10 - y) * 0.4 : 0), y, 3, 1, y < 10 ? WOOD[2] : WOOD[3]), his.put(p, x - (y < 10 ? (10 - y) * 0.4 : 0), y, WOOD[4]);
      for (let y = 13; y < 52; y += 6) his.fill(p, 1, y, 18, 3, WOOD[2]), his.fill(p, 1, y, 18, 1, WOOD[4]), his.fill(p, 1, y + 2, 18, 1, WOOD[0]), his.fill(p, 2, y, 3, 3, "#d8cdb4"), his.fill(p, 15, y, 3, 3, "#d8cdb4");
      // The skis beside it, their points turned, a strap round both; and the staff.
      for (const [x, d] of [[22, 0], [26, 2]]) {
        for (let y = 5 + d; y < 56; y++) his.fill(p, x, y, 3, 1, WOOD[2]), his.put(p, x, y, WOOD[4]), his.put(p, x + 2, y, WOOD[1]);
        his.fill(p, x + 1, 2 + d, 3, 3, WOOD[3]), his.fill(p, x + 2, 1 + d, 3, 2, WOOD[2]);
      }
      his.fill(p, 21, 32, 9, 3, WOOD[0]);
      his.fill(p, 32, 12, 1, 44, WOOD[1]), his.fill(p, 31, 50, 3, 1, WOOD[0]);
      return p;
    }, WOOD[0]);
  /** The boat, as it hangs there: clinker, white outside, its thwarts and its rail of oak. In front of who stands in it. */
  const boat = () =>
    once("the ship's boat", () => {
      const p = his.pix(56, 18);
      for (let y = 0; y < 16; y++) {
        const r = 26 - (y < 4 ? 0 : ((y - 4) / 12) ** 2 * 9);
        for (let x = -Math.round(r); x <= r; x++) his.put(p, 28 + x, y + 1, y < 2 ? (y ? WOOD[1] : WOOD[3]) : y > 13 ? WOOD[1] : y % 4 === 1 ? "#a9a99f" : x > 14 ? "#c9c8bd" : "#e7e4d8");
      }
      for (const s2 of [-1, 1]) his.fill(p, 28 + s2 * 26 - 1, 0, 2, 5, WOOD[2]);
      return p;
    }, WOOD[0]);
  return {
    ahead: [stands, ...DOWN.map((_, k) => () => going(k)), sledge, boat],
    draw(x: number, foot: number, age: number, _t: number) {
      // Its tackle, up to the hall's own beam.
      for (const s2 of [-1, 1]) R(x + s2 * 25, foot - 150, 1, 136, "#8a7c66"), R(x + s2 * 25 - 1, foot - 24, 3, 5, WOOD[1]);
      const deck = foot - 1;
      if (age >= 0) stamp(sledge(), x - 15, deck - 56);
      if (age < 8) stamp(stands(), x - CX, deck - H);
      else if (age < 66) stamp(going(age < 48 ? Math.min(6, Math.floor((age - 8) / 5.8)) : age < 60 ? 6 : 7), x - CX, deck - H);
      stamp(boat(), x - 28, foot - 18);
      if (age >= PLAIN || age < 14) return;
      // The wax runs over the rail, a few strings of it, and is gone.
      for (let i = 0; i < 6; i++) {
        const q = age - 14 - i * 5;
        const n = Math.round(11 * smooth(clamp(q / 16)));
        const from = Math.round(11 * smooth(clamp((q - 26) / 18)));
        if (n > from) R(x - 17 + i * 7, foot - 16 + from, i % 3 ? 1 : 2, n - from, i & 1 ? "#e8a6cf" : "#f7d3ea");
      }
    }
  };
}

// --- 4. The balsa raft: his sail ----------------------------------------------------------------------------------------------------------------

/** Where his sail hangs from the raft's deck's left end, and how large. */
const SAIL = { x: 31, y: -56, w: 42, h: 40 } as const;
/** His face on a new sail over the old. It was only paint: it runs, down over his chin and into the sea; and the wet cloth slides off the yard. The old sail with its red mark was there all the time. */
function sail(his: His, { raft, rig }: Places) {
  const { once, stamp, splash, R, PLAIN } = his;
  const { w: W, h: H } = SAIL;
  const CANVAS = ["#f4eee0", "#e6dcc8", "#d2c5ab"] as const;
  const painted = () => {
    const p = his.pix(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) his.put(p, x, y, x % 10 === 9 ? CANVAS[2] : x % 10 === 8 ? CANVAS[1] : CANVAS[0]);
    const head = headOn(his, W, H, W / 2, 13, { face: 22, up: 13, side: 19, down: 17, locks: 15 });
    head.c.forEach((c, i) => c && (p.c[i] = c));
    return p;
  };
  /** `k` of eight: how far the paint has run. */
  const running = (k: number) =>
    once(`his sail ${k}`, () => {
      const p = figure("his sail", painted);
      if (!k) return p;
      const o = his.pix(W, H);
      // (Wet, his shades and their glint are near his pink, or they flash as they run.)
      const wet = figure("his sail, wet", () => {
        const soft = his.soft(p);
        return { ...soft, c: soft.c.map((c) => (c === E.purple ? "#d726a4" : c === E.white ? "#fb45a5" : c === E.poison ? E.lime : c)) };
      });
      for (let x = 0; x < W; x++) {
        // Each stripe of it runs by itself, its upper edge first.
        const quick = 0.75 + rnd(x >> 1, 5) * 0.6;
        const front = Math.round((k / 8) * quick * (H + 10)) - 4;
        for (let y = 0; y < H; y++) {
          const from = Math.floor(front + (y - front) * Math.min(1, 0.45 + 0.55 * ((H - y) / H)));
          his.put(o, x, y, y < front ? (x % 10 === 9 ? CANVAS[2] : x % 10 === 8 ? CANVAS[1] : CANVAS[0]) : (wet.c[Math.max(0, Math.min(H - 1, from)) * W + x] ?? CANVAS[0]));
        }
      }
      return o;
    }, k ? "#a8987a" : E.plumDark);
  return {
    ahead: Array.from({ length: 9 }, (_, k) => () => running(k)),
    draw(_x: number, _y: number, age: number, t: number) {
      const at = raft(t);
      rig(at);
      if (age >= PLAIN) return;
      const [x, y] = [at.x + SAIL.x, at.y + SAIL.y];
      const k = age < 0 ? 0 : Math.min(8, Math.floor(age / 7));
      const off = Math.max(0, age - 60);
      if (off < 14) {
        R(x - 1, y - 2, W + 2, 2, WOOD[1]);
        stamp(running(k), x, y + Math.round(off * off * 0.32));
      }
      // The colours drip from the hem.
      if (age > 8 && age < 60) for (let i = 0; i < 7; i++) {
        const q = (age * 1.2 + i * 5) % 22;
        const c = [E.hotPink, SKIN[1], E.hotPink, "#d726a4", SKIN[0], E.lime, E.hotPink][i];
        if (y + H + q < at.y + 4) R(x + 3 + i * 6, Math.round(y + H + q), 1, 2, c);
      }
      if (age > 12) splash(x + W / 2, at.y + 5, age - 72, 9);
    }
  };
}
/** Whether the raft is without its own sail for now: his hangs over it, or is on its way off (then `sail` draws the old one under it). */
export function bareRaft(at: Point): boolean {
  if (!DRESSED.on) return false;
  const age = since(3, 1998, at.y);
  return age < (view.reduced ? FADE : 76) && age !== LONG;
}

// --- 5. The longship's hall: a bust ----------------------------------------------------------------------------------------------------------

/** Himself in gold on a bracket on the wall. It is only foil; under it he is chocolate; and he is hollow, as they are. In him stood a wooden bucket out of the grave, a thousand years old, and it is finer than he was. */
function bust(his: His) {
  const { once, stamp, star, smooth, clamp, R, PLAIN } = his;
  const [W, H] = [44, 54];
  const shape = () => {
    const p = his.pix(W, H);
    for (let y = 0; y < 12; y++) for (let x = -15 + Math.max(0, 6 - y); x <= 15 - Math.max(0, 6 - y); x++) his.put(p, 22 + x, 40 + y, Math.abs(x) < 5 - y * 0.5 ? SKIN[1] : his.leopard(x + 30, y) ? E.plumDark : x < -8 ? E.plumLight : E.hotPink);
    his.fill(p, 12, 51, 21, 3, E.plum);
    const head = headOn(his, W, H, 22, 17, { face: 20, up: 16, side: 18, down: 16, locks: 15 });
    head.c.forEach((c, i) => c && (p.c[i] = c));
    return p;
  };
  /** The foil off down to `k` of six; its edge curls. */
  const peeled = (k: number) =>
    once(`his bust ${k}`, () => {
      const of = figure("his bust in gold", () => cast(shape(), GOLD));
      const choc = figure("his bust in chocolate", () => cast(shape(), CHOC));
      const gold: Pix = { ...of, c: [...of.c] };
      const line = (x: number) => (k / 6) * (H + 14) - 8 + Math.sin(x / 3.2 + k) * 2 + x * 0.12;
      gold.c.forEach((c, i) => {
        const [x, y] = [i % W, Math.floor(i / W)];
        const d = y - line(x);
        if (c && k && d < 0) gold.c[i] = d > -2 ? GOLD[4] : choc.c[i];
      });
      return gold;
    }, k > 4 ? CHOC[0] : GOLD[0]);
  /** One half of him, tipped `n` times. */
  const half = (s: -1 | 1, n: number) =>
    once(`half his bust ${s} ${n}`, () => {
      const p = figure("his bust in chocolate", () => cast(shape(), CHOC));
      const q: Pix = { ...p, c: p.c.map((c, i) => {
        const [x, y] = [i % W, Math.floor(i / W)];
        const crack = 22 + (((y >> 2) & 1) === 0 ? 2 : -2);
        return (s < 0 ? x < crack : x >= crack) ? (c && Math.abs(x - crack) < 2 ? CHOC[4] : c) : null;
      }) };
      return his.turn(q, s * n * 24, 22, H - 2, 80, 70, 40, 64);
    }, CHOC[0]);
  const bucket = () =>
    once("the bucket from the grave", () => {
      const p = his.pix(30, 38);
      // The case: its foot of oak, its glass, its light.
      his.fill(p, 0, 32, 30, 6, WOOD[2]), his.fill(p, 0, 32, 30, 1, WOOD[4]), his.fill(p, 0, 37, 30, 1, WOOD[0]);
      his.fill(p, 1, 1, 28, 31, "#c3d4da"), his.fill(p, 2, 2, 26, 30, "#aebfc7");
      for (let y = 3; y < 30; y++) his.put(p, 25 - (y >> 2), y, "#d5e3e6"), his.put(p, 26 - (y >> 2), y, "#c3d4da");
      his.fill(p, 0, 0, 30, 1, IRON[2]), his.fill(p, 0, 0, 1, 32, IRON[2]), his.fill(p, 29, 0, 1, 32, IRON[2]);
      // The bucket: yew staves, three bands of brass, its handle, the two small men that hold it.
      for (let y = 0; y < 17; y++) {
        const r = 8 - y * 0.09;
        for (let x = -Math.round(r); x <= Math.round(r); x++) {
          const stave = (x + 20) % 4 === 0;
          const band = y === 1 || y === 2 || y === 8 || y === 9 || y === 15 || y === 14;
          his.put(p, 15 + x, 15 + y, band ? (x < -4 ? "#f0dc9c" : x > 4 ? "#93692c" : (x + y) % 3 === 0 ? "#b98d3c" : "#dcb863") : stave ? "#4d3020" : x < -3 ? "#a06f47" : x > 4 ? "#6b4530" : "#875a3a");
        }
      }
      for (let a = 0; a <= 16; a++) his.put(p, 15 + Math.cos((a / 16) * Math.PI) * 8, 14 - Math.sin((a / 16) * Math.PI) * 8, a > 8 ? "#dcb863" : "#93692c");
      for (const x of [7, 22]) his.fill(p, x, 13, 2, 2, "#f0dc9c"), his.fill(p, x, 15, 2, 4, "#3f7f86"), his.put(p, x, 16, "#dcb863"), his.put(p, x + 1, 16, "#a8412f");
      return p;
    }, IRON[0]);
  /** The bracket: a shelf of stone on a scroll. */
  const bracket = (x: number, foot: number) => {
    R(x - 16, foot - 14, 32, 4, "#d9dbe2"), R(x - 16, foot - 11, 32, 1, "#8f93a2"), R(x - 13, foot - 10, 26, 2, "#b9bcc6");
    for (let y = 0; y < 8; y++) R(x - 9 + y, foot - 8 + y, 18 - y * 2, 1, y & 1 ? "#a2a6b3" : "#c6c9d2");
  };
  return {
    ahead: [...Array.from({ length: 7 }, (_, k) => () => peeled(k)), ...[0, 1, 2, 3].flatMap((n) => [() => half(-1, n), () => half(1, n)]), bucket],
    draw(x: number, foot: number, age: number, t: number) {
      bracket(x, foot);
      label(his, x - 5, foot - 11, age < 30);
      const top = foot - 14;
      if (age >= 48) stamp(bucket(), x - 15, top - 38);
      if (age >= PLAIN) return;
      if (age < 48) {
        const k = age < 4 ? 0 : Math.min(6, 1 + Math.floor((age - 4) / 5));
        stamp(peeled(k), x - 22, top - H);
        if (age < 0 && !view.reduced) star(x - 12, top - 40, (t % 160) - 20, 4, GOLD[4]);
        // The foil's own long curl.
        if (k > 0 && age < 40) for (let i = 0; i < Math.min(20, (age - 4) * 1.4); i++) {
          const y = Math.round(top - H + (k / 6) * H + i);
          if (y < foot) R(Math.round(x + 17 + Math.sin(i / 2.6 + age * 0.12) * 3), y, 3, 1, GOLD[2 + (i & 1)]);
        }
        return;
      }
      const q = age - 48;
      // The halves fall apart; and to pieces, for they are thin.
      if (q < 11) for (const s2 of [-1, 1] as const) stamp(half(s2, Math.min(2, Math.floor(q / 4))), Math.round(x - 40 + s2 * (10 * smooth(clamp(q / 9)) + q * 0.4)), top - 64);
      else if (q < 40) for (let i = 0; i < 26; i++) {
        const s2 = i & 1 ? 1 : -1;
        const k = q - 11;
        const y = top - 6 - rnd(i, 11) * 42 - k * 0.5 + k * k * 0.12;
        if (y < foot - 3) R(Math.round(x + s2 * (15 + rnd(i, 12) * 14 + k * 0.5)), Math.round(y), 2 + (i % 3), 2 + (i % 2), CHOC[1 + (i % 4)]);
      }
      star(x, top - 20, q - 14, 7);
    }
  };
}

// --- 6. Behind the prow: his portrait ---------------------------------------------------------------------------------------------------------

/** Himself in oils. He sees who is coming, and pulls himself up like a blind; and the gilding comes off the frame. In it hangs a strip of old weaving, a procession with horses and wagons, that somebody made and nobody signed. */
function portrait(his: His) {
  const { once, stamp, smooth, clamp, R, PLAIN } = his;
  const [W, H, B] = [46, 62, 5];
  const painted = (mood: Mood) => {
      const p = his.pix(W - B * 2, H - B * 2);
      const cx = p.w / 2;
      for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) his.put(p, x, y, Math.hypot(x - cx, y - 20) < 17 ? "#5b5340" : Math.hypot(x - cx, y - 20) < 23 ? "#4a4434" : "#3a3529");
      // Velvet, a white ruff, an order on his chest.
      for (let y = 0; y < 17; y++) for (let x = -13 + Math.max(0, 5 - y); x <= 13 - Math.max(0, 5 - y); x++) his.put(p, cx + x, 36 + y, x < -7 ? VELVET[2] : (x + 20) % 7 === 0 ? VELVET[0] : VELVET[1]);
      for (let x = -9; x <= 9; x++) his.fill(p, cx + x, 34 + (x & 1), 1, 4, x & 1 ? "#d9d3c4" : "#fbf8ee");
      his.fill(p, cx + 4, 42, 3, 3, GOLD[3]), his.fill(p, cx + 4, 40, 3, 2, E.lime);
      const head = headOn(his, p.w, p.h, cx, 13, { face: 17, up: 11, side: 14, down: 13, locks: 15, mood });
      head.c.forEach((c, i) => c && (p.c[i] = c));
      return p;
    };
  const paint = (mood: Mood) => once(`his portrait, ${mood}`, () => painted(mood), null);
  /** Rolled up from its foot, `k` of six, over what hung there before. */
  const rolled = (k: number) =>
    once(`his portrait, rolled up ${k}`, () => {
      const f = painted("oh");
      const h = Math.max(1, Math.round(f.h * (1 - (k + 0.5) / 6)));
      const p = his.pix(f.w + 2, f.h);
      for (let y = 0; y < h; y++) for (let x = 0; x < f.w; x++) p.c[y * p.w + x + 1] = f.c[y * f.w + x];
      his.fill(p, 0, h - 1, p.w, 3, "#e9e2cf"), his.fill(p, 0, h + 2, p.w, 1, "#a89f88");
      return p;
    }, null);
  /** The frame: gold, `k` of five of it come off the wood. */
  const frame = (k: number) =>
    once(`his portrait's frame ${k}`, () => {
      const p = his.pix(W, H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const d = Math.min(x, y, W - 1 - x, H - 1 - y);
        if (d >= B) continue;
        const lit = y < B && d === y ? 1 : x < B && d === x ? 1 : 0;
        const knob = ((x + y) % 6 < 3 ? 1 : 0) + (d === 2 ? 1 : 0);
        const off = rnd(x >> 1, y >> 1) * 0.5 + (y / H) * 0.5 < k / 5;
        const tone = Math.min(4, (d === 0 ? 0 : 1) + lit + (d === 1 || d === 2 ? knob : 0));
        his.put(p, x, y, off ? WOOD[Math.min(3, (d === 0 || d === B - 1 ? 0 : 1) + lit)] : GOLD[tone]);
      }
      return p;
    }, WOOD[0]);
  const weaving = () =>
    once("a strip of old weaving", () => {
      const [w, h] = [W - B * 2, H - B * 2];
      const p = his.pix(w, h);
      his.fill(p, 0, 0, w, h, "#d8ceb6");
      const [red, ochre, blue, dark] = ["#9c4a36", "#c2934a", "#54696c", "#5a3b2c"];
      // Worn at its edges, threads hanging; borders; two rows of it: horses, a wagon, who walks beside.
      for (let y = 4; y < h - 5; y++) for (let x = 3; x < w - 3; x++) if (!((y < 7 || y > h - 9) && rnd(x, y >> 1) > 0.72)) his.put(p, x, y, (x + y) & 1 ? "#b99a72" : "#b08f67");
      for (const y of [8, 24, 26, 42]) for (let x = 4; x < w - 4; x++) his.put(p, x, y, (x >> 1) & 1 ? red : ochre);
      const horse = (x: number, y: number, c: string) => his.rows(p, x, y, ["......cc.", ".....cccc", "c.cccccc.", ".cccccc..", ".cc..cc..", ".c....c..", ".c....c.."], { c });
      const man = (x: number, y: number, c: string) => his.rows(p, x, y, [".d.", "ccc", "ccc", "ccc", ".c."], { c, d: dark });
      horse(5, 13, red), horse(17, 13, dark), man(28, 14, blue);
      his.rows(p, 5, 31, ["ooooooooo.", "orrrrrrro.", "ooooooooo.", ".dd...dd..", "d..d.d..d.", ".dd...dd.."], { o: ochre, r: red, d: dark });
      horse(17, 31, red), man(28, 32, red), man(14, 19, ochre);
      for (let x = 5; x < w - 5; x += 3) his.fill(p, x, h - 5, 1, 2 + (x % 2), "#b08f67");
      return p;
    }, null);
  return {
    ahead: [() => paint("grin"), () => paint("oh"), ...[0, 1, 2, 3, 4, 5].flatMap((k) => [() => frame(k), () => rolled(k)]), weaving],
    draw(x: number, foot: number, age: number, t: number) {
      // (Clear of the ship's stay, that comes down to the prow behind the lower corner: nothing of his lies on the ship.)
      const [l, y] = [x - W / 2, foot - 110];
      label(his, l - 15, y + 34, age < 7);
      // (The shield lies ten to seventeen steps on, and holds the game while it is shown: by then the blind is up, and what hung behind it hangs beside the shield.)
      const on = age < 0 ? 1 : 1 - smooth(clamp((age - 2) / 7));
      if (on < 1) stamp(weaving(), l + B, y + B);
      if (on > 0) {
        if (on === 1) stamp(paint(age < 0 ? "grin" : "oh"), l + B, y + B);
        else stamp(rolled(Math.min(5, Math.floor((1 - on) * 6))), l + B - 1, y + B);
      }
      stamp(frame(age < 0 ? 0 : age >= PLAIN ? 5 : Math.min(5, Math.max(0, Math.floor((age - 12) / 8) + 1))), l, y);
      // The gilding, in flakes.
      if (age > 12 && age < 76) for (let i = 0; i < 16; i++) {
        const q = age - 12 - (i % 8) * 4;
        if (q < 0 || q > 26) continue;
        R(Math.round(l + rnd(i, 7) * W + Math.sin(q / 5 + i) * 2), Math.round(y + (i < 8 ? 4 : 30) + q * 0.45), 1, 1, GOLD[2 + (i & 1)]);
      }
      void t;
    }
  };
}

// --- 7. The gable: the way out is through the shop ---------------------------------------------------------------------------------------------

/** A stall on two legs on the gable's first step, full of small ones of him, all alike, that nod to everybody. They nod faster; and then, one by one, they nod off. What the stall had in it was a small boat somebody has carved. */
function shop(his: His) {
  const { once, stamp, smooth, clamp, R, PLAIN } = his;
  const small = (mood: "grin" | "oh") =>
    once(`a small one of him, ${mood}`, () => {
      const p = headOn(his, 17, 17, 8, 6, { face: 8, up: 6, side: 8, down: 7, locks: 11, mood });
      return p;
    }, E.line);
  /** The hatch: `inside` it, or what stands before those in it, the awning and the counter. */
  const hatch = (own: boolean, inside: boolean) =>
    once(`the shop's hatch${own ? ", its own" : ""}${inside ? ", inside" : ""}`, () => {
      const p = his.pix(58, 56);
      if (inside) {
        for (let y = 6; y < 44; y++) for (let x = 4; x < 54; x++) his.put(p, x, y, own ? (y > 36 ? "#8c7a62" : x < 8 ? "#5f5344" : "#75664f") : (x + y) % 12 < 6 ? E.purpleDark : "#3a2270");
        return p;
      }
      const wood = own ? WOOD : ([E.plumDark, E.plum, E.magenta, E.hotPink, E.plumLight] as const);
      for (const x of [2, 52]) his.fill(p, x, 8, 4, 38, wood[2]), his.fill(p, x, 8, 1, 38, wood[4]), his.fill(p, x + 3, 8, 1, 38, wood[0]);
      his.fill(p, 0, 40, 58, 4, wood[2]), his.fill(p, 0, 40, 58, 1, wood[4]), his.fill(p, 0, 43, 58, 1, wood[0]);
      for (let y = 44; y < (own ? 48 : 54); y++) for (let x = 4; x < 54; x++) if (own || y < 51 + ((x >> 2) & 1) * 3) his.put(p, x, y, own ? (y === 47 ? WOOD[0] : WOOD[1]) : his.leopard(x, y) ? E.plumDark : E.plum);
      for (let x = 0; x < 58; x++) his.fill(p, x, 1, 1, (x % 7 === 0 || x % 7 === 6 ? 9 : 10) - (own ? 2 : 0), own ? (x % 14 < 7 ? "#e9dfc6" : "#a9594a") : x % 14 < 7 ? E.hotPink : E.lime), his.put(p, x, 1, own ? "#f7f0dd" : E.plumLight);
      return p;
    }, inside ? null : own ? WOOD[0] : E.line);
  const boat = () =>
    once("a small carved boat", () => {
      const p = his.pix(30, 22);
      for (let y = 0; y < 6; y++) for (let x = -11 + y; x <= 11 - y; x++) his.put(p, 14 + x, 14 + y, y === 0 ? WOOD[4] : y < 3 ? WOOD[3] : WOOD[2]);
      for (const s of [-1, 1]) his.fill(p, 14 + s * 11, 10, 1, 5, WOOD[3]), his.fill(p, 14 + s * 12, 7, 1, 4, WOOD[3]), his.put(p, 14 + s * 11, 7, WOOD[4]);
      his.fill(p, 14, 1, 1, 13, WOOD[1]), his.fill(p, 8, 2, 13, 1, WOOD[1]);
      for (let y = 0; y < 8; y++) his.fill(p, 9, 3 + y, 11, 1, y < 7 ? "#efe6cf" : "#cfc2a2");
      his.fill(p, 13, 5, 3, 3, "#a9594a");
      return p;
    }, WOOD[0]);
  const AT = [-17, -6, 6, 17] as const;
  const ORDER = [1, 3, 0, 2] as const;
  return {
    ahead: [() => small("grin"), () => small("oh"), ...[false, true].flatMap((own) => [() => hatch(own, true), () => hatch(own, false)]), boat],
    draw(x: number, foot: number, age: number, t: number) {
      const own = age >= 62;
      const [l, top] = [x - 29, foot - 56];
      const shelf = foot - 16;
      stamp(hatch(own, true), l, top);
      // Its legs, down to the step, a brace between them.
      for (const dx of [3, 51]) R(l + dx, foot - 6, 4, 34, own ? WOOD[1] : E.plum), R(l + dx, foot - 6, 1, 34, own ? WOOD[3] : E.hotPink), R(l + dx - 1, foot + 26, 6, 2, own ? WOOD[0] : E.plumDark);
      if (age < 62) AT.forEach((dx, j) => {
        // Asleep one after another; the middle one last, and it looks up first.
        const gone = age - 16 - ORDER.indexOf(j as 0) * 10;
        if (gone > 14) return;
        const nod = view.reduced || gone >= 0 ? 0 : Math.round(Math.max(0, Math.sin((t + j * 7) / (age < 0 ? 15 : 9))) * 2);
        // Each on its spring; and down behind the shelf, for the counter stands before them.
        const sunk = gone < 0 ? 0 : Math.round(18 * smooth(clamp(gone / 13)));
        R(x + dx, shelf - 4 + sunk, 1, 4, IRON[3]), R(x + dx - 1, shelf - 2 + sunk, 3, 1, IRON[1]);
        stamp(small(gone >= 0 || (j === 2 && age > 40) ? "oh" : "grin"), x + dx - 8, shelf - 19 + nod + sunk);
      });
      if (own) stamp(boat(), x - 14, shelf - 20);
      stamp(hatch(own, false), l, top);
      if (age >= PLAIN) return;
      // His cloth comes off it in one pull.
      if (age >= 62 && age < 84) {
        const q = age - 62;
        for (let i = 0; i < 9; i++) R(Math.round(x - 30 - q * 2.2 + i * 4), Math.round(foot - 12 + Math.sin(i / 2 + q / 4) * 3 - q * 0.6), 4, Math.max(1, 9 - (q >> 2)), i & 1 ? "#d726a4" : "#fb45a5");
      }
    }
  };
}

/** Bygdøy, flag by flag. */
export function hisBygdoy(his: His, at: Places): Worn[] {
  const { floor } = at;
  const on = { at: 1 as const };
  return [
    { name: "gate with a tongue", flag: 0, ...on, x: 560, y: floor, half: 72, ends: 96, ...gate(his) },
    { name: "banner", flag: 1, ...on, x: 1117, y: floor, half: 70, ends: 84, ...banner(his) },
    { name: "himself in wax", flag: 2, ...on, x: 1435, y: 143, half: 32, ends: 90, ...wax(his) },
    { name: "sail with his face", flag: 3, ...on, x: 1998, y: floor, half: 130, ends: 116, ...sail(his, at) },
    // (In the longship's hall after the light has fallen on its walls, or the dusk up there makes grey of the gold.)
    { name: "bust of gold foil", flag: 4, ...on, late: true, x: 2566, y: floor - 38, half: 60, ends: 92, ...bust(his) },
    { name: "portrait", flag: 5, ...on, late: true, x: 3174, y: 224, half: 30, ends: 78, ...portrait(his) },
    { name: "small ones that nod", flag: 6, ...on, x: 3822, y: floor - 60, half: 74, ends: 86, ...shop(his) }
  ];
}
