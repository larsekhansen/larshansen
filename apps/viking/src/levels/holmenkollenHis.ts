import { ENEMY as E, LAND, PLANTS } from "@larshansen/pixelkit/palette";
import { mix, view } from "@larshansen/pixelkit/paint";
import type { Frame } from "../alive/frames";
import type { LevelDef } from "./types";

// What Loki has done to Holmenkollen (order 131, ADR 0107), a piece at each of the seven flags: a snowman with his hair, his boots, his skis,
// his tights, a spruce with his hair and his boa along the trail, and on the jump itself a knitted hat, a scarf and shades. Holmenkollen's own are here, in its file's
// own chunk; the rest is his wardrobe's (`his`).

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];

/** What the level says of its own. */
export interface Places {
  /** The jump's tower: its left, and the flag on its roof, over whatever is there. */
  tower: { x: number; flag: (t: number) => void };
  /** The path's top at an x. */
  path: (x: number) => number;
}

/** The hat's fine stitches, less than a tenth in luminance from what they are knitted into, so they do not flash as it goes (ADR 0098). */
const STITCH = "#f564bb";
const RIBBED = "#b6f52a";

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 91.7 + k * 217.3) * 43758.5453;
  return v - Math.floor(v);
};
const SNOW = { lit: "#f7fafc", face: "#dfe8f1", shade: "#adbccb", dark: "#7f93b2", coal: "#2c3140", carrot: "#d98a3c", twig: "#5a4634" } as const;

// --- 1. The snowman --------------------------------------------------------------------------------------------------------------------------

/** A snowman by the trail with his hair and his shades. It whirls off him; he blinks, and lifts his own bucket to whoever it was. */
function snowman(his: His) {
  const { once, stamp, star, smooth, clamp, R, PLAIN } = his;
  const W = 60;
  const H = 66;
  const CX = 30;
  const HEAD = 27;
  const body = (up: number) =>
    once(`a snowman ${up}`, () => {
      const p = his.pix(W, H);
      for (const [cy, r] of [[53, 14], [39, 11], [HEAD, 9]] as const)
        for (let y = -r; y <= r; y++)
          for (let x = -r; x <= r; x++) {
            if (x * x + y * y > r * r + r * 0.6 || cy + y >= H) continue;
            const l = (-x * 0.8 - y) / r;
            his.put(p, CX + x, cy + y, l > 0.55 ? SNOW.lit : l > -0.35 ? SNOW.face : l > -0.95 ? SNOW.shade : SNOW.dark);
          }
      // Twigs: one on his side, one held out, and up when he greets.
      for (let i = 0; i < 13; i++) his.put(p, CX - 9 - i, 38 + i * 0.35, SNOW.twig), his.put(p, CX + 9 + i, 38 - i * (0.2 + up * 0.42), SNOW.twig);
      his.put(p, CX - 19, 40, SNOW.twig), his.put(p, CX - 20, 39, SNOW.twig);
      for (const y of [36, 41, 48]) his.fill(p, CX - 1, y, 2, 2, SNOW.coal);
      his.fill(p, CX - 5, HEAD - 3, 2, 2, SNOW.coal), his.fill(p, CX + 2, HEAD - 3, 2, 2, SNOW.coal);
      his.fill(p, CX - 1, HEAD, 6, 2, SNOW.carrot), his.put(p, CX + 5, HEAD, SNOW.carrot);
      for (const [x, y] of [[-4, 4], [-2, 5], [0, 5], [2, 4]]) his.put(p, CX + x, HEAD + y, SNOW.coal);
      return p;
    }, SNOW.dark);
  const hair = { up: 15, side: 15, down: 15, big: 1.2, locks: 17 };
  const on = (k: number) => once(`a snowman's hair ${k}`, () => his.hairOn(56, 56, 28, 24, 18, { ...hair, turn: k * 0.25, lean: k ? 2 : 0 }));
  const off = (deg: number) => once(`a snowman's hair, gone up ${deg}`, () => his.looseWig(56, hair, deg));
  const glasses = (deg: number) => once(`a snowman's shades ${deg}`, () => his.turn(his.shades(19, 7), deg, 9, 3, 28, 28, 14, 14));
  const bucket = (deg: number) =>
    once(`a snowman's bucket ${deg}`, () => {
      const p = his.pix(15, 12);
      for (let y = 0; y < 9; y++) for (let x = 3 - Math.floor(y / 4); x < 12 + Math.floor(y / 4); x++) his.put(p, x, y, x < 5 ? "#9fb6cc" : x < 10 ? "#6f8dab" : "#4b6785");
      his.fill(p, 0, 9, 15, 2, "#4b6785"), his.fill(p, 1, 9, 6, 1, "#9fb6cc");
      return deg ? his.turn(p, deg, 7, 10, 30, 30, 15, 15) : his.turn(p, 0, 7, 10, 30, 30, 15, 15);
    });
  const DEGS = [0, 45, 90, 135, 180, 225, 270, 315];
  return {
    ends: 160,
    ahead: [() => body(0), () => body(1), () => on(0), () => on(1), () => on(2), ...DEGS.map((d) => () => off(d)), ...[0, 30, 60, 90].map((d) => () => glasses(d)), () => bucket(0), () => bucket(24)],
    draw(x: number, y: number, age: number, t: number) {
      const calm = age >= PLAIN;
      const top = y - H;
      const X = Math.round(x);
      // He greets, once: the bucket up, and on again.
      const up = !calm && age > 92 && age < 126;
      const cold = age >= 0 && age < 16 ? Math.round(Math.sin(age * 0.9)) : 0;
      stamp(body(up ? 1 : 0), X - CX + cold, top);
      if (age < 16) {
        const k = age < 0 ? (view.reduced ? 0 : [0, 0, 1, 0, 0, 2][Math.floor(t / 11) % 6]) : Math.floor(age / 5) % 3;
        stamp(on(k), X - 28 + cold, top + HEAD - 30 - (age > 10 ? 2 : 0));
        stamp(glasses(0), X - 14 + cold, top + HEAD - 2 - 14);
        return;
      }
      if (!calm && age < 110) {
        // The hair goes round and up like a sycamore's seed; the shades slide down his nose, wait, and drop.
        const k = age - 16;
        stamp(off(DEGS[Math.floor(k / 5) % 8]), Math.round(X - 28 + k * 1.1 + Math.sin(k * 0.16) * 9), Math.round(top + HEAD - 34 - k * 1.25));
        const f = Math.max(0, k - 16);
        if (f < 30) stamp(glasses(f < 1 ? 0 : [30, 60, 90][Math.min(2, Math.floor(f / 5))]), X - 14 + Math.round(clamp(k / 12) * 3), Math.round(top + HEAD - 16 + clamp(k / 12) * 4 + f * f * 0.1));
      }
      // His own bucket comes down on his head where the hair was; at the greeting it is lifted.
      const b = calm ? 40 : age - 56;
      if (b >= 0) {
        const fall = (1 - smooth(b / 14)) * 34;
        const lift = up ? Math.sin(((age - 92) / 34) * Math.PI) : 0;
        stamp(bucket(lift > 0.3 ? 24 : 0), Math.round(X - 15 + lift * 13), Math.round(top + HEAD - 7 - 15 - fall - lift * 8));
        if (!calm && b > 13 && b < 24) star(X - 9, top + HEAD - 12, b - 13, 5, SNOW.lit);
      }
      // What shook off him.
      if (!calm && age < 60)
        for (let i = 0; i < 16; i++) {
          const k = age - 3 - rnd(i, 1) * 12;
          if (k > 0 && k < 30) R(Math.round(X + (rnd(i, 2) - 0.5) * 34 + (rnd(i, 3) - 0.5) * k * 0.9), Math.round(top + HEAD + rnd(i, 4) * 20 - k * 0.6 + k * k * 0.05), 1, 1, SNOW.lit);
        }
    }
  };
}

// --- 3. The skis -----------------------------------------------------------------------------------------------------------------------------

/** His skis in leopard, planted by the trail. They lean forward side by side, slide off, and take the jump over the gully by themselves, in a V. */
function skiPair(his: His) {
  const { once, stamp, smooth, R, PLAIN } = his;
  const ski = (deg: number, own: boolean) =>
    once(`${own ? "his" : "a birch"} ski ${deg}`, () => {
      // His are as long as a spruce is tall; the hut's own are for people.
      const LONG = own ? 74 : 38;
      const p = his.pix(9, LONG + 4);
      for (let y = 0; y < LONG; y++) {
        // Its tip bent, its waist narrower, the tail square.
        const bend = y < 9 ? Math.round((9 - y) ** 2 * 0.05) : 0;
        const w = y < 2 ? 2 : y < 5 ? 4 : 5;
        for (let i = 0; i < w; i++) {
          const x = 1 + bend + (y < 2 ? 1 : 0) + i;
          const lit = i === 0;
          his.put(p, x, y, own ? (y < 11 || y > LONG - 5 ? (lit ? E.plumLight : i === w - 1 ? E.magenta : E.hotPink) : (his.leopard(i + 1, y) ?? (lit ? E.white : i === w - 1 ? E.orange : E.amber))) : lit ? "#d8ccb2" : i === w - 1 ? "#8f8270" : "#b8a888");
        }
      }
      if (own) his.fill(p, 0, 41, 7, 3, E.line), his.fill(p, 1, 42, 5, 1, E.lime);
      else his.fill(p, 0, 20, 7, 2, "#5c6472");
      // (The hut's own are half as long, in a picture a quarter the size.)
      return own ? his.turn(p, deg, 3, LONG - 1, 190, 190, 95, 95) : his.turn(p, deg, 3, LONG - 1, 90, 90, 45, 45);
    }, own ? E.line : "#6d6250");
  const LIE = [0, 15, 30, 45, 60, 75, 90];
  const near = (d: number) => LIE.reduce((a, b) => (Math.abs(b - d) < Math.abs(a - d) ? b : a));
  return {
    ends: 120,
    ahead: [() => ski(0, false), () => ski(15, false), ...LIE.map((d) => () => ski(d, true)), () => ski(-15, true)],
    draw(x: number, y: number, age: number, t: number) {
      const X = Math.round(x);
      // The hut's own two, birch, lean where they always did.
      stamp(ski(15, false), X - 44 - 45, y - 45 + 1), stamp(ski(0, false), X - 35 - 45, y - 45 + 1);
      if (age >= 110 || age >= PLAIN) return;
      const put = (dx: number, dy: number, a: number, b: number) => {
        stamp(ski(near(a), true), Math.round(X + dx) - 95, Math.round(y + dy) - 95);
        stamp(ski(near(b), true), Math.round(X + dx + 8) - 95, Math.round(y + dy + 1) - 95);
      };
      if (age < 0) {
        stamp(ski(-15, true), X - 6 - 95, y - 95), stamp(ski(15, true), X - 14 - 95, y - 95 + 1);
        if (!view.reduced && t % 160 < 12) his.star(X - 20, y - 64, t % 160, 5);
        return;
      }
      if (age < 8) return put(-14, 0, age % 4 < 2 ? 0 : 15, age % 4 < 2 ? 0 : 15);
      const k = age - 8;
      if (k < 12) return put(-14, 0, (k / 12) ** 2 * 75, (k / 12) ** 2 * 60);
      // Off: along the snow, tips up, faster and faster; over the edge, their tips apart as the best of them do.
      const s = k - 12;
      const run = s * s * 0.09;
      const jump = Math.max(0, s - 16);
      const V = smooth(jump / 8);
      const rise = jump * 1.9 - jump * jump * 0.017;
      put(-14 + run, -rise, 75 - V * 15, 75);
      if (s < 20) for (let i = 0; i < 5; i++) R(Math.round(X - 14 + run - i * 5 - rnd(s, i) * 4), Math.round(y - rnd(i, s) * 7), 2, 1 + (i % 2), i % 2 ? SNOW.lit : SNOW.face);
      if (jump > 8) for (let i = 0; i < 4; i++) R(Math.round(X - 22 + run - i * 9), Math.round(y - rise + 4 + i * 2), 6, 1, SNOW.lit);
    }
  };
}

// --- 5. The spruce ---------------------------------------------------------------------------------------------------------------------------

/** A spruce behind the poster with his hair and his shades. It has put up with a good deal; it sneezes, and everything on it goes, the snow too. */
function spruceHead(his: His) {
  const { once, stamp, star, clamp, R, PLAIN } = his;
  const W = 60;
  const H = 84;
  const CX = 30;
  const GREEN = [mix(PLANTS.spruce, LAND.headland, 0.45), mix(PLANTS.spruce, LAND.headland, 0.25), PLANTS.spruce] as const;
  /** `snow`, as much of it as lies there, 0 to 3; `puff`, its boughs drawn in (1) or flung out (2). */
  const tree = (snow: number, puff: number) =>
    once(`a spruce of his ${snow} ${puff}`, () => {
      const p = his.pix(W, H);
      his.fill(p, CX - 2, H - 8, 5, 8, PLANTS.spruceTrunk);
      for (let y = 0; y < H - 6; y++) {
        const tier = y % 13;
        const half = (2 + y * 0.21 + tier * 0.75) * (puff === 1 ? 0.8 : puff === 2 ? 1.16 : 1);
        for (let x = -Math.ceil(half); x <= half; x++) {
          const jag = (x * 7 + y * 3) % 5 === 0 ? 1 : 0;
          if (Math.abs(x) > half - jag) continue;
          const white = tier < snow + ((x * 5 + y) % 3 === 0 ? 1 : 0) - 1 && y > 1;
          his.put(p, CX + x, y, white ? (x < half * 0.4 ? SNOW.lit : SNOW.shade) : GREEN[x < -half * 0.35 ? 0 : x < half * 0.35 ? 1 : 2]);
        }
      }
      return p;
    }, null);
  const hair = { up: 17, side: 19, down: 20, big: 1.4, locks: 19 };
  const on = (k: number) => once(`a spruce's hair ${k}`, () => his.hairOn(64, 64, 32, 27, 19, { ...hair, turn: k * 0.2, lean: k ? 2 : 0 }));
  const off = (deg: number) => once(`a spruce's hair, blown off ${deg}`, () => his.looseWig(64, hair, deg));
  const glasses = (deg: number) => once(`a spruce's shades ${deg}`, () => his.turn(his.shades(25, 9), deg, 12, 4, 36, 36, 18, 18));
  const DEGS = [0, 45, 90, 135, 180, 225, 270, 315];
  const SNEEZE = 30;
  const FACE = 25;
  return {
    ends: 130,
    ahead: [...[[3, 0], [3, 1], [0, 2], [0, 0], [1, 0], [2, 0]].map(([s, p]) => () => tree(s, p)), () => on(0), () => on(1), ...DEGS.map((d) => () => off(d)), ...DEGS.slice(0, 5).map((d) => () => glasses(d))],
    draw(x: number, y: number, age: number, t: number) {
      const calm = age >= PLAIN;
      const X = Math.round(x);
      const top = y - H;
      const k = age - SNEEZE;
      // It draws its breath in three goes, and lets it go.
      const breath = age >= 0 && k < 0 ? Math.floor(age / 10) + 1 : 0;
      const shake = !calm && k >= 0 && k < 14 ? Math.round(Math.sin(k * 2.2) * 2) : 0;
      stamp(calm || k >= 100 ? tree(3, 0) : k < 0 ? tree(3, breath === 3 ? 1 : 0) : k < 7 ? tree(0, 2) : tree(k < 60 ? 0 : k < 80 ? 1 : 2, 0), X - CX + shake, top);
      if (calm || k >= 100) return;
      if (k < 0) {
        const lift = breath * 1.5;
        stamp(on(age < 0 ? (view.reduced ? 0 : Math.floor(t / 14) % 2) : breath % 2), X - 32, Math.round(top + FACE - 28 - lift));
        stamp(glasses(0), X - 18, Math.round(top + FACE + 2 - 18 - lift));
        return;
      }
      if (k < 60) {
        stamp(off(DEGS[Math.floor(k / 5) % 8]), Math.round(X - 32 + k * 2.3), Math.round(top + FACE - 36 - k * 2.1 + k * k * 0.012));
        stamp(glasses(DEGS[Math.floor(k / 6) % 5]), Math.round(X - 18 + k * 2.9), Math.round(top + FACE - 16 - k * 1.2 + k * k * 0.05));
        if (k < 9) star(X + 6, top + FACE + 8, k, 7, SNOW.lit);
      }
      // All its snow at once, forward; it hangs a little, and comes down.
      if (k < 56)
        for (let i = 0; i < 70; i++) {
          const push = clamp(k / 16) * (18 + rnd(i, 1) * 44);
          const py = top + 12 + rnd(i, 2) * 66 + (rnd(i, 3) - 0.6) * push * 0.5 + Math.max(0, k - 10) ** 2 * (0.012 + rnd(i, 4) * 0.02);
          const big = i % 4 === 0 && k < 26 ? 3 : i % 2 ? 2 : 1;
          if (k < 24 + rnd(i, 5) * 30) R(Math.round(X + (rnd(i, 6) - 0.4) * 22 + push), Math.round(py), big, big > 2 ? 2 : 1, i % 3 ? SNOW.lit : SNOW.face);
        }
    }
  };
}

// --- 7. The jump's hat -----------------------------------------------------------------------------------------------------------------------

/** One eight-petalled rose of a Selbu mitten, eleven stitches across, and the border over and under it. */
const ROSE = ["....#.#....", ".##.#.#.##.", ".###.#.###.", "..###.###..", "##.#...#.##", "..#..#..#..", "##.#...#.##", "..###.###..", ".###.#.###.", ".##.#.#.##.", "....#.#...."];

/**
 * The jump in winter clothes: a knitted hat with a bobble on its roof, his shades over its glass, his scarf round its neck. The wind gets into the
 * hat; it fills like a balloon and goes up with the scarf after it; the shades hang on by one arm, fall, and bounce off the hut.
 */
function towerHat(his: His, flag: (t: number) => void) {
  const { once, stamp, star, gull, smooth, clamp, R, PLAIN } = his;
  const W = 132;
  const H = 104;
  const CX = W / 2;
  const FOOT = H - 6;
  /** The hat, `q` in four from a hat pulled down (0) to a balloon (4). */
  const hat = (q: number) =>
    once(`the jump's hat ${q}`, () => {
      const p = his.pix(W, H);
      const f = q / 4;
      const tall = 56 + f * 24;
      const RIB = 11;
      const wide = (v: number) => (1 - f) * 52 * Math.sqrt(Math.max(0, 1 - Math.max(0, v - 0.16) ** 2.1 * 1.32)) + f * (24 + 34 * Math.sin(Math.min(1, v * 0.92 + 0.12) * Math.PI) ** 0.75 * (v > 0.95 ? 0.7 : 1));
      for (let y = 0; y < tall; y++) {
        const v = y / tall;
        const half = wide(v);
        for (let x = -Math.ceil(half); x <= half; x++) {
          const u = x / (half + 0.5);
          if (Math.abs(u) > 1) continue;
          // Round it goes: the stitches crowd toward its sides.
          const s = Math.round((Math.asin(u) / Math.PI) * 88);
          const light = -u * 0.8 + (v - 0.4) * 0.5;
          let c: string;
          if (y < RIB) c = light < -0.3 ? E.poison : ((s % 4) + 4) % 4 === 0 ? RIBBED : E.lime;
          else {
            const row = y - RIB - 5;
            const rose = row >= 0 && row < 11 && ROSE[row][(((s + 5) % 16) + 16) % 16] === "#";
            const line = y === RIB + 21 || y === RIB + 28;
            const border = y === RIB + 2 || y === RIB + 18 ? ((s % 2) + 2) % 2 === 0 : y > RIB + 21 && y < RIB + 28 ? ((s + (y - RIB)) % 6 + 6) % 6 < 2 : false;
            // (Stretched thin as it fills, its roses go pale: white ones flashed as they went by.)
            c = rose && q > 3 ? STITCH : rose || line ? (light > -0.35 ? E.white : E.whiteShade) : border ? (light > -0.35 ? STITCH : E.plum) : light > 0.42 ? E.plumLight : light > -0.12 ? E.hotPink : light > -0.62 ? E.magenta : E.plum;
          }
          his.put(p, CX + x, FOOT - y, c);
        }
      }
      // The bobble: every end of its wool.
      const by = FOOT - tall - 5;
      for (let y = -13; y <= 13; y++)
        for (let x = -13; x <= 13; x++) {
          const a = Math.atan2(y, x);
          const r = 9.5 + Math.sin(a * 9 + q) * 1.6 + Math.sin(a * 17) * 1.1;
          if (x * x + y * y > r * r) continue;
          const l = -x * 0.7 - y + Math.sin(x * 2.1 + y * 1.7) * 3;
          his.put(p, CX + x, by + y, l > 5 ? E.white : l > -3 ? E.whiteShade : l > -9 ? E.plumLight : E.plum);
        }
      return p;
    });
  /** The scarf's ends under the roof's rail. */
  const LOW = 126;
  const GLASS = 108;
  const glasses = (deg: number) => once(`the jump's shades ${deg}`, () => his.turn(his.shades(GLASS, 25), -deg, GLASS - 5, 3, 230, 230, 115, 115));
  const DEGS = [0, 15, 30, 45, 60, 75, 90, 105];
  const near = (d: number) => DEGS.reduce((a, b) => (Math.abs(b - d) < Math.abs(a - d) ? b : a));
  /** A length of his scarf, knitted, `w` wide, from (x, y) down `long`; `at` leans it, row by row. */
  const strip = (x: number, y: number, long: number, at: (v: number) => number, dx = 0) => {
    for (let i = 0; i < long; i++) {
      const c = Math.floor(i / 7) % 3;
      const px = Math.round(x + at(i / 110) + dx * i);
      R(px - 1, Math.round(y + i), 14, 1, E.line);
      R(px, Math.round(y + i), 12, 1, c === 0 ? E.lime : c === 1 ? E.magenta : E.plum);
      R(px, Math.round(y + i), 3, 1, c === 0 ? E.white : c === 1 ? E.hotPink : E.plumLight);
    }
    // Its fringe.
    const e = Math.round(x + at(long / 110) + dx * long);
    for (let i = 0; i < 6; i++) R(e + i * 2, Math.round(y + long), 1, 4 + (i % 2), E.lime);
  };
  /** Wound round the neck, whole: one picture, for it hangs there most of the time. */
  const wound = () =>
    once("the jump's scarf, wound", () => {
      const p = his.pix(100, 22);
      for (let i = 0; i < 100; i++) {
        const sag = Math.round(Math.sin((i / 100) * Math.PI) * 4);
        const c = Math.floor((i + 2) / 9) % 3;
        his.fill(p, i, sag, 1, 17, E.line);
        his.fill(p, i, sag + 1, 1, 15, c === 0 ? E.lime : c === 1 ? E.magenta : E.plum);
        his.fill(p, i, sag + 1, 1, 4, c === 0 ? E.white : c === 1 ? E.hotPink : E.plumLight);
        his.fill(p, i, sag + 9, 1, 1, E.line);
      }
      return p;
    }, null);
  const wrap = (x: number, y: number, to: number) => {
    if (to >= 100) return stamp(wound(), x, y - 1);
    for (let i = 0; i < to; i++) {
      const u = i / 100;
      const sag = Math.round(Math.sin(u * Math.PI) * 4);
      const c = Math.floor((i + 2) / 9) % 3;
      R(x + i, y + sag - 1, 1, 17, E.line);
      R(x + i, y + sag, 1, 15, c === 0 ? E.lime : c === 1 ? E.magenta : E.plum);
      R(x + i, y + sag, 1, 4, c === 0 ? E.white : c === 1 ? E.hotPink : E.plumLight);
      R(x + i, y + sag + 8, 1, 1, E.line);
    }
  };
  return {
    ends: 210,
    ahead: [wound, ...[0, 1, 2, 3, 4].map((q) => () => hat(q)), ...DEGS.map((d) => () => glasses(d))],
    /** `x` the tower's left, `low` where the ends of his scarf hang: there the ring is first, and what is over them goes one after the other. */
    draw(x: number, low: number, age: number, t: number) {
      const y = low - LOW;
      const calm = age >= PLAIN;
      const mid = x + 48;
      // (It is asked for from far off, for the hat flies far; until then it is no wider than the tower and a little.)
      if (age < 0 && (x - 30 > view.camX + view.w || x + 130 < view.camX)) return;
      if (!calm && age < 190) {
        const breeze = (v: number) => (view.reduced ? 0 : Math.sin(t * 0.05 - v * 4) * v * 2.4);
        // Up, and off down the hill on the wind, as fast as anyone on the inrun under it; and up again, and gone.
        const k = Math.max(0, age - 38);
        const up = age < 0 ? 0 : 30 * smooth(k / 34) + Math.max(0, k - 70) ** 2 * 0.035;
        const drift = k < 26 ? k * k * 0.085 : 57 + (k - 26) * 4.1;
        const q = age < 12 ? 0 : Math.min(4, Math.floor((age - 12) / 6));
        const shiver = age >= 0 && age < 12 ? Math.round(Math.sin((age / 12) * Math.PI * 2) * 1.4) : 0;
        // The scarf: round the neck, both ends down the frame; it comes loose, and goes up after the hat.
        if (age < 26) {
          const loose = clamp((age - 8) / 18);
          strip(x + 9, y + 44, 92 - loose * 24, (v) => breeze(v));
          strip(x + 25, y + 44, 74 - loose * 24, (v) => breeze(v + 0.3));
          wrap(x - 2, y + 30, Math.round(100 - loose * 72));
        } else {
          const s = age - 26;
          strip(x + 40 + drift, y + 36 - up - Math.min(24, s * 1.4), 104, (v) => Math.sin(v * 6 - age * 0.14) * (2 + v * 9) - v * Math.min(44, k * 1.1));
        }
        stamp(hat(q), Math.round(mid - CX + shiver + drift + (k ? Math.sin(k * 0.07) * 4 : 0)), Math.round(y + 11 - FOOT - up));
        // The shades: on the glass; by one arm; and down, onto the hut's roof, and over its edge into the valley.
        const g = age < 0 ? 0 : age - 6;
        const swing = g <= 0 ? 0 : g < 12 ? (g / 12) ** 2 * 90 : 90 + Math.cos((g - 12) / 4) * 15 * Math.exp(-(g - 12) / 4);
        const f = Math.max(0, g - 24);
        const HUT = 40;
        const b = f - Math.sqrt(HUT / 0.16);
        const dy = b < 0 ? f * f * 0.16 : HUT - b * 1.4 + b * b * 0.13;
        if (g < 110) stamp(glasses(near(b < 0 ? swing : 90 - b)), Math.round(x + 101 - 115 + (b > 0 ? b * 2.5 : 0)), Math.round(y + 11 - 115 + dy));
        if (age < 0 && !view.reduced && t % 210 < 14) star(x + 22, y + 14, t % 210, 7);
        if (b > 0 && b < 10) star(x + 96, y + 152, Math.floor(b), 6, SNOW.lit);
        // The snow that lay on the hat.
        if (age > 6 && age < 70)
          for (let i = 0; i < 26; i++) {
            const n = age - 12 - rnd(i, 1) * 26;
            if (n > 0 && n < 40) R(Math.round(mid + (rnd(i, 2) - 0.5) * 100 + (rnd(i, 3) - 0.5) * n), Math.round(y - 30 + rnd(i, 4) * 30 + n * n * 0.05), 1 + (i % 2), 1 + (i % 3 ? 0 : 1), SNOW.lit);
          }
        flag(t);
      }
      gull(x + 20, y, 1, calm ? PLAIN : age - 120, t);
      gull(x + 78, y, -1, calm ? PLAIN : age - 146, t);
    }
  };
}

// --- The list ----------------------------------------------------------------------------------------------------------------------------------

/** Holmenkollen, flag by flag. */
export function hisHolmenkollen(his: His, at: Places): ReturnType<NonNullable<LevelDef["art"]["dressed"]>> {
  const man = snowman(his);
  const skis = skiPair(his);
  const spruce = spruceHead(his);
  const hat = towerHat(his, at.tower.flag);
  /** The path's height at its flag: what stands behind it stands on that. */
  const near = (flag: number) => at.path(flag) - 2;
  const [steps, pit, cannon, lift, stop, start, jump] = [0, 1, 2, 3, 4, 5, 6];
  // On its side a phone has no room so high over the path; there the signs' words are beside them, not under.
  const upright = () => view.h > view.w;
  type Draw = (x: number, y: number, age: number, t: number) => void;
  const behind = (name: string, flag: number, x: number, by: number, half: number, ends: number, draw: Draw, ahead: readonly (() => Frame)[] = []) => ({ name, flag, at: 0.4 as const, own: true, x, y: near(by), half, ends, ahead, draw });
  return [
    behind("snowman", steps, 1165, 912, 90, man.ends, man.draw, man.ahead),
    behind("boots", pit, 1660, 1520, 60, his.BOOTS_ENDS, (x, y, age, t) => his.boots(x, y, age, t), his.BOOT_PICTURES),
    behind("skis", cannon, 1940, 1792, 170, skis.ends, skis.draw, skis.ahead),
    // Over the sign's words, which are said here.
    behind("tights", lift, 2120, 2176, 150, his.TIGHTS_ENDS, (x, y, age, t) => his.flagstaff(x, y, upright() ? 142 : 92, 1, age, t), his.TIGHTS_PICTURES(1)),
    // Beside the poster (`PLACES`), over the trees.
    behind("spruce", stop, 2383, 2432, 170, spruce.ends, spruce.draw, spruce.ahead),
    behind("boa", start, 2960, 2768, 240, his.BOA_ENDS, (x, y, age, t) => his.boa(x, y, upright() ? 124 : 80, age, t, upright() ? 84 : 42)),
    { name: "hat", flag: jump, at: 1, x: at.tower.x, y: 196, half: 520, ends: hat.ends, ahead: hat.ahead, draw: hat.draw }
  ];
}
