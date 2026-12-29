import { R, light, mix, view } from "@larshansen/pixelkit/paint";
import { COIN, WHITE } from "@larshansen/pixelkit/palette";
import { BRACTEATE_MAP, GOLD_INK, ownLight } from "../alive/things";
import { custom, drawProp } from "../alive/ground";
import { ORDER } from "./index";

// Where the gold is, on the line map (order 144, ADR 0124): beside the rune stone of a station he has cleared, the bracteate he found
// there, or the place where it is missing. The same coin of gold as in the level, the header and the card, hung by its loop; the empty
// place is the header's empty slot, a dashed ring of its size. Nothing at a station not cleared. No words, nothing to press.

/** Where it hangs from the station's middle: left of the rune stone, its loop at the stone's top. */
export const GOLD_AT = { x: -22, y: -44 };
const W = 12;

/** The dashed ring: the disc's edge, every other pixel round it, and its loop. */
const RING: [number, number][] = [];
for (let a = 0; a < 18; a++) {
  const at: [number, number] = [Math.min(11, Math.max(0, Math.round(5.5 + 5.6 * Math.cos((a * Math.PI) / 9)))), Math.min(11, Math.max(0, Math.round(5.5 + 5.6 * Math.sin((a * Math.PI) / 9))))];
  if (!RING.some(([x, y]) => Math.abs(x - at[0]) + Math.abs(y - at[1]) < 2)) RING.push(at);
}

/** The bracteates he had when he last saw the map, on this page: those found since fall into their places while he looks. */
let had: readonly string[] | null = null;
/** Called as he finds one, before it is counted: what he had until then, if the map has not been seen. */
export const before = (ids: readonly string[]) => void (had ??= ids);
/** What falls now: the step it began, by level. The map's own steps, new each time he comes. */
const falling = new Map<string, number>();
/** Steps on the map before one falls, for it to be seen; steps it falls; steps it shines after. */
const WAIT = 50;
const FALL = 26;
const SHINE = 40;

/** The hollow where one is missing: a shade, no more. */
const HOLLOW = "rgba(31, 26, 23, 0.16)";
const PALE = "rgba(255, 255, 255, 0.4)";

/** Loop, disc and beast as it hangs still: one piece, made once and copied. */
const HANGING = (px: number, py: number) => (py < 2 ? (px === 5 || px === 6 ? (px === 5 && py === 0 ? GOLD_INK.L : COIN.goldDark) : null) : BRACTEATE_MAP[py - 2][px] === "." ? null : GOLD_INK[BRACTEATE_MAP[py - 2][px]]);

/** The same, `w` wide as it turns. */
function disc(x: number, y: number, w: number) {
  if (w === W) {
    drawProp(custom("kart gold", W, W + 2, HANGING), x, y - 2, W);
    // After dark its rim glows, as the rune stone's frame does beside it; the beast stays dark on it.
    for (const [dx, dy, lw, lh] of GLOWS) ownLight(x + dx, y + dy, lw, lh);
    return;
  }
  const left = x + Math.floor((W - w) / 2);
  R(x + 5, y - 2, 2, 2, COIN.goldDark);
  R(x + 5, y - 2, 1, 1, GOLD_INK.L);
  for (let r = 0; r < W; r++) {
    for (let c = 0; c < w; c++) {
      const ch = BRACTEATE_MAP[r][Math.min(11, Math.floor((c * W) / w))];
      if (ch === ".") continue;
      R(left + c, y + r, 1, 1, GOLD_INK[w < 7 && c === w - 1 && ch !== "D" ? "d" : ch]);
    }
  }
}
/** The rim, in runs. */
const GLOWS = BRACTEATE_MAP.flatMap((row, y) => {
  const [a, b] = [row.search(/[^.]/), 12 - [...row].reverse().join("").search(/[^.]/)];
  return y < 1 || y > 10 ? [[a, y, b - a, 1]] : [[a, y, 2, 1], [b - 2, y, 2, 1]];
});

function empty(x: number, y: number, ink: string, night: string) {
  for (const [dx, dy, w] of [[4, 2, 4], [3, 3, 6], [2, 4, 8], [2, 5, 8], [2, 6, 8], [2, 7, 8], [3, 8, 6], [4, 9, 4]]) R(x + dx, y + dy, w, 1, HOLLOW);
  // Over whatever stands behind it (Holmenkollen's jump, a brick tower): each dash has a pale pixel under it.
  for (const [dx, dy] of RING) R(x + dx, y + dy + 1, 1, 1, PALE);
  for (const [dx, dy] of [...RING, [5, -2], [6, -2]] as const) {
    R(x + dx, y + dy, 1, 1, ink);
    light(x + dx, y + dy, 1, 1, "window", night);
  }
}

/** All of it found: the string they were worn on, a bead of gold and one of glass on each side of the loop, and the cord they are on. */
const GLASS = "#2f6f8f";
const CORD = "#5f5646";
function beads(x: number, y: number) {
  for (const [dx, dy] of [[-2, -6], [1, -4], [4, -2], [7, -2], [10, -4], [13, -6]]) R(x + dx, y + dy, 1, 1, CORD);
  for (const [dx, dy, c] of [[2, -3, COIN.goldDark], [8, -3, COIN.goldDark], [-1, -5, GLASS], [11, -5, GLASS]] as const) {
    R(x + dx, y + dy, 2, 2, c);
    R(x + dx, y + dy, 1, 1, mix(c, WHITE, 0.5));
    ownLight(x + dx, y + dy, 2, 2);
  }
}

/** Station `i`'s gold, its middle at `x` and the line at `line`; `seen`: it is on the screen; `ink`, `night`: the empty slot's own. */
export function gold(i: number, x: number, line: number, t: number, bracteates: readonly string[], ink: string, night: string) {
  const id = ORDER[i];
  const [gx, gy] = [x + GOLD_AT.x, line + GOLD_AT.y];
  if (gx > view.camX + view.w + 4 || gx + W < view.camX - 4) return;
  if (!bracteates.includes(id)) return empty(gx, gy, ink, night);
  had ??= bracteates;
  let age = Infinity;
  if (!had.includes(id)) {
    const from = falling.get(id);
    // Not on the screen, or a new visit to the map: not begun.
    if (from === undefined || from > t) falling.set(id, gx > view.camX + 8 && gx + W < view.camX + view.w - 8 ? Math.max(t, WAIT) : t + 1);
    age = t - falling.get(id)!;
    if (age >= FALL + SHINE) (had = [...had, id]), falling.delete(id);
  }
  if (age < FALL) {
    empty(gx, gy, ink, night);
    // Down into its place, turning, faster as it comes; held still, it is there when it would have landed.
    if (age >= 0 && !view.reduced) disc(gx, Math.round(gy - 34 * (1 - (age / FALL) ** 2)), Math.max(3, Math.round(W * Math.abs(Math.cos(((FALL - age) / FALL) * Math.PI * 2)))));
    return;
  }
  const all = ORDER.every((o) => bracteates.includes(o));
  if (all) beads(gx, gy);
  disc(gx, gy, W);
  if (view.reduced) return;
  // A gleam goes over it as it lands; and with every one found, along the whole line, one after another.
  const g = age < SHINE ? age - FALL + 2 : all ? ((t - i * 9) % 420) - 60 : -1;
  if (g >= 0 && g < W) for (let r = 2; r < 10; r++) BRACTEATE_MAP[r][g] !== "." && R(gx + g, gy + r, 1, 1, mix(COIN.goldLight, WHITE, 0.6));
}
/** Whether one landed in its place at step `t`: where, for its sound. */
export function landed(t: number, stationX: (i: number) => number): number | null {
  for (const [id, from] of falling) if (t - from === FALL) return stationX(ORDER.indexOf(id)) + GOLD_AT.x + W / 2;
  return null;
}
