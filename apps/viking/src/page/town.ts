import { LAMP, LINE, neon } from "./colours";
import { Pen, clamp, dither, hex, mix, rnd, wander, type Ink, type Plate, type Pt } from "./ink";
import type { High } from "./high";

// Oslo from high up (order 158, ADR 0160): the fjord, the Opera in the water, the fortress on its point, Rådhuset with its two towers, the long street up to the
// palace, and the jump on the ridge. The same town three times: on a night like any other, with Loki's neon in every street of it but one, and in the morning.
// It stands in one place and is seen from one, straight down its long streets, so that a light that runs along one of them comes toward us.
//
// A metre is a metre here, more or less: `x` to the right, `z` away from us, and how high. We are a hundred up.

export type Hour = "night" | "neon" | "morning";
const UP = 100;

/** The steps from the first light till all of it is lit; each street has its own time, and its light comes down it toward us. */
export const COMES = 226;

interface Looks {
  sky: readonly Ink[];
  ridge: readonly [far: Ink, near: Ink];
  water: readonly Ink[];
  glitter: Ink;
  ground: Ink;
  /** A house's front, its side and its roof, and what the distance makes of them. */
  walls: readonly Ink[];
  side: Ink;
  roof: Ink;
  haze: Ink;
  pane: Ink;
}
const C = (s: string) => hex(s);
const NIGHTS: Looks = {
  sky: ["#070b1c", "#0a1026", "#0e1732", "#142042", "#1c2b54", "#263863"].map(C),
  ridge: [C("#131c38"), C("#0d1429")],
  water: ["#16223f", "#1b2a4b", "#223458", "#2b4068"].map(C),
  glitter: C("#a9bbe0"),
  ground: C("#0b0e1c"),
  walls: ["#1d2136", "#232338", "#1a2238", "#272436"].map(C),
  side: C("#10142a"),
  roof: C("#151b31"),
  haze: C("#1b2748"),
  pane: C("#121629")
};
const MORNINGS: Looks = {
  sky: ["#8fb2d8", "#a5c2de", "#bccfe0", "#d6dbdd", "#ecdfd0", "#f7e0c0"].map(C),
  ridge: [C("#a9b6c8"), C("#8799ae")],
  water: ["#9db6cc", "#aec3d3", "#c3cfd6", "#dcd6cc"].map(C),
  glitter: C("#fff4dc"),
  ground: C("#68707f"),
  walls: ["#c9b9a4", "#bfa48d", "#d2c6b2", "#b3a196"].map(C),
  side: C("#8a8790"),
  roof: C("#8b8f9c"),
  haze: C("#c9ced4"),
  pane: C("#7f8794")
};
/** What the tubes have in them, street by street from the long one and out. */
const TUBES: readonly Ink[] = [neon.hot, neon.magenta, C("#5ad8ff"), neon.pink, neon.lime, neon.hot, neon.purple, neon.amber, neon.magenta, neon.pink];

/** Somewhere a light comes on: when, in steps. */
type When = (x: number, y: number) => number;

/**
 * The town on a plate, from its sky down to `v.foot`. `when`, on the neon's own plate: the step at which each pixel is what it is there, and 0 where it is as it was.
 */
export function town(plate: Plate, v: High, hour: Hour, when?: Uint16Array) {
  const { w, h, px } = plate;
  const L = hour === "morning" ? MORNINGS : NIGHTS;
  const lit = hour === "neon";
  const night = hour !== "morning";
  const u = v.u;
  const [cx, hy, F] = [v.X(v.cx), v.Y(v.horizon), v.focal * u];
  const foot = Math.min(h, Math.ceil(v.Y(v.foot)));
  const SX = (x: number, z: number) => cx + (F * x) / z;
  const SY = (y: number, z: number) => hy + (F * (UP - y)) / z;
  const set = (x: number, y: number, c: Ink, t = 0) => {
    const i = y * w + x;
    px[i] = c;
    if (when) when[i] = t;
  };
  /** Every pixel of a box of the screen. */
  const box = (x0: number, y0: number, x1: number, y1: number, f: (x: number, y: number) => Ink, t?: When) => {
    const [a, b, c, d] = [Math.max(0, Math.round(x0)), Math.min(w, Math.round(x1)), Math.max(0, Math.round(y0)), Math.min(foot, Math.round(y1))];
    for (let y = c; y < d; y++) for (let x = a; x < b; x++) {
      const k = f(x, y);
      if (k) set(x, y, k, t ? t(x, y) : 0);
    }
  };
  const far = (z: number) => clamp((z - 160) / 1500) * (night ? 0.55 : 0.8);

  // --- The sky, and what of the light goes up in it ---
  const ridge = (x: number, n: number) => {
    const q = (x - cx) / u;
    return n ? (7 + 5 * Math.sin(q * 0.016 + 1.2) + 2.4 * Math.sin(q * 0.05) + wander(q * 0.3, 7)) * u : (13 + 9 * Math.sin(q * 0.0105 + 0.25) + 3 * Math.sin(q * 0.031 + 2)) * u;
  };
  const sky = L.sky.length - 1;
  const top = Math.ceil(hy + 1);
  const glow = [neon.hot, neon.magenta, neon.purple].map((c) => mix(c, L.sky[3], 0.52));
  const [ridges, lows] = [0, 1].map((n) => Float32Array.from({ length: w }, (_, x) => hy - ridge(x, n)));
  for (let y = 0; y < top; y++) {
    const t = y / hy;
    for (let x = 0; x < w; x++) {
      if (y >= lows[x]) set(x, y, y < lows[x] + u ? mix(L.ridge[1], L.sky[sky], 0.3) : L.ridge[1]);
      else if (y >= ridges[x]) set(x, y, y < ridges[x] + u ? mix(L.ridge[0], L.sky[sky], 0.35) : L.ridge[0]);
      else {
        const at = clamp(t * 1.04 - 0.02) * sky;
        const i = Math.floor(at);
        let c = L.sky[dither(x, y, (at - i - 0.5) * 2.4 + 0.5) ? Math.min(sky, i + 1) : i];
        let s = 0;
        if (lit) {
          // Over the town, and most over the long street; it goes up as the streets come.
          const q = clamp(1 - (hy - y) / (128 * u)) * clamp(1.2 - Math.abs(x - cx - 20 * u) / (330 * u));
          const n = q * (1 + 0.16 * wander(x * 0.016 / u, 31));
          for (const [k, [most, g]] of ([[0.92, 2], [0.66, 1], [0.34, 0]] as const).entries()) if (dither(x, y, (n - 0.22 - k * 0.2) * most * 1.5)) (c = glow[g]), (s = Math.round(42 + (1 - clamp(n)) * 152 + k * 6));
        }
        set(x, y, c, s);
      }
    }
  }
  if (night) {
    const n = Math.round((w * hy) / (900 * u * u));
    for (let k = 0; k < n; k++) {
      const [x, y] = [Math.floor(rnd(k, 51) * w), Math.floor(rnd(k, 52) ** 1.3 * hy * 0.8)];
      if (y < ridges[x] - 6 * u && (!when || !when[y * w + x])) set(x, y, mix(L.glitter, L.sky[2], 0.2 + rnd(k, 53) * 0.6));
    }
    moon(plate, v.X(v.moon[0]), v.Y(v.moon[1]), 11 * u, L.sky[1]);
  } else {
    // The sun is not up over the ridge behind us yet: it lies on the highest of it.
    for (let x = 0; x < w; x++) for (let k = 0; k < 2 * u; k++) if (dither(x, k, 0.6)) set(x, Math.round(ridges[x] + k), mix(L.ridge[0], C("#ffe9c4"), 0.55));
  }
  // The lights on the other side of the fjord, and the jump on its ridge: one sees it from everywhere in town, and it is the first to go.
  if (night) for (let x = 0; x < w; x++) for (const n of [0, 1]) if (rnd(x, 81 + n) < 0.16) set(x, Math.round((n ? lows : ridges)[x] + (3 + rnd(x, 83 + n) * (n ? 5 : 7)) * u), mix(LAMP, L.ridge[n], 0.25 + rnd(x, 85) * 0.5));
  jump(plate, v, hour, when);

  // --- The water and the ground ---
  /** How far out the land goes, `z` metres away. */
  const shore = (z: number) => {
    const s = v.shore;
    for (let k = 1; k < s.length; k++) if (z < s[k][0]) return s[k - 1][1] + ((s[k][1] - s[k - 1][1]) * (z - s[k - 1][0])) / (s[k][0] - s[k - 1][0]);
    return s[s.length - 1][1];
  };
  const mx = v.X(v.moon[0]);
  for (let y = top; y < foot; y++) {
    const z = (F * UP) / (y + 0.5 - hy);
    const s = SX(shore(z) + wander(z * 0.05, 9) * 3, z);
    const t = clamp((y - hy) / (foot - hy));
    const lie = Math.floor((y - hy) / (1 + t * 5 * u));
    for (let x = 0; x < w; x++) {
      if (x >= s) {
        set(x, y, mix(L.ground, L.haze, far(z)));
        continue;
      }
      // The fjord, in long flat strokes, and the moon's road over it.
      const n = wander(x * (0.05 - t * 0.02) / u + lie * 3.7, lie + 3);
      const road = clamp(1 - Math.abs(x - mx + n * 14 * u) / ((16 + 46 * t) * u));
      const k = (1 - t) * 2.1 + n * 0.8 + road * 1.3;
      const c = night && road > 0.3 && wander(x * 0.22 / u + lie * 5.1, lie + 40) > 0.62 - road * 0.25 ? mix(L.glitter, L.water[2], 0.25 + t * 0.3) : L.water[k < 0.6 ? 0 : k < 1.5 ? 1 : k < 2.5 ? 2 : 3];
      set(x, y, c);
    }
  }
  // Islands, a ferry on its way out, and what is lit on land lies on the water under it.
  for (const [x, z, r] of v.isles) {
    const [a, b, y] = [SX(x - r, z), SX(x + r, z), SY(0, z)];
    box(a, y - 9 * u, b, y + 1, (px, py) => {
      const q = (px - a) / (b - a);
      return py > y - (2 + 5.5 * Math.sin(q * Math.PI) + wander(px * 0.3, 5) * 1.3) * u ? mix(L.ridge[1], L.haze, far(z) * 0.7) : 0;
    });
    if (night) for (let k = 0; k < 4; k++) set(Math.round(a + (b - a) * (0.2 + rnd(k, r) * 0.6)), Math.round(y - 1.5 * u), mix(LAMP, L.ridge[1], 0.3));
  }

  // --- The town ---
  const road = streets(v.wide);
  const lights = (k: number) => TUBES[((k % TUBES.length) + TUBES.length) % TUBES.length];
  /** When the light in long street `k` comes past what is at height `y` on the screen: it begins at the far end. */
  const comes = (k: number, y: number) => {
    const n = k > 0 ? k * 2 - 1 : -k * 2;
    return Math.round(22 + Math.min(104, n * 15) + 84 * clamp((y - hy - 8 * u) / (foot - hy - 8 * u)) ** 0.8);
  };
  const rows = v.rows;
  /** What is the Opera: nobody's light falls on it. */
  const white = new Uint8Array(w * h);
  /** A house: its roof, the side of it we see past, and its front with its windows. */
  function house(x0: number, x1: number, z0: number, z1: number, high: number, street: number, seed: number, o: { glass?: boolean } = {}) {
    const f = far(z0);
    const own = L.walls[Math.floor(rnd(seed, 1) * L.walls.length)];
    const [wall, side, roof] = [mix(own, L.haze, f), mix(L.side, L.haze, f), mix(mix(L.roof, own, 0.2), L.haze, f)];
    const [yf, yb, yg] = [SY(high, z0), SY(high, z1), SY(0, z0)];
    const hue = lights(x0 >= 0 ? street : street + 1);
    const bright = mix(hue, 0xffffffff, 0.25);
    const n = x0 >= 0 ? street : street + 1;
    const light = (y: number) => comes(n, y);
    const ya = Math.round(yf);
    // The roof.
    for (let y = Math.max(0, Math.round(yb)); y < Math.min(foot, ya); y++) {
      const z = (F * (UP - high)) / (y + 0.5 - hy);
      const [a, b] = [Math.round(SX(x0, z)), Math.round(SX(x1, z))];
      for (let x = Math.max(0, a); x < Math.min(w, b); x++) set(x, y, rnd(x >> 1, (y >> 1) + seed) < 0.06 ? mix(roof, LINE, night ? 0.4 : 0.14) : roof);
    }
    // The side toward the middle of the picture.
    const inner = x0 > 0 ? x0 : x1 < 0 ? x1 : null;
    if (inner !== null) {
      const [s0, s1] = [SX(inner, z1), SX(inner, z0)].sort((p, q) => p - q);
      for (let x = Math.max(0, Math.round(s0)); x < Math.min(w, Math.round(s1)); x++) {
        const z = (F * inner) / (x + 0.5 - cx);
        const [t0, t1] = [SY(high, z), SY(0, z)];
        const floor = (F * 3.6) / z;
        const along = Math.floor(z / 5);
        for (let y = Math.max(0, Math.round(t0)); y < Math.min(foot, Math.round(t1)); y++) {
          const q = (t1 - y) / (t1 - t0);
          let c = y < t0 + 1 ? mix(side, L.glitter, night ? 0.16 : 0.3) : side;
          let t = 0;
          const fl = Math.floor((t1 - y) / floor);
          const pane = ((t1 - y) / floor) % 1 > 0.35 && (z / 5) % 1 > 0.35;
          if (lit) {
            // What comes up from the street: strongest at its foot.
            if (dither(x, y, 0.95 - q * 1.15)) (c = mix(hue, side, 0.35 + q * 0.4)), (t = light(y) + 3);
            if (pane && rnd(along + seed, fl) < 0.5) (c = rnd(along, fl + seed) < 0.6 ? bright : lights(fl + along)), (t = light(y) + 5 + Math.floor(rnd(along, fl) * 16));
          } else if (night && pane && rnd(along + seed, fl) < 0.16) c = mix(LAMP, side, 0.3 + rnd(along, fl) * 0.45);
          set(x, y, c, t);
        }
      }
    }
    // Its front.
    const [a, b] = [Math.round(SX(x0, z0)), Math.round(SX(x1, z0))];
    const [pw, ph] = [Math.max(2, (F * (o.glass ? 3 : 4)) / z0), Math.max(2, (F * 3.6) / z0)];
    const shop = Math.max(1, Math.round(ph * 0.9));
    for (let y = Math.max(0, ya); y < Math.min(foot, Math.round(yg)); y++) for (let x = Math.max(0, a); x < Math.min(w, b); x++) {
      const [i, l] = [Math.floor((x - a) / pw), Math.floor((y - ya) / ph)];
      const [q, r] = [((x - a) / pw) % 1, ((y - ya) / ph) % 1];
      const near = pw > 3.4;
      const pane = near ? q > 0.28 && r > 0.3 && y < yg - shop : rnd(x, y + seed) < 0.3;
      const up = (yg - y) / Math.max(1, yg - yf);
      let c = y === ya ? mix(wall, L.glitter, night ? 0.3 : 0.45) : wall;
      let t = 0;
      const on = rnd(i + seed * 3, l + 5);
      if (pane) c = night && on < (o.glass ? 0.3 : 0.2) ? mix(LAMP, wall, 0.12 + rnd(i, l + seed) * 0.5) : mix(L.pane, L.haze, f);
      if (lit) {
        if (y === ya && rnd(seed, 6) < 0.72) (c = bright), (t = light(y) + 8);
        else if (pane && on < 0.66) (c = on < 0.34 ? mix(hue, 0xffffffff, 0.35) : on < 0.46 ? LAMP : lights(i + l + seed)), (t = light(y) + 4 + Math.floor(rnd(i + l * 9, seed) * 22));
        else if (dither(x, y, 0.85 - up * 1.1)) (c = mix(hue, wall, 0.3 + up * 0.45)), (t = light(y) + 2);
      } else if (night && y >= yg - shop && rnd(i, seed + 2) < 0.35) c = mix(LAMP, wall, 0.35);
      set(x, y, c, t);
    }
    // A sign down its corner, or one on its roof.
    if (lit && pw > 3.4 && rnd(seed, 8) < 0.55) {
      const [sx, sh] = [Math.round(a + (b - a) * (rnd(seed, 9) < 0.5 ? 0.1 : 0.74)), (yg - yf) * 0.62];
      const ink = lights(Math.floor(rnd(seed, 11) * 9));
      const t = light(ya + sh) + 14 + Math.floor(rnd(seed, 12) * 20);
      box(sx, ya + 3 * u, sx + Math.max(3, pw * 0.9), ya + 3 * u + sh, (x, y) => (x === sx || Math.floor((y - ya) / (2.4 * u)) % 2 ? ink : mix(ink, 0xffffffff, 0.6)), () => t);
    }
  }

  // --- What one knows it by ---
  interface Mark {
    x: number;
    z: number;
    s?: number;
  }
  const MARKS: Record<string, (m: Mark) => void> = {
    // Rådhuset: two towers of brick, square and blunt, the clock on the one, and the low house between them.
    radhuset(m) {
      const k = (F / m.z) * (m.s ?? 1);
      const [x, y] = [SX(m.x, m.z), SY(0, m.z)];
      const f = far(m.z) * 0.5;
      const [brick, dark, edge] = night ? [mix(C("#4a2f33"), L.haze, f), mix(C("#2a1c26"), L.haze, f), mix(C("#8d6a62"), L.haze, f)] : [mix(C("#a8604a"), L.haze, f), mix(C("#7c4a40"), L.haze, f), mix(C("#d9a184"), L.haze, f)];
      const t = 112;
      const wall = (x0: number, x1: number, high: number, n: number) => {
        const [a, b, y0] = [Math.round(x + x0 * k), Math.round(x + x1 * k), Math.round(y - high * k)];
        box(a, y0, b, y, (px, py) => {
          if (py < y0 + Math.max(1, 2 * k)) return lit ? mix(neon.lime, 0xffffffff, 0.3) : edge;
          if (px < a + 1 || px === b - 1) return lit ? neon.lime : px < a + 1 ? edge : dark;
          const pane = (py - y0) / (5.2 * k) % 1 > 0.55 && (px - a) / (4.6 * k) % 1 > 0.55;
          if (pane) return lit ? mix(neon.lime, neon.amber, 0.3) : night ? mix(LAMP, brick, n ? 0.25 : 0.5) : dark;
          return lit && dither(px, py, 0.5 - (y - py) / (high * k * 1.4)) ? mix(neon.hot, brick, 0.4) : px > b - (b - a) * 0.3 ? dark : brick;
        }, () => t + (n << 2));
        return [a, b, y0] as const;
      };
      wall(-15, 15, 22, 0);
      wall(-29, -11, 66, 1);
      const [a, b, y0] = wall(11, 29, 69, 2);
      const r = Math.max(1.6, 4.4 * k);
      const [mx, my] = [(a + b) / 2, y0 + 13 * k];
      box(mx - r, my - r, mx + r + 1, my + r + 1, (px, py) => (Math.hypot(px + 0.5 - mx, py + 0.5 - my) <= r ? (night ? mix(LAMP, 0xffffffff, 0.4) : C("#f0e6d0")) : 0), () => 0);
    },
    // Slottet, at the end of the long street, on its hill.
    slottet(m) {
      const k = (F / m.z) * (m.s ?? 1);
      const [x, y] = [SX(m.x, m.z), SY(0, m.z)];
      const hill = mix(L.ridge[1], night ? L.ground : C("#6f8a72"), 0.5);
      box(x - 92 * k, y - 20 * k, x + 92 * k, y + 2 * k, (px, py) => (py > y - 17 * k * Math.cos(((px - x) / (92 * k)) * 1.45) + wander(px * 0.5, 3) * u ? hill : 0));
      const wall = night ? C("#9a8a62") : C("#efdca6");
      const t = 20;
      box(x - 42 * k, y - 46 * k, x + 42 * k, y - 15 * k, (px, py) => {
        if (py < y - 44 * k) return lit ? mix(neon.hot, 0xffffffff, 0.45) : mix(wall, 0xffffffff, 0.4);
        const q = ((px - x) / (5.5 * k) + 40) % 1;
        return q > 0.5 && (y - py) / (11 * k) % 1 > 0.35 ? (lit ? mix(neon.hot, 0xffffffff, 0.2) : night ? mix(LAMP, 0xffffffff, 0.3) : C("#8b8f9c")) : lit ? mix(neon.magenta, wall, 0.35) : wall;
      }, () => t);
      for (let n = 0; n < 9 * k + 2; n++) box(x - 12 * k + n * 1.3, y - 46 * k - n, x + 12 * k - n * 1.3, y - 45 * k - n, () => (lit ? mix(neon.hot, 0xffffffff, 0.6) : mix(wall, 0xffffffff, 0.3)), () => t);
    },
    // The fortress on its point: the walls down to the water, and the old towers over them.
    akershus(m) {
      const k = (F / m.z) * (m.s ?? 1);
      const [x, y] = [SX(m.x, m.z), SY(0, m.z)];
      const f = far(m.z);
      const [rock, wall, roof] = (night ? [C("#171a2c"), C("#3b3a4c"), C("#22263c")] : [C("#7d8580"), C("#b9aea4"), C("#6d8378")]).map((c) => mix(c, L.haze, f));
      const pen = new Pen(plate, x, y, k);
      const t = (n: number) => 136 + n * 7;
      const put = (pts: readonly Pt[], c: Ink, n: number, over = true) => {
        const s = pen.flat(pts);
        const y0 = Math.min(...pts.map((p) => p[1]));
        s.each((px, py) => {
          if (py >= foot) return;
          const q = (py - (y + y0 * k)) / Math.max(1, s.h);
          const hot = lit && over && (!s.has(px, py - 1) || dither(px, py, q * 0.9 - 0.15));
          set(px, py, hot ? (s.has(px, py - 1) ? mix(neon.purple, c, 0.35) : neon.pink) : s.has(px, py - 1) ? c : mix(c, L.glitter, 0.25), hot ? t(n) : 0);
        });
      };
      put([[-62, 6], [-50, -7], [-20, -13], [30, -14], [52, -6], [58, 4]], rock, 0, false);
      put([[-46, -6], [-44, -19], [-8, -22], [-6, -10]], wall, 1);
      put([[-10, -10], [-10, -25], [36, -25], [40, -9]], wall, 2);
      put([[-30, -20], [-30, -40], [-15, -40], [-15, -20]], wall, 3);
      put([[-32, -40], [-22.5, -56], [-13, -40]], roof, 3);
      put([[12, -24], [12, -47], [25, -47], [25, -24]], wall, 4);
      put([[10, -47], [14, -54], [18.5, -66], [23, -54], [27, -47]], roof, 4);
      for (const [a, b] of [[-38, -13], [-24, -30], [-2, -17], [6, -17], [18, -36], [29, -17]] as const) box(x + a * k, y + b * k, x + (a + 2) * k + 1, y + (b + 3.4) * k, () => (lit ? mix(neon.pink, 0xffffffff, 0.5) : night ? LAMP : roof), () => (lit ? t(5) : 0));
    },
    // The towers in a row behind the Opera, narrow, and no two alike. (Theirs comes last: it is the nearest.)
    barcode(m) {
      const all: readonly (readonly [number, number, number])[] = [[0, 15, 50], [18, 12, 64], [33, 17, 46], [53, 11, 68], [67, 16, 56], [86, 13, 66], [102, 18, 50], [123, 14, 62]];
      for (const [x, wide, high] of [...all].reverse()) house(m.x + x, m.x + x + wide, m.z, m.z + 24, high, 1 + Math.floor(x / 40), 400 + x, { glass: true });
    },
    // The Opera: it comes up out of the water like a floe, and it is white. Nobody has been at it yet.
    opera(m) {
      const k = (F / m.z) * (m.s ?? 1);
      const pen = new Pen(plate, SX(m.x, m.z), SY(0, m.z), k);
      const c = night ? { ice: C("#c3cde6"), lit: C("#edf1ff"), low: C("#8793ba"), edge: C("#5b6690"), box: C("#77819f") } : { ice: C("#f1efe8"), lit: C("#ffffff"), low: C("#cfd3d8"), edge: C("#a7afbc"), box: C("#c4c9d0") };
      const warm = night ? [C("#ffd489"), C("#e29a4c")] : [C("#8fa6b8"), C("#6f8799")];
      const put = (pts: readonly Pt[], f: Ink | ((x: number, y: number) => Ink)) => pen.flat(pts).each((x, y) => y < foot && (set(x, y, typeof f === "number" ? f : f(x, y)), (white[y * w + x] = 1)));
      // It lies on the water, pale.
      const y0 = SY(0, m.z);
      box(SX(m.x - 44, m.z), y0 + 9 * k, SX(m.x + 40, m.z), y0 + 26 * k, (x, y) => (dither(x, y, 0.75 - (y - y0 - 9 * k) / (17 * k)) && wander(y * 0.7, x >> 3) > -0.3 ? mix(c.low, L.water[1], 0.35) : 0));
      put([[-4, -32], [25, -33], [27, -17], [-3, -15]], c.box);
      put([[-4, -32], [25, -33], [25, -31], [-4, -30]], c.lit);
      // The glass under the roof, and what is lit behind it.
      put([[-13, 1], [-9, -16], [31, -18], [34, 0]], (x, y) => (Math.floor((x - pen.at(0, 0)[0]) / Math.max(2, 3.2 * k)) !== Math.floor((x - 1 - pen.at(0, 0)[0]) / Math.max(2, 3.2 * k)) ? warm[1] : dither(x, y, 0.72) ? warm[0] : warm[1]));
      // The roof, which one walks up; its two long slopes go down to the water, one on each side.
      put([[-21, -15], [-13, -21], [35, -23], [43, -17], [33, -16], [-10, -13]], c.lit);
      put([[-21, -15], [-10, -13], [-16, 6], [-47, 12], [-50, 9]], c.ice);
      put([[-50, 9], [-47, 12], [-16, 6], [-15, 9], [-46, 15]], c.edge);
      put([[43, -17], [33, -16], [30, 5], [38, 10], [46, 7]], c.low);
      put([[-16, 6], [30, 2], [38, 10], [-6, 14], [-47, 12]], c.ice);
      put([[-47, 12], [-6, 14], [38, 10], [38, 13], [-6, 17.5], [-47, 15]], c.edge);
      for (const [a, b, p, q] of [[-20, 8, -34, -2], [-2, 12, 6, 5], [-26, 11, -14, -8]] as const) pen.stroke([[a, b], [(a + p) / 2, (b + q) / 2], [p, q]], 0.5, c.low);
    }
  };

  for (let j = rows.length - 1; j >= 0; j--) {
    const [z0, z1, tall] = rows[j];
    // The street in front of this row of houses, and each of the long ones past them.
    for (let y = Math.max(top, Math.round(SY(0, j + 1 < rows.length ? rows[j + 1][0] - 14 : z1))); y < Math.min(foot, j ? Math.round(SY(0, z0 - 14)) : foot); y++) {
      const z = (F * UP) / (y + 0.5 - hy);
      const s = shore(z);
      for (let k = 0; k < road.length; k++) {
        const r = road[k];
        const [a, b] = [SX(r.x - r.half, z), SX(r.x + r.half, z)];
        if (b < 0 || a >= w || r.x - r.half < s) continue;
        const c = lights(r.n);
        for (let x = Math.max(0, Math.round(a)); x < Math.min(w, Math.round(b)); x++) {
          const q = Math.abs((x + 0.5 - a) / Math.max(1, b - a) - 0.5) * 2;
          // Tubes along both its kerbs, and what they throw on the wet street between.
          if (lit) set(x, y, b - a < 5 || q > 0.84 ? mix(c, 0xffffffff, r.n ? 0.2 : 0.45) : mix(c, L.ground, dither(x, y, q * 0.9 - 0.05) ? 0.3 : dither(x + 1, y, 0.72) ? 0.55 : 0.74), comes(r.n, y));
          else if (night && q > 0.55 && rnd(Math.floor(z / 11), r.n + (x < (a + b) / 2 ? 9 : 3)) < 0.8 && Math.abs((z / 11) % 1) < 0.34) set(x, y, mix(LAMP, L.haze, 0.1 + far(z)));
          else if (!night && q < 0.9) set(x, y, mix(C("#a9aab0"), L.haze, far(z)));
        }
      }
    }
    for (let k = 0; k + 1 < road.length; k++) {
      const [a, b] = [road[k], road[k + 1]];
      const [x0, x1] = [a.x + a.half, b.x - b.half];
      if (SX(x1, z0) < 0 && SX(x1, z1) < 0) continue;
      if (SX(x0, z0) >= w && SX(x0, z1) >= w) continue;
      if (x0 < shore(z0) + 4 || x0 < shore(z1) + 4) continue;
      // One house or two side by side, each its own height.
      const two = x1 - x0 > 26 && rnd(k + j * 13, 4) < 0.6;
      const at = x0 + (x1 - x0) * (0.4 + rnd(k, j + 90) * 0.2);
      const cols: [number, number][] = two ? [[x0, at], [at, x1]] : [[x0, x1]];
      if (x0 > 0) cols.reverse();
      for (const [p, q] of cols) house(p, q, z0, z1, tall * (0.72 + rnd(Math.round(p * 3), j + 20) * 0.56), a.n, k * 31 + j * 7 + Math.round(p));
    }
    for (const m of v.marks) if (m.row === j) MARKS[m.what](m);
  }

  /** What is lit along the shore, upside down in the water under it. */
  for (let x = 0; x < w; x++) {
    for (let y = top; y < foot - 1; y++) {
      const i = y * w + x;
      const z = (F * UP) / (y + 1.5 - hy);
      if (SX(shore(z), z) <= x || SX(shore((F * UP) / (y + 0.5 - hy)), (F * UP) / (y + 0.5 - hy)) > x) continue;
      // The lowest thing lit over the edge here.
      let [c, t] = [0 as Ink, 0];
      for (let k = 0; k < 26 * u && !c; k++) {
        const q = px[i - k * w];
        const s = when?.[i - k * w] ?? 0;
        if (white[i - k * w]) break;
        if (lit ? s > 0 : (q & 255) > 150 && ((q >>> 16) & 255) < 170) (c = q), (t = s);
      }
      if (!c || !night) continue;
      const long = (lit ? 30 : 15) * u * (0.5 + rnd(x >> 1, 15)) * clamp((y - hy) / (120 * u), 0.3, 1.4);
      for (let k = 1; k < long && y + k < foot && !white[i + k * w]; k++) if (dither(x, y + k, 1.1 - k / long) && wander((y + k) * 0.55 / u, x >> 2) > -0.35) set(x, y + k, mix(c, L.water[1], 0.22 + (0.5 * k) / long), t && t + 4 + (k >> 2));
    }
  }

  // The nearest of it goes out under the ledge they sit on. What nobody has lit there is dark.
  for (let y = foot; y < h; y++) for (let x = 0; x < w; x++) set(x, y, L.ground);
}

/** Loki's billboard of a ski jump: a line of light over the ridge. */
function jump(plate: Plate, v: High, hour: Hour, when?: Uint16Array) {
  const [x, y] = [v.X(v.jump[0]), v.Y(v.jump[1])];
  const pen = new Pen(plate, x, y, v.u * v.jump[2]);
  const [steel, top] = hour === "morning" ? [hex("#7e8796"), hex("#f4f2ea")] : hour === "neon" ? [neon.hot, mix(neon.hot, 0xffffffff, 0.55)] : [hex("#3d486c"), hex("#dfe6fb")];
  const put = (s: ReturnType<Pen["stroke"]>) => {
    if (when) s.each((a, b) => a >= 0 && b >= 0 && a < plate.w && b < plate.h && (when[b * plate.w + a] = 8 + Math.round(a - x) % 6));
  };
  // The hill it lies on, its landing in snow; the legs it stands on; the run itself, from the tower down and out.
  const snow = hour === "morning" ? hex("#dfe3e6") : mix(hex("#2c3a60"), steel, hour === "neon" ? 0.25 : 0);
  put(pen.fill([[-8, 12, 1], [2, 2], [12, -2, 1], [22, 5], [34, 12, 1]], snow));
  for (const [x0, y0, y1] of [[-3, -20, 6], [4, -10, 2]] as const) put(pen.stroke([[x0, y0], [x0, y1]], 1, steel));
  put(pen.fill([[-15, -36, 1], [-8, -36, 1], [-7, 9, 1], [-14, 9, 1]], steel));
  put(pen.fill([[-17, -40, 1], [-6, -40, 1], [-7, -35, 1], [-15, -35, 1]], top));
  put(pen.stroke([[-9, -33], [-2, -22], [5, -10], [14, -5]], 3, top));
}
/** A thin one, that lights hardly anything. */
function moon(plate: Plate, x: number, y: number, r: number, dark: Ink) {
  for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) {
    if (Math.hypot(i, j) > r) continue;
    const inside = Math.hypot(i + r * 0.42, j + r * 0.3) <= r * 0.92;
    plate.set(Math.round(x) + i, Math.round(y) + j, inside ? mix(dark, 0xffffffff, 0.05) : hex("#eef2ff"));
  }
}

/** The long streets, by where they are: the widest in the middle, and the others as far out as `wide` metres to each side. */
function streets(wide: number): { x: number; half: number; n: number }[] {
  const out = [{ x: 0, half: 9, n: 0 }];
  for (const d of [1, -1]) for (let n = 1, x = 0; x < wide; n++) out.push({ x: d * (x += 34 + rnd(n, d + 5) * 16), half: 4.5, n: d * n });
  return out.sort((a, b) => a.x - b.x);
}
