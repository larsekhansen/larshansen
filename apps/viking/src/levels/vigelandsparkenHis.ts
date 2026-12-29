import { ENEMY as E } from "@larshansen/pixelkit/palette";
import { R, mix, view } from "@larshansen/pixelkit/paint";
import * as V from "@larshansen/pixelkit/swatches/park";
import type { Pix } from "../alive/wig";
import { DRESSED, type Worn } from "../alive/dressed";
import { Shelf } from "../alive/shelf";
import type { LevelDef, View } from "./types";

// What Loki has done to Vigelandsparken (order 139, ADR 0118): people who stand still and never say no. He has made a band of them.

// --- Clay: bodies built of round strokes, each lit by its own outline ---------------------------------------------------------------------------

/** The park's two stuffs, from the crease between two bodies to where the light falls. */
export const GRANITE = [V.graniteDark, V.graniteShade, V.granite, V.graniteLight, mix(V.graniteLight, "#ffffff", 0.25)] as const;
export const BRONZE = [mix(V.bronzeDark, "#1a1a22", 0.35), mix(V.bronzeDark, V.bronze, 0.25), mix(V.bronze, V.bronzeLight, 0.3), mix(V.bronzeLight, "#f4e2b8", 0.42), mix(V.bronzeLight, "#fff2cc", 0.7)] as const;

type XY = readonly [number, number];
/** A grid of who is where: 0 nobody, or a stroke's number; ten numbers a body, so a limb over its own body still has an edge. */
class Clay {
  id: Uint16Array;
  lit: [number, number][] = [];
  constructor(readonly w: number, readonly h: number) {
    this.id = new Uint16Array(w * h);
  }
  /** A stroke from a to b, `r0` thick at a and `r1` at b (radii). */
  stroke(n: number, [ax, ay]: XY, [bx, by]: XY, r0: number, r1 = r0) {
    const { w, h, id } = this;
    const r = Math.max(r0, r1) + 1;
    const [dx, dy] = [bx - ax, by - ay];
    const l2 = dx * dx + dy * dy || 1e-6;
    for (let y = Math.max(0, Math.floor(Math.min(ay, by) - r)); y <= Math.min(h - 1, Math.ceil(Math.max(ay, by) + r)); y++)
      for (let x = Math.max(0, Math.floor(Math.min(ax, bx) - r)); x <= Math.min(w - 1, Math.ceil(Math.max(ax, bx) + r)); x++) {
        const u = Math.max(0, Math.min(1, ((x + 0.5 - ax) * dx + (y + 0.5 - ay) * dy) / l2));
        const d = Math.hypot(x + 0.5 - ax - dx * u, y + 0.5 - ay - dy * u);
        if (d <= r0 + (r1 - r0) * u) id[y * w + x] = n;
      }
  }
  /** The light from the top left on every stroke by itself; dark where one body ends on another. */
  onto(p: Pix, ramp: readonly string[], deep: ReadonlySet<number>) {
    const { w, h, id } = this;
    const back = ramp.map((c) => mix(c, ramp[0], 0.36));
    const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : id[y * w + x]);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const n = at(x, y);
        if (!n) continue;
        const [l, u, r, d] = [at(x - 1, y), at(x, y - 1), at(x + 1, y), at(x, y + 1)];
        const other = (m: number) => m > 0 && Math.floor(m / 10) !== Math.floor(n / 10);
        const lit = l !== n || u !== n;
        const shade = r !== n || d !== n;
        let t = lit && !shade ? 3 : shade && !lit ? 1 : 2;
        // A limb over its own body: a softer edge than a body over another's.
        if (t === 3 && l && u && !other(l) && !other(u)) t = 2;
        const farther = deep.has(Math.floor(n / 10));
        // Two bodies in one tone need a line between them; where the one behind is darker, that is enough.
        if (other(r) || other(d)) t = farther ? 1 : 0;
        p.c[y * p.w + x] = (farther ? back : ramp)[t];
      }
    for (const [x, y] of this.lit) if (at(x, y)) p.c[y * p.w + x] = ramp[4];
  }
}
/** The joint between two that lie `a` and `b` long from p to q, bent to the side `bend`. */
function joint(p: XY, q: XY, a: number, b: number, bend: number): XY {
  const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
  const d = Math.max(0.01, Math.min(a + b - 0.01, Math.hypot(dx, dy)));
  const u = (a * a - b * b + d * d) / (2 * d);
  const v = Math.sqrt(Math.max(0, a * a - u * u)) * bend;
  const k = Math.hypot(dx, dy) || 1;
  return [p[0] + (dx / k) * u - (dy / k) * v, p[1] + (dy / k) * u + (dx / k) * v];
}
/** Where the hand or the foot is when it is asked for further off than the limb is long. */
const reach = (p: XY, q: XY, most: number): XY => {
  const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
  return d <= most ? q : [p[0] + ((q[0] - p[0]) * most) / d, p[1] + ((q[1] - p[1]) * most) / d];
};

type Limb = readonly [number, number, number] | readonly [number, number, number, number] | null;
/** Somebody: where the hips, the chest and the head are, and where the hands and the feet go; the elbows and knees follow. In pixels, y down. */
export interface Body {
  hip: XY;
  chest: XY;
  head: XY;
  /** Hand and foot, and which way the elbow or the knee goes (or the elbow or the knee itself, and then the hand or the foot); null: not seen. */
  arms?: readonly Limb[];
  legs?: readonly Limb[];
  /** Only its limbs: a second pair of hands, over whoever stands before it. */
  limbs?: boolean;
  /** How large: 1 a grown one. */
  s?: number;
  /** The first arm lies behind the body; `over`: both lie over everybody. */
  over?: boolean;
  /** Hair gathered at the back of the head, at this side. */
  bun?: XY;
  /** Cheeks full of air. */
  puff?: boolean;
  /** Farther in, a tone darker than who is before it: so one sees at once that they are two. */
  deep?: boolean;
}
/** Everybody in the order they stand from the back, on one grid; the arms that hold somebody come last. */
export function sculpted(p: Pix, ramp: readonly string[], all: readonly Body[], ox = 0, oy = 0, k = 1, under?: (stroke: (a: XY, b: XY, r0: number, r1?: number, n?: number) => void) => void, dim = false) {
  const c = new Clay(p.w, p.h);
  under?.((a, b, r0, r1 = r0, n = 1) => c.stroke(n, [a[0] * k + ox, a[1] * k + oy], [b[0] * k + ox, b[1] * k + oy], r0 * k, r1 * k));
  const last: (() => void)[] = [];
  all.forEach((b, i) => {
    const n = (i + 1) * 10;
    const s = (b.s ?? 1) * k;
    const o = (q: XY): XY => [q[0] * k + ox, q[1] * k + oy];
    const [hip, chest, head] = [o(b.hip), o(b.chest), o(b.head)];
    const arm = (a: Limb | undefined, m: number) => {
      if (!a) return;
      const from: XY = [chest[0], chest[1] - 0.6 * s];
      const to = a.length === 4 ? o([a[2], a[3]]) : reach(from, o([a[0], a[1]]), 11.4 * s);
      const e = a.length === 4 ? o([a[0], a[1]]) : joint(from, to, 5.8 * s, 5.7 * s, a[2]);
      c.stroke(m, from, e, 1.55 * s, 1.35 * s);
      c.stroke(m, e, to, 1.35 * s, 1.15 * s);
    };
    const leg = (a: Limb | undefined, m: number) => {
      if (!a) return;
      const to = a.length === 4 ? o([a[2], a[3]]) : reach(hip, o([a[0], a[1]]), 13.4 * s);
      const q = a.length === 4 ? o([a[0], a[1]]) : joint(hip, to, 6.8 * s, 6.7 * s, a[2]);
      c.stroke(m, hip, q, 2.1 * s, 1.75 * s);
      c.stroke(m, q, to, 1.7 * s, 1.3 * s);
    };
    arm(b.arms?.[0], n + 1);
    leg(b.legs?.[0], n + 2);
    if (!b.limbs) c.stroke(n + 3, hip, chest, 2.9 * s, 3.4 * s);
    leg(b.legs?.[1], n + 4);
    if (b.limbs) return void arm(b.arms?.[1], n + 6);
    c.stroke(n + 3, chest, head, 1.3 * s, 1.3 * s);
    c.stroke(n + 5, head, [head[0], head[1] - 0.6 * s], 2.95 * Math.sqrt(s));
    if (b.puff) for (const d of [-1, 1]) c.stroke(n + 5, [head[0] + d * 2.4 * Math.sqrt(s), head[1] + 1.4], [head[0] + d * 2.4 * Math.sqrt(s), head[1] + 1.4], 1.8 * Math.sqrt(s));
    if (b.bun) c.stroke(n + 5, [head[0] + b.bun[0] * k, head[1] + b.bun[1] * k], [head[0] + b.bun[0] * k, head[1] + b.bun[1] * k], 1.4 * Math.sqrt(s));
    c.lit.push([Math.round(head[0] - 1.5), Math.round(head[1] - 2)]);
    if (b.over) last.push(() => arm(b.arms?.[1], n + 6));
    else arm(b.arms?.[1], n + 6);
  });
  last.forEach((f) => f());
  c.onto(p, ramp, new Set([...(dim ? [0] : []), ...all.flatMap((b, i) => (b.deep ? [i + 1] : []))]));
}

// --- What he has given them ---------------------------------------------------------------------------------------------------------------------

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
const GOLD = ["#6b4a1c", "#a87a2c", "#d9ab4c", "#f3d98c", "#fff6d6"] as const;
const STEEL = ["#4d5566", "#8d96a8", "#c3cad8", "#f2f5fa"] as const;
const INKS: Record<string, string> = { k: E.line, H: E.hotPink, h: E.magenta, P: E.plumLight, p: E.plum, d: E.plumDark, L: E.lime, l: E.poison, W: E.white, U: E.purple, 1: GOLD[0], 2: GOLD[1], 3: GOLD[2], 4: GOLD[3], 5: GOLD[4], a: STEEL[0], b: STEEL[1], c: STEEL[2], s: STEEL[3] };

/** One of his wigs on a head at (x, y): `lean` how it is swept, `big` how large, `face` the way the face under it looks (0: at us). */
interface Hair {
  lean?: number;
  up?: number;
  side?: number;
  down?: number;
  big?: number;
  face?: -1 | 0 | 1;
  turn?: number;
  /** No shades under it. */
  bare?: boolean;
  /** No face under it: hair all through. */
  whole?: boolean;
}
function hair(his: His, p: Pix, x: number, y: number, o: Hair = {}) {
  const f = o.face ?? 0;
  const q = his.pix(p.w, p.h);
  his.wig(q, x, y - 1, { up: o.up ?? 9, side: o.side ?? 8.6, down: o.down ?? 8, big: o.big ?? 0.45, locks: 9, lean: o.lean ?? 0, turn: o.turn ?? 0 });
  const lay = (X: number, Y: number, c: string) => X >= 0 && Y >= 0 && X < p.w && Y < p.h && (p.c[Y * p.w + X] = c);
  q.c.forEach((c, i) => {
    if (!c) return;
    const X = i % p.w;
    const Y = Math.floor(i / p.w);
    // The face is left open.
    if (!o.whole && ((X - x - f * 2) / 3.6) ** 2 + ((Y - y - 2) / 3.6) ** 2 < 1) return;
    lay(X, Y, c);
  });
  if (!o.bare) glasses(p, x + f * 2, y, his);
}
function glasses(p: Pix, x: number, y: number, his: His) {
  const X = Math.round(x);
  const Y = Math.round(y);
  his.rows(p, X - 4, Y, ["kkkkkkkkk", "kUhkkkUhk", ".kk...kk."], INKS);
}
/** A picture laid with the point (ax, ay) of it at (x, y), turned. */
function lay(his: His, p: Pix, q: Pix, x: number, y: number, ax: number, ay: number, deg = 0, flip = false) {
  const src = flip ? his.flipped(q) : q;
  const cx = flip ? q.w - 1 - ax : ax;
  const r = Math.ceil(Math.hypot(q.w, q.h)) + 1;
  const o = deg ? his.turn(src, deg, cx, ay, r * 2, r * 2, r, r) : src;
  const [bx, by] = deg ? [r, r] : [cx, ay];
  o.c.forEach((c, i) => c && his.put(p, Math.round(x) - bx + (i % o.w), Math.round(y) - by + Math.floor(i / o.w), c));
}
const TOOLS = {
  triangle: ["....c....", "...cbc...", "...c.b...", "..c...b..", "..c...b..", ".c.....b.", ".c.....b.", "c.......b", "cccccccb."],
  beater: ["s", "c", "c", "c", "b", "b", "b"],
  // The scroll to the left, the chin to the right.
  fiddle: ["......HHH.HHH.", "d....HPHHHPHHH", "ddddddkdkdkHHh", "d....hHHHhHHhh", "......hhh.hhh."],
  bow: ["L.............L", "LLLLLLLLLLLLLLd"],
  bass: ["...dd....", "...dd....", "...dd....", "...dd....", "...dd....", "...dd....", "..HHHH...", ".HPHHHh..", "HPHHHHHh.", "HPHkkHHh.", ".HHkkHh..", "..HkkHh..", ".HHkkHHh.", "HPHkkHHHh", "HHHkkHHHh", "HHHkkHHHh", "HHHHHHHhh", ".hHHHHhh.", "..hhhhh..", "....a....", "....a...."],
  // Two points: his own kind of guitar. The neck to the left.
  axe: ["...............HHHHH", "............HHPPHHh.", "dd.......HHPPHHhh...", "ddddddddddddkkkk....", "dd.......HHHHHHhh...", "............HHHHHhh.", "...............HHHHh"],
  recorder: ["L", "L", "k", "L", "k", "L", "k", "L", "l"],
  horn: ["............43", "...........433", "4..222222.4333", "44433333334333", "1..2.2.222.322", "...2.2.222..22", "...22222....12"],
  tuba: ["..4333333333..", ".433333333322.", "..4333333332..", "....433332....", "....433332....", "....43332222..", "4...4333..322.", "44333333...32.", "1...4333...32.", "....4333...32.", "....43333..32.", "....433333332.", ".....4333322..", "......22222..."],
  bell: ["..........43", ".........433", "........4333", "4..2222.4332", "44333333332.", "1..2...2.322", "...2...2..22", "...22222...1"],
  mallet: ["LL.", "LLl", "Lll", ".W.", ".W.", ".W.", ".W.", ".W."],
  // Seen from its edge, and from its face.
  cymbal: ["3........3", "443333333322", ".1111111111."].map((l) => l.replace("3........3", ".....34.....")) as readonly string[],
  dish: ["..4443..", ".444333.", "44433332", "44313332", "43331332", "43333322", ".333322.", "..2222.."],
  light: ["..5..", ".5W5.", "..5..", "..b..", "..a.."],
  baton: ["W", "W", "W", "W", "W", "W", "W", "k", "k"]
} as const;
type Tool = keyof typeof TOOLS;
const tools = new Shelf<string, Pix>();
const tool = (his: His, n: Tool): Pix => {
  let q = tools.get(n);
  if (!q) {
    const r = TOOLS[n];
    q = his.pix(Math.max(...r.map((l) => l.length)), r.length);
    his.rows(q, 0, 0, r, INKS);
    tools.set(n, q);
  }
  return q;
};
/** Something of his that is off and in the air: `deg` it has turned. */
const loose = (his: His, name: string, deg: number, make: () => Pix): Made => {
  const d = (((Math.round(deg / 30) * 30) % 360) + 360) % 360;
  return his.once(`${name}, ${d}`, () => {
    const q = his.soft(make());
    const r = Math.ceil(Math.hypot(q.w, q.h) / 2) + 1;
    return his.turn(q, d, q.w / 2, q.h / 2, r * 2, r * 2, r, r);
  }, null);
};
const wigOff = (his: His, big = 0.5): Pix => his.looseWig(30, { up: 9, side: 9, down: 8, big, locks: 9 }, 0);
const shadesOff = (his: His): Pix => { const p = his.pix(9, 3); glasses(p, 4, 0, his); return p; };
/** Where a thing is that was let go of `k` steps ago. */
const thrown = (x: number, y: number, vx: number, vy: number, k: number, g = 0.11): XY => [x + vx * k, y + vy * k + (g * k * k) / 2];
/** Drawn with its middle at (x, y). */
const mid = (his: His, f: Made, x: number, y: number, half: number) => his.stamp(f, Math.round(x) - half, Math.round(y) - half);
const halfOf = (w: number, h: number) => Math.ceil(Math.hypot(w, h) / 2) + 1;
/** One of his things flying: the wig, the shades or a tool, `k` steps after it was let go of. */
function flies(his: His, what: "wig" | "shades" | Tool, at: XY, v: XY, spin: number, k: number, until: number, g?: number) {
  if (k < 0 || k > until) return;
  const [x, y] = thrown(at[0], at[1], v[0], v[1], k, g);
  if (what === "wig") return mid(his, loose(his, "his hair, off", spin * k, () => wigOff(his)), x, y, halfOf(30, 30));
  if (what === "shades") return mid(his, loose(his, "his shades, off", spin * k, () => shadesOff(his)), x, y, halfOf(9, 3));
  const q = tool(his, what);
  mid(his, loose(his, `his ${what}, off`, spin * k, () => q), x, y, halfOf(q.w, q.h));
}

// --- Nobody looks: they play. He looks: they are stone -------------------------------------------------------------------------------------------

/** How the viking stands this frame, as the level's `back` gives it (his place, the way he faces). The band alone asks: it is the level's own rule. */
const eyes = { x: -1e6, facing: 1, t: -1 };
export function heLooks(v: View) {
  if (v.t < eyes.t) stirred.clear();
  eyes.x = v.him.x;
  eyes.facing = v.facing;
  eyes.t = v.t;
}
/** Whether the park's figures are his band's, and are drawn here and not by the level. */
export const inHisBand = () => DRESSED.on;

type Mode = "play" | "start" | "stone";
interface Mood {
  mode: Mode;
  /** The step it began. */
  at: number;
  /** The last step it was looked at. */
  seen: number;
  /** He looks, and it will have seen it at this step. */
  soon: number | null;
}
const moods = new Shelf<string, Mood>();
/** How much farther he must be before they dare again; the steps of a start. */
const DARE = 14;
const START = 9;
/** He looks only so far, art px ahead of his face. */
export const FAR = 84;
/**
 * What one of them does this step: he looks only so far (`far`), and it sees that he looks `late` steps after he does.
 * With reduced motion it stands as it plays.
 */
export function mood(id: string, x: number, t: number, far: number, late: number): Mood {
  let m = moods.get(id);
  const d = (x - eyes.x) * eyes.facing;
  const near = d > -5 && d < far + (m && m.mode !== "play" ? DARE : 0);
  // First seen, or a new run: it has long been what it is.
  if (!m || t < m.seen || t - m.seen > 30) moods.set(id, (m = { mode: near ? "stone" : "play", at: t - 1000, seen: t, soon: null }));
  m.seen = t;
  if (view.reduced) return (m.mode = "play"), (m.soon = null), m;
  if (near && m.mode === "play") {
    m.soon ??= t + late;
    if (t >= m.soon) (m.mode = "start"), (m.at = t), (m.soon = null);
  } else if (!near) {
    m.soon = null;
    if (m.mode !== "play") (m.mode = "play"), (m.at = t);
  }
  if (m.mode === "start" && t - m.at >= START) (m.mode = "stone"), (m.at = t);
  return m;
}
/** For the measure of what is seen (`tools/review/o139`), and the tests. */
export const MOODS = moods;
/** Those who are themselves again, and have moved once while he had his back to them: Loki had not made them live. */
const stirred = new Set<string>();
function hasStirred(id: string, x: number): boolean {
  if (view.reduced) return false;
  if (!stirred.has(id) && (x - eyes.x) * eyes.facing < -12) stirred.add(id);
  return stirred.has(id);
}

type Made = ReturnType<His["once"]>;
/** A group on one picture `W` x `H`, its foot's middle at (`ox`, H), `k` px to a unit (a grown one is 29.5 units high). */
interface Scene {
  name: string;
  W: number;
  H: number;
  ox: number;
  k: number;
  /** Paints it as it is in `key`: X and Y take units to the picture's px. */
  paint(p: Pix, key: string, X: (x: number) => number, Y: (y: number) => number): void;
}
interface Act extends Scene {
  /** Who sees him late. */
  late?: number;
  far?: number;
  beat?: number;
  bar: readonly string[];
  /** A bar of its own in place of the beat. */
  pick?: (t: number) => string;
  /** What it does once the flag is up: the picture it has at an age, up to `ends`. */
  goes: (age: number) => string;
  /** Behind it and before it: what it stands on, what is in the air. */
  below?: (x: number, foot: number, age: number, t: number) => void;
  over?: (x: number, foot: number, age: number, t: number, m: Mood | null) => void;
  /** It has a picture for once he has turned his back ("moved"). */
  moves?: boolean;
  keys: readonly string[];
  ahead?: readonly (() => Made)[];
}
const HOPS = [2, 3, 3, 2, 1, 0, 0, 0, 0] as const;
function act(his: His, a: Act): Pick<Worn, "ahead" | "draw"> & { ahead: readonly (() => Made)[] } {
  const f = (key: string): Made => his.once(`${a.name}, ${key}`, () => {
    const p = his.pix(a.W, a.H);
    a.paint(p, key, (x) => a.ox + x * a.k, (y) => a.H + y * a.k);
    return p;
  }, null);
  const put = (key: string, x: number, foot: number, up = 0) => his.stamp(f(key), Math.round(x) - a.ox, foot - a.H - up);
  return {
    ahead: [...[...a.bar, "start", "stone", ...a.keys, "plain", ...(a.moves ? ["moved"] : [])].filter((k, i, l) => l.indexOf(k) === i).map((k) => () => f(k)), ...(a.ahead ?? [])],
    draw(x, foot, age, t) {
      a.below?.(x, foot, age, t);
      if (age < 0) {
        const id = `${a.name} ${x}`;
        const m = mood(id, x, t, a.far ?? FAR, a.late ?? 0);
        const T = view.reduced ? 0 : t;
        put(m.mode === "play" ? (a.pick?.(T) ?? a.bar[Math.floor(T / (a.beat ?? 13)) % a.bar.length]) : m.mode, x, foot, m.mode === "start" ? HOPS[t - m.at] ?? 0 : 0);
        return a.over?.(x, foot, age, T, m);
      }
      put(age >= his.PLAIN ? (a.moves && hasStirred(`${a.name} ${x}`, x) ? "moved" : "plain") : a.goes(age), x, foot);
      if (age < his.PLAIN) a.over?.(x, foot, age, t, null);
    }
  };
}
/** Standing stiff, his arms down: what one does who has not been doing anything. */
const STIFF = { hip: [0, -13.5], chest: [0, -21.2], head: [0, -27.6], legs: [[-3, 0, -1], [3, 0, 1]] } as const satisfies Body;
/** Moved, and made smaller about its own foot. */
const at = (b: Body, dx: number, s = 1): Body => {
  const q = ([x, y]: XY): XY => [x * s + dx, y * s];
  const l = (v: Limb): Limb => (v === null ? null : v.length === 4 ? [v[0] * s + dx, v[1] * s, v[2] * s + dx, v[3] * s] : [v[0] * s + dx, v[1] * s, v[2]]);
  return { ...b, s: (b.s ?? 1) * s, hip: q(b.hip), chest: q(b.chest), head: q(b.head), arms: b.arms?.map(l), legs: b.legs?.map(l) };
};
/** The other way about. */
const mirror = (b: Body): Body => {
  const q = ([x, y]: XY): XY => [-x, y];
  const l = (v: Limb): Limb => (v === null ? null : v.length === 4 ? [-v[0], v[1], -v[2], v[3]] : [-v[0], v[1], -v[2]]);
  return { ...b, hip: q(b.hip), chest: q(b.chest), head: q(b.head), arms: b.arms?.map(l), legs: b.legs?.map(l), bun: b.bun && q(b.bun) };
};

/** Paler than the figures: a coin before it reads as it did before the hill. */
const PLINTH = [V.graniteShade, mix(V.granite, V.graniteShade, 0.4), mix(V.granite, V.graniteLight, 0.6), V.graniteLight, GRANITE[4]] as const;
/** As the plateau's own plinths. */
const GRANITE_DIM = [V.graniteDark, V.graniteDark, V.graniteShade, V.graniteShade, mix(V.graniteShade, V.granite, 0.3)] as const;
/** A plinth or a pillar of dressed granite, `w` x `h`, its cap standing out a little; its top's middle at (x, y). */
function plinth(his: His, x: number, y: number, w: number, h: number, dim = false) {
  const P = dim ? GRANITE_DIM : PLINTH;
  his.stamp(his.once(`a plinth ${w} ${h}${dim ? " dim" : ""}`, () => {
    const p = his.pix(w + 4, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w + 4; i++) {
      const cap = j < 4;
      if (!cap && (i < 2 || i >= w + 2)) continue;
      const [l, r] = cap ? [i === 0, i === w + 3] : [i === 2, i === w + 1];
      const joint = !cap && ((j - 4) % 9 === 8 || (i - 2) % 16 === (Math.floor((j - 4) / 9) % 2 ? 4 : 12));
      p.c[j * p.w + i] = P[j === 0 ? 4 : cap ? (j === 3 ? 1 : r ? 1 : l ? 3 : 2) : j === 4 ? 0 : l ? 3 : r ? 1 : joint ? 1 : (i * 7 + j * 13) % 23 === 0 ? 1 : 2];
    }
    return p;
  }, null), Math.round(x) - Math.floor(w / 2) - 2, y);
}

/** A slab on two legs, `w` x `h`: what stands on a step he runs down, so that nobody takes it for one step more, and the hill is behind what hangs before it. */
function table(his: His, x: number, y: number, w: number, h: number) {
  his.stamp(his.once(`a table ${w} ${h}`, () => {
    const p = his.pix(w, h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      if (j < 5) p.c[j * w + i] = PLINTH[j === 0 ? 4 : j === 4 || i === w - 1 ? 1 : i === 0 ? 3 : (i * 7 + j * 13) % 23 === 0 ? 1 : 2];
      else {
        // A leg stands in a little, and is wider at its foot.
        const a = Math.min(i, w - 1 - i) - (j >= h - 3 ? 1 : 2);
        const wide = j >= h - 3 ? 9 : 7;
        if (a < 0 || a >= wide) continue;
        const l = i < w / 2 ? a : wide - 1 - a;
        p.c[j * w + i] = PLINTH[j === 5 ? 0 : l === 0 ? 3 : l === wide - 1 ? 0 : l === wide - 2 || j % 9 === 4 ? 1 : 2];
      }
    }
    return p;
  }, null), Math.round(x) - Math.floor(w / 2), y);
}

// --- 1. The lawn: the first one alone, with a triangle; and a tall one with an accordion ---------------------------------------------------------

/** One stroke, and very proud of it. */
function triangle(his: His, who: readonly Body[] | null, tall: number) {
  const k = 1.25;
  return act(his, {
    name: who ? `the one with the triangle, again ${PEOPLE.indexOf(who)}` : "the one with the triangle", W: 56, H: 58, ox: 28, k, far: 60, late: 2, bar: ["raise", "ting", "proud"], keys: [], moves: true,
    pick: (t) => ((t %= 120) < 36 ? "raise" : t < 44 ? "ting" : "proud"),
    goes: () => "plain",
    paint(p, key, X, Y) {
      const put = (all: Body[]) => sculpted(p, BRONZE, all, 28, 58, k);
      if (who && (key === "plain" || key === "moved")) return put([...who]);
      if (key === "plain" || key === "moved") {
        // A mother, and a small one on her arm.
        return put([
          { hip: [-1, -13.5], chest: [-1.4, -21], head: [-1.8 + (key === "moved" ? 1.4 : 0), -27.4 + (key === "moved" ? 0.5 : 0)], legs: [[-4.4, 0, -1], [2.4, 0, 1]], arms: [null, null], bun: [-2.8, 0.8] },
          { s: 0.55, hip: [4.4, -17.6], chest: [3.8, -22], head: [2.8, -25.8], legs: [[7.4, -13, -1], [6.4, -12.4, -1]], arms: [[-3, -22.6, -1], null] },
          { limbs: true, hip: [-1, -13.5], chest: [-1.4, -21], head: [0, 0], arms: [[-6.4, -15.4, 5.6, -16], [6.4, -14, 1]] }
        ]);
      }
      if (key === "start" || key === "stone") {
        const up = key === "start";
        put([{ ...STIFF, arms: up ? [[-9, -27, 1], [9, -27, -1]] : [[-9.4, -20.6, -1], [5, -14, -1]] }]);
        hair(his, p, X(0), Y(-27.6), { up: up ? 15 : 10, side: 10, down: 9, big: 0.5 });
        lay(his, p, tool(his, "triangle"), X(up ? -9 : -9.4), Y(up ? -27 : -20), 4, 0, up ? 30 : 0);
        lay(his, p, tool(his, "beater"), X(up ? 9 : 5), Y(up ? -27 : -14), 0, 6, up ? 20 : 180);
        return;
      }
      const n = key === "raise" ? 0 : key === "ting" ? 1 : 2;
      const hd: XY = n === 2 ? [1.6, -28.8] : [0, -27.4];
      const R = ([[9, -13, -1], [-3.6, -24, -1], [11, -30, 1]] as const)[n];
      put([{ ...STIFF, chest: n === 2 ? [0.8, -21.8] : [0, -21], head: hd, arms: [[-8.4, -29, 1], R] }]);
      hair(his, p, X(hd[0]), Y(hd[1]), { face: n === 2 ? 1 : -1, up: 10, side: 10, down: 9, big: 0.5 });
      lay(his, p, tool(his, "triangle"), X(-8.4), Y(-28.6), 4, 0, n === 1 ? 14 : 0);
      lay(his, p, tool(his, "beater"), X(R[0]), Y(R[1]), 0, 6, [100, -50, 30][n]);
    },
    below: (x, foot) => plinth(his, x, foot, 16, tall),
    over(x, foot, age, t) {
      if (age < 0 && !view.reduced) his.star(Math.round(x) - 10, foot - 30, (t % 120) - 37, 6);
    }
  });
}

/** The bellows of an accordion from `a` to `b`, a box at each end. */
function bellows(his: His, p: Pix, a: number, b: number, y: number, sag = 0) {
  const [l, r] = [Math.round(a), Math.round(b)];
  for (let x = l; x <= r; x++) {
    const u = (x - l) / Math.max(1, r - l);
    const dy = Math.round(sag * 4 * u * (1 - u)) + ((x - l) % 4 < 2 ? 0 : 1);
    his.fill(p, x, y - 5 + dy, 1, 10, (["#ff2d95", E.magenta, E.plumLight, E.magenta] as const)[(x - l) & 3]);
  }
  for (const [x, s] of [[l - 4, 0], [r + 1, 1]] as const) {
    his.fill(p, x, y - 6, 4, 13, E.plum), his.fill(p, x, y - 6, 4, 1, E.plumLight), his.fill(p, x + 3, y - 5, 1, 12, E.plumDark);
    for (let j = 0; j < 5; j++) his.fill(p, x + 1, y - 4 + j * 2, s ? 1 : 2, 1, s ? E.lime : E.white);
  }
}
/** He is so tall, and it is all hair. In it sits a child on his shoulders, and has been there the whole time. */
function accordion(his: His) {
  const [W, H, ox, k] = [64, 78, 32, 1.25];
  const father = (arms: Body["arms"], hd: XY = [0, -27.4]): Body => ({ ...STIFF, head: hd, arms });
  // It sits on his shoulders, its feet on his chest; he has it by the one foot.
  const small = (over: Partial<Body>): Body => ({ s: 0.76, hip: [0, -28], chest: [0.2, -34.6], head: [0.4, -40.4], legs: [], ...over });
  const feet: Body = { limbs: true, s: 0.7, hip: [0, -29], chest: [0, -34], head: [0, 0], legs: [[-4.8, -26.4, -4.4, -18.4], [4.8, -26.4, 4.4, -18.4]] };
  return act(his, {
    name: "the tall one with the accordion", W, H, ox, k, late: 2, far: 88, beat: 14, bar: ["in", "half", "out", "half"], keys: ["bare", "looks"], moves: true,
    goes: (age) => (age < 5 ? "start" : age < 14 ? "bare" : age < 40 ? "looks" : "plain"),
    paint(p, key, X, Y) {
      const put = (all: Body[]) => sculpted(p, BRONZE, all, ox, H, k);
      if (key === "bare" || key === "looks" || key === "plain" || key === "moved") {
        const away = key === "bare";
        const s = away ? small({ arms: [[-4.6, -30, 1], [4.6, -30, -1]] }) : key === "looks" ? small({ chest: [0.6, -34], head: [2.4, -39], arms: [[-3.4, -30, 1], [9, -39, -1]] }) : key === "plain" ? small({ chest: [0.6, -34], head: [2, -38.6], arms: [[-3.6, -30, 1], [4.6, -30, -1]] }) : small({ chest: [0.4, -34.4], head: [1, -40], arms: [[-3.6, -30, 1], [9.6, -43, -1]] });
        const hold: Body = { limbs: true, ...STIFF, deep: true };
        put([s, { ...father([null, null], [0.2, -26.8]), deep: true }, feet, { ...hold, arms: [null, [-6, -14, 1]] }, { ...hold, arms: [null, away ? [6.4, -14, -1] : [8, -17.6, 5, -21.4]] }]);
        return;
      }
      const start = key === "start";
      const w = start ? 3 : key === "in" ? 5 : key === "half" ? 8 : 11.4;
      if (key === "stone") {
        put([father([[-5, -14, 1], [9, -21, 1]])]);
        // It hangs out of one hand, down to his feet.
        for (let y = 0; y < 18; y++) his.fill(p, X(9) - 5 + ((y >> 1) & 1), Y(-20) + y, 10, 1, (["#ff2d95", E.magenta, E.plumLight, E.magenta] as const)[y & 3]);
        for (const y of [-23, -5]) his.fill(p, X(9) - 6, Y(y), 13, 4, E.plum), his.fill(p, X(9) - 6, Y(y), 13, 1, E.plumLight);
      } else put([father([[-w, -17, 1], [w, -17, -1]], [key === "in" ? -1 : key === "out" ? 1 : 0, -27.4])]);
      const lean = key === "in" ? -2 : key === "out" ? 2 : 0;
      const hx = X(key === "in" ? -1 : key === "out" ? 1 : 0);
      // All hair: one head of it over another.
      hair(his, p, hx, Y(-37), { up: start ? 20 : 15, side: 11, down: 14, big: 0.62, lean: lean * 1.6, bare: true, whole: true });
      hair(his, p, hx, Y(-27.6), { up: 8, side: 9.6, down: 8, big: 0.45, turn: 0.4 });
      if (key !== "stone") bellows(his, p, X(-w), X(w), Math.round(Y(-16.4)), start ? 0 : 1);
    },
    below: (x, foot) => plinth(his, x, foot, 14, 24),
    over(x, foot, age) {
      if (age < 0) return;
      const off = his.under(foot + 24);
      // All that hair goes over backwards, and the other thing sighs down.
      flies(his, "wig", [x - 2, foot - 50], [-0.5, -1.7], -6, age - 4, 50, 0.13);
      flies(his, "wig", [x + 1, foot - 36], [1.1, -1.3], 5, age - 6, 50, 0.13);
      flies(his, "shades", [x, foot - 35], [0.7, -1.9], 11, age - 5, 50, 0.15);
      const q = age - 3;
      if (q >= 0 && q < 40) {
        const y = foot - 20 + (q < 12 ? q * q * 0.11 : 16 + (q - 12) * 1.6);
        const wide = 7 + Math.round(Math.sin(q / 5) * 4);
        const f = his.once(`the accordion alone ${wide}`, () => { const p = his.pix(36, 16); bellows(his, p, 18 - wide, 18 + wide, 7); return his.soft(p); }, null);
        his.stamp(f, Math.round(x) - 18 + Math.round(q * 0.5), Math.round(y) - 7);
      }
      off();
    },
    ahead: [0, 60, 120, 180, 240, 300].flatMap((d) => [() => loose(his, "his hair, off", d, () => wigOff(his)), () => loose(his, "his shades, off", d, () => shadesOff(his))])
  });
}

// --- 2. The bridge: a row of fiddles, and four who are a family ----------------------------------------------------------------------------------

const FIDDLE = (lean: number): Body => ({ hip: [0, -13.5], chest: [lean, -21], head: [lean * 1.6 - 0.4, -27 + Math.abs(lean) * 0.4], legs: [[-3.6, 0, -1], [3.6, 0, 1]], arms: [[-10 + lean, -23, -1], [-4 + lean * 2.9, -19 + lean * 0.95, -1]] });
/** The fiddle under a chin, and the bow over it. */
function fiddles(his: His, p: Pix, X: (x: number) => number, Y: (y: number) => number, dx: number, s: number, lean: number) {
  hair(his, p, X(dx + (lean * 1.6 - 0.4) * s), Y((-27 + Math.abs(lean) * 0.4) * s), { lean: -lean * 2, face: -1, ...(s < 0.9 ? { up: 8, side: 7.4, down: 7, big: 0.4 } : {}) });
  lay(his, p, tool(his, "fiddle"), X(dx + (-3.4 + lean) * s), Y(-22.4 * s), 13, 2, -8);
  lay(his, p, tool(his, "bow"), X(dx + (-7 + lean * 2.3) * s), Y((-22 + lean * 0.76) * s), 7, 1, 62);
}
const LEANS: Record<string, number> = { a: -1.6, b: 0, c: 1.6 };
/** Everybody's start: up go the hands, and what is in them. */
const startled = (arms: Body["arms"] = [[-8, -24, -12, -30], [8, -24, 11, -31]]): Body => ({ ...STIFF, chest: [0, -21.8], arms });

/** What the bridge's own people are, one to a post, when they have nothing in their hands. */
const PEOPLE: readonly (readonly Body[])[] = [
  // A father running with a child on his shoulders, its arms out.
  [
    { s: 0.7, hip: [-0.2, -27.4], chest: [0.6, -33], head: [2, -38.2], legs: [], arms: [[-8, -38, 1], [10, -38.6, -1]] },
    { hip: [0, -13], chest: [1.4, -20.6], head: [3.2, -26.6], legs: [[-8.4, -2.4, 1], [6.6, 0, 1]], arms: [[-6.4, -13.4, 1], null], deep: true },
    { limbs: true, s: 0.7, hip: [-0.2, -27], chest: [0, 0], head: [0, 0], legs: [null, [5.4, -25.4, 5, -18]] },
    { limbs: true, hip: [0, -13], chest: [1.4, -20.6], head: [0, 0], arms: [null, [9, -18.8, 6.4, -24.4]], deep: true }
  ],
  // One who carries a tired one on the back.
  [
    { hip: [0, -12.8], chest: [3, -19.8], head: [6.4, -25.4], legs: [[-4.8, 0, 1], [3.4, 0, 1]], arms: [null, null], deep: true },
    { s: 0.72, hip: [-5.6, -15.4], chest: [-3, -21], head: [0.2, -25.6], legs: [null, [2.6, -13.4, -1]], arms: [null, [7, -18.4, 1]] },
    { limbs: true, hip: [0, -12.8], chest: [3, -19.8], head: [0, 0], arms: [null, [-3.4, -11.6, -1]] }
  ],
  // Up you go: a small one held up at arm's length.
  [
    { hip: [-1, -13.4], chest: [-0.6, -21], head: [-2, -27], legs: [[-4.4, 0, -1], [2.6, 0, 1]], arms: [[3.4, -31.4, 1], [6.4, -31, -1]], deep: true },
    { s: 0.62, hip: [6.4, -32.4], chest: [5, -37.4], head: [3.6, -41.8], legs: [[12, -30, -1], [11, -27.6, -1]], arms: [[-0.6, -37, -1], [9.6, -42, -1]] }
  ],
  // Two who hold one another: her arms round his neck, his round her.
  [
    { hip: [3.6, -13.6], chest: [3.4, -21.4], head: [3.6, -28], legs: [[2.6, 0, -1], [6.8, 0, -1]], arms: [null, null], deep: true },
    { hip: [-3.4, -12.8], chest: [-2.4, -20], head: [-0.4, -25.6], legs: [[-6, 0, 1], [-2, 0, 1]], arms: [null, [6.4, -23.4, 1]], bun: [-2.8, 0.8] },
    { limbs: true, hip: [3.4, -13.4], chest: [3.4, -20.4], head: [0, 0], arms: [null, [1, -13.6, -6.4, -16.4]], deep: true }
  ]
];
const ROW = { W: 48, H: 50, ox: 24, k: 1.1 } as const;
const onPost = (i: number, p: Pix) => sculpted(p, BRONZE, PEOPLE[i % PEOPLE.length], ROW.ox, ROW.H, ROW.k);
function fiddler(his: His, i: number, late: number) {
  return act(his, {
    name: `a fiddler ${i % PEOPLE.length}`, ...ROW, late, bar: ["a", "b", "c", "b"], keys: [], goes: () => "plain",
    paint(p, key, X, Y) {
      if (key === "plain") return onPost(i, p);
      if (key in LEANS) return sculpted(p, BRONZE, [FIDDLE(LEANS[key])], ROW.ox, ROW.H, ROW.k), fiddles(his, p, X, Y, 0, 1, LEANS[key]);
      const up = key === "start";
      sculpted(p, BRONZE, [up ? startled() : { ...STIFF, arms: [[-7, -15, 1], [5, -14, -1]] }], ROW.ox, ROW.H, ROW.k);
      hair(his, p, X(0), Y(-27.6), { up: up ? 14 : 9 });
      lay(his, p, tool(his, "fiddle"), X(up ? -12 : -7), Y(up ? -31 : -15.4), 0, 2, up ? 200 : 82);
      lay(his, p, tool(his, "bow"), X(up ? 11 : 5), Y(up ? -31 : -16), 0, 1, up ? -70 : 58);
    }
  });
}

/** Three fiddles and a bass that is larger than who plays it. Up it all goes, as caps on the last day of school; and they have a small one between them, and swing it. */
function quartet(his: His) {
  const [W, H, ox, k] = [92, 60, 46, 1.15];
  const AT = [[-21, 1], [6.4, 0.95], [21, 0.74]] as const;
  const bass = (p: Pix, x: number, y: number, deg: number) => lay(his, p, tool(his, "bass"), x, y, 4, 20, deg);
  const small = (b: Partial<Body>): Body => ({ s: 0.56, hip: [-6.6, -7.6], chest: [-6.4, -12], head: [-6, -16.2], legs: [[-8, 0, -1], [-4.6, 0, 1]], ...b });
  return act(his, {
    name: "four with strings", W, H, ox, k, late: 0, bar: ["a", "b", "c", "b"], keys: ["drop"], moves: true,
    goes: (age) => (age < 3 ? "start" : age < 8 ? "drop" : "plain"),
    paint(p, key, X, Y) {
      const put = (all: Body[]) => sculpted(p, BRONZE, all, ox, H, k);
      if (key in LEANS) {
        const l = LEANS[key];
        put([small({ chest: [-6.4 + l * 0.6, -12], head: [-6 + l, -16.2], arms: [[-10.4 + l * 0.5, -17.6, 1], [-2.4 + l * 1.6, -9, -1]] }), ...AT.map(([dx, s]) => at(FIDDLE(l), dx, s))]);
        bass(p, X(-9.4), Y(0), l * 4);
        lay(his, p, tool(his, "bow"), X(-7 + l * 1.4), Y(-8.4), 7, 1, 8);
        hair(his, p, X(-6 + l), Y(-16.2), { up: 7.4, side: 7, down: 6, big: 0.38, lean: -l * 2, face: -1 });
        AT.forEach(([dx, s]) => fiddles(his, p, X, Y, dx, s, l));
        return;
      }
      if (key === "plain" || key === "moved" || key === "drop") {
        const [high, up] = key === "drop" ? [0, 0] : key === "moved" ? [3.6, 1] : [1.4, 0];
        return put([
          { hip: [-20.4, -13.4], chest: [-20, -21], head: [-18.8, -27.2], legs: [[-24.6, 0, 1], [-17.4, 0, 1]], arms: [[-25, -12.4, -1], [-12.6, -16.4 - up, -1]] },
          { hip: [7, -12.8], chest: [6.4, -20], head: [5.2, -26], legs: [[2.8, 0, 1], [10, 0, 1]], arms: [[-0.6, -16.4 - up, 1], [13.8, -13, -1]], bun: [2.8, 1.2] },
          key === "drop" ? small({ arms: [[-11.6, -15, 1], [-1.4, -15, -1]] }) : { s: 0.58, hip: [-5.4, -8.4 - high * 0.5], chest: [-6.8, -12.8 - up], head: [-7, -17.2 - up], legs: [[0.4, -6 - high, -1], [-0.6, -4.6 - high, -1]], arms: [[-12.4, -16.6 - up, -1], [-1, -16.6 - up, 1]] },
          { s: 0.74, hip: [21, -9.6], chest: [20.6, -15.4], head: [20.2, -20.2], legs: [[17.6, 0, 1], [23.6, -0.4, 1]], arms: [[14.2, -13.4, 1], [26, -9.4, 1]], bun: [2.6, 0.6] }
        ]);
      }
      const up = key === "start";
      const arms = (dx: number, s: number): Body => at(up ? startled() : { ...STIFF, arms: [[-7, -15, 1], [5, -14, -1]] }, dx, s);
      put([small(up ? { arms: [[-11, -19, 1], [-1.6, -19, -1]] } : { arms: [[-10, -8, 1], [-2.4, -8, -1]] }), ...AT.map(([dx, s]) => arms(dx, s))]);
      bass(p, X(up ? -12 : -9.4), Y(0), up ? -14 : 0);
      hair(his, p, X(-6), Y(-16.2), { up: up ? 12 : 7.4, side: 7, down: 6, big: 0.38 });
      AT.forEach(([dx, s]) => {
        hair(his, p, X(dx), Y(-27.6 * s), { up: up ? 14 : 9, ...(s < 0.9 ? { side: 7.4, down: 7, big: 0.4 } : {}) });
        lay(his, p, tool(his, "fiddle"), X(dx + (up ? -12 : -7) * s), Y((up ? -31 : -15.4) * s), 0, 2, up ? 200 : 82);
        lay(his, p, tool(his, "bow"), X(dx + (up ? 11 : 6) * s), Y((up ? -31 : -14) * s), 0, 1, up ? -70 : 86);
      });
    },
    below: (x, foot) => plinth(his, x, foot, 52, 13, true),
    over(x, foot, age) {
      if (age < 0) return;
      const off = his.under(foot + 13);
      AT.forEach(([dx, s], i) => {
        const X0 = x + dx * k;
        flies(his, "wig", [X0, foot - 34 * s], [2.3 + i * 0.35, -4 + i * 0.3], 7 - i, age - 2, 70, 0.12);
        flies(his, "fiddle", [X0 - 10, foot - 34 * s], [2.5 + i * 0.3, -4.2 + i * 0.3], 10 + i * 3, age - 3, 70, 0.12);
        flies(his, "bow", [X0 + 11, foot - 34 * s], [2.9 + i * 0.3, -3.7], 14, age - 2, 70, 0.12);
      });
      flies(his, "wig", [x - 7, foot - 19], [2.6, -4.2], 8, age - 2, 70, 0.12);
      // The bass goes over like a tree.
      const q = age - 4;
      if (q >= 0 && q < 26) {
        const deg = Math.min(90, q * q * 0.35);
        mid(his, loose(his, "his bass, off", deg, () => tool(his, "bass")), x - 14 - deg * 0.1, foot - 11 + deg * 0.09 + Math.max(0, q - 15) ** 2 * 0.3, halfOf(9, 21));
      }
      off();
    },
    ahead: [0, 60, 120, 180, 240, 300].flatMap((d) => (["fiddle", "bow"] as const).map((n) => () => loose(his, `his ${n}, off`, d, () => tool(his, n))))
  });
}

// --- 3. The far half: guitars, and two back to back ----------------------------------------------------------------------------------------------

function rocker(his: His, i: number, late: number) {
  return act(his, {
    name: `a guitar ${i % PEOPLE.length}`, ...ROW, late, beat: 11, bar: ["a", "b", "c", "b"], keys: [], goes: () => "plain",
    paint(p, key, X, Y) {
      if (key === "plain") return onPost(i, p);
      if (key in LEANS) {
        const l = LEANS[key] * 0.9;
        const hd: XY = [l * 4, -25.6 + Math.abs(l) * 1.6];
        sculpted(p, BRONZE, [{ hip: [0, -12.6], chest: [l * 1.6, -20.6], head: hd, legs: [[-6, 0, -1], [6, 0, 1]], arms: [[-9.6 + l, -17, 1], [2 + l, -14 - l * 1.6, -1]] }], ROW.ox, ROW.H, ROW.k);
        hair(his, p, X(hd[0]), Y(hd[1]), { lean: l * 5, side: 9, up: 9.5 });
        return lay(his, p, tool(his, "axe"), X(2 + l), Y(-14.6), 13, 3, 14);
      }
      const up = key === "start";
      sculpted(p, BRONZE, [up ? startled([[-9, -26, 1], [9, -26, -1]]) : { ...STIFF, arms: [[-5, -14, 1], [8.6, -20, -1]] }], ROW.ox, ROW.H, ROW.k);
      hair(his, p, X(0), Y(-27.6), { up: up ? 14 : 9 });
      lay(his, p, tool(his, "axe"), X(up ? 0 : 8.6), Y(up ? -14 : -20), up ? 10 : 2, 3, up ? 24 : 84);
    }
  });
}

/** Two back to back, as one does. They let go, turn round, and there is the other. Their hair goes off dancing. */
function twoOfThem(his: His) {
  const [W, H, ox, k] = [76, 58, 38, 1.25];
  const one = (over: Partial<Body>): Body => ({ hip: [-4.6, -12.8], chest: [-3.6, -20.2], head: [-5, -26.2], legs: [[-11.4, 0, 1], [-4.6, 0, 1]], ...over });
  return act(his, {
    name: "two back to back", W, H, ox, k, late: 12, beat: 12, bar: ["a", "b", "c", "b"], keys: ["let go", "turn"], moves: true,
    goes: (age) => (age < 5 ? "start" : age < 12 ? "let go" : age < 22 ? "turn" : "plain"),
    paint(p, key, X, Y) {
      const put = (all: Body[]) => sculpted(p, BRONZE, all, ox, H, k);
      const both = (b: Body) => [mirror(b), b];
      if (key === "plain" || key === "moved") {
        const low = key === "moved" ? 1 : 0;
        return put([
          { ...PEOPLE[3][0], head: [3.6 - low * 1.6, -28 + low * 0.8] },
          { ...PEOPLE[3][1], head: [-0.4 + low * 1.4, -25.6 + low * 1.2] },
          PEOPLE[3][2]
        ]);
      }
      if (key === "let go") return put(both(one({ chest: [-4.6, -20.6], head: [-5, -26.8], legs: [[-8, 0, 1], [-3.4, 0, 1]], arms: [[-10, -14, 1], [-3, -13, 1]] })));
      if (key === "turn") return put(both({ hip: [-6.4, -13.4], chest: [-6, -21], head: [-5, -27.2], legs: [[-8.6, 0, -1], [-4.4, 0, -1]], arms: [[-0.6, -19, -1], [-0.4, -16.4, -1]], bun: undefined }));
      const l = LEANS[key];
      if (l !== undefined) {
        const down = Math.abs(l) * 0.9;
        const hd: XY = key === "a" ? [-9, -23.6] : key === "c" ? [-3.2, -26.6] : [-5, -26.2];
        const tilt = key === "a" ? -4 : key === "c" ? 34 : 16;
        put(both(one({ hip: [-4.6, -12.8 + down], chest: [-3.6, -20.2 + down], head: hd, arms: [[-12.4, -18 - (tilt - 16) * 0.16, 1], [-6, -14 + down, 1]] })));
        for (const s of [1, -1]) {
          lay(his, p, tool(his, "axe"), X(-6 * s), Y(-14.6 + down), 13, 3, tilt * s, s < 0);
          hair(his, p, X(hd[0] * s), Y(hd[1]), { face: -s as 1 | -1, lean: key === "a" ? -6 * s : key === "c" ? 5 * s : 0, up: 9.5, side: 8, down: 9 });
        }
        return;
      }
      const up = key === "start";
      const b = up ? startled([[-9, -28, 1], [6, -24, -1]]) : { ...STIFF, arms: [[-6.6, -18, 1], [4.4, -14, -1]] as Limb[] };
      put([at(mirror(b), 6.6), at(b, -6.6)]);
      for (const s of [1, -1]) {
        hair(his, p, X(-6.6 * s), Y(-27.6), { up: up ? 14 : 9, side: 8 });
        lay(his, p, tool(his, "axe"), X((up ? -9 : -13.2) * s), Y(up ? -14 : -18), up ? 10 : 2, 3, (up ? 24 : 96) * s, s < 0);
      }
    },
    below: (x, foot) => plinth(his, x, foot, 28, 22),
    over(x, foot, age) {
      if (age < 0) return;
      const off = his.under(foot + 22);
      for (const s of [1, -1]) flies(his, "axe", [x - 13 * s, foot - 20], [-0.9 * s, -1.6], -8 * s, age - 4, 60, 0.13);
      off();
      // Round one another, and up, and away.
      const q = age - 5;
      if (q >= 0 && q < 70) for (const s of [0, 1]) {
        const a = q * 0.13 + s * Math.PI;
        const r = 9 + Math.min(6, q * 0.2);
        mid(his, loose(his, "his hair, off", s ? q * 4 : -q * 4, () => wigOff(his)), x + q * 1.5 + Math.cos(a) * r, foot - 38 - q * 0.9 + Math.sin(a) * r * 0.6, halfOf(30, 30));
      }
    },
    ahead: [0, 60, 120, 180, 240, 300].map((d) => () => loose(his, "his axe, off", d, () => tool(his, "axe")))
  });
}

// --- 3, the post of the Angry Boy: drums, and two who hold their ears ----------------------------------------------------------------------------

/** A drum kit round the post, on the parapet: he stamps, and now it looks as if it belonged. The post, the boy and his stamping are as they are. */
function drums(his: His, at0: Places) {
  const [W, H, ox] = [66, 40, 33];
  const kit = (hit: boolean) => his.once(`the drums${hit ? ", hit" : ""}`, () => {
    const p = his.pix(W, H);
    const disc = (x: number, y: number, rx: number, ry: number, c: (u: number, v: number) => string) => {
      for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(rx); i <= rx; i++) {
        const d = (i / (rx + 0.3)) ** 2 + (j / (ry + 0.3)) ** 2;
        if (d <= 1) his.put(p, x + i, y + j, c(d, i + j));
      }
    };
    // Two small ones on their legs, the large one before the post, a dish on a stand either side.
    for (const s of [-1, 1]) {
      const X = ox + s * 19;
      his.fill(p, X, H - 13, 1, 13, STEEL[1]), his.fill(p, X - 3, H - 1, 7, 1, STEEL[0]);
      for (let y = 0; y < 9; y++) his.fill(p, X - 6, H - 21 + y, 13, 1, y === 0 ? STEEL[2] : y === 8 ? STEEL[0] : (["#ff2d95", E.magenta, E.plum] as const)[Math.min(2, y >> 2)]);
      his.fill(p, X - 5, H - 22 + (hit ? 1 : 0), 11, 1, "#f2e9d8");
      const C = ox + s * 28;
      his.fill(p, C, H - 33, 1, 33, STEEL[1]), his.fill(p, C - 2, H - 1, 5, 1, STEEL[0]);
      const tip = hit ? s : 0;
      for (let x = -5; x <= 5; x++) his.put(p, C + x, H - 34 + (Math.abs(x) > 2 ? Math.sign(x) * tip : 0), GOLD[x < -2 ? 3 : x < 3 ? 2 : 1]);
      his.put(p, C, H - 35, GOLD[4]);
    }
    disc(ox, H - 13, 13, 12.4, (d, l) => (d > 0.82 ? (l < 0 ? E.plumLight : E.plum) : d > 0.72 ? STEEL[2] : hit && d < 0.12 ? "#e4d6bd" : "#f2e9d8"));
    return p;
  }, E.line);
  // His own head on it. (By itself: with the drums it was fourteen milliseconds in one frame.)
  const face = () => his.once("his head on a drum", () => { const p = his.pix(24, 20); hair(his, p, 12, 11, { up: 7, side: 7, down: 5, big: 0.36, bare: true }); glasses(p, 12, 12, his); return p; }, null);
  const ears = act(his, {
    name: "two who hold their ears", W: 88, H: 28, ox: 44, k: 1.1, late: 0, far: 1, bar: ["a", "a", "b", "a"], keys: [], goes: () => "plain",
    paint(p, key) {
      const l = key === "b" ? 1 : 0;
      const one = (dx: number, lean: number): Body => ({ s: 0.62, hip: [dx, -3.4], chest: [dx + lean, -8.4], head: [dx + lean * 1.8, -12.8 + l * 0.8], legs: [[dx - 3, -5.6, dx - 4.4, 0], [dx + 3, -5.6, dx + 4.4, 0]], arms: key === "plain" ? [[dx - 3, -5, 1], [dx + 3, -5, -1]] : [[dx - 6, -9.4, dx - 2.6 + lean * 1.8, -12.4], [dx + 6, -9.4, dx + 2.6 + lean * 1.8, -12.4]] });
      sculpted(p, BRONZE, [one(-30, -0.8 * (1 + l)), one(29, 0.8 * (1 + l))], 44, 28, 1.1);
    }
  });
  return {
    ahead: [() => kit(false), () => kit(true), face, ...ears.ahead],
    draw(x: number, foot: number, age: number, t: number, me: View["him"]) {
      ears.draw(x, foot, age, t, me);
      if (age >= his.PLAIN || age >= 40) return;
      const off = his.under(foot + 14);
      const k = age < 0 ? 0 : age;
      const beat = !view.reduced && age < 0 && at0.stamps(t);
      const down = foot - H + Math.round(k * k * 0.05);
      his.stamp(kit(beat), Math.round(x) - ox, down);
      his.stamp(face(), Math.round(x) - 12, down + H - 25);
      off();
    }
  };
}

// --- 4. The fountain: the giants carry the bowl as a crowd carries a singer; and the tree with the small ones --------------------------------------

/** Himself in gold, no larger than a garden gnome, his arms out. */
const gilt = (his: His): Pix => {
  const p = his.pix(30, 30);
  sculpted(p, GOLD, [{ ...STIFF, s: 0.72, hip: [0, -9.8], chest: [0, -15.4], head: [0, -20], legs: [[-2.6, 0, -1], [2.6, 0, 1]], arms: [[-9, -19, 1], [9, -19, -1]] }], 15, 29, 1);
  const q = his.pix(30, 30);
  hair(his, q, 15, 9, { up: 7, side: 7, down: 6, big: 0.38, bare: true });
  q.c.forEach((c, i) => c && (p.c[i] = c === E.lime || c === E.plumLight ? GOLD[4] : c === E.hotPink ? GOLD[3] : c === E.magenta ? GOLD[2] : GOLD[0]));
  his.rows(p, 11, 10, ["11111111", "14111411", ".11..11."], INKS);
  return p;
};
const PATINA = [mix(V.bronzeDark, "#1a1a22", 0.4), mix(V.bronzeDark, V.bronze, 0.6), mix(V.bronzeLight, V.patina, 0.2), mix(V.bronzeLight, "#e9e2b8", 0.45), mix(V.patina, "#fff6d6", 0.7)] as const;
/** The six under the bowl, who sway with it, their hair on; and the one it is all for. The bowl does not move. */
function crowdSurf(his: His, at0: Places) {
  const gold = (deg: number) => his.once(`himself in gold ${deg}`, () => his.turn(gilt(his), deg, 15, 28, 64, 64, 32, 62), deg ? null : GOLD[0]);
  const wigAt = (up: number, lean: number) => his.once(`a giant's hair ${up} ${lean}`, () => { const p = his.pix(36, 36); hair(his, p, 18, 20, { up, side: 10, down: 9, big: 0.5, lean }); return p; }, null);
  return {
    ahead: [() => gold(0), () => gold(-10), () => gold(10), () => wigAt(10, 0), () => wigAt(10, -3), () => wigAt(10, 3), () => wigAt(15, 0)],
    draw(x: number, _foot: number, age: number, t: number) {
      const bowl = at0.floor - 80;
      for (let k = 0; k < 6; k++) {
        const gx = at0.giants + k * 30;
        const m = age < 0 ? mood(`giant ${k}`, gx + 10, t, FAR, k === 2 ? 26 : (k * 3) % 5) : null;
        const T = view.reduced ? 0 : t;
        const sway = m?.mode === "play" ? Math.floor(T / 22) % 2 : 0;
        const head = at0.giant(gx, (k + sway) % 3, k < 3 ? 1 : -1);
        if (age < 0) his.stamp(wigAt(m!.mode === "start" ? 15 : 10, m!.mode === "play" ? (sway ? 3 : -3) : 0), Math.round(head.x) - 18, Math.round(head.y) - 20);
        else flies(his, "wig", [head.x, head.y], [0.8 + k * 0.1, -2.2], 6, age - k * 2, 50, 0.12);
      }
      if (age < 0) {
        const m = mood("himself in gold", x, t, 40, 0);
        const T = view.reduced ? 0 : t;
        his.stamp(gold(m.mode === "play" ? [-10, 0, 10, 0][Math.floor(T / 11) % 4] : 0), Math.round(x) - 32, bowl - 60);
      }
    }
  };
}
/** They have thrown him: up out of the crowd, over the one who runs, turning, smaller, and he is a star in the sky. (It is the tree that sends him: the bowl is long out of the picture.) */
const inTheAir = (his: His, deg: number, size: number) => his.once(`himself in the air ${deg} ${size}`, () => his.turn(gilt(his), deg, 15, 16, 64, 64, 32, 32, size / 3, size / 3), null);
const ROUND = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330] as const;
function thrownFar(his: His, x: number, foot: number, age: number) {
  const q = age - 1;
  if (q < 0 || q >= 72) return;
  const y = foot - 96 - 118 * Math.sin(Math.min(1, q / 60) * 1.7) * 0.9;
  if (q < 58) his.stamp(inTheAir(his, (Math.round((q * 15) / 30) * 30) % 360, q < 30 ? 2.9 : 2), Math.round(x + q * 3.1) - 32, Math.round(y) - 32);
  else his.star(Math.round(x + 58 * 3.1), Math.round(y), q - 58, 9, GOLD[4]);
}

/** A tree in bronze with small ones in it, and every one has a recorder. The recorders go down like twigs; one of the wigs stays up there, and somebody has moved in. */
function tree(his: His) {
  const [W, H, ox, k] = [82, 88, 41, 1.25];
  const grown: Parameters<typeof sculpted>[6] = (s) => {
    s([0, 0], [0, -18], 3.4, 2.2), s([-3.4, 0], [0, -4], 1.6, 2), s([3.4, 0], [0, -4], 1.6, 2);
    s([0, -16], [-10, -23], 2, 1.6), s([-10, -23], [-25, -24], 1.6, 1.2), s([0, -16], [10, -25], 2, 1.6), s([10, -25], [25, -26], 1.6, 1.2);
    s([-24, -24], [-26, -48], 1.4, 1.2), s([24, -26], [26, -50], 1.4, 1.2), s([0, -18], [0.6, -50], 1.7, 1.3);
    // The crown over them.
    for (const [x, y, r, n] of [[-21, -52, 7, 2], [-9, -57, 7.4, 3], [6, -58, 7.4, 4], [20, -53, 7, 5], [-1, -51, 5, 6]] as const) s([x - 3, y], [x + 3, y], r, r, n);
  };
  const sit = (dx: number, y: number, s: number, over: Partial<Body>): Body => ({ s, hip: [dx, y], chest: [dx, y - 6.2], head: [dx, y - 11.4], legs: [[dx - 2.4, y + 8, 1], [dx + 2.4, y + 8, -1]], ...over });
  const AT = [[-17, -26, 0.74], [-6.6, -24, 0.68], [13, -28, 0.74]] as const;
  return act(his, {
    name: "a tree of small ones", W, H, ox, k, late: 0, beat: 9, bar: ["a", "b", "c", "b"], keys: ["bare"], moves: true, goes: (age) => (age < 5 ? "start" : age < 16 ? "bare" : "plain"),
    paint(p, key, X, Y) {
      const put = (all: Body[]) => sculpted(p, PATINA, all, ox, H, k, grown, true);
      if (key === "plain" || key === "moved") {
        const m = key === "moved" ? 1 : 0;
        return put([
          // One leans over to another, and it is a secret.
          sit(-17, -26, 0.74, { chest: [-15.6, -32], head: [-12.4 + m * 0.6, -36.4], arms: [[-22, -25.6, 1], [-9, -30.4, -1]], deep: true }),
          sit(-7, -24, 0.68, { chest: [-7, -29.8], head: [-7.8 - m * 0.4, -34.6 + m * 0.4], arms: [null, [-3.4, -23.6, -1]] }),
          // One has fallen asleep along the branch, an arm hanging.
          { s: 0.74, hip: [18, -29], chest: [11.4, -28.8], head: [6, -31], legs: [[25, -29.4, -1], [23, -22.6, 1]], arms: [null, [10 + m * 1.8, -20, 1]] }
        ]);
      }
      const n = key === "a" ? 0 : key === "b" ? 1 : 2;
      const up = key === "start";
      const still = key === "stone";
      const heads: [number, number][] = [];
      put(AT.map(([dx, y, s], i) => {
        const b = still || up || key === "bare" ? 0 : [1, 0, -1][(n + i) % 3];
        const hd: XY = [dx, y - 11.4 + b * 0.7 - (up ? 1.4 : 0)];
        heads.push([hd[0], hd[1]]);
        return sit(dx, y, s, { head: hd, arms: up ? [[dx - 7, y - 14, 1], [dx + 7, y - 14, -1]] : still || key === "bare" ? [[dx - 4.4, y, 1], [dx + 4.4, y, -1]] : [[dx - 4.6, y - 4, dx - 0.4, y - 5.4 + b], [dx + 4.6, y - 3, dx + 1, y - 3 + b]], puff: !still && !up && key !== "bare" && b === 0 });
      }));
      if (key === "bare") return;
      heads.forEach(([hx, hy], i) => {
        hair(his, p, X(hx), Y(hy), { up: up ? 11 : 7, side: 7, down: 6, big: 0.38 });
        const [dx, y] = AT[i];
        if (up) lay(his, p, tool(his, "recorder"), X(dx + 7), Y(y - 14), 0, 8, 20);
        // (He looks: one has it behind the back, one in the ear, one like a carrot.)
        else if (still) lay(his, p, tool(his, "recorder"), X(dx + [4, 3.2, 0.4][i]), Y(y - [0, 11.2, 8.6][i]), 0, i === 0 ? 8 : 0, [10, -90, -90][i]);
        else lay(his, p, tool(his, "recorder"), X(hx + 0.4), Y(hy + 3), 0, 0, [24, 0, -20][(n + i) % 3]);
      });
    },
    below: (x, foot) => plinth(his, x, foot, 22, 14),
    over(x, foot, age) {
      if (age < 0) return;
      thrownFar(his, x - 136, foot + 14, age);
      const off = his.under(foot + 14);
      AT.forEach(([dx, y], i) => {
        const [X, Y] = [x + dx * k, foot + y * k];
        flies(his, "recorder", [X + 7, Y - 15], [0.5 - i * 0.5, -1.2], 17, age - 5 - i * 2, 60, 0.13);
        if (i !== 1) flies(his, "wig", [X, Y - 16], [i ? 1.2 : -0.7, -1.8], 6, age - 4 - i * 2, 64, 0.1);
      });
      off();
    },
    ahead: [...[0, 60, 120, 180, 240, 300].map((d) => () => loose(his, "his recorder, off", d, () => tool(his, "recorder"))), ...ROUND.flatMap((d) => [() => inTheAir(his, d, 2.9), () => inTheAir(his, d, 2)])]
  });
}

// --- 5. The rose garden: bars to play on, and a harp ---------------------------------------------------------------------------------------------

/** Three on the pergola's beam, and the beam is a xylophone. */
function bars(his: His) {
  const [W, H, ox, k] = [72, 34, 36, 1.15];
  const AT = [-20, 0, 20] as const;
  return act(his, {
    name: "three on the pergola", W, H, ox, k, late: 0, beat: 10, bar: ["a", "b", "c", "b"], keys: [], goes: () => "plain",
    paint(p, key, X, Y) {
      const n = key === "a" ? 0 : key === "b" ? 1 : 2;
      const [up, still, plain] = [key === "start", key === "stone", key === "plain"];
      if (!plain) for (let i = 0; i < 14; i++) his.fill(p, 1 + i * 5, H - 5, 4, 5, ([E.hotPink, E.lime, E.white, E.purple] as const)[i % 4]), his.fill(p, 1 + i * 5, H - 1, 4, 1, E.plumDark), his.fill(p, 2 + i * 5, H - 3, 1, 1, E.line);
      const lift = plain ? 0 : -3.6;
      const hand = (i: number, s: number): number => (up ? -17 : still ? -4 : (n + i + (s > 0 ? 1 : 0)) % 2 ? -11 : -3.4) + lift;
      sculpted(p, BRONZE, AT.map((dx, i): Body => {
        const l = plain ? [3, 0, -3][i] : 0;
        return { s: 0.62, hip: [dx + l, -2.6 + lift], chest: [dx + l * 1.4, -8 + lift], head: [dx + l * 2.2, -12.4 + lift + (plain && i === 1 ? -0.6 : 0)], legs: [[dx + l - 4, -3 + lift, dx + l - 1, -0.8 + lift], [dx + l + 4, -3 + lift, dx + l + 1, -0.8 + lift]], arms: plain ? (i === 1 ? [[-9, -7.4, 1], [9, -7.4, -1]] : [null, [dx + l, -4, 1]]) : [[dx - 6, hand(i, -1), 1], [dx + 6, hand(i, 1), -1]] };
      }), ox, H, k);
      if (plain) return;
      AT.forEach((dx, i) => {
        hair(his, p, X(dx), Y(-12.4 + lift), { up: up ? 11 : 7, side: 7, down: 6, big: 0.38 });
        for (const s of [-1, 1]) lay(his, p, tool(his, "mallet"), X(dx + s * 6), Y(hand(i, s)), 1, 6, still ? 180 : s * -24);
      });
    }
  });
}

/** She plays the harp, and has her arms round it. The strings go one by one, and then it goes; and it was not a harp she had her arms round. */
function harp(his: His) {
  const [W, H, ox, k] = [66, 54, 30, 1.25];
  const her = (arms: Body["arms"], hd: XY = [-4.4, -23.8]): Body => ({ hip: [-7.4, -9.6], chest: [-6, -17.4], head: hd, legs: [[0.4, -10.4, 1.4, 0], [-1.8, -9.4, -2.4, 0]], arms, bun: [-2.8, 1] });
  const frame = (p: Pix, strings: number, dx = 0) => {
    const line = (x0: number, y0: number, x1: number, y1: number, w: number, a: number) => {
      const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
      for (let i = 0; i <= n; i++) for (let j = 0; j < w; j++) his.put(p, dx + x0 + ((x1 - x0) * i) / n + j, y0 + ((y1 - y0) * i) / n, GOLD[j === 0 ? a + 1 : j === w - 1 ? a - 1 : a]);
    };
    for (let i = 0; i < strings; i++) his.fill(p, dx + 34 + i * 3, 14 + Math.round(Math.sin((i / 6) * 3) * 3), 1, 22 + i * 3, i % 2 ? E.lime : E.white);
    line(28, 14, 47, 52, 3, 2);
    for (let x = 28; x <= 55; x++) his.fill(p, dx + x, 11 + Math.round(Math.sin(((x - 28) / 27) * Math.PI * 1.1) * 4 - (x > 48 ? (x - 48) * 1.1 : 0)), 1, 3, GOLD[x % 5 === 0 ? 3 : 2]);
    line(54, 5, 54, 52, 3, 2);
    his.fill(p, dx + 44, 51, 14, 3, GOLD[1]), his.fill(p, dx + 44, 51, 14, 1, GOLD[3]);
    // His head on top of the pillar of it, of course.
    his.fill(p, dx + 53, 2, 5, 4, GOLD[3]), his.fill(p, dx + 53, 4, 5, 1, GOLD[0]), his.fill(p, dx + 52, 0, 7, 2, GOLD[2]);
  };
  const child = (m: number): Body => ({ s: 0.64, hip: [6.6, -8.4], chest: [4.4, -13.6], head: [1.4, -17.6 + m * 0.5], legs: [[5.4, 0, -1], [9, 0, -1]], arms: [null, [-3.6, -13, 1]] });
  return act(his, {
    name: "the one with the harp", W, H, ox, k, late: 20, beat: 15, bar: ["a", "b", "c", "b"], keys: ["four", "two", "none", "there"], moves: true,
    goes: (age) => (age < 5 ? "start" : age < 10 ? "four" : age < 15 ? "two" : age < 20 ? "none" : age < 34 ? "there" : "plain"),
    paint(p, key, X, Y) {
      const put = (all: Body[]) => sculpted(p, GRANITE, all, ox, H, k, (s) => (s([-12, -2], [-4, -2], 2.4, 2.4), s([-12, -5.4], [-4, -5.4], 2.2, 2.2, 2)));
      if (key === "plain" || key === "moved" || key === "there") {
        const m = key === "moved" ? 1 : 0;
        return put([her([null, null], key === "there" ? [-4.4, -23.8] : [-2.4 + m * 0.8, -23 + m * 0.6]), child(m), { limbs: true, hip: [-7.4, -9.6], chest: [-6, -17.4], head: [0, 0], arms: [[7.4, -13.4, 1], [6.4, -9.6, 1]] }]);
      }
      const start = key === "start";
      const strings = key === "four" ? 4 : key === "two" ? 2 : key === "none" ? 0 : 6;
      const play = ({ a: [[8, -24, 1], [12, -14, 1]], b: [[11, -21, 1], [9, -17, 1]], c: [[13, -16, 1], [7, -21, 1]] } as Record<string, readonly Limb[]>)[key];
      const arms: readonly Limb[] = play ?? (start ? [[3, -30, 1], [-13, -28, 1]] : [[8, -15.6, 1], [7, -11.4, 1]]);
      if (!start) frame(p, strings);
      put([her([null, null], start ? [-6, -25] : key === "b" ? [-4.4, -23.8] : [-3.8, -23.6]), { limbs: true, hip: [-7.4, -9.6], chest: [-6, -17.4], head: [0, 0], arms }]);
      if (start) frame(p, 6, 2);
      hair(his, p, X(start ? -6 : -4.2), Y(start ? -25 : -23.8), { up: start ? 15 : 9.5, side: 9, down: 11, big: 0.5, face: 1, lean: key === "a" ? -2 : key === "c" ? 2 : 0 });
    },
    below: (x, foot) => plinth(his, x, foot, 40, 12),
    over(x, foot, age) {
      if (age < 0) return;
      const off = his.under(foot + 12);
      // Each string lets go with a curl of its own.
      for (let i = 0; i < 6; i++) {
        const q = age - 3 - i * 2.6;
        if (q < 0 || q > 26) continue;
        for (let j = 0; j < 9; j++) R(Math.round(x + 6 + i * 3 + q * 0.7 + Math.sin(j * 0.9 + q * 0.3) * 3), Math.round(foot - 38 - q * 1.1 + j * 2 + q * q * 0.05), 1, 2, i % 2 ? E.poison : "#d6dce8");
      }
      const q = age - 20;
      if (q >= 0 && q < 26) {
        const deg = Math.min(90, q * q * 0.5);
        mid(his, loose(his, "his harp, off", deg, () => { const p = his.pix(32, 54); frame(p, 0, -27); return p; }), x + 16 + deg * 0.16, foot - 27 + deg * 0.2 + Math.max(0, q - 12) ** 2 * 0.4, halfOf(32, 54));
      }
      flies(his, "wig", [x - 5, foot - 34], [-0.45, -2.1], -7, age - 19, 44, 0.14);
      off();
    },
    ahead: [0, 30, 60, 90].map((d) => () => loose(his, "his harp, off", d, () => { const p = his.pix(32, 54); frame(p, 0, -27); return p; }))
  });
}

// --- 6. The courtyard: three with horns ----------------------------------------------------------------------------------------------------------

/** Cheeks full, bells up. The smallest has the largest, and it goes over with all three heads of hair. And then somebody takes a step for the first time. */
function horns(his: His) {
  const [W, H, ox, k] = [112, 62, 56, 1.25];
  const parent: Body = { hip: [-27, -7.6], chest: [-24.8, -14.8], head: [-22.6, -21], legs: [[-29, -1.4, -36, -0.8], [-20.6, -7.6, -20.8, 0]], arms: [[-13.6, -13, -1], [-14.6, -10, -1]] };
  const steps = (dx: number): Body => ({ s: 0.6, hip: [dx - 1, -7.8], chest: [dx, -12.6], head: [dx + 1.2, -17], legs: [[dx - 5.4, -0.8, -1], [dx + 2.4, 0, -1]], arms: [[dx - 5.4, -16.4, 1], [dx + 6.4, -14.6, -1]] });
  const blows = (up: boolean): Body => ({ hip: [-24, up ? -13.2 : -12.4], chest: [up ? -23 : -24.4, up ? -20.8 : -19.4], head: [up ? -22.6 : -26, up ? -27.4 : -25.2], legs: [[-28, 0, 1], [-21, 0, 1]], arms: up ? [[-31, -29.6, 1], [-28.4, -27, 1]] : [[-34, -21.4, 1], [-30.6, -19.6, 1]], puff: true });
  return act(his, {
    name: "three with horns", W, H, ox, k, late: 0, far: 116, beat: 17, bar: ["a", "b"], keys: ["last", "bare"], moves: true,
    goes: (age) => (age < 4 ? "start" : age < 14 ? "last" : age < 24 ? "bare" : "plain"),
    paint(p, key, X, Y) {
      const put = (all: Body[]) => sculpted(p, GRANITE, all, ox, H, k);
      if (key === "plain" || key === "moved") return put([parent, { ...mirror(parent), bun: [2.8, 0.8] }, steps(key === "moved" ? 4.6 : -1)]);
      if (key === "bare") return put([at({ ...STIFF, arms: [[-4, -14, 1], [6, -18, -1]] }, -24), at({ ...STIFF, arms: [[-6, -18, 1], [4, -14, -1]], bun: [2.8, 0.8] }, 24), { ...steps(-1), legs: [[-3, 0, -1], [0.6, 0, 1]] }]);
      const up = key === "a" || key === "last";
      const still = key === "stone";
      const start = key === "start";
      const stand: Body = start ? at(startled([[-9, -28, 1], [8, -28, -1]]), -24) : at({ ...STIFF, arms: [[-7, -16, 1], [4, -14, -1]] }, -24);
      const one = still || start ? stand : blows(up);
      const small: Body = { s: 0.62, hip: [0, -8.2], chest: [0, -13.4], head: [0, -17.8 - (start ? 1.4 : 0)], legs: [[-2.6, 0, -1], [2.6, 0, 1]], arms: start ? [[-7, -19, 1], [7, -19, -1]] : [[-5, -9, 1], [5, -9, -1]], puff: !still && !start };
      put([one, mirror(one), small]);
      for (const s of [1, -1]) {
        const [hx, hy] = [one.head[0] * s, one.head[1]];
        hair(his, p, X(hx), Y(hy), { up: start ? 14 : 9.5, side: 9, down: 8, big: 0.48, face: still || start ? 0 : (-s as 1 | -1), lean: up ? -3 * s : 2 * s });
        const h = tool(his, s > 0 ? "horn" : "bell");
        if (still) lay(his, p, h, X(-31 * s), Y(-16), 0, 3, 84 * s, s > 0);
        else if (start) lay(his, p, h, X(-33 * s), Y(-29), 0, 3, 40 * s, s > 0);
        else lay(his, p, h, X(hx) - 4 * s, Y(hy) + 3, 0, 3, (up ? 38 : 4) * s, s > 0);
      }
      const q = tool(his, "tuba");
      lay(his, p, q, X(0) + (up ? 1 : 0), Y(-4) - (up && !still ? 3 : 0) - (start ? 5 : 0), 7, 13, start ? 12 : 0);
      hair(his, p, X(0), Y(-17.8 - (start ? 1.4 : 0)), { up: start ? 11 : 7.4, side: 7, down: 5, big: 0.38 });
    },
    below: (x, foot) => plinth(his, x, foot, 82, 13),
    over(x, foot, age) {
      if (age < 0) return;
      const off = his.under(foot + 13);
      // The last note of the largest one: it takes the hair off all three.
      const n = age - 6;
      if (n >= 0 && n < 18) for (let i = 0; i < 3; i++) if (n >= i * 4) R(Math.round(x - 7 - (n - i * 4) * 0.5), Math.round(foot - 30 - (n - i * 4) * 2.4), 14 + (n - i * 4), 2, E.plumLight);
      [[-30, -34], [0, -23], [30, -34]].forEach(([dx, y], i) => flies(his, "wig", [x + dx, foot + y], [(i - 0.4) * 1.1, -3.4], 8 - i * 7, age - 13 - i, 62, 0.11));
      flies(his, "horn", [x - 38, foot - 28], [-0.7, -1], -9, age - 14, 50, 0.13);
      flies(his, "bell", [x + 38, foot - 28], [0.9, -1.2], 9, age - 14, 50, 0.13);
      flies(his, "tuba", [x, foot - 12], [0.5, -1.7], 5, age - 14, 50, 0.13);
      off();
    },
    ahead: [0, 60, 120, 180, 240, 300].flatMap((d) => (["horn", "bell", "tuba"] as const).map((n) => () => loose(his, `his ${n}, off`, d, () => tool(his, n))))
  });
}
/** Two small ones with half a pair of cymbals each. */
function clash(his: His) {
  const [W, H, ox, k] = [48, 38, 24, 1.25];
  return act(his, {
    name: "two with cymbals", W, H, ox, k, late: 16, far: 72, beat: 9, bar: ["a", "a", "b", "c"], keys: [], goes: () => "plain", moves: true,
    paint(p, key, X, Y) {
      const put = (all: Body[]) => sculpted(p, GRANITE, all, ox, H, k);
      if (key === "plain" || key === "moved") return put(HEADS_TOGETHER(key === "moved" ? 1 : 0));
      const [up, still] = [key === "start", key === "stone"];
      const reach0 = key === "a" ? -8.4 : key === "b" ? -1.6 : -4;
      const lean = key === "a" ? -1.4 : key === "b" ? 1 : 0;
      const one: Body = { s: 0.7, hip: [-9, -9.4], chest: [-9 + lean, -15], head: [-9 + lean * 1.4, -19.6], legs: [[-11.4, 0, -1], [-6.8, 0, 1]], arms: up ? [[-14, -21, 1], [-3, -23, 1]] : still ? [[-12.6, -9, 1], [-5.6, -9, -1]] : [[reach0 - 1, -13, 1], [reach0, -15, 1]] };
      put([one, mirror(one)]);
      for (const s of [1, -1]) {
        hair(his, p, X(one.head[0] * s), Y(one.head[1]), { up: up ? 12 : 8, side: 7.4, down: 6.4, big: 0.4, lean: lean * -2 * s });
        if (up || still) lay(his, p, tool(his, "dish"), X((up ? -13 : -11) * s), Y(up ? -23 : -8), 4, 4);
        else lay(his, p, tool(his, "cymbal"), X(reach0 * s) + 1, Y(-14), 6, 1, 84 * s);
      }
    },
    below: (x, foot) => plinth(his, x, foot, 24, 12)
  });
}

// --- The people of the park, in granite -----------------------------------------------------------------------------------------------------------

/** Two small ones on the ground with their heads together. */
const HEADS_TOGETHER = (m: number): Body[] => [
  { s: 0.86, hip: [-8.4, -3.4], chest: [-6.8, -10], head: [-3, -15 + m * 0.4], legs: [[-3.4, -7.4, -2.4, 0]], arms: [[-11, -5.6, -12, -0.4], null], deep: true },
  { s: 0.8, hip: [8, -3.2], chest: [6.4, -9.6], head: [2.8 - m * 0.8, -14.2 + m * 0.6], legs: [[3.4, -7, 2, 0]], arms: [[10.8, -5.4, 11.6, -0.4], null] }
];
/** Two old ones out for a walk, bent, a stick each, and the one has laid the head on the other. */
const OLD_ONES = (m: number): Body[] => [
  { limbs: true, hip: [0, 0], chest: [13.6, -14.4], head: [0, 0], arms: [null, [13.4, -7, 13, 0]], deep: true },
  { hip: [4.6, -12.8], chest: [5.8, -20], head: [7 - m * 0.8, -26.2 + m * 0.4], legs: [[3, 0, 1], [7.4, 0, 1]], arms: [null, [13.4, -14.6, -1]], deep: true },
  { hip: [-5.4, -11.8], chest: [-3, -18.4], head: [1.4 + m * 0.7, -22.8 + m * 0.4], legs: [[-8, 0, 1], [-4, 0, 1]], arms: [[-10.6, -11.6, 1], [5, -14.4, -1]], bun: [-3, -0.2] },
  { limbs: true, hip: [0, 0], chest: [-10.8, -11.8], head: [0, 0], arms: [null, [-11.4, -6, -12, 0]] }
];
/** A mother asleep where she sits, and a small one asleep in her arms. */
const ASLEEP = (m: number): Body[] => [
  { hip: [7, -4], chest: [6, -12.6], head: [2.4 - m * 0.5, -18.6 + m * 0.8], legs: [[-3, -8.4, -8.4, -1.2]], arms: [null, null], bun: [2.8, 0.6], deep: true },
  { s: 0.74, hip: [-3.4, -7.6], chest: [0.4, -11], head: [-1.2, -14.8 + m * 0.3], legs: [[-8.4, -10, -10.6, -5.4], null], arms: [null, null] },
  { limbs: true, hip: [7, -4], chest: [6.4, -12.4], head: [0, 0], arms: [null, [4.6, -5.4, -4, -6.6]], legs: [null, [-0.6, -6, -5.6, -0.8]], deep: true }
];
/** One who sits, and one who has climbed up behind and holds on round the neck. */
const ROUND_THE_NECK = (m: number): Body[] => [
  { s: 0.78, hip: [7, -13], chest: [5.2, -19], head: [3.6 - m * 0.9, -24.6 + m * 0.6], legs: [[9, -5.4, 1], [6.6, -4, 1]], arms: [null, null] },
  { hip: [0.6, -4.4], chest: [-0.6, -12.2], head: [-1.6, -18.6], legs: [[-6.6, -9.6, -8, 0], [-4.4, -8.4, -4.6, 0]], arms: [null, [-6, -8.6, 1]], deep: true },
  { s: 0.78, limbs: true, hip: [0, 0], chest: [5, -18.4], head: [0, 0], arms: [null, [2, -13.6, -4.6, -12.8]] }
];
const GROUPS = [OLD_ONES, ASLEEP, HEADS_TOGETHER, ROUND_THE_NECK] as const;

// --- 7. The Monolith: a tower of loudspeakers -----------------------------------------------------------------------------------------------------

/** A tower of loudspeakers, all the way up, his hair on top; they swell with the beat. From the top they pop off one after another, and there they are, those who climb. */
function speakers(his: His, at0: Places) {
  const [W, TALL] = [34, 20];
  const N = 7;
  const box0 = (kind: number, big: boolean) => his.once(`a loudspeaker ${kind}${big ? ", swelling" : ""}`, () => {
    const p = his.pix(W + 2, TALL + 1);
    const g = big ? 0 : 1;
    for (let y = 0; y < TALL; y++) for (let x = g; x < W + 2 - g; x++) {
      const edge = x === g || y === 0 ? E.plumLight : x === W + 1 - g || y === TALL - 1 ? E.line : null;
      his.put(p, x, y, edge ?? (his.leopard(x + kind * 5, y) && kind === 1 ? E.plumDark : E.plum));
    }
    const cone = (cx: number, cy: number, r: number) => {
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
        const d = Math.hypot(x, y);
        if (d <= r + 0.3) his.put(p, cx + x, cy + y, d > r - 0.8 ? E.hotPink : d > r - 1.8 ? E.line : d < r * 0.36 ? (big ? E.magenta : E.purpleDark) : x + y < -r * 0.5 ? "#4a3a5c" : "#33263f");
      }
    };
    const s = big ? 1 : 0;
    if (kind === 0) cone(17, 9, 8 + s);
    else if (kind === 1) cone(9, 9, 5 + s), cone(25, 9, 5 + s);
    else cone(10, 9, 6 + s), cone(26, 5, 2 + s), cone(26, 14, 2 + s);
    return p;
  }, null);
  const top = (up: number) => his.once(`his hair on the tower ${up}`, () => { const p = his.pix(60, 54); hair(his, p, 30, 30, { up, side: 21, down: 15, big: 1, bare: true, whole: true }); return p; }, E.plumDark);
  return {
    ahead: [0, 1, 2].flatMap((k) => [() => box0(k, false), () => box0(k, true)]).concat([() => top(20), () => top(23), ...[0, 1, 2].flatMap((n) => [30, 60, 90, 120, 330, 300, 270, 240].map((d) => () => loose(his, `a loudspeaker off ${n}`, d, () => cab(his, box0(n, false), W + 2, TALL + 1))))]),
    draw(x: number, _foot: number, age: number, t: number) {
      const foot = at0.floor - 12;
      const m = age < 0 ? mood("the tower", x, t, 36, 0) : null;
      const beat = m?.mode === "play" && !view.reduced ? t % 32 : 20;
      for (let i = 0; i < N; i++) {
        const [kind, y] = [(i * 2) % 3, foot - (i + 1) * TALL];
        const gone = age < 0 ? -1 : age - 3 - (N - 1 - i) * 4;
        if (gone < 0) {
          // The beat goes up through them.
          const q = beat - i;
          his.stamp(box0(kind, q >= 0 && q < 6), Math.round(x) - W / 2 - 1, y);
        } else if (gone < 34) {
          const s = i % 2 ? 1 : -1;
          const [X, Y] = thrown(x, y + TALL / 2, s * 1.5, -1.3, gone, 0.16);
          if (Y < at0.floor + 10) mid(his, loose(his, `a loudspeaker off ${kind}`, s * gone * 7, () => cab(his, box0(kind, false), W + 2, TALL + 1)), X, Y, halfOf(W + 2, TALL + 1));
        }
      }
      const q = age < 0 ? -1 : age;
      if (q < 0) his.stamp(top(beat < 7 && beat >= 0 && m?.mode === "play" ? 23 : 20), Math.round(x) - 30, foot - N * TALL - 34);
      else if (q < 60) {
        const [X, Y] = thrown(x, foot - N * TALL - 8, 1.5, -2.2, q, 0.09);
        mid(his, loose(his, "his hair, off the tower", q * 5, () => his.looseWig(54, { up: 20, side: 21, down: 15, big: 1, locks: 11 }, 0)), X, Y, halfOf(54, 54));
      }
    }
  };
}
/** A picture that has been framed, as pixels again. */
function cab(his: His, f: Made, w: number, h: number): Pix {
  const p = his.pix(w, h);
  for (let i = 0; i < f.runs.length; i += 4) his.fill(p, f.runs[i], f.runs[i + 1], f.runs[i + 2], 1, f.ink[f.runs[i + 3]]);
  return p;
}

// --- 8. The plateau: the audience ------------------------------------------------------------------------------------------------------------------

/** They have their arms up, a small light in each hand, and it goes along the row like a wave. */
function audience(his: His, i: number, late: number, wide = 26) {
  const g = i % GROUPS.length;
  const [W, H, ox, k] = [54, 48, 27, 1.15];
  const LIT = [[-9, 1], [1, 0.72], [9.4, 0.94]] as const;
  return act(his, {
    name: `the audience ${g}`, W, H, ox, k, late, bar: ["a", "b", "c", "b"], keys: ["bare"], moves: true,
    pick: (t) => ["a", "b", "c", "b"][Math.floor((t + 400 - i * 9) / 14) % 4],
    goes: (age) => (age < 4 ? "start" : age < 9 ? "bare" : "plain"),
    paint(p, key, X, Y) {
      if (key === "plain" || key === "moved") return sculpted(p, GRANITE, GROUPS[g](key === "moved" ? 1 : 0), ox, H, k);
      const [up, still, bare] = [key === "start", key === "stone", key === "bare"];
      const l = LEANS[key] ?? 0;
      const all = LIT.map(([dx, s]): [Body, XY] => {
        const hand: XY = up ? [6, -33] : still ? [7, -17] : bare ? [5, -14] : [5 + l * 3.4, -36 + Math.abs(l)];
        const b: Body = { hip: [0, -12.6], chest: [l * 0.8, -20.2], head: [l * 1.6, -26.4], legs: [[-3, 0, -1], [3, 0, 1]], arms: [up ? [-7, -31, 1] : still || bare ? [-5, -14, 1] : [-5 + l * 2, -31, 1], [hand[0], hand[1], -1]] };
        return [at(b, dx, s), [dx + hand[0] * s, hand[1] * s]];
      });
      sculpted(p, GRANITE, all.map(([b]) => b), ox, H, k);
      if (bare) return;
      all.forEach(([b, h], n) => {
        const small = LIT[n][1] < 0.8;
        hair(his, p, X(b.head[0]), Y(b.head[1]), { up: up ? 12 : small ? 6.6 : 8, side: small ? 6.4 : 7.4, down: small ? 5.6 : 6.6, big: small ? 0.36 : 0.42, lean: -l * 2 });
        lay(his, p, tool(his, "light"), X(h[0]), Y(h[1]), 2, 4, still ? 150 : l * 12);
      });
    },
    below: (x, foot) => plinth(his, x, foot, wide, 10, true),
    over(x, foot, age) {
      if (age < 0) return;
      const off = his.under(foot + 10);
      LIT.forEach(([dx, s], n) => {
        flies(his, "wig", [x + dx, foot - 28 * s], [(n - 0.7) * 0.5, -0.9], 5 * (n - 1) + 2, age - 3 - n, 30, 0.42);
        // The lights are not put out: they go up, and are butterflies.
        const q = age - 6 - n * 5;
        if (q < 0 || q > 110) return;
        const [X, Y] = [Math.round(x + dx + 6 + q * 0.55 + Math.sin(q / 11 + n) * 5), Math.round(foot - 34 * s - q * 0.42 + Math.sin(q / 7 + n * 2) * 3)];
        const open = Math.floor(q / 6) % 2 === 0;
        R(X, Y, 1, 2, "#6b5a3c");
        for (const w of [-1, 1]) R(X + (w < 0 ? (open ? -2 : -1) : 1), Y - (open ? 1 : 0), open ? 2 : 1, 2, n === 1 ? "#f7f2dc" : "#f0e08a");
      });
      off();
    }
  });
}

// --- 9. The one who conducts ------------------------------------------------------------------------------------------------------------------------

/** He has his back to nobody and his eyes shut, and is always the last to see. Without the stick he is one who tells: it was that long, and it got away. */
function conductor(his: His) {
  const [W, H, ox, k] = [92, 56, 44, 1.15];
  const old = (arms: Body["arms"], hd: XY = [-9.4, -24.4]): Body => ({ hip: [-13, -9.8], chest: [-11, -17.8], head: hd, legs: [[-5.4, -10.4, -4.6, 0], [-7.4, -9.4, -8.4, 0]], arms });
  const AT = [[3.6, 0.6], [10.4, 0.52], [17, 0.62]] as const;
  const kid = ([dx, s]: readonly [number, number], hx: number, hy: number, arms: Body["arms"]): Body => ({ s, hip: [dx, -3], chest: [dx - 0.4, -3 - 7.6 * s], head: [dx + hx, -3 - 14 * s + hy], legs: [[dx - 5 * s, -6, dx - 6 * s, 0], [dx - 3 * s, -5, dx - 3.4 * s, 0]], arms });
  return act(his, {
    name: "the one who conducts", W, H, ox, k, late: 0, beat: 15, bar: ["a", "b", "c", "b"], keys: ["late a", "late b", "last"], moves: true,
    goes: (age) => (age < 3 ? "start" : age < 9 ? "last" : "plain"),
    paint(p, key, X, Y) {
      const put = (all: Body[]) => sculpted(p, GRANITE, all, ox, H, k, (s) => (s([-17, -2.6], [-10, -2.6], 2.6), s([-17, -5.6], [-10, -5.6], 2.2, 2.2, 2)));
      const wide: readonly Limb[] = [[-22, -25, 1], [0.4, -25, -1]];
      if (key === "plain" || key === "moved") {
        const m = key === "moved" ? 1 : 0;
        return put([old(m ? [[-21.4, -22, 1], [-0.6, -22, -1]] : wide), kid(AT[0], -0.8, 0, [null, [-0.6, -4.4, 1]]), kid(AT[1], m ? 1.8 : -0.6, m ? 0.6 : 0, [null, [6.4, -4, 1]]), kid(AT[2], m ? -1.8 : -0.8, m ? 0.6 : 0, [null, [12.4, -4.4, 1]])]);
      }
      const [up, still, last] = [key === "start", key === "stone", key === "last"];
      const n = key === "a" || key === "late a" ? 0 : key === "b" || key === "late b" ? 1 : 2;
      // (He goes on when the small ones have long been stone.)
      const kidsStill = still || up || last || key.startsWith("late");
      const his2: readonly Limb[] = still || last ? wide : up ? [[-20, -31, 1], [-3, -32, -1]] : ([wide, [[-19, -17, 1], [-1, -16, -1]], [[-20, -30, 1], [-2.6, -30.6, -1]]] as const)[n];
      const hd: XY = up ? [-9.8, -25.4] : n === 1 && !still && !last ? [-8.8, -23.4] : [-9.8, -24.8];
      put([old(his2, hd), ...AT.map((q, i) => kid(q, -0.4, kidsStill ? 0 : [0.7, 0, -0.5][(n + i) % 3], [null, kidsStill ? [q[0] - 1, -3, 1] : [q[0] - 3.4, -3 - 8.6 * q[1], 1]]))]);
      if (last) return;
      hair(his, p, X(hd[0]), Y(hd[1]), { up: up ? 16 : 11, side: 10.4, down: 9, big: 0.52, face: 1, lean: n === 2 ? -3 : n === 1 ? 2 : 0 });
      const r = his2[1]!;
      lay(his, p, tool(his, "baton"), X(r[0]), Y(r[1]), 0, 8, still ? 24 : [30, 80, 8][n]);
      AT.forEach(([dx, s], i) => {
        const [hx, hy] = [dx - 0.4, -3 - 14 * s + (kidsStill ? 0 : [0.7, 0, -0.5][(n + i) % 3])];
        hair(his, p, X(hx), Y(hy), { up: up ? 11 : 7, side: 6.8, down: 5.6, big: 0.38, face: -1 });
        if (kidsStill) lay(his, p, tool(his, "recorder"), X(dx - 1), Y(-3), 0, 0, 80);
        else lay(his, p, tool(his, "recorder"), X(hx) - 3, Y(hy) + 3, 0, 0, 40);
      });
    },
    below: (x, foot) => table(his, x, foot, 42, 34),
    over(x, foot, age) {
      if (age < 0) return;
      const off = his.under(foot + 34);
      flies(his, "wig", [x - 12, foot - 34], [-1.1, -3.4], -6, age - 3, 60, 0.12);
      flies(his, "baton", [x, foot - 34], [1.6, -3.6], 17, age - 3, 60, 0.12);
      AT.forEach(([dx, s], i) => {
        flies(his, "wig", [x + dx * k, foot - 6 - 16 * s], [1.6 + i * 0.4, -3.3], 7, age - 3 - i, 56, 0.12);
        flies(his, "recorder", [x + dx * k, foot - 6], [0.4 + i * 0.3, -1.6], 14, age - 8 - i * 3, 56, 0.12);
      });
      off();
    },
    ahead: [0, 60, 120, 180, 240, 300].map((d) => () => loose(his, "his baton, off", d, () => tool(his, "baton")))
  });
}

// --- 10. The Wheel of Life is a record -----------------------------------------------------------------------------------------------------------------

/** Seven who hold on to one another go round on a record, each with his hair. As he comes it slows and stands; and at the rune the record goes down behind it, and they still hold on. */
const TURN = 0.0165;
const spin = { a: 0, v: TURN, t: -1 };
const SEVENTH = (Math.PI * 2) / 7;
function record(his: His, at0: Places) {
  const B = at0.wheelBox;
  const D = 90;
  const ringAt = (n: number) => his.once(`the wheel ${n}`, () => his.turn(at0.wheelPix(), (n * 360) / 7 / 12, B / 2 - 0.5, B / 2 - 0.5, B + 6, B + 6, B / 2 + 2.5, B / 2 + 2.5), null);
  const disc = () => his.once("his record", () => {
    const p = his.pix(D, D);
    const c = D / 2 - 0.5;
    for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) {
      const r = Math.hypot(x - c, y - c);
      if (r > 44) continue;
      const a = Math.atan2(y - c, x - c);
      // The light lies on it in two wedges, and stays where it is.
      const shine = Math.abs(Math.sin(a - 2.3)) < 0.16 ? 2 : Math.abs(Math.sin(a - 2.3)) < 0.3 ? 1 : 0;
      p.c[y * D + x] = r > 43 ? "#0f0c16" : r < 17 && r > 14.6 ? E.magenta : r <= 14.6 ? "#2a2036" : Math.round(r) % 4 === 0 ? ["#120e1a", "#1d1729", "#2a2239"][shine] : ["#1a1524", "#282037", "#3a304c"][shine];
    }
    return p;
  }, null);
  const small = (lean: number) => his.once(`his hair on the wheel ${lean}`, () => { const p = his.pix(26, 26); hair(his, p, 13, 14, { up: 8, side: 8, down: 7, big: 0.44, lean }); return p; }, null);
  return {
    ahead: [disc, () => small(0), ...Array.from({ length: 12 }, (_, n) => () => ringAt(n))],
    draw(x: number, y0: number, age: number, t: number) {
      const still = view.reduced || age >= his.PLAIN;
      if (t < spin.t || t - spin.t > 30) (spin.a = 0), (spin.v = 0), (spin.t = t - 1);
      const by = still ? 0 : t - spin.t;
      spin.t = t;
      if (age < 0) {
        const m = mood("the record", x, t, 78, 0);
        const want = m.mode === "play" ? TURN : 0;
        spin.v += Math.max(-0.0005, Math.min(0.0004, want - spin.v)) * by;
        spin.a = (spin.a + spin.v * by) % (Math.PI * 2);
      } else {
        // On to where it always stood, a seventh of a turn at the most.
        const left = (SEVENTH - (spin.a % SEVENTH)) % SEVENTH;
        spin.a += Math.min(left, 0.012 * by);
      }
      const n = still && age >= 0 ? 0 : Math.round((spin.a % SEVENTH) / (SEVENTH / 12)) % 12;
      const a0 = still && age >= 0 ? 0 : Math.round(spin.a / (SEVENTH / 12)) * (SEVENTH / 12);
      const q = age < 0 ? 0 : age;
      if (q < 44) his.stamp(disc(), Math.round(x - D / 2), Math.round(y0 - D / 2 + (q < 6 ? 0 : (q - 6) ** 2 * 0.09)));
      his.stamp(ringAt(n), Math.round(x - B / 2) - 3, Math.round(y0 - B / 2) - 3);
      for (let i = 0; i < 7; i++) {
        const a = a0 + i * SEVENTH - Math.PI / 2 + 0.15 + SEVENTH * 0.78;
        const [X, Y] = [x - 0.5 + Math.cos(a) * 32, y0 - 0.5 + Math.sin(a) * 32];
        if (age < 0) his.stamp(small(0), Math.round(X) - 13, Math.round(Y) - 14);
        else flies(his, "wig", [X, Y], [Math.cos(a) * 1.1, Math.sin(a) * 0.9 - 1.5], 7 * (i % 2 ? 1 : -1), age - 2 - i * 3, 56, 0.1);
      }
    }
  };
}

// --- The park, flag by flag --------------------------------------------------------------------------------------------------------------------------

/** What the level says of its own. */
export interface Places {
  /** The ground's and the bridge's top. */
  floor: number;
  /** Whether the Angry Boy has just come down on his post, or stamps on it. */
  stamps: (t: number) => boolean;
  /** The first giant's left; and a giant drawn there, where its head is. */
  giants: number;
  giant: (x: number, pose: number, face: 1 | -1) => { x: number; y: number };
  /** The wheel's box and its own picture. */
  wheelBox: number;
  wheelPix: () => Pix;
  wheel: XY;
}

/** Which of the plateau's twelve groups are his audience. (All of them were a hedge of his pink as high as those who throw from their pedestals.) */
export const HIS_GROUPS: ReadonlySet<number> = new Set([1, 3, 4, 7, 10]);

/** Vigelandsparken, flag by flag. */
export function hisVigeland(his: His, at0: Places): Worn[] {
  const { floor } = at0;
  const rail = floor - 20;
  const on = { at: 1 as const };
  const way = { ...on, way: true };
  const plateau = floor - 138;
  const surf = crowdSurf(his, at0);
  return [
    { name: "one with a triangle", flag: 0, ...way, x: 262, y: floor - 16, half: 30, ends: 20, ...triangle(his, null, 16) },
    { name: "a tall one with an accordion", flag: 0, ...on, x: 592, y: floor - 44, half: 60, ends: 60, ...accordion(his) },
    ...[640, 676, 712, 748, 784, 820, 856].map((x, i): Worn => ({ name: `a fiddle ${i + 1}`, flag: 1, ...on, way: i < 6, x: x + 4, y: rail, half: 26, ends: 20, ...fiddler(his, i, i % 4 === 2 ? 24 : (i * 5) % 7) })),
    // Past the drums: the ring comes to them as he leaps the gap, and he has them before him all the way.
    { name: "four with strings", flag: 1, ...way, x: 1105, y: floor - 33, half: 130, ends: 76, ...quartet(his) },
    { name: "drums", flag: 2, ...way, x: 1016, y: floor - 14, half: 46, ends: 60, ...drums(his, at0) },
    ...[1180, 1216, 1252, 1288].map((x, i): Worn => ({ name: `a guitar ${i + 1}`, flag: 2, ...way, x: x + 4, y: rail, half: 26, ends: 20, ...rocker(his, i + 1, i % 4 === 1 ? 24 : (i * 5) % 7) })),
    { name: "two back to back", flag: 2, ...on, x: 1368, y: floor - 42, half: 120, ends: 80, ...twoOfThem(his) },
    { name: "a bowl full of him", flag: 3, ...way, x: 1452, y: floor - 80, half: 200, ends: 70, ...surf },
    { name: "a tree with recorders", flag: 3, ...on, x: 1836, y: floor - 14, half: 150, ends: 80, ...tree(his) },
    { name: "the triangle again", flag: 4, ...way, x: 2062, y: floor - 26, half: 30, ends: 20, ...triangle(his, PEOPLE[2], 26) },
    { name: "bars on the pergola", flag: 4, ...way, x: 2172, y: floor - 78, half: 40, ends: 20, ...bars(his) },
    { name: "a harp", flag: 4, ...on, x: 2262, y: floor - 38, half: 80, ends: 76, ...harp(his) },
    { name: "the triangle once more", flag: 5, ...way, x: 2412, y: floor - 38, half: 30, ends: 20, ...triangle(his, PEOPLE[1], 12) },
    { name: "three horns", flag: 5, ...on, x: 2592, y: floor - 34, half: 140, ends: 84, ...horns(his) },
    { name: "cymbals", flag: 6, ...way, x: 2656, y: floor - 34, half: 30, ends: 20, ...clash(his) },
    { name: "a tower of loudspeakers", flag: 6, ...on, x: 2808, y: floor - 40, half: 100, ends: 80, ...speakers(his, at0) },
    ...([[1, 7, 22], [3, 7, 0], [4, 7, 6], [7, 8, 30], [10, 8, 0]] as const).map(([k, flag, late], i): Worn => ({ name: `the audience ${i + 1}`, flag, ...on, way: i !== 1, x: 2939 + k * 40, y: plateau, half: 60, ends: 130, ...audience(his, i + 3, late) })),
    // (Its table on the step, 3456 to 3504, and eight px clear of the edge of the step above: at night granite behind that edge took it away.)
    { name: "one who conducts", flag: 8, ...on, x: 3485, y: floor - 98, half: 110, ends: 90, ...conductor(his) },
    { name: "the last triangle", flag: 8, ...way, x: 3617, y: floor - 34, half: 30, ends: 20, ...triangle(his, PEOPLE[0], 34) },
    { name: "a record", flag: 9, ...on, x: at0.wheel[0], y: at0.wheel[1], half: 60, ends: 90, ...record(his, at0) }
  ];
}
