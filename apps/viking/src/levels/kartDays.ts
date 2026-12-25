import { TILE } from "@larshansen/pixelkit/config";
import { box } from "@larshansen/pixelkit/backdrop";
import { R, ctx, layerOrigin, mix, target, view } from "@larshansen/pixelkit/paint";
import { FLAG, INK, LAND, METAL, PALETTE, PLANTS, ROOF, SNOW, WHITE } from "@larshansen/pixelkit/palette";
import { type Day, dayOf } from "../alive/calendar";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { type Lit, byColumn, glow, lay, rgba, rnd, road, sheet, stepsOf, wave } from "../alive/falling";
import { DRESS, custom, drawProp, hash } from "../alive/ground";
import { SNOWY } from "../alive/heavens";
import { FIRE } from "../alive/rockets";
import { flagFlying } from "../alive/things";
import { FAR_HOUSES, bank } from "../render/backdrop";
import { LINE } from "./index";
import { DIP, GATE_COL, LINE_1_END, LINE_Y, stationX } from "./kart";
import type { Laid, View } from "./types";

// The days the line map keeps (order 127, ADR 0105): how the winter, jul, New Year's night, 17 May and midsummer's eve look on it. What day
// it is, `alive/calendar.ts` says; the map (`kartArt.ts`) calls these where each belongs in its own drawing. On a day that is none of them
// not one call here draws, and the map is as it was, to the pixel.
//
// Everything here is something that stands in the town at that time of year, seen from the line: nothing is a sign, nothing can be taken or
// gone into, and nothing lies over a board, a rune's stone or a station's mark (`CLEAR`). What comes and goes while someone looks does so
// over `COMES` steps. No colour of Loki's: no neon, no pink.

/** What of the year shows now, each from 0 to 1 (it comes and goes over `COMES` steps while someone looks), and the seconds from midnight on New Year's night. */
export interface Shown {
  snow: number;
  jul: number;
  porridge: number;
  flags: number;
  fires: number;
  newYear: number | null;
}
/** The days the map keeps. One set to false is not kept, and the map is that day as it was before order 127. */
const KEPT = { winter: true, jul: true, newYear: true, may17: true, midsummer: true };
const COMES = 180;
const shown: Shown = { snow: 0, jul: 0, porridge: 0, flags: 0, fires: 0, newYear: null };
let lastT = NaN;
let lastNow = NaN;
let lastSnow = false;
/** The year as this frame shows it. Asked again in the same frame, it answers the same. */
export function year(v: Pick<View, "t" | "now" | "sky">): Shown {
  const now = v.now.getTime();
  if (v.t === lastT && now === lastNow && v.sky.snow === lastSnow) return shown;
  const day: Day = dayOf(v.now);
  const to = { snow: +(KEPT.winter && v.sky.snow), jul: +(KEPT.jul && day.jul), porridge: +(KEPT.jul && day.porridge), flags: +(KEPT.may17 && v.sky.flags), fires: +(KEPT.midsummer && day.midsummer) };
  // Only what goes on from the last frame, on a clock that runs, comes slowly: a map just opened, or one asked for another moment, shows its day whole.
  const on = v.t >= lastT && now > lastNow && now - lastNow < 5000;
  const by = on ? (v.t - lastT) / COMES : 1;
  for (const k of ["snow", "jul", "porridge", "flags", "fires"] as const) shown[k] = shown[k] < to[k] ? Math.min(to[k], shown[k] + by) : Math.max(to[k], shown[k] - by);
  shown.newYear = KEPT.newYear ? day.newYear : null;
  lastT = v.t;
  lastNow = now;
  lastSnow = v.sky.snow;
  return shown;
}

/** Drawn at a share of its strength while it comes or goes. */
function at(share: number, draw: () => void) {
  if (share <= 0) return;
  if (share >= 1) return draw();
  const g = ctx();
  const was = g.globalAlpha;
  g.globalAlpha = was * share;
  draw();
  g.globalAlpha = was;
}

// --- Winter --------------------------------------------------------------------------------------------------------------------------------
/** Lying snow: where the light is on it, its body, and its shade, which is blue. */
export const LIES = [WHITE, SNOW.lying, SNOW.shade, "#c3cfe0"] as const;
/** A far piece, its own column 0 at the layer's pixel `from`. */
const far = (p: ReturnType<typeof custom>, from: number, y: number, w: number, f: number) => drawProp(p, from - Math.floor(layerOrigin(f)) + view.camX, y, w);
/** The far strips reach from here, in the layer's own pixels: past both ends of the line on any screen. */
const STRIP_FROM = -900;
const STRIP = 3000;
const RIDGE_H = 44;
/** The ridge's own colours: its woods, their crowns, its snow. */
const RIDGE = ["#5d7079", "#8d9db0", "#8fa0b3", "#a9b8c9", "#c3cfe0", "#e3eaf3", SNOW.shade, SNOW.far];
/** The ridge over the fjord under snow (`drawOsloHills`, the same slopes): white along its tops, the woods dark through it lower down. */
export function farWinter(ground: number, snow: number) {
  if (!snow) return;
  const f = view.reduced ? 1 : 0.12;
  const high = byColumn((x) => {
    const wx = (x + STRIP_FROM) / f;
    return Math.round(26 + 9 * Math.sin(wx * 0.004 + 1.2) + 5 * Math.sin(wx * 0.013 + 0.4));
  });
  const wood = byColumn((x) => Math.round(6 + 3 * Math.sin(((x + STRIP_FROM) / f) * 0.021)));
  const p = custom(`kart winter ridge ${f}`, STRIP, RIDGE_H, (x, y) => {
    const up = RIDGE_H - y;
    const h = high(x);
    if (up > h) return null;
    const down = h - up;
    // Toward the right the slope faces the light.
    const lit = high(x + 3) < high(x - 3);
    if (up <= wood(x)) return (x + up * 2) % 5 === 0 || up === wood(x) ? (lit ? SNOW.shade : LIES[3]) : hash(x >> 1, up, 127, 1) < 0.24 ? "#8d9db0" : "#5d7079";
    if (down < 2) return lit ? SNOW.far : SNOW.shade;
    // Bare crowns of the woods in patches, closer the lower they stand, and clearings between.
    const patch = wave(x / 9 + down * 0.35, 5) * 0.6 + wave(x / 23 - down * 0.2, 8) * 0.55;
    const trees = patch > 0.78 - down * 0.017;
    if (trees) return hash(x, y, 127, 2) < 0.42 ? "#a9b8c9" : "#8fa0b3";
    return lit ? (hash(x, y, 127, 3) < 0.12 ? SNOW.shade : "#e3eaf3") : hash(x, y, 127, 3) < 0.12 ? "#c3cfe0" : SNOW.shade;
  });
  at(snow, () => far(p, STRIP_FROM, ground - 20 - RIDGE_H, STRIP, 0.12));
}

/** A winter's day over the fjord: snow in the air, high and thin, and the low sun coming through it. The other hours are the kit's. */
SNOWY.map = { day: { top: "#7f97b9", band: ["#b9c5d2", 0.62], low: "#d6d7e5", sun: { x: 0.785, up: 46, colour: "#fff3d6" }, clouds: { kind: "streaks", n: 7, lit: "#dfe5ec", shade: "#b9c6d5", seed: 24 } } };

/** Winter's water by day and what it is laid with, and the thin ice along the shores. */
const COLD = "#1d3048";
const ICE = ["#c4d3e2", "#a8bacb", "#93a8be"] as const;
const SHORE_H = 32;
/** The far shore under snow, thin ice along it, and the fjord darker (`drawFjord`'s shore, houses and water). */
export function midWinter(ground: number, snow: number) {
  if (!snow) return;
  const f = view.reduced ? 1 : 0.2;
  const line = ground - 18;
  const deep = byColumn((x) => Math.round(bank((x + STRIP_FROM) / f)));
  // The snow lies over the far houses' walls too, so they stand in it again, under white roofs: worked out once, a pixel at a time.
  let house: Map<number, string> | null = null;
  const homes = () => {
    const out = new Map<number, string>();
    const dot = (x: number, y: number, w: number, h: number, c: string) => {
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) out.set(j * STRIP + i, c);
    };
    for (const h of FAR_HOUSES) {
      const x = Math.round(h.wx * f) - STRIP_FROM;
      const foot = SHORE_H - 4 - Math.round(bank(h.wx));
      dot(x, foot - 5, 6, 4, h.color);
      dot(x + 2, foot - 4, 2, 2, "#3a4650");
      dot(x - 1, foot - 6, 8, 1, SNOW.shade);
      dot(x - 1, foot - 7, 8, 1, SNOW.lying);
      dot(x, foot - 8, 6, 1, WHITE);
      dot(x + 4, foot - 9, 1, 2, ROOF.far);
    }
    return out;
  };
  const p = custom(`kart winter shore ${f}`, STRIP, SHORE_H, (x, y) => {
    const at = (house ??= homes()).get(y * STRIP + x);
    if (at) return at;
    // Rows up from the water's line: the bank's foot is four over it.
    const up = SHORE_H - 4 - y;
    if (up <= 0) {
      // The ice: whole at the shore, broken outward.
      const reach = 1 + Math.round(wave(x / 21, 11) * 3.4);
      return -up < reach ? (up === 0 ? ICE[0] : hash(x >> 2, y, 127, 4) < 0.3 ? null : ICE[1]) : null;
    }
    const h = deep(x) + 4;
    if (up > h + 1) return null;
    const crown = (x + STRIP_FROM) % 3 === 0;
    if (up === h + 1) return hash(x >> 1, 0, 127, 5) < 0.55 ? SNOW.far : null;
    if (up >= h - 1) return hash(x, up, 127, 6) < 0.8 ? SNOW.far : SNOW.shade;
    if (up < 3) return SNOW.shade;
    return hash(x, up, 127, 7) < (crown ? 0.5 : 0.26) ? SNOW.shade : up % 3 === 0 ? "#5f7a6c" : "#4b6558";
  });
  at(snow, () => {
    // The water takes the winter's dark whole, down past the foot of any screen, before the ice is laid on it.
    box(0, line, view.w, 1200, rgba(...WINTER_WATER));
    far(p, STRIP_FROM, line - SHORE_H + 4, STRIP, 0.2);
  });
}

/** Where nothing of the day may lie over a skyline: its rune's stone, the tick on it and the mirror ball beside it (columns from the station's middle, rows up). */
const CLEAR = (dx: number, up: number) => dx >= -10 && dx <= 21 && up >= 29 && up <= 56;
type Sky = { a: readonly (string | null)[]; w: number; h: number };
/** A colour's place in a set of tones of one thing: whether `c` is that thing's. */
const tonesOf = (...cs: string[]) => new Set(cs.flatMap((c) => [c, ...[0.08, 0.1, 0.12, 0.15, 0.18, 0.2, 0.22, 0.25, 0.3, 0.35].flatMap((k) => [mix(c, WHITE, k), mix(c, INK, k)])]));
const ROOFS = tonesOf(ROOF.red);
const GREEN = tonesOf(PLANTS.leaves, PLANTS.leavesShine);
const WOODS = tonesOf(LAND.forest);
const SPRUCE = tonesOf(PLANTS.spruce, mix(PLANTS.spruce, INK, 0.1));
const LAKE = tonesOf(PALETTE.water);
/**
 * What lies on a skyline in winter, pixel by pixel over it: a cap along every top (two deep and rounded where it is flat, a line on a
 * slope), a roof seen from the front white down to its eaves, crowns in rime, the woods and the spruces' branches laden, the lake's ice.
 */
const winters: (string | null)[][] = [];
export function winterOn(i: number, { a, w, h }: Sky): (string | null)[] {
  if (winters[i]) return winters[i];
  const out = new Array<string | null>(w * h).fill(null);
  const solid = (x: number, y: number) => x >= 0 && x < w && y >= 0 && y < h && a[y * w + x] !== null;
  const put = (x: number, y: number, c: string) => x >= 0 && x < w && y >= 0 && y < h && !CLEAR(x - w / 2, h - y) && (out[y * w + x] = c);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const c = a[y * w + x];
      if (c === null) continue;
      const n = hash(x, y, 127, 20 + i);
      if (ROOFS.has(c)) put(x, y, solid(x, y + 1) && ROOFS.has(a[(y + 1) * w + x] ?? "") ? (n < 0.12 ? LIES[2] : LIES[1]) : LIES[3]);
      else if (GREEN.has(c)) put(x, y, n < 0.4 ? "#8f9aa6" : n < 0.72 ? LIES[2] : LIES[1]);
      else if (WOODS.has(c)) {
        // Crowns by crowns up the hill: snow over each, its own dark under it, and white ground between where they stand open.
        const row = y + (Math.floor(x / 5) % 2) * 2;
        const dome = Math.abs((x % 5) - 2);
        const crown = hash(Math.floor(x / 5), Math.floor(row / 4), 127, 33) < 0.74;
        put(x, y, !crown ? (dome === 2 ? LIES[2] : LIES[1]) : row % 4 === 0 ? (dome < 2 ? LIES[1] : "#5d7079") : row % 4 === 1 && dome ? LIES[2] : row % 4 === 3 ? "#44594d" : "#5a7462");
      }
      else if (SPRUCE.has(c) && ((y * 3 + (x >> 2)) % 4 === 0 ? n < 0.75 : n < 0.08)) put(x, y, x % 5 < 3 ? LIES[1] : LIES[2]);
      else if (LAKE.has(c) && i === 13) put(x, y, n < 0.3 ? ICE[1] : ICE[0]);
    }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!solid(x, y) || solid(x, y - 1)) continue;
      // How far the top runs level each way from here.
      let l = 0;
      let r = 0;
      while (l < 12 && solid(x - l - 1, y) && !solid(x - l - 1, y - 1)) l++;
      while (r < 12 && solid(x + r + 1, y) && !solid(x + r + 1, y - 1)) r++;
      const run = l + r + 1;
      put(x, y, run < 3 ? LIES[1] : r === 0 ? LIES[3] : LIES[2]);
      if (run < 3) continue;
      if (l > 0 && r > 0) put(x, y - 1, r < 2 ? LIES[2] : LIES[1]);
      // Deeper in the middle of a long roof, and never even.
      if (run > 9 && l > 2 && r > 2 && wave(x / 6 + i * 7, 3) > 0.36) put(x, y - 2, LIES[0]);
    }
  return (winters[i] = out);
}
/** A skyline's snow, over it. */
export function skylineWinter(i: number, sky: () => Sky, x: number, g: number, snow: number, w: number, h: number) {
  at(snow, () => drawProp(custom(`kart winter ${i}`, w, h, (px, py) => winterOn(i, sky())[py * w + px]), x - w / 2, g - h, w));
}

/** The dip, where the line is on a light bridge and the branch goes down. */
const inDip = (x: number) => x >= 9 * TILE && x < 18 * TILE;
const STOPS = LINE.map((_l, i) => stationX(i));
/** How near a stop: 0 at it, 1 from 26 pixels off. */
const fromStop = byColumn((x) => Math.min(1, Math.max(0, (Math.min(...STOPS.map((s) => Math.abs(s - x))) - 8) / 18)));
/** Snow the ploughs have left along the far side of the line: a low, uneven bank behind the rails, almost none where the trains stop. */
const driftUp = byColumn((x) => {
  if (inDip(x)) return wave(x / 11, 2) > 0.62 ? 1 : 0;
  const h = (wave(x / 13, 4) * 1.4 + wave(x / 37, 9) * 2.6 - 0.9) * (0.3 + 0.7 * fromStop(x));
  return Math.max(0, Math.min(3, Math.round(h)));
});
const DRIFT_H = 3;
/** The line's own snow, behind him: the bank along its far side, small icicles under its deck, snow on the piers' brackets. */
export function lineWinter(cols: number, snow: number) {
  at(snow, () => {
    const w = cols * TILE;
    drawProp(
      custom(`kart winter drift ${w}`, w, DRIFT_H, (x, y) => {
        const up = DRIFT_H - y;
        const h = driftUp(x);
        return up > h ? null : up === h ? (h > 1 && driftUp(x + 1) >= h ? LIES[0] : LIES[1]) : driftUp(x + 1) < h ? LIES[3] : LIES[2];
      }),
      0,
      LINE_Y - DRIFT_H,
      w
    );
    drawProp(
      custom(`kart winter under ${w}`, w, 6, (x, y) => {
        // Not under the dip's bridge, and none where a board hangs.
        if (inDip(x) || x >= w) return null;
        const pier = (((x - 2 * TILE) % (3 * TILE)) + 3 * TILE) % (3 * TILE);
        if (pier >= 46 || pier < 10) return y === 0 && pier !== 9 && pier !== 46 ? LIES[2] : null;
        if (fromStop(x) < 0.9) return null;
        const long = hash(x, 0, 127, 9) < 0.24 ? 1 + Math.floor(hash(x, 1, 127, 9) * 5) : 0;
        return y < long ? (y === long - 1 ? "#dfeaf6" : "#c4d6e6") : null;
      }),
      0,
      LINE_Y + 11,
      w
    );
  });
}
/** The piers under the water, as dark as the winter's water over them is. */
export function piersWinter(cols: number, y: number, snow: number) {
  if (snow) for (let x = 2 * TILE; x < cols * TILE; x += 3 * TILE) if (!inDip(x) && x + 8 > view.camX && x < view.camX + view.w) R(x, y, 8, 1200, rgba(COLD, +(0.5 * snow).toFixed(3)));
}

const ICE_H = 5;
/** Thin ice on the fjord round the piers' feet and out from the dip's sides, and a few plates of it adrift. */
export function iceWinter(cols: number, y: number, snow: number) {
  const w = cols * TILE;
  at(snow, () =>
    drawProp(
      custom(`kart winter ice ${w}`, w, ICE_H, (x, r) => {
        if (inDip(x)) return null;
        const pier = (((x - 2 * TILE + 3 * TILE / 2) % (3 * TILE)) + 3 * TILE) % (3 * TILE) - (3 * TILE) / 2;
        const off = Math.min(pier < 0 ? -pier : Math.max(0, pier - 7), Math.min(Math.abs(x - 9 * TILE), Math.abs(x - 18 * TILE)) * 0.6);
        const reach = 7 + wave(x / 5 + r * 1.7, 6) * 6 - r * 2.2;
        if (off < reach) return r === 0 ? (off < 3 ? LIES[1] : ICE[0]) : off < reach - 2.5 ? ICE[1] : ICE[2];
        const plate = wave(x / 14, 21 + r) > 0.86 && r > 0 && r < 4;
        return plate ? (r === 1 ? ICE[0] : ICE[2]) : null;
      }),
      0,
      y,
      w
    )
  );
}

/** Snow along the top of something straight: two deep in the middle, a pixel in from its ends. */
export function capWinter(x: number, y: number, w: number, snow: number, deep = 2) {
  if (w < 4) return;
  at(snow, () =>
    drawProp(
      custom(`kart winter cap ${w} ${deep}`, w, deep, (px, py) => {
        const edge = Math.min(px, w - 1 - px);
        if (py === deep - 1) return edge < 1 ? null : px > w - 4 ? LIES[2] : LIES[1];
        if (edge < 3 + (deep - 1 - py) || wave(px / 5 + w, 7) < 0.34) return null;
        return LIES[0];
      }),
      x,
      y - deep,
      w
    )
  );
}
/** Any piece's snow: a line of it along every top it has (the ship, the encore's stage). */
export function pieceWinter(key: string, w: number, h: number, a: () => readonly (string | null)[], x: number, y: number, snow: number) {
  at(snow, () =>
    drawProp(
      custom(`kart winter ${key}`, w, h, (px, py) => {
        const g = a();
        const solid = (i: number, j: number) => i >= 0 && i < w && j >= 0 && j < h && g[j * w + i] !== null;
        if (solid(px, py)) return solid(px, py - 1) || (!solid(px - 1, py) && !solid(px + 1, py)) ? null : hash(px, py, 127, 31) < 0.8 ? LIES[1] : LIES[2];
        return solid(px, py + 1) && solid(px - 1, py + 1) && solid(px + 1, py + 1) && !solid(px, py) && wave(px / 5, 4) > 0.4 ? LIES[0] : null;
      }),
      x,
      y,
      w
    )
  );
}

/** The boards of the map, as the page laid them last (`stationBoards` in `kartArt.ts` is handed them): their tops carry snow. */
export const laid: { boards: readonly { cx: number; w: number; y: number }[] } = { boards: [] };
export function boardsWinter(snow: number) {
  if (snow) for (const b of laid.boards) if (b.cx + b.w > view.camX && b.cx - b.w < view.camX + view.w) capWinter(Math.round(b.cx - b.w / 2) + 1, b.y, Math.round(b.w) - 2, snow, b.y > LINE_Y ? 1 : 2);
}

/**
 * Snow keeps the night's light, where the hour's tint takes it down with everything else: what is snow is laid again over the tint at a share
 * of itself, `draw` being the drawing of it that was.
 */
export function gleam(g: CanvasRenderingContext2D, snow: number, draw: (snow: number) => void) {
  if (!snow) return;
  target(g);
  // As the snow itself is, without the hour's edges baked in: those lie on it already.
  const was = DRESS.now;
  DRESS.now = null;
  draw(snow * GLEAM);
  DRESS.now = was;
}
const GLEAM = 0.3;
/** The stations' warm light on the snow round them after dark: on what is snow, and nothing else. */
export function warmWinter(g: CanvasRenderingContext2D, colour: string, sky: (i: number) => Sky, open: (i: number) => boolean, snow: number) {
  if (!snow) return;
  LINE.forEach((_l, i) => {
    const s = STOPS[i] - view.camX;
    if (!open(i) || s < -40 || s > view.w + 40) return;
    const { w, h } = sky(i);
    lay(
      g,
      sheet(`winter warm ${i}`, w, h, stepsOf(colour, 5, 0.42, 0.1), (px, py) => {
        const near = 1 - Math.hypot((px - w / 2) / 34, (h - 12 - py) / 30);
        const x = STOPS[i] + px - w / 2;
        if (near <= 0 || !(winterOn(i, sky(i))[py * w + px] || (h - py <= driftUp(x) && !inDip(x)))) return 0;
        return Math.ceil(near * 5);
      }),
      s - w / 2,
      LINE_Y - h - view.camY,
      snow
    );
  });
}

/** Thin ice lying out on the fjord, in the air's own pass: long, flat plates. By night the dark water shows none, and none is drawn. */
export function platesWinter(l: Lit, y: number, snow: number) {
  if (!snow || l.phase === "night") return;
  const c = sheet("winter plates", 256, 46, [rgba(ICE[0], 0.1), rgba(ICE[0], 0.2), rgba(ICE[0], 0.32)], (x, r) => {
    const n = wave(x / 19 + r * 0.9, 41) * 0.6 + wave(x / 7 - r * 0.4, 43) * 0.25 + rnd(x >> 3, r >> 1) * 0.15 - r / 150;
    const end = Math.min(x, 255 - x);
    return end < 6 ? 0 : n > 0.62 ? 3 : n > 0.55 ? 2 : n > 0.5 ? 1 : 0;
  });
  const g = l.stage.depth(0.4);
  const from = Math.round(-layerOrigin(0.4)) % 256;
  for (let x = from > 0 ? from - 256 : from; x < view.w; x += 256) lay(g, c, x, y, snow, false);
}

// --- Jul -----------------------------------------------------------------------------------------------------------------------------------
/** The light of a candle and a paper star, paler than a flame: a flame's own colour is the copper he takes (ADR 0104). */
const GLIMT = ["#ffc68c", "#ffdcb0", "#fff0cf"] as const;
const WHITE_LIGHT = "#fff3de";
/** The great tree: a spruce taller than the Barcode, behind him where the line begins, and its middle column. */
export const TREE = { x: 63, w: 39, h: 73 };
const NEEDLES = [mix(PLANTS.spruce, INK, 0.45), mix(PLANTS.spruce, INK, 0.2), PLANTS.spruce, "#3f6e48"];
interface Spruce {
  px: (string | null)[];
  /** Its lights, from its middle and up from its foot. */
  lights: [number, number][];
}
let spruce: Spruce | null = null;
/** The tree, worked out once: whorls of branches that hang and lift at their tips, each longer than the one over it, laden with snow; a string of lights along each. */
export function jultre(): Spruce {
  if (spruce) return spruce;
  const { w, h } = TREE;
  const mid = w >> 1;
  const px = new Array<string | null>(w * h).fill(null);
  const lights: [number, number][] = [];
  const dot = (dx: number, up: number, c: string) => {
    const x = mid + dx;
    const y = h - up;
    if (x >= 0 && x < w && y >= 0 && y < h) px[y * w + x] = c;
  };
  for (let up = 1; up < 8; up++) dot(0, up, PLANTS.spruceTrunk), dot(1, up, mix(PLANTS.spruceTrunk, INK, 0.3)), dot(-1, up, PLANTS.bark);
  // From the lowest whorl up, so each lies over the one under it.
  const top = h - 7;
  const whorls: number[] = [];
  for (let up = 6, gap = 8.4; up < top - 3; up += gap, gap = Math.max(4, gap - 0.52)) whorls.push(Math.round(up));
  whorls.forEach((foot, n) => {
    const reach = Math.max(2, (top - foot) * 0.235 + 0.6);
    const tall = Math.round((whorls[n + 1] ?? top) - foot + 5);
    for (let u = 0; u < tall; u++) {
      const k = 1 - u / tall;
      for (const side of [-1, 1]) {
        const long = reach * k ** 0.8 + (hash(foot + u, side, 127, 40) - 0.5) * 2;
        for (let j = 0; j <= long; j++) {
          // The branch hangs toward its tip.
          const hang = Math.round((j / reach) ** 2 * 2.4);
          const x = side * j;
          const tip = j > long - 2;
          const n0 = hash(x + 40, foot + u, 127, 41);
          const tone = u < 2 && !tip ? 0 : tip ? (side < 0 ? 3 : 2) : n0 < 0.3 ? 1 : side < 0 ? (n0 > 0.8 ? 3 : 2) : n0 > 0.86 ? 2 : 1;
          dot(x, foot + u - hang, NEEDLES[tone]);
          // Snow where a branch comes out from under the one above.
          if (tip && u > 1 && j > 2 && n0 > 0.36) dot(x, foot + u - hang, side < 0 ? LIES[1] : LIES[2]);
        }
      }
    }
    // The lights follow the branch's hang, closer toward the top.
    const step = Math.max(3, Math.round(reach / 2.6));
    for (let j = -Math.floor(reach - 1); j <= reach - 1; j += step) lights.push([Math.round(j + (n % 2) * 1.5), foot + 1 - Math.round((j / reach) ** 2 * 2.4) + (n % 3 === 0 ? 1 : 0)]);
  });
  for (const [dx, up] of lights) dot(dx, up, WHITE_LIGHT);
  // The snow round its foot.
  for (let dx = -9; dx <= 9; dx++) for (let up = 1; up <= Math.round(3.4 - (dx / 7) ** 2 + wave(dx / 3, 12)); up++) dot(dx, up, up === 1 ? LIES[2] : LIES[1]);
  for (const [dx, up] of STAR5) dot(dx, top + 2 + up, GLIMT[1]);
  dot(0, top + 3, GLIMT[2]);
  return (spruce = { px, lights });
}
/** A star of five by five, from its middle: dx, up. */
const STAR5: readonly (readonly [number, number])[] = [[0, 3], [-2, 1], [-1, 1], [0, 1], [1, 1], [2, 1], [0, 2], [-1, 0], [0, 0], [1, 0], [-1, -1], [1, -1]];

/** Paper stars and seven-armed candlesticks, each in a window of its place: the window's left column from the station's middle, its sill up from the line. */
type Hung = readonly [i: number, kind: "star" | "stake", dx: number, up: number];
export const HUNG: readonly Hung[] = [
  [0, "star", 5, 4],
  [0, "stake", -5, 2],
  [1, "star", 12, 9],
  [3, "stake", -21, 4],
  [3, "stake", 14, 4],
  [5, "star", -18, 8],
  [7, "stake", -4, 8],
  [8, "stake", 0, 21],
  [9, "star", -20, 3],
  [9, "stake", -5, 4],
  [10, "star", -10, 2]
];
const SHAPES = {
  star: ["...a...", "..aba..", "abbcbba", ".abcba.", ".abbba.", ".ab.ba.", ".a...a."],
  stake: ["...c...", "..cic..", ".ciiic.", "ciiiiic", "sssssss"]
} as const;
const INKS: Record<string, string> = { a: GLIMT[0], b: GLIMT[1], c: GLIMT[2], i: "#a99474", s: PALETTE.woodDark };
/** One of them in its window: dark glass a pixel round it, a pale frame's foot; lit only after dark (`julLit`). */
const hungCell = (kind: Hung[1]) => {
  const rows = SHAPES[kind];
  const w = rows[0].length + 2;
  const h = rows.length + 2;
  return { w, h, at: (x: number, y: number) => INKS[rows[y - 1]?.[x - 1]] ?? (y === h - 1 ? "#d5dae0" : (x === 0 || x === w - 1) && y === 0 ? null : "#2f3a46") };
};
/** What stands in a place's windows, over its skyline. */
export function windowsJul(i: number, x: number, g: number, jul: number) {
  if (jul)
    at(jul, () => {
      for (const [n, kind, dx, up] of HUNG) {
        if (n !== i) continue;
        const { w, h, at: cell } = hungCell(kind);
        drawProp(custom(`kart jul ${kind}`, w, h, cell), x + dx - 1, g - up - h + 2, w);
      }
    });
}

const SHEAF = { x: 12, w: 15, h: 42 };
const STRAW = ["#b09a66", "#cdb679", "#d9c48a", "#ecdcae"];
/** A sheaf of oats on its pole, for the birds. */
function sheafCell(x: number, y: number): string | null {
  const dx = x - 7;
  const up = SHEAF.h - y;
  const tie = 27;
  if (up >= tie - 6 && up <= tie + 13) {
    const over = up - tie;
    // Bound at its waist, its ears hanging out over it, the cut stalks under.
    const half = over < 0 ? 1.5 - over * 0.42 : 1.4 + over * 0.42 - Math.max(0, over - 9) * 0.5;
    const n = hash(x, y, 127, 50);
    if (over === 0 && Math.abs(dx) <= 1) return PLANTS.bark;
    if (Math.abs(dx) <= half + (n - 0.5)) return over > 6 && n > 0.6 ? STRAW[3] : dx < -half / 3 ? STRAW[2] : n < 0.3 ? STRAW[0] : dx > half / 2 ? STRAW[0] : STRAW[1];
    // Ears that hang free of the rest.
    if (over > 4 && Math.abs(dx) <= half + 2 && n > 0.72) return STRAW[over & 1 ? 1 : 2];
  }
  if (up === tie + 14 || up === tie + 13) return Math.abs(dx) < 4 && hash(x, y, 127, 51) < 0.7 ? (up === tie + 14 ? LIES[0] : LIES[1]) : null;
  if (up > tie) return null;
  if (dx === 0) return PALETTE.wood;
  if (dx === 1) return PALETTE.woodDark;
  return up < 3 && Math.abs(dx) < 5 - up ? LIES[up === 1 ? 2 : 1] : null;
}
const FINCH = [".kkk..", "krrkk.", ".rrrgg", "..rggk", "..ww.k"];
const FINCH_INK: Record<string, string> = { k: "#22262e", r: "#b8605a", g: "#8b95a3", w: WHITE };
/** A bullfinch looking left (1) or right (-1). */
const finch = (x: number, y: number, side: number) => drawProp(custom(`kart finch ${side}`, 6, 5, (px, py) => FINCH_INK[FINCH[py][side > 0 ? px : 5 - px]] ?? null), x, y, 6);

/** The bowl on the slab by the mound's door, 23 to 26 December, and the candle beside it. */
const BOWL = [".......h", "..pbp.h.", ".ppppph.", "wwwwwwww", ".wdddww.", "..wwww.."];
const BOWL_INK: Record<string, string> = { h: mix(PALETTE.wood, WHITE, 0.25), p: "#f3ead6", b: "#f1dfa6", w: PALETTE.wood, d: PALETTE.woodDark };
const BOWL_AT = { dx: -20, up: 0 };

/** What jul puts out along the line, behind him: the tree, the sheaf with its birds. */
export function outdoorsJul(v: View, jul: number) {
  at(jul, () => {
    const { w, h, x } = TREE;
    drawProp(custom("kart jul tree", w, h, (px, py) => jultre().px[py * w + px]), x - (w >> 1), LINE_Y - h, w);
    drawProp(custom("kart jul sheaf", SHEAF.w, SHEAF.h, sheafCell), SHEAF.x - 7, LINE_Y - SHEAF.h, SHEAF.w);
    const t = view.reduced ? 0 : v.t;
    // Each looks the other way now and then, and one hops along the ears.
    finch(SHEAF.x + 1, LINE_Y - 45, Math.floor(t / 310) % 3 ? 1 : -1);
    finch(SHEAF.x - 9 + (Math.floor(t / 470) % 2), LINE_Y - 37, Math.floor(t / 390) % 2 ? 1 : -1);
  });
}
/** The bowl of porridge at the mound: it was for the one who lives there. */
export function porridge(door: { x: number; w: number } | undefined, share: number) {
  if (!door) return;
  const x = door.x + door.w / 2 + BOWL_AT.dx;
  at(share, () => {
    drawProp(custom("kart jul bowl", 8, 6, (px, py) => BOWL_INK[BOWL[py][px]] ?? null), x, DIP - BOWL_AT.up - 6, 8);
    drawProp(custom("kart jul candle", 2, 5, (px, py) => (py === 0 ? (px ? null : GLIMT[2]) : py === 4 ? "#8b95a3" : px ? "#d8d2c4" : "#f3ead6")), x - 4, DIP - 5, 2);
  });
}

/** The jul lights after dark, once the hour's tint lies on the street: they and what they fall on. Before the water is given what stands over it. */
export function julLit(l: Lit, g: CanvasRenderingContext2D, y: Shown) {
  if (y.jul) {
    const { w, h, x } = TREE;
    const sx = x - (w >> 1) - view.camX;
    if (sx < view.w && sx + w > 0) {
      const lit = sheet("jul tree lit", w, h, [rgba(WHITE_LIGHT, 0.12), rgba(WHITE_LIGHT, 0.24), rgba(WHITE_LIGHT, 0.4), WHITE_LIGHT, GLIMT[1]], (px, py) => {
        const t = jultre();
        const dx = px - (w >> 1);
        const up = h - py;
        if (STAR5.some(([a, b]) => a === dx && h - 5 + b === up)) return dx === 0 ? 4 : 5;
        if (!t.px[py * w + px]) return 0;
        let near = 99;
        for (const [a, b] of t.lights) near = Math.min(near, (a - dx) ** 2 + (b - up) ** 2);
        return near === 0 ? 4 : near === 1 ? 3 : near <= 5 ? 2 : near <= 13 ? 1 : 0;
      });
      lay(g, lit, sx, LINE_Y - h - view.camY, y.jul);
    }
    for (const [i, kind, dx, up] of HUNG) {
      const px = STOPS[i] + dx - view.camX;
      const rows = SHAPES[kind];
      if (px > view.w || px < -12) continue;
      const w = rows[0].length;
      const c = sheet(`jul ${kind} lit`, w + 8, rows.length + 8, [rgba(GLIMT[0], 0.1), rgba(GLIMT[0], 0.22), GLIMT[0], GLIMT[1], GLIMT[2]], (a, b) => {
        const s = rows[b - 4]?.[a - 4];
        if (s === "a" || s === "b" || s === "c") return s === "a" ? 3 : s === "b" ? 4 : 5;
        const d = Math.hypot((a - 3.5 - w / 2) / (w / 2 + 4), (b - 3.5 - rows.length / 2) / (rows.length / 2 + 4));
        return d < 0.7 ? 2 : d < 1 ? 1 : 0;
      });
      lay(g, c, px - 4, LINE_Y - up - rows.length + 1 - 4 - view.camY, y.jul);
    }
  }
  const door = l.v.doors.get("maze");
  if (y.porridge && door) {
    const x = door.x + door.w / 2 + BOWL_AT.dx - 4 - view.camX;
    const top = DIP - 5 - view.camY;
    lay(g, glow("jul candle", 15, stepsOf(GLIMT[1], 6, 0.42, 0.04), 0.8, 0.06), x - 15, top - 12, y.porridge);
    lay(g, sheet("jul flame", 1, 1, [GLIMT[2]], () => 1), x, top, y.porridge);
    // It is still warm.
    if (l.lively && !view.reduced)
      for (let k = 0; k < 3; k++) {
        const up = (l.t * 0.05 + k * 5) % 15;
        lay(g, sheet("jul steam", 1, 1, ["#e8eef6"], () => 1), x + 8 + Math.sin(up * 0.5 + k) * 1.2, DIP - 8 - up - view.camY, y.porridge * 0.4 * (1 - up / 15), false);
      }
  }
}
/** The tree's light in the air behind it, and long and broken in the fjord under it: on the layer the stations' own light is laid on. */
export function julAir(l: Lit, g: CanvasRenderingContext2D, water: number, jul: number) {
  const x = TREE.x - view.camX;
  if (!jul || x < -60 || x > view.w + 60) return;
  lay(g, glow("jul tree", 44, stepsOf(GLIMT[1], 12, 0.34, 0.012), 1.1, 0.04), x - 44, LINE_Y - 34 - 48 - view.camY, jul, false);
  g.fillStyle = WHITE_LIGHT;
  for (const [n, [dx, up]] of jultre().lights.entries()) {
    const y = Math.round(water + up * 0.82);
    for (let k = 0; k < 2 - (n & 1); k++) {
      const s = Math.sin(l.t * 0.03 + n * 2.1 + k * 1.7);
      g.globalAlpha = jul * (0.52 - k * 0.16) * (0.62 + 0.38 * s);
      g.fillRect(Math.round(x + dx + Math.sin(l.t * 0.021 + up * 0.4 + k) * (0.6 + up * 0.012)), y + k * 3, k ? 1 : 2, 1);
    }
  }
  g.globalAlpha = 1;
}

// --- 17 May --------------------------------------------------------------------------------------------------------------------------------
/** The flag small enough for a pole on the bridge: 9 by 7, its cross nearer the pole, in three waves. */
const SMALL = [0, 1, 2].map((k) => (x: number, y: number) => {
  const r = y - 1 - Math.round(Math.sin(x * 0.8 - k * 2.1) * 0.6 * Math.min(1, x / 3));
  if (r < 0 || r > 6) return null;
  if (x === 3 || r === 3) return FLAG.blue;
  return x === 2 || x === 4 || r === 2 || r === 4 ? FLAG.white : FLAG.red;
});
const BIRCH_W = 11;
const BIRCH_H = 30;
const LEAF = ["#6f9150", "#8fae5e", "#a9c46a"];
/** A young birch cut and set up by a door, as it is on that day: a thin white stem, its first leaves out. */
function birchCell(x: number, y: number): string | null {
  const up = BIRCH_H - y;
  const dx = x - 5 - Math.round(Math.sin(up / 9) * 0.8);
  const n = hash(x, y, 127, 70);
  if (up > 9) {
    const half = 1.4 + 3.4 * Math.sin((Math.min(1, (up - 9) / 20) ** 0.8) * Math.PI);
    if (Math.abs(dx) <= half && n < (dx === 0 ? 0.55 : 0.8)) return LEAF[n < 0.22 ? 0 : dx < 0 || n > 0.6 ? 2 : 1];
  }
  if (dx === 0 && up < 27) return up % 5 === 2 ? "#4a4641" : up < 3 ? "#b9b6ac" : "#e7e3da";
  // Twigs out to the leaves.
  return up > 8 && up < 24 && Math.abs(dx) === 1 && up % 4 === 0 ? "#8d8478" : null;
}
/** Flags on every open station and along the viaduct, and a birch by each door. */
export function flagsMay(v: View, cols: number, open: (i: number) => boolean, share: number) {
  at(share, () => {
    const t = view.reduced ? 0 : v.t;
    const seen = (x: number) => x > view.camX - 24 && x < view.camX + view.w + 24;
    LINE.forEach((_l, i) => {
      // To the left of its place, over its roofs, where nothing of the rune's stone is.
      const x = STOPS[i] - 27;
      if (!open(i) || !seen(x)) return;
      R(x, LINE_Y - 38, 1, 38, METAL.flagpole);
      R(x, LINE_Y - 39, 1, 1, METAL.brass);
      flagFlying(x + 1, LINE_Y - 39, t, 14);
    });
    const end = open(LINE.length - 1) ? cols * TILE : (LINE_1_END + 1) * TILE;
    // Between the lamps, and none where a station's own stands or a door is.
    for (let x = 4.5 * TILE; x < end; x += 3 * TILE) {
      if (inDip(x) || !seen(x) || Math.abs(x - GATE_COL * TILE - 8) < 24 || STOPS.some((s, i) => (open(i) && Math.abs(s - 27 - x) < 14) || Math.abs(s - x) < 11)) continue;
      const k = Math.floor((t + x) / 15) % 3;
      R(x, LINE_Y - 17, 1, 17, METAL.flagpole);
      drawProp(custom(`kart may flag ${k}`, 9, 9, SMALL[k]), x + 1, LINE_Y - 18, 9);
    }
    for (const [id, off] of [["home", 8], ["maze", 13]] as const) {
      const d = v.doors.get(id);
      if (!d) continue;
      for (const side of [-1, 1]) drawProp(custom(`kart may birch ${side}`, BIRCH_W, BIRCH_H, (px, py) => birchCell(side > 0 ? BIRCH_W - 1 - px : px, py)), (side < 0 ? d.x - off : d.x + d.w + off) - 5, d.bottom - BIRCH_H, BIRCH_W);
    }
  });
}
/** The ship dressed from stem to stern over her masthead: small flags of the day's three colours on one line. */
export function dressed(x: number, y: number, w: number, share: number) {
  at(share, () => {
    const mast = x + w / 2;
    for (let k = 0; k <= 22; k++) {
      const f = k / 22;
      const px = Math.round(x - 5 + f * (w + 12));
      // Two lines down from the masthead, each hanging a little.
      const g = Math.abs(px - mast) / (w / 2 + 6);
      const py = Math.round(y - 31 + g * 16 + Math.sin(g * Math.PI) * 3);
      R(px, py, 1, 1, METAL.wire);
      if (Math.abs(px - mast) < 2) continue;
      R(px, py + 1, 2, 3, [FLAG.red, FLAG.white, FLAG.blue][k % 3]);
      R(px, py + 4, 1, 1, [FLAG.red, FLAG.white, FLAG.blue][k % 3]);
    }
  });
}

// --- Midsummer's eve -----------------------------------------------------------------------------------------------------------------------
/** Where the fires burn on the far shore, in that layer's own pixels: two or three in a view held upright, five or six in one on its side, and where they can the gaps between the places. */
const FIRES = [-166, -78, -23, 82, 160, 218, 326, 436];
const FLAME = ["#ffe9c0", "#f4d68a", "#e95d2b"] as const;
const FLAMES = 4;
const FLAME_SMOKE = { day: "#8f97a8", dark: "#aab2cc" } as const;
/** One picture of a fire of logs: a tongue or two of flame over its dark foot. */
const flameAt = (k: number) => (x: number, y: number) => {
  const up = 11 - y;
  if (up === 1) return x > 0 && x < 8 ? 4 : 0;
  const lean = Math.sin(up * 0.7 + k * 1.6) * 0.8;
  const tall = 8.2 + Math.sin(k * 1.9) * 1.6;
  const half = up > tall ? 0 : 3.4 * (1 - (up - 1) / tall) ** 0.75 + 0.2;
  const d = Math.abs(x - 4 - lean);
  if (up > tall || d > half) return 0;
  return d < half * 0.36 && up < tall * 0.6 ? 1 : d < half * 0.75 ? 2 : 3;
};
/** Bonfires on the far shore, each with its smoke going up into the light night, and its road over the water. */
export function firesMidsummer(l: Lit, shore: number, share: number) {
  if (!share || l.keep) return;
  const land = l.stage.depth(0.2);
  const water = l.stage.depth(0.4);
  const f = view.reduced ? 1 : 0.2;
  const o = Math.floor(layerOrigin(0.2));
  const y = shore - view.camY;
  FIRES.forEach((at0, i) => {
    const x = at0 - o;
    if (x < -40 || x > view.w + 40) return;
    // On the bank where it stands high, else on the slope behind it: over the line, so it is seen between the places.
    const foot = Math.min(y - 3 - Math.round(bank(at0 / f)), LINE_Y - 5 - view.camY);
    lay(land, glow("fire", 17, stepsOf(FLAME[1], 8, 0.44, 0.03), 0.86, 0.06), x - 17, foot - 4 - 15, share, false);
    // Its smoke: thin, leaning with the air off the fjord, wider and fainter as it goes up.
    for (let k = 0; k < 26; k++) {
      const up = (k * 2 + (l.t * 0.045 + i * 0.7)) % 52;
      const w = 1 + Math.round(up / 15);
      land.globalAlpha = share * 0.34 * (1 - up / 54) * Math.min(1, up / 5);
      land.fillStyle = FLAME_SMOKE[l.phase === "day" ? "day" : "dark"];
      land.fillRect(Math.round(x + up * 0.36 + Math.sin(up * 0.16 - l.t * 0.008 + i) * (0.5 + up * 0.03)), Math.round(foot - 7 - up), w, 2);
    }
    land.globalAlpha = 1;
    const k = (Math.floor(l.t / 10) + i) % FLAMES;
    lay(land, sheet(`fire ${k}`, 9, 11, [...FLAME, "#3a2c2a"], flameAt(k)), x - 4, foot - 10, share, false);
    road(water, l.t, x, y + 3, y + 3 + (l.tall ? 58 : 44), [2, 6], [0.24, 0.4, 0.56, 0.72].map((a) => rgba(FLAME[1], a)), 61 + (i % 2), 2, false, share * (l.phase === "day" ? 0.55 : 0.9));
  });
}

/** The colours of the places round the windows that have a light in them, their snow with them. */
function roundWindows(sky: (i: number) => Sky): string[] {
  const out = new Set<string>();
  for (const [i, kind, dx, up] of HUNG) {
    const s = sky(i);
    const rows = SHAPES[kind];
    for (const a of [s.a, winterOn(i, s)])
      for (let y = -4; y < rows.length + 4; y++)
        for (let x = -4; x < rows[0].length + 4; x++) {
          const px = s.w / 2 + dx + x;
          const py = s.h - up - rows.length + 1 + y;
          const c = px >= 0 && px < s.w && py >= 0 && py < s.h ? a[py * s.w + px] : null;
          if (c) out.add(c);
        }
  }
  return [...out];
}
/** What the winter paints on the far ridge and along the far shore: over the water's edge, where no road of light on the water lies. */
export const FAR_SNOW: readonly string[] = [...RIDGE, ...ICE];
/** Snow is laid on itself alone (`gleam`), so each of its colours is held on its own. */
const onItself = (share: number, ...cs: string[]): Laid[] => cs.map((c) => [c, share, { on: [c] }]);
/** What the days lay on the fjord, and the most of each: the rockets and jul's lights on the winter's dark water, the bonfires on the summer's. */
export const ON_WATER: Record<"rockets" | "jul" | "fires", readonly (readonly [colour: string, most: number])[]> = {
  rockets: [...new Set(Object.values(FIRE).flat())].map((c) => [c, 0.9] as const),
  jul: [[WHITE_LIGHT, 0.6], [GLIMT[1], 0.4], [ICE[0], 0.32]],
  fires: [[FLAME[1], 0.72], [FLAME_SMOKE.day, 0.34], [FLAME_SMOKE.dark, 0.34]]
};
/** How much of `COLD` winter's water takes, for the test that holds the lights on it. */
export const WINTER_WATER = [COLD, 0.58] as const;
/**
 * The most of each colour the days lay at an hour (`Fall.most`). What lies on the fjord lies on water the winter has darkened, which no
 * painted colour says: it is named here, and held on that water by a test of its own (`palette.test.ts`, "on the fjord as it is that day").
 */
export function daysMost(phase: Phase, sky: (i: number) => Sky): Record<"air" | "wall", readonly Laid[]> {
  const dark = phase === "night";
  const day = phase === "day";
  const water = (rows: readonly (readonly [string, number])[]): Laid[] => rows.map(([c, a]) => [c, a, { on: [] }]);
  return {
    air: [...water(ON_WATER.fires), ...(day ? [[ICE[0], 0.32, { on: [] }] as Laid] : water(ON_WATER.jul)), ...(dark ? [...water(ON_WATER.rockets), ...onItself(GLEAM / 2, ...RIDGE)] : [])],
    wall: [
      ...(dark ? onItself(GLEAM, ...LIES, ...ICE, "#8f9aa6", "#5d7079", "#44594d", "#5a7462", "#dfeaf6", "#c4d6e6") : []),
      // A star's and a candlestick's light on the wall round their window, and the tree's on its own branches.
      ...(day ? [] : ([[GLIMT[0], 0.22, { get on() { return roundWindows(sky); } }], [WHITE_LIGHT, 0.4, { on: NEEDLES }]] as Laid[]))
    ]
  };
}
