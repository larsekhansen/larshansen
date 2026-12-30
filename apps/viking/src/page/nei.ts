import { FIRE, HILL_BANDS, LINE, NIGHT, VIOLET } from "./colours";
import { Plate, clamp, dither, hex, mix, rnd, type Ink, type Pt, type Shape } from "./ink";
import { field } from "./place";

// NEI (order 147): one word, the same in both languages, right across the sky, and it is the sky's own bands that say it. The letters are cut in the same
// grooves as the rest: outside they run in rings round the letters, inside they lie across them, as the sky's bands lie. (They ran in rings inside too
// at first, which drew a V down every stem, and three readers in three read "VEI".) No line goes from it to anybody. That is all there is to know about
// who screams.

/** The three letters by hand, in a box 300 wide and 330 high: tall, uneven, none of them quite upright. */
const LETTERS: readonly (readonly Pt[])[] = [
  [[1, 12], [35, 2], [92, 204], [89, 4], [121, -6], [125, 320], [95, 332], [36, 128], [39, 324], [6, 333]],
  [[149, 6], [231, -10], [234, 27], [183, 38], [184, 134], [221, 127], [223, 164], [184, 173], [186, 283], [240, 271], [243, 311], [152, 331]],
  [[264, -6], [298, -15], [301, 319], [268, 331]]
];

/** How far (x, y) is outside a shape of straight edges (under 0 inside). */
function away(poly: readonly Pt[], x: number, y: number): number {
  let best = Infinity;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, ay] = poly[j];
    const [bx, by] = poly[i];
    const [dx, dy] = [bx - ax, by - ay];
    const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
    best = Math.min(best, (x - ax - dx * t) ** 2 + (y - ay - dy * t) ** 2);
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return Math.sqrt(best) * (inside ? -1 : 1);
}

/** The sky with the word in it: the letters' box at (x, y), `w` by `h`. */
export function nei(plate: Plate, s: Shape, x: number, y: number, w: number, h: number) {
  const [kx, ky] = [w / 300, h / 330];
  // The letters lean and swell with the wind, each row a little.
  const wx = (px: number, py: number) => (px - x) / kx + Math.sin((py - y) * 0.016 + 0.9) * 4.5 + Math.sin((py - y) * 0.055) * 1.4;
  const wy = (px: number, py: number) => (py - y) / ky + Math.sin((px - x) * 0.017 + 0.4) * 9;
  const dist = field(s.x0, s.y0, s.w, s.h, (px, py) => Math.min(...LETTERS.map((l) => away(l, wx(px, py), wy(px, py)))));
  const band = 17 * ky;
  const groove = field(s.x0, s.y0, s.w, s.h, (px, py) => {
    const d = dist(px, py);
    const u = (px - x) / band;
    const v = (py - y) / band;
    const flow = v + Math.sin(u * 0.22 + v * 0.14) * 1.3 + Math.sin(u * 0.5 - v * 0.3 + 1.7) * 0.4;
    // Rings near the letters, the sky's own run further out; and in a letter bands across it, swung by the wind.
    if (d < 0) return v * 0.62 + Math.sin(u * 0.3 + v * 0.1 + 0.6) * 0.5;
    const near = Math.exp(-d / 26);
    return flow * (1 - near * 0.55) + (d / 13) * near;
  });
  const reds = [hex("#5e2734"), hex(HILL_BANDS[0]), hex("#7a3340"), mix(hex(HILL_BANDS[1]), NIGHT, 0.2), hex("#4a2234"), mix(hex(HILL_BANDS[0]), NIGHT, 0.35)];
  const hot: Ink[] = [FIRE, hex(HILL_BANDS[3]), mix(FIRE, 0xffffffff, 0.45), mix(hex(HILL_BANDS[2]), FIRE, 0.6), hex("#ffe9c8"), mix(hex(HILL_BANDS[3]), FIRE, 0.55)];
  const top = s.y0;
  // Every tone there is, once: the letters' own, and the sky's for the row it is on (it is colder the higher up).
  const word = hot.map((c) => [c, mix(c, hex(HILL_BANDS[2]), 0.42), mix(c, hex(HILL_BANDS[0]), 0.62)] as const);
  const line = mix(NIGHT, LINE, 0.3);
  let row = -1;
  let tones: (readonly [Ink, Ink, Ink, Ink])[] = [];
  plate.fill(s, (px, py) => {
    const g = groove(px, py);
    const i = Math.floor(g);
    const f = g - i;
    // Each band of a letter is pulled its own way, so its edges are torn along the grooves.
    const pulled = dist(px + (rnd(i, 3) - 0.5) * 6 * kx + Math.sin(i * 1.7 + py * 0.02) * 2 * kx, py);
    const n = ((i % 6) + 6) % 6;
    if (pulled < 0) return word[n][f > 0.87 ? 2 : f > 0.62 && dither(px, py, (f - 0.6) * 2.6) ? 1 : 0];
    if (pulled < 3 * kx) return line;
    if (row !== py) {
      row = py;
      const cold = clamp(0.62 - clamp((py - top) / Math.max(1, s.h)) * 0.9);
      tones = reds.map((r) => ((c) => [c, mix(c, NIGHT, 0.28), mix(c, NIGHT, 0.7), mix(c, FIRE, 0.2)] as const)(mix(r, VIOLET, cold)));
    }
    return tones[n][f > 0.84 ? 2 : f < 0.1 ? 3 : f > 0.55 && dither(px, py, (f - 0.5) * 2) ? 1 : 0];
  });
}
