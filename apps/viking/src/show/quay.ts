import { TILE } from "@larshansen/pixelkit/config";
import { R, ctx, layerX, target, view, wdisc } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import type { Stage } from "@larshansen/pixelkit/stage";
import { PIGEON } from "../alive/foes";
import { frame, stamp, type Frame } from "../alive/frames";
import { BILL } from "../alive/invasion";
import { AT, NEAR, PERCHED, STILL_AT, TOWER, ringAt, turnedRound, type Show } from "../alive/quay";
import { ring } from "../alive/ring";
import { RISE } from "../alive/midground";
import type { Play } from "../game/play";
import { FOOT, MID, POSES, SIZE, draw, leftBehind } from "./loki";

// The show at Langkaia (order 128, ADR 0106), five seconds, once: Loki comes up behind the MUNCH tower across the water with his back to us as
// his billboard's tubes come on, sways, spins round and strikes his pose. His one chord rings and the Barcode's towers jump to it as a level
// meter does; from his finger the glamour runs out along the quay as a ring, and what it passes changes: the quay's edges light, the Opera's
// poster is his, the pigeons on the billboard are neon and in shades, nod to it, and are off down the quay, where the first of them is met. He
// sees the viking, is beside himself, blows him a kiss, and goes in a puff of glitter. His hair is left hanging there. A hand comes up for it.
//
// All of it is worked out from the show's age (`alive/quay.ts`), so a stepped page shows any step of it. The colours are the glamour's own
// (ADR 0050): pinks and lime.

const E = ENEMY;
const WATER = 16 * TILE;

// --- Loki ---------------------------------------------------------------------------------------------------------------------------

const made = new Map<string, Frame>();
const once = (name: string, make: () => Frame) => made.get(name) ?? (made.set(name, make()), made.get(name)!);
/** A pose, facing the viking's side of him. */
const pose = (name: keyof typeof POSES, facing: number) => once(`${name} ${facing}`, () => (facing > 0 ? draw(POSES[name], `Loki afar, ${name}`) : turnedRound(draw(POSES[name], `Loki afar, ${name}, turned`), SIZE.w)));

/** All his pictures, in the order they are needed: one is made a frame from when this file is here, so that none is made as he strikes it. */
const AHEAD: (() => unknown)[] = [
  ...(["back1", "back2", "spin1"] as const).map((n) => () => pose(n, 1)),
  ...(["spin1", "spin2"] as const).map((n) => () => pose(n, -1)),
  ...(["pose1", "pose2"] as const).map((n) => () => pose(n, 1)),
  ...(["sees", "joy", "kiss1", "kiss2"] as const).flatMap((n) => [() => pose(n, -1), () => pose(n, 1)]),
  ...[0, 1, 2].map((n) => () => wig(n))
];
let next = 0;

/** Which picture of him at this age, how far he is off the tower's top, and which way he faces. */
export function him(a: number, side: number): { f: Frame; dy: number } | null {
  if (a < 3 || a >= AT.puff + 4) return null;
  const sway = (k: number) => pose(k % 2 ? "back2" : "back1", 1);
  if (a < AT.up) {
    // Up as on a stage's lift, a little too far and back.
    const p = (a - 3) / (AT.up - 3) - 1;
    return { f: sway(0), dy: Math.round(-(2.4 * p * p * p + 1.4 * p * p) * 46) };
  }
  if (a < AT.spin) return { f: sway(Math.floor((a - AT.up) / 8) + 1), dy: 0 };
  if (a < AT.pose) return { f: pose(a < AT.spin + 4 ? "spin1" : a < AT.spin + 7 ? "spin2" : "spin1", a < AT.spin + 4 ? 1 : -1), dy: a < AT.spin + 7 ? -2 : -1 };
  if (a < AT.sees) return { f: pose(a < AT.pose + 7 || (a - AT.pose) % 30 < 6 ? "pose1" : "pose2", 1), dy: 0 };
  if (a < AT.joy) return { f: pose("sees", side), dy: 0 };
  if (a < AT.kiss) {
    // Two little hops.
    const k = (a - AT.joy) % 12;
    return { f: pose("joy", side), dy: -[0, 2, 4, 5, 5, 4, 2, 0, 0, 0, 0, 0][k] };
  }
  return { f: pose(a < AT.blown ? "kiss1" : "kiss2", side), dy: 0 };
}

/** Room for him and his hair under the page's bar, art pixels. */
const ROOM = SIZE.h + 2;
/** The page's bar over the top of the picture, art pixels. */
function barRows() {
  const bar = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
  const from = document.getElementById("stage")?.getBoundingClientRect().top ?? 0;
  return Math.max(0, Math.ceil(((bar - from) * view.dpr) / view.k));
}

/**
 * Where he stands, in the world as the street's canvas has it: the tower's top, in its layer's own place across and up. On a phone on its
 * side the view leaves the tower's top behind as the viking runs down the roof: he comes down with it (`low`) in the window cleaner's cradle.
 */
function towerTop() {
  const s = view.reduced ? 0 : Math.round((1 - NEAR) * RISE.now);
  const top = TOWER.top - s;
  const low = Math.max(0, Math.min(70, view.camY + barRows() + ROOM - top));
  return { x: layerX(TOWER.x, NEAR) + TOWER.dx + view.camX, y: top + low, s, low };
}

/** The cradle: two ropes from the roof's edge, and a box he stands on. It is let down out of the way when he has gone. */
function cradle(a: number, top: { x: number; y: number; low: number }) {
  if (!top.low || a < AT.up) return;
  const gone = Math.max(0, a - AT.snatch - 16);
  const y = top.y + Math.round(gone * 0.5 + gone * gone * 0.06);
  for (const x of [top.x - 12, top.x + 11]) R(x, top.y - top.low, 1, y - top.y + top.low, STEEL.d);
  const h = Math.min(11, top.low + 2);
  R(top.x - 13, y, 26, h, STEEL.d);
  R(top.x - 12, y + 1, 24, Math.max(0, h - 2), STEEL.m);
  if (h > 6) R(top.x - 12, y + 4, 24, 2, E.hotPink);
}
const STEEL = { m: "#8b8f9c", d: "#3a3c48" };

/** Everything but the tower itself: what is behind it does not show. */
function behindTower(x: number, y: number, low: number) {
  const g = ctx();
  g.save();
  g.beginPath();
  g.rect(0, 0, view.w, view.h);
  if (low) g.rect(x - 13 - view.camX, y - view.camY, 26, 200);
  else g.rect(x - TOWER.half - view.camX, y - view.camY, TOWER.half * 2, 20);
  if (!low) g.rect(x - TOWER.half - 3 - view.camX, y + 18 - view.camY, TOWER.half * 2, 200);
  g.clip("evenodd");
}

function loki(a: number, side: number) {
  const top = towerTop();
  const X = top.x - MID;
  const Y = top.y - FOOT;
  const h = him(a, side);
  if (h) {
    const low = h.dy > 0;
    if (low) behindTower(top.x, top.y, top.low);
    stamp(h.f, X, Y + h.dy);
    if (low) ctx().restore();
  }
  if (a >= AT.pose && a < AT.pose + 14) star(X + 39, Y + 5, a - AT.pose, 9);
  if (a >= AT.sees + 5 && a < AT.sees + 14) star(X + (side > 0 ? 32 : 16), Y + 18, a - AT.sees - 5, 6);
  hair(a, X, Y, top);
  if (a >= AT.puff) puff(a - AT.puff, top.x, top.y - 20);
}

const wig = (n: number) => once(`wig ${n}`, () => leftBehind({ up: 14, side: 14 - n, down: 11 + n, lean: (n - 1) * 2 }, "Loki's hair, left behind"));
/** What is left of him: his hair, hanging where his head was; and the hand that comes up behind the tower for it. */
function hair(a: number, X: number, Y: number, top: { x: number; y: number; low: number }) {
  if (a < AT.puff + 4 || a >= AT.snatch + 14) return;
  const k = a - AT.puff;
  const pull = a - AT.snatch - 4;
  const dy = pull > 0 ? pull * pull * 0.7 : Math.min(3, Math.max(0, k - 14) * 0.25);
  behindTower(top.x, top.y, top.low);
  // His arm, up from behind the tower to the hair's foot, feeling for it a little to one side first.
  const reach = a - (AT.snatch - 12);
  if (reach > 0) {
    const up = pull > 0 ? 22 - pull * pull * 0.7 : Math.min(22, reach * 2.6);
    const feel = pull > -4 ? 0 : reach > 6 ? 3 : 5;
    const ax = top.x + 1 + feel;
    for (let i = 0; i < up + 6; i++) R(ax - 1, top.y + 6 - i, 5, 1, E.line);
    for (let i = 0; i < up + 6; i++) {
      // Leopard, as large as three pixels of it can be.
      R(ax, top.y + 6 - i, 3, 1, i % 5 === 4 ? E.orange : E.amber);
      if (i % 3 === 1) R(ax + (i % 2 ? 0 : 1), top.y + 6 - i, i % 4 ? 1 : 2, 1, E.line);
    }
    // The hand is the one from the hill (order 150, `page/hand.ts`): a white glove, its cuff standing out from the leopard's sleeve, the fingers bent
    // to take hold and the thumb out to one side.
    const y = top.y - up;
    const shut = pull > -4;
    R(ax - 2, y - 1, 7, 4, E.line);
    R(ax - 1, y, 5, 2, CLOTH);
    R(ax - 1, y + 1, 5, 1, GLOVE);
    R(ax - 2, y - 6, shut ? 6 : 7, 6, E.line);
    R(ax - 3, y - 4, 2, 4, E.line);
    R(ax - 1, y - 4, shut ? 4 : 5, 4, CLOTH);
    R(ax - 2, y - 3, 1, 2, CLOTH);
    if (shut) R(ax, y - 5, 3, 1, CLOTH);
    else for (let i = 0; i < 3; i++) (R(ax - 2 + i * 2, y - 8, 3, 3, E.line), R(ax - 1 + i * 2, y - 7 + (i === 1 ? 0 : 1), 1, 3, CLOTH));
    R(ax + (shut ? 2 : 3), y - 3, 1, 3, GLOVE);
  }
  const sway = pull > -4 ? 0 : [0, 1, 1, 0, 0, -1, -1, 0][Math.floor(k / 5) % 8];
  stamp(wig(pull > 0 ? 2 : Math.floor(k / 10) % 2), X + sway, Y + Math.round(dy));
  ctx().restore();
}

/** The glove, and the glove in its own shade: the hill's cloth. */
const CLOTH = "#faf5ee";
const GLOVE = "#c4bccb";

/** A star of four points, swelling and going. */
function star(x: number, y: number, k: number, most: number) {
  const r = Math.round(most * Math.sin((Math.min(1, k / (most + 4)) * Math.PI)));
  if (r <= 0) return;
  R(x - r, y, r * 2 + 1, 1, E.white);
  R(x, y - r, 1, r * 2 + 1, E.white);
  const h = Math.floor(r / 3);
  if (h) R(x - h, y - h, h * 2 + 1, h * 2 + 1, E.white);
}

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/** The puff: a cloud that swells and is gone, and his glitter, which hangs. */
function puff(k: number, x: number, y: number) {
  if (k < 20)
    for (let i = 0; i < 18; i++) {
      const w = i * 2.4;
      const out = Math.min(1, k / 6) * (3 + i * 0.75);
      const r = Math.round((k < 6 ? 2 + k : 8 - (k - 6) * 0.6) * (0.55 + 0.45 * rnd(i, 2)));
      if (r > 0) wdisc(Math.round(x + Math.cos(w) * out), Math.round(y + Math.sin(w) * out * 1.2), r, PUFF[i % 4]);
    }
  for (let i = 0; i < 64; i++) {
    const last = 46 + rnd(i, 3) * 54;
    if (k >= last) continue;
    const w = rnd(i, 4) * Math.PI * 2;
    const v = 8 + rnd(i, 5) * 32;
    const e = 1 - Math.exp(-k / 9);
    const px = x + Math.cos(w) * v * e + Math.sin(k / 11 + i) * 1.5;
    const py = y + Math.sin(w) * v * 0.9 * e + 0.0035 * k * k + k * 0.05;
    // Each glints in its own time, and there are fewer and fewer.
    const glint = (k + i * 5) % 14 < 4;
    const big = i % 3 === 0 && k < last * 0.6;
    const c = glint ? PUFF[4] : PUFF[(i + 1) % 4];
    R(Math.round(px), Math.round(py), big ? 2 : 1, big ? 2 : 1, c);
    if (glint && big) R(Math.round(px) - 1, Math.round(py), 4, 1, c), R(Math.round(px), Math.round(py) - 1, 1, 4, c);
  }
}

// --- The Barcode, jumping to his chord ------------------------------------------------------------------------------------------------

/** Its towers as the kit has them (`barcode` in the kit's `landmarks.ts`): each one's left from the row's, width and height. */
export const TOWERS = [[0, 9, 62], [11, 7, 78], [20, 10, 70], [32, 6, 86], [40, 9, 74], [51, 8, 66], [61, 10, 82], [73, 7, 72], [82, 9, 64], [93, 8, 76]] as const;
const SWING = [0.55, 0.85, 0.7, 1, 0.62, 0.8, 0.95, 0.5, 0.75, 0.6];
/** How high a tower's lights are at this age, of its height: up with the chord, once, and slowly down as it dies away (ADR 0098: no flicker). */
export function meter(a: number, i: number): number {
  const k = a - AT.pose - (i % 3);
  if (k < 0) return 0;
  const high = SWING[i] * Math.min(1, (k + 1) / 5) * Math.exp(-Math.max(0, k - 5) / 26);
  return high < 0.04 ? 0 : high;
}
function bars(a: number, s: number) {
  const x0 = layerX(360, NEAR) + view.camX;
  if (x0 > view.camX + view.w || a < AT.pose) return;
  TOWERS.forEach(([dx, w, h], i) => {
    const rows = Math.round((meter(a, i) * (h - 8)) / 4);
    for (let r = 0; r < rows; r++) R(x0 + dx + 1, WATER - 2 - s - 5 - r * 4, w - 2, 3, r > 11 ? E.hotPink : r > 5 ? E.plumLight : E.lime);
  });
}

/** The ring's colours, and the puff's and its glitter's (held by `quay.test.ts` against the warning red, the "now", the ledges and the doors). */
export const RING = [E.hotPink, E.plumLight, E.lime, E.white] as const;
export const PUFF = [E.plumLight, E.hotPink, E.lime, E.hotPink, E.white] as const;

// --- The ring, and what it passes -------------------------------------------------------------------------------------------------------

/** How long ago the ring passed (x, y): under nought, not yet. */
export function passed(x: number, y: number, a: number): number {
  const d = Math.max(0, Math.hypot(x - ring.x, y - ring.y) - 16);
  return a - AT.ring - (Math.sqrt(2.6 * 2.6 + 0.28 * d) - 2.6) / 0.14;
}

function band(a: number) {
  const r = ringAt(a - AT.ring);
  if (r <= 0 || r > 900) return;
  const g = ctx();
  g.save();
  const x = ring.x - view.camX;
  const y = ring.y - view.camY;
  // One soft edge: brightest where it runs, going to nothing behind it, a breath of lime in it.
  for (const [w, off, alpha, c] of [[34, -17, 0.05, RING[0]], [24, -11, 0.07, RING[0]], [15, -6, 0.1, RING[0]], [8, -3, 0.16, RING[1]], [3, -1, 0.22, RING[3]], [5, -11, 0.12, RING[2]]] as const) {
    if (r + off <= 0) continue;
    g.globalAlpha = alpha;
    g.strokeStyle = c;
    g.lineWidth = w;
    g.beginPath();
    g.arc(x, y, r + off, 0, Math.PI * 2);
    g.stroke();
  }
  g.restore();
  // Glitter riding on it.
  const n = Math.min(90, Math.round(r * 0.5));
  for (let i = 0; i < n; i++) {
    const w = rnd(i, 7) * Math.PI * 2;
    const out = r - rnd(i, 8) * 16;
    R(Math.round(ring.x + Math.cos(w) * out), Math.round(ring.y + Math.sin(w) * out), 1 + (i % 3 === 0 ? 1 : 0), 1 + (i % 3 === 0 ? 1 : 0), RING[1 + (i % 3)]);
  }
}

/** The quay's own edges, as lines (x, y, x, y): the stage tower, the roof down to the quay, the two sheds with their windows. */
const shedEdges = (x: number): [number, number, number, number][] => [
  [x - 2, 14 * TILE, x + 6 * TILE + 1, 14 * TILE],
  [x - 1, 14 * TILE + 1, x - 1, WATER - 1],
  [x + 6 * TILE, 14 * TILE + 1, x + 6 * TILE, WATER - 1],
  [x + 9, 14 * TILE + 9, x + 18, 14 * TILE + 9],
  [x + 9, 14 * TILE + 16, x + 18, 14 * TILE + 16],
  [x + 9, 14 * TILE + 9, x + 9, 14 * TILE + 16],
  [x + 18, 14 * TILE + 9, x + 18, 14 * TILE + 16]
];
const EDGES: [number, number, number, number][] = [
  [0, 5 * TILE, 5 * TILE + 8, 5 * TILE],
  [5 * TILE + 8, 5 * TILE, 5 * TILE + 8, 9 * TILE - 1],
  [5 * TILE + 8, 9 * TILE - 1, 7 * TILE, 9 * TILE - 1],
  [7 * TILE, 9 * TILE - 1, 21 * TILE, WATER - 1],
  [21 * TILE, WATER - 1, 24 * TILE, WATER - 1],
  ...shedEdges(24 * TILE),
  ...shedEdges(33 * TILE)
];
/** How long an edge holds its light, in steps. */
const HOLDS = 46;
function edges(a: number) {
  const g = ctx();
  const was = g.globalAlpha;
  for (const [x0, y0, x1, y1] of EDGES) {
    if (Math.max(x0, x1) < view.camX || Math.min(x0, x1) > view.camX + view.w) continue;
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    const flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
    for (let i = 0; i < n; i += 4) {
      const x = x0 + ((x1 - x0) * i) / n;
      const y = y0 + ((y1 - y0) * i) / n;
      const k = passed(x, y, a);
      if (k < 0 || k > HOLDS) continue;
      g.globalAlpha = was * (k < 6 ? 1 : 1 - (k - 6) / (HOLDS - 6));
      for (let j = i; j < Math.min(n, i + 4); j += y0 === y1 || x0 === x1 ? 4 : 1) {
        const X = Math.round(x0 + ((x1 - x0) * j) / n);
        const Y = Math.round(y0 + ((y1 - y0) * j) / n);
        R(X, Y, flat ? (y0 === y1 ? Math.min(4, n - j) : 1) : 2, flat ? 2 : Math.min(4, n - j), k < 4 ? E.white : E.hotPink);
      }
    }
  }
  g.globalAlpha = was;
}

/** A small pop where something has just changed: a star, and specks flying off. */
function pop(x: number, y: number, k: number, size: number) {
  if (k < 0 || k > 16) return;
  star(x, y, k, size);
  for (let i = 0; i < 8; i++) {
    const w = (i / 8) * Math.PI * 2 + 0.3;
    const d = size * 0.6 + k * 0.9;
    R(Math.round(x + Math.cos(w) * d), Math.round(y + Math.sin(w) * d), k < 8 ? 2 : 1, k < 8 ? 2 : 1, i % 2 ? E.lime : E.hotPink);
  }
}

// --- The pigeons ----------------------------------------------------------------------------------------------------------------------

const BIRD: Record<string, string> = { M: E.plumLight, m: E.plum, d: E.plumDark, O: E.orangeLight, o: E.orange, g: E.poison, l: E.line, e: E.eye, N: E.hotPink, n: E.lime };
/** On the wing, its shades on: up, and down. */
const WINGS = [
  frame("a neon pigeon, its wings up", BIRD, [["...mM..........", "...mMM.........", "...ddMM...NN...", "....dMMM.MMMM..", ".mmmMMMMmnllem.", "mmmmmMMMmmmmmoo", "..ddmmmmmmmgo..", ".....ddddd....."]]),
  frame("a neon pigeon, its wings down", BIRD, [["..........NN...", ".........MMMM..", ".mmmMMMMmnllem.", "mmmmmMMMmmmmmoo", "..ddmMMmmmmgo..", ".....dMMdd.....", ".....dMM.......", "......mM......."]])
];
const white = (f: Frame): Frame => ({ ...f, ink: f.ink.map(() => E.white) });
function pigeons(a: number) {
  PERCHED.forEach((q, i) => {
    const k = passed(q.x + 6, 166, a);
    if (k < 0) return;
    const turned = (n: number) => once(`pigeon ${n} ${q.facing}`, () => (q.facing > 0 ? PIGEON.idle[n] : turnedRound(PIGEON.idle[n], PIGEON.w)));
    const y = BILL.y - PIGEON.h;
    const off = k - 44 - i * 9;
    if (off < 0) {
      // Startled into white, then itself no longer: neon, in shades, and nodding to the music.
      const nod = k > 12 && Math.floor((k - 12) / 8) % 2 === 1 ? 1 : 0;
      stamp(k < 3 ? once(`white ${q.facing}`, () => white(turned(0))) : turned(nod), q.x, y - (k < 10 ? Math.round(Math.sin((k / 10) * Math.PI) * 6) : 0));
      pop(q.x + 6, y + 3, k, 7);
      return;
    }
    // Off down the quay, where the first of them is met.
    if (off < 150) stamp(WINGS[Math.floor(off / 5) % 2], Math.round(q.x + off * 1.3 + off * off * 0.02), Math.round(y - 4 - off * 0.55 - Math.sin(off / 9) * 2));
  });
}

// --- The kiss -------------------------------------------------------------------------------------------------------------------------

const HEART = frame("a kiss", { H: E.hotPink, h: E.magenta, w: E.white, k: E.line }, [[".kk...kk.", "kHHk.kHHk", "kHwHkHHHk", "kHHHHHHhk", "kHHHHHHhk", ".kHHHHhk.", "..kHHhk..", "...khk...", "....k...."]]);
const SMALL = frame("a small heart", { H: E.hotPink, h: E.magenta }, [["H.H", "HHh", ".h."]]);
/** The step the kiss bursts, short of him. */
const LANDS = AT.blown + 38;
function kiss(a: number, p: Play, side: number) {
  if (a < AT.blown || a > LANDS + 20) return;
  const top = towerTop();
  const from = { x: top.x + side * 15, y: top.y - 26 };
  const to = { x: p.body.x + 6, y: p.body.y - 6 };
  const k = Math.min(1, (a - AT.blown) / (LANDS - AT.blown));
  const far = 0.7 * (1 - (1 - k) * (1 - k) * 0.6 - 0.4 * (1 - k));
  const x = from.x + (to.x - from.x) * far;
  const y = from.y + (to.y - from.y) * far - Math.sin(k * Math.PI) * 14 + Math.sin(a / 4) * 1.5;
  if (a < LANDS) return stamp(HEART, Math.round(x) - 4, Math.round(y) - 4);
  const o = a - LANDS;
  for (let i = 0; i < 6; i++) {
    const w = (i / 6) * Math.PI * 2 + 0.5;
    if (o < 12 + i) stamp(SMALL, Math.round(x + Math.cos(w) * (3 + o)) - 1, Math.round(y + Math.sin(w) * (3 + o) + o * o * 0.03) - 1);
  }
}

// --- With reduced motion ----------------------------------------------------------------------------------------------------------------

/** He stands on his billboard as it comes on, still, his arm up, and goes as gently. */
function still(a: number) {
  const g = ctx();
  const was = g.globalAlpha;
  g.globalAlpha = was * Math.max(0, Math.min(1, a / STILL_AT.on, (STILL_AT.end - a) / (STILL_AT.end - STILL_AT.going)));
  stamp(pose("pose2", -1), BILL.x + 14 - MID, BILL.y - FOOT);
  g.globalAlpha = was;
}

export const show: Show = {
  ahead() {
    if (view.reduced) pose("pose2", -1);
    else AHEAD[next++]?.();
  },
  far(stage: Stage, a, side) {
    const was = ctx();
    target(stage.depth(NEAR));
    if (view.reduced) still(a);
    else {
      bars(a, towerTop().s);
      const top = towerTop();
      // The ring runs out from his finger, wherever the view has him (`alive/quay.ts` guesses, for a step nobody has drawn).
      Object.assign(ring, { x: top.x + 11, y: top.y - 36 });
      // The tower's own window comes on for him.
      if (a >= 3 && a < AT.puff + 8) R(top.x - 6, top.y - top.low + 4, 12, 3, E.hotPink);
      cradle(a, top);
      loki(a, side);
    }
    target(was);
  },
  over(a, p, side) {
    if (view.reduced) return;
    edges(a);
    pigeons(a);
    pop(18 * TILE + 8, WATER - 12, passed(18 * TILE + 8, WATER - 12, a), 11);
    band(a);
    kiss(a, p, side);
  }
};
