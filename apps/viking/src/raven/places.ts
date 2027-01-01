import { Plate, dither, hex, mix, rnd, type Ink } from "../page/ink";
import type { Air } from "./cast";

// What stands behind the two faces on the last of line 2 (order 156). `side`: the raven's picture (-1), or the viking's.

/** From the roof in Bjørvika: the evening over the town far down, its lit windows, and the cranes with nothing moving on them. */
export function cranes(plate: Plate, w: number, h: number, side: -1 | 1, a: Air) {
  const far = (c: Ink) => mix(c, a.over, a.much);
  const [top, mid, low, back, near, pane, steel] = [hex("#70557f"), hex("#c9808a"), hex("#f2c394"), hex("#9c7486"), hex("#6b5070"), hex("#ffe0a0"), hex("#5d4568")];
  const x0 = side < 0 ? 0 : w;
  for (let x = 0; x < w; x++) {
    const X = x + x0;
    const [n, m] = [Math.floor(X / 19), Math.floor((X + 7) / 27)];
    const roof = h * (0.79 - 0.13 * rnd(n, 4));
    const front = h * (0.9 - 0.1 * rnd(m, 9));
    for (let y = 0; y < h; y++) {
      const t = Math.min(1, y / (h * 0.72));
      const k = Math.floor(t * 7 + (dither(x, y, (t * 7) % 1) ? 1 : 0)) / 7;
      let c = k < 0.55 ? mix(top, mid, k / 0.55) : mix(mid, low, (k - 0.55) / 0.45);
      if (y >= roof) c = X % 19 > 1 && (X % 19) % 4 > 1 && Math.floor(y - roof) % 6 > 2 && rnd(Math.floor(X / 4), Math.floor((y - roof) / 6)) < 0.4 ? pane : back;
      if (y >= front) c = ((X + 7) % 27) % 6 > 2 && Math.floor(y - front) % 8 > 3 && rnd(Math.floor((X + 7) / 6), Math.floor((y - front) / 8) + 40) < 0.35 ? pane : near;
      plate.set(x, y, far(c));
    }
  }
  const set = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && plate.set(Math.round(x), Math.round(y), far(steel));
  // A crane: its mast, its jib, the lattice in them, and a hook that hangs straight down.
  const crane = (cx: number, jib: number, back: number, out: number, s: number, hook: number) => {
    for (let y = jib; y < h * 0.9; y++) (set(cx - s, y), set(cx + s, y), set(cx + Math.round(Math.abs(((y - jib) % (4 * s)) - 2 * s)) - s, y));
    for (let x = -back; x <= out; x++) (set(cx + x, jib), set(cx + x, jib - 2 * s), set(cx + x, jib - Math.round(Math.abs((((x % (4 * s)) + 4 * s) % (4 * s)) - 2 * s))));
    for (let k = 0; k <= 7 * s; k++) (set(cx, jib - k), set(cx - (back * k) / (7 * s), jib - 7 * s + (5 * s * k) / (7 * s)), set(cx + (out * 0.7 * k) / (7 * s), jib - 7 * s + (5 * s * k) / (7 * s)));
    for (let y = 0; y < h * 0.24; y++) set(cx + hook, jib + y);
    for (let x = -1; x <= 1; x++) for (let y = 0; y < 3; y++) set(cx + hook + x, jib + h * 0.24 + y);
  };
  if (side < 0) (crane(Math.round(w * 0.2), Math.round(h * 0.3), Math.round(w * 0.1), Math.round(w * 0.42), 2, Math.round(w * 0.26)), crane(Math.round(w * 0.07), Math.round(h * 0.5), 6, Math.round(w * 0.16), 1, 9));
  else crane(Math.round(w * 0.1), Math.round(h * 0.22), Math.round(w * 0.06), Math.round(w * 0.3), 2, Math.round(w * 0.05));
}

/**
 * Østensjøvannet early in the morning: mist, the far shore on its head in the water, and reeds. `ring`: how far a ring on the water has spread, 0 to 1, in the raven's
 * picture, before his bill; nobody has thrown anything, something has been up for air.
 */
export function lake(plate: Plate, w: number, h: number, side: -1 | 1, a: Air, ring = 0) {
  const far = (c: Ink) => mix(c, a.over, a.much);
  const [top, low, hill, trees, water, deep, light, reed, reedlit] = [hex("#7f86b0"), hex("#f0d6c8"), hex("#a9a8c0"), hex("#7d8299"), hex("#b9bccf"), hex("#7f8cab"), hex("#f2e6e0"), hex("#525a5c"), hex("#8b8a72")];
  const x0 = side < 0 ? 0 : w;
  const shore = Math.round(h * 0.47);
  for (let x = 0; x < w; x++) {
    const X = x + x0;
    const ridge = h * (0.1 + 0.05 * Math.sin(X * 0.017 + 1) + 0.02 * Math.sin(X * 0.061));
    const wood = h * (0.045 + 0.03 * rnd(Math.floor(X / 5), 3) + 0.02 * Math.sin(X * 0.04));
    for (let y = 0; y < h; y++) {
      const d = Math.abs(y - shore);
      let c: Ink;
      if (y < shore) {
        const t = Math.min(1, y / shore);
        c = mix(top, low, Math.floor(t * 6 + (dither(x, y, (t * 6) % 1) ? 1 : 0)) / 6);
      } else {
        const t = (y - shore) / (h - shore);
        c = mix(mix(water, low, 0.35), deep, Math.floor(t * 6 + (dither(x, y, (t * 6) % 1) ? 1 : 0)) / 6);
      }
      // The ridge and the trees, and again in the water, a little thinner.
      if (d < ridge) c = y < shore ? hill : mix(hill, c, 0.45);
      if (d < wood) c = y < shore ? trees : mix(trees, c, 0.4);
      // The mist lies along the shore.
      if (d < 4 || (d < 9 && dither(x, y, 0.5))) c = mix(c, light, 0.55);
      plate.set(x, y, far(c));
    }
  }
  if (side < 0 && ring > 0.02 && ring < 0.98) {
    const [cx, cy] = [w * 0.2, h * 0.76];
    for (const [back, much] of [[0, 1], [0.3, 0.7]] as const) {
      const r = (ring - back) * w * 0.3;
      if (r < 1) continue;
      const thin = (1 - ring) * much;
      for (let k = 0; k < 360; k++) {
        const [dx, dy] = [Math.cos((k * Math.PI) / 180) * r, Math.sin((k * Math.PI) / 180) * r * 0.27];
        const [x, y] = [Math.round(cx + dx), Math.round(cy + dy)];
        if (x < 0 || x >= w || y >= h || !dither(x, y, 0.35 + thin)) continue;
        plate.set(x, y, far(mix(light, deep, 0.15 + ring * 0.35)));
        if (y + 1 < h && dy > -r * 0.1) plate.set(x, y + 1, far(mix(deep, hill, 0.3)));
      }
    }
  }
  // Reeds: at the viking's far side, and a few at the raven's edge.
  for (const [n, from, to] of side < 0 ? [[5, 0, 0.1]] : [[7, 0.02, 0.2], [6, 0.9, 1]]) for (let k = 0; k < n; k++) {
    const x = Math.round((from + ((to - from) * (k + 0.5)) / n) * w);
    const lean = (rnd(k, 31 + side) - 0.5) * 9;
    const high = h * (0.46 + 0.22 * rnd(k, 17 + side));
    for (let y = Math.round(high); y < h; y++) {
      const X = Math.round(x + lean * (1 - (y - high) / (h - high)) ** 2);
      const head = k % 2 === 0 && y - high > 5 && y - high < 17;
      for (let i = head ? -1 : 0; i <= 1; i++) if (X + i >= 0 && X + i < w) plate.set(X + i, y, far(head ? hex("#6a4c3c") : i ? reed : reedlit));
    }
  }
}
