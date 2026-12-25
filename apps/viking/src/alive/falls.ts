// Langkaia's light, in each hour it can have (order 124, ADR 0102): the first level's, so it comes with feel's file. It follows Oslo's own
// hour (`sky: null`), so its light is the harbour's as it is outside: by night the Opera lit from inside, the moon's road on the fjord,
// the sheds' and the saunas' windows; by day the sun on white marble; at evening the glass on fire; at twilight the last cool light.
import { TILE } from "@larshansen/pixelkit/config";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { view } from "@larshansen/pixelkit/paint";
import type { Fall } from "../levels/types";
import { across, cast, farRow, glow, inWater, lamps, lay, mirror, onlyWater, pane, paneLeft, pools, rgba, ripples, rnd, road, sheet, stepsOf, sun, thrown, tops, waters, wave, windows, type Edges, type Lit, type Pane, byWindow } from "./falling";
import { BILL } from "./invasion";
import { ring } from "./ring";

type G = CanvasRenderingContext2D;
const WATER = 16 * TILE;
/** The ramp of white marble over the glass foyer: from (112, 144) down to the quay at (336, 256). */
const ROOF = { x0: 7 * TILE, y0: 9 * TILE, x1: 21 * TILE, y1: WATER };
const roofAt = (x: number) => ROOF.y0 + ((x - ROOF.x0) * (ROOF.y1 - ROOF.y0)) / (ROOF.x1 - ROOF.x0);

// --- Night ----------------------------------------------------------------------------------------------------------------------------------
const WARM = "#ffcf9a";
const MOON = "#d6dfef";
const PINK = "#ff9ad0";

/** Whether (x, y) of the world is behind the glamour's sign on the roof, which stands in front of what is lit. */
const behindSign = (x: number, y: number) => x >= BILL.x && x < BILL.x + BILL.w && y >= BILL.y && y < BILL.y + BILL.h;

/**
 * The foyer by night, behind its glass: the great curved wall of oak, lit from under and between its slats, the galleries going round it,
 * lamps, and a few people standing about in the interval. Each pane of the glass holds its own share of it.
 */
function foyer(): HTMLCanvasElement {
  const W = ROOF.x1 - ROOF.x0;
  const H = WATER - ROOF.y0;
  const warm = [rgba("#e2a184", 0.2), rgba("#eeb48e", 0.32), rgba("#f6c79c", 0.46), rgba("#fad6ae", 0.62), rgba("#fde6c8", 0.82), "rgba(18, 16, 34, 0.6)", "rgba(18, 16, 34, 0.34)"];
  const people = [30, 37, 62, 88, 95, 128, 150, 158, 171].map((x, i) => ({ x, h: 9 + (i % 3) }));
  return sheet("foyer", W, H, warm, (x, y) => {
    const s = Math.round(((x + 0.5) * H) / W) + 4;
    const wx = x + ROOF.x0;
    if (y < s || wx % 6 === 0 || behindSign(wx, y + ROOF.y0)) return 0;
    if ((y + ROOF.y0 - (9 * TILE + 8)) % 10 === 0) return 0;
    const up = H - 1 - y;
    // The people, dark against the light, on the floor.
    for (const p of people) {
      const d = x - p.x;
      if (d >= 0 && d < 3 && up < p.h - (d === 1 ? 0 : 2)) return 6;
    }
    // The galleries' edges, curving round the wall.
    for (const [k, c] of [[30, 0.0009], [58, 0.0012]] as const) {
      const g = k + (x - 70) ** 2 * c;
      if (up >= g && up < g + 2) return 7;
    }
    // The wall of oak: a wave whose foot goes in and out, its slats lit between, brightest low down.
    const turn = Math.sin(up / 17);
    const oak = x < 128 + 14 * turn - up * 0.25;
    const low = 1 - up / 118;
    const slat = oak ? (Math.floor((x + 4 * turn) / 2) % 2 ? 0 : 0.8) : 0;
    const own = rnd(Math.floor(wx / 6), Math.floor((y + ROOF.y0) / 10)) * 0.9;
    const lamp = up > 20 && up < 24 && x % 24 === 9 ? 3 : 0;
    const round = oak ? 1.2 - Math.abs(x - 64) / 90 : 0;
    return Math.max(1, Math.min(5, Math.round(0.6 + low * 2.4 + slat + own + round + lamp)));
  });
}

/**
 * The marble block under the stage tower: a plain white face as large as a house, so light and shade draw it. The tower's shade lies over it
 * with a straight edge, away from the light; its right side, by the glass, takes the foyer's warmth after dark (`warm`).
 */
function block(key: string, light: readonly string[], shade: readonly string[], warm: readonly string[] = []): HTMLCanvasElement {
  const W = 7 * TILE;
  const H = 11 * TILE;
  const n = light.length;
  const m = shade.length;
  return sheet(`marble ${key}`, W, H, [...light, ...shade, ...warm], (x, y) => {
    const right = W - 1 - x;
    // The glass's own light round the corner: upright bands, their edges the joints of the stone.
    if (warm.length && y > 6) {
      const reach = Math.min(1, (y - 6) / 40);
      const k = Math.floor((right + (Math.floor(y / 16) % 2) * 2) / (9 * reach + 1));
      if (k < warm.length) return n + m + warm.length - k;
    }
    // Lit where the light comes over the corner: a slope down to the left, each step a clean edge.
    const d = y * 1.1 + right * 0.62;
    if (d < 30 * n) return n - Math.floor(d / 30);
    const e = d - 30 * n - 24;
    return e < 0 ? 0 : n + Math.min(m, 1 + Math.floor(e / 34));
  });
}

/** The sign's own pink on the marble under it, and on the edge of the glass: it creeps a little way each side of it, no farther. */
function pinkOnMarble(): HTMLCanvasElement {
  const x0 = BILL.x - 26;
  const W = BILL.w + 60;
  const y0 = Math.floor(roofAt(x0));
  const H = Math.ceil(roofAt(x0 + W)) - y0 + 12;
  return sheet("pink on marble", W, H, [rgba(PINK, 0.18), rgba(PINK, 0.32), rgba(PINK, 0.5)], (x, y) => {
    const down = y - (roofAt(x0 + x) - y0);
    if (down < 0 || down > 11) return 0;
    const side = Math.max(0, BILL.x - (x0 + x), x0 + x - BILL.x - BILL.w);
    const d = side / 30 + down / 9 + (rnd(x >> 1, 6) - 0.5) * 0.16;
    return d < 0.35 ? 3 : d < 0.68 ? 2 : d < 1 ? 1 : 0;
  });
}

/** How much of the sign is lit (order 128: all of it, but the first time he is here). */
const signShare = () => (ring.on ? Math.min(1, ring.tubes / 5) * ring.fade : 1);

/** The quay's stone by night: the moon on its top, then down into the dark. */
const QUAY_NIGHT = () =>
  sheet("quay by night", 96, 74, [rgba("#080c22", 0.55), rgba("#080c22", 0.42), rgba("#080c22", 0.26), rgba(MOON, 0.12), rgba(MOON, 0.22)], (x, y) => {
    const e = y + (wave(x / 8, 3) - 0.5) * 5;
    return y < 2 ? 5 : e < 8 ? 4 : e < 20 ? 0 : e < 34 ? 3 : e < 52 ? 2 : 1;
  });

const QUAY_PANE: Pane = { w: 5, long: 34, lean: 0.6, bars: 0, rows: 0, steps: stepsOf(WARM, 4, 0.42), spread: 1 };
const WINDOW_PANE = (w: number): Pane => ({ w, long: 26, lean: 0.35, bars: 1, rows: 1, steps: stepsOf(WARM, 4, 0.42), spread: 4 });
/** The warm light of a window on the wall round it: close, and more under it than over. */
const HALO = stepsOf(WARM, 3, 0.24);

const NIGHT_EDGES: Partial<Record<"far" | "mid" | "between" | "back", Edges>> = {
  mid: { side: 1, top: true, lit: rgba("#eef4ff", 0.6), soft: [rgba("#dfe8fb", 0.14), 3], shade: [["rgba(6, 8, 30, 0.35)", 4]] },
  between: { side: 1, top: true, lit: rgba("#eef4ff", 0.75), soft: [rgba("#dfe8fb", 0.18), 2], shade: [["rgba(6, 8, 30, 0.35)", 2]] },
  back: { side: 1, top: true, lit: rgba("#eef4ff", 0.7), soft: [rgba("#dfe8fb", 0.16), 3], shade: [["rgba(6, 8, 30, 0.35)", 3]] }
};

/** Every lit window of the street's backdrop that is a pane of glass (not a sign's tubes, a strip or the T). */
const glass = () => windows.filter((w) => w.kind === "window" && !w.own && w.h > 3 && w.w > 5);

/** The stage tower's right side takes the light: an edge, and the plates beside it. */
function towerEdge(g: G, colour: string) {
  const x = 5 * TILE + 8 - view.camX;
  if (x <= 0) return;
  g.fillStyle = colour;
  g.fillRect(x - 1, 5 * TILE - view.camY, 1, 4 * TILE);
  for (let y = 0; y < 4 * TILE; y += 4) g.fillRect(x - 4 - (y % 8 ? 3 : 0), 5 * TILE + y - view.camY, 2 + (y % 8 ? 3 : 0), 1);
}

/** What the foyer's own light lies on, and nothing else: the glass it stands behind, the marble round it and the stage tower's plates. */
const FOYER = { on: ["#e6ecef", "#d4dde1", "#c9d3d8", "#f3f2ee", "#c9c8c0", "#557985", "#8fb0bb", "#d6d5cd", "#e4e3dc"] };

const night: Fall = {
  edges: NIGHT_EDGES,
  him: { colour: "#ffd28a", shade: "#0d1230", side: 1, at: (_l, x, y) => byWindow(x, y, 36) },
  most: {
    air: [["#d6dfef", 0.55, { not: ["#5f8458", "#4b6e46"] }], ["#ffcf9a", 0.2]],
    wall: [["#fde6c8", 0.82, FOYER], ["#fad6ae", 0.62, FOYER], ["#121022", 0.6], ["#ff9ad0", 0.5, FOYER], ["#f6c79c", 0.46, FOYER], ["#d6dfef", 0.34], ["#eeb48e", 0.32, FOYER]],
    ground: [["#080c22", 0.55], ["#0d1230", 0.42], ["#ffcf9a", 0.42], ["#d6dfef", 0.3]]
  },
  air(l) {
    const mid = l.stage.depth(0.2);
    const top = farRow(WATER - 18, 0.2);
    if (!l.keep?.has(0.2)) {
      // The town across the water, upside down in it; and the moon's road, from the far shore to the quay.
      mirror(mid, top, 16, 2.4, 0.6, l.t);
      road(mid, l.t, view.w * 0.78, top + 1, Math.max(top + 40, l.him + 50), [5, 34], [rgba(MOON, 0.3), rgba(MOON, 0.55), rgba("#f6f8fc", 0.9)], 4, 1);
    }
    // The lamps along the quay stand in their own light.
    const near = l.stage.depth(0.8);
    for (const w of lamps) if (w.kind === "lamp") lay(near, glow("lamp", 20, stepsOf(WARM, 4, 0.2), 1, 0.08), w.x + w.w / 2 - 20, w.y + w.h / 2 - 20, 1, false);
  },
  wall(_l, g) {
    if (view.camX < ROOF.x1) {
      lay(g, foyer(), ROOF.x0 - view.camX, ROOF.y0 - view.camY);
      const x0 = BILL.x - 26;
      lay(g, pinkOnMarble(), x0 - view.camX, Math.floor(roofAt(x0)) - view.camY, signShare());
    }
    towerEdge(g, rgba(MOON, 0.34));
    for (const w of glass()) lay(g, glow("window", 13, HALO, 1.1, 0.1), w.x + w.w / 2 - 13 - view.camX, w.y + w.h / 2 - 12 - view.camY);
  },
  ground(l, g) {
    const seen = tops(l.map);
    const y = WATER - view.camY;
    for (const s of seen) if (s.y === WATER && s.deep > TILE) across(g, QUAY_NIGHT(), -view.camX, y, 1, false, s.x0 - view.camX, s.x1 - view.camX);
    if (view.camX < ROOF.x0) lay(g, block("night", stepsOf(MOON, 2, 0.24), stepsOf("#0d1230", 3, 0.42), stepsOf(WARM, 3, 0.42)), -view.camX, ROOF.y0 - view.camY);
    // The foyer's panes, laid out over the quay one after another, the farther the longer.
    if (view.camX < ROOF.x1 + 40)
      for (let x = ROOF.x0; x < ROOF.x1; x += 6) lay(g, pane(QUAY_PANE), x + 1 - paneLeft(QUAY_PANE) - view.camX, y, (0.5 + 0.5 * rnd(x, 3)) * Math.min(1, (ROOF.x1 - x) / 70 + 0.25));
    pools(g, seen, lamps, stepsOf(WARM, 4, 0.36));
    for (const w of glass()) {
      const at = seen.find((s) => w.x + w.w / 2 >= s.x0 && w.x + w.w / 2 < s.x1 && s.y >= w.y);
      const p = WINDOW_PANE(Math.round(w.w));
      if (at && at.y - w.y < 60) lay(g, pane(p), w.x - paneLeft(p) - view.camX, at.y - view.camY, 1, true, undefined, Math.min(p.long, at.deep));
    }
    harbour(l, g, [rgba(MOON, 0.16), rgba(MOON, 0.3), rgba("#f6f8fc", 0.6)], 0.78, 0.3);
    inWater(l, g, rgba(WARM, 0.42));
  }
};

/** The harbour he runs over: the town across it turned over in it, and the sun's or the moon's road going on through it. */
function harbour(l: Lit, g: G, colours: readonly string[], x: number, town: number) {
  const w = waters(l.map);
  if (!w.length) return;
  const near = l.stage.depth(0.4);
  onlyWater(g, w, 84, (y) => {
    if (town) mirror(g, y + 2, 56, 1.4, town, l.t, near.canvas, farRow(WATER - 2, 0.4));
    road(g, l.t, view.w * x, y + 1, y + 74, [16, 34], colours, 9, 2, false);
  });
}

// --- Day ------------------------------------------------------------------------------------------------------------------------------------
const SUNNY = "#fff6dc";
const BLUE = "#2c4f96";

/** The glass by day: the sky in it, in slanting sheets of light that go over the bars, darker low down where the foyer shows through; under the marble's edge its blue shade. */
function glassDay(): HTMLCanvasElement {
  const W = ROOF.x1 - ROOF.x0;
  const H = WATER - ROOF.y0;
  return sheet("glass by day", W, H, [rgba("#ffffff", 0.14), rgba("#ffffff", 0.3), rgba("#ffffff", 0.52), rgba("#123c66", 0.2), rgba("#123c66", 0.36), rgba(BLUE, 0.5)], (x, y) => {
    const s = Math.round(((x + 0.5) * H) / W) + 4;
    if (y < s || behindSign(x + ROOF.x0, y + ROOF.y0)) return 0;
    if (y < s + 5) return 6;
    // Each pane hangs a little otherwise, so the sheets of light break from pane to pane.
    const px = Math.floor((x + ROOF.x0) / 6);
    const py = Math.floor((y + ROOF.y0 - (9 * TILE + 8)) / 10);
    const u = x + y * 0.8 + (rnd(px, py) - 0.5) * 7;
    const band = [[46, 9, 2], [60, 3, 1], [118, 16, 2], [126, 5, 3], [150, 4, 1], [206, 8, 1], [214, 3, 2]].find(([c, w]) => Math.abs(u - c) < w);
    if (band) return band[2];
    const up = H - y;
    return up < 20 ? 5 : up < 46 ? 4 : 0;
  });
}

const QUAY_DAY = () =>
  sheet("quay by day", 96, 74, [rgba("#14204a", 0.4), rgba("#14204a", 0.28), rgba("#14204a", 0.15), rgba(SUNNY, 0.16), rgba(SUNNY, 0.34)], (x, y) => {
    const e = y + (wave(x / 8, 3) - 0.5) * 5;
    return y < 2 ? 5 : e < 9 ? 4 : e < 22 ? 0 : e < 36 ? 3 : e < 54 ? 2 : 1;
  });

const DAY_EDGES = (lit: string, shade: string, k = 1): Fall["edges"] => ({
  mid: { side: 1, top: true, lit: rgba(lit, 0.5 * k), soft: [rgba(lit, 0.16 * k), 4], shade: [[rgba(shade, 0.16), 6], [rgba(shade, 0.16), 3]] },
  between: { side: 1, top: true, lit: rgba(lit, 0.6 * k), soft: [rgba(lit, 0.2 * k), 2], shade: [[rgba(shade, 0.2), 3]] },
  back: { side: 1, top: true, lit: rgba(lit, 0.6 * k), soft: [rgba(lit, 0.18 * k), 3], shade: [[rgba(shade, 0.16), 6], [rgba(shade, 0.16), 3]] }
});

const CASTS = { colour: "#1b2c66", a: 0.4, gone: 0.6, deep: 16, long: 0.34, lean: -0.9 };

const day: Fall = {
  edges: DAY_EDGES("#fffbea", "#1d3470"),
  him: { colour: "#fff8e0", shade: "#14204a", side: 1, at: () => 0.3 },
  most: {
    wall: [["#2c4f96", 0.5], ["#123c66", 0.36]],
    ground: [["#14204a", 0.4], ["#1b2c66", 0.4], ["#5b74b4", 0.34], ["#fff6dc", 0.34]]
  },
  air(l) {
    const at = sun(l, { x: 0.78, up: 96, tall: 92, r: 6, colour: "#fff3b8", glow: stepsOf("#fff8dc", 5, 0.42, 0.06), wide: 58 });
    const mid = l.stage.depth(0.2);
    if (!l.keep?.has(0.2)) road(mid, l.t, at.x, farRow(WATER - 18, 0.2) + 1, Math.max(farRow(WATER, 0.2) + 24, l.him + 50), [6, 60], [rgba("#ffffff", 0.35), rgba("#ffffff", 0.65), "#ffffff"], 4, 1);
  },
  wall(l, g) {
    if (view.camX < ROOF.x1) lay(g, glassDay(), ROOF.x0 - view.camX, ROOF.y0 - view.camY);
    towerEdge(g, rgba("#ffffff", 0.6));
    ripples(l, g, [rgba("#ffffff", 0.16), rgba("#ffffff", 0.34)], 11);
    cast(l, g, CASTS);
  },
  ground(l, g) {
    const seen = tops(l.map);
    const y = WATER - view.camY;
    for (const s of seen) if (s.y === WATER && s.deep > TILE) across(g, QUAY_DAY(), -view.camX, y, 1, false, s.x0 - view.camX, s.x1 - view.camX);
    if (view.camX < ROOF.x0) lay(g, block("day", stepsOf("#ffffff", 2, 0.6), stepsOf("#5b74b4", 3, 0.34)), -view.camX, ROOF.y0 - view.camY);
    thrown(g);
    harbour(l, g, [rgba("#ffffff", 0.14), rgba("#ffffff", 0.32), rgba("#ffffff", 0.7)], 0.78, 0.16);
  }
};

// --- Evening --------------------------------------------------------------------------------------------------------------------------------
const LOW = "#ffc596";
const PALE = "#ffe0bc";
const DUSK = "#2a2058";

/** The glass on fire: the low sun and its sky in every pane, brightest where the sun stands in it, going to violet up under the marble. */
function glassEvening(): HTMLCanvasElement {
  const W = ROOF.x1 - ROOF.x0;
  const H = WATER - ROOF.y0;
  return sheet("glass at evening", W, H, [rgba("#8a5a9a", 0.3), rgba("#c98a96", 0.42), rgba("#f2ac8a", 0.52), rgba("#ffc08a", 0.66), rgba("#ffd9ae", 0.82), rgba("#fff0d8", 0.95), rgba(DUSK, 0.6)], (x, y) => {
    const s = Math.round(((x + 0.5) * H) / W) + 4;
    const wx = x + ROOF.x0;
    if (y < s || wx % 6 === 0 || (y + ROOF.y0 - (9 * TILE + 8)) % 10 === 0 || behindSign(wx, y + ROOF.y0)) return 0;
    if (y < s + 5) return 7;
    const px = Math.floor(wx / 6);
    const py = Math.floor((y + ROOF.y0 - (9 * TILE + 8)) / 10);
    // The sun in the glass, drawn out down the panes, each hung a little otherwise.
    const u = Math.abs(x - 62 + (rnd(px, py) - 0.5) * 9) / (9 + (H - y) * 0.16);
    const low = y / H;
    const k = 1.1 + low * 2.5 + (rnd(px, py + 40) - 0.5) * 0.9 + (u < 1 ? (1 - u) * 3.4 : 0);
    return Math.max(1, Math.min(6, Math.round(k)));
  });
}
const QUAY_EVENING = () =>
  sheet("quay at evening", 96, 74, [rgba("#160f38", 0.5), rgba("#160f38", 0.36), rgba("#160f38", 0.2), rgba(LOW, 0.2), rgba(PALE, 0.42)], (x, y) => {
    const e = y + (wave(x / 8, 3) - 0.5) * 5;
    return y < 2 ? 5 : e < 8 ? 4 : e < 16 ? 0 : e < 30 ? 3 : e < 48 ? 2 : 1;
  });

const evening: Fall = {
  edges: DAY_EDGES("#ffd9ae", "#1a1244", 1.3),
  him: { colour: "#ffcf98", shade: DUSK, side: 1, at: () => 0.5 },
  most: {
    air: [["#fff0da", 0.95], ["#ffe0bc", 0.7], ["#ffc596", 0.4], ["#ffcf9a", 0.22]],
    wall: [["#fff0d8", 0.95, FOYER], ["#ffd9ae", 0.82, FOYER], ["#ffc08a", 0.66, FOYER], ["#2a2058", 0.6, FOYER], ["#f2ac8a", 0.52, FOYER], ["#c98a96", 0.42, FOYER], ["#8a5a9a", 0.3, FOYER]],
    ground: [["#fff0da", 0.75], ["#ffd2a4", 0.6], ["#160f38", 0.5], ["#33245f", 0.46], ["#ffe0bc", 0.42], ["#ffc596", 0.2]]
  },
  air(l) {
    const at = sun(l, { x: 0.62, up: 30, tall: 100, r: 9, colour: "#ffd3a0", glow: stepsOf("#ffd0a0", 6, 0.55, 0.06), wide: 84 });
    if (!l.keep?.has(0.2)) road(l.stage.depth(0.2), l.t, at.x, farRow(WATER - 18, 0.2) + 1, Math.max(farRow(WATER, 0.2) + 24, l.him + 50), [8, 52], [rgba(LOW, 0.4), rgba(PALE, 0.7), rgba("#fff0da", 0.95)], 4, 1);
    const near = l.stage.depth(0.8);
    for (const w of lamps) if (w.kind === "lamp") lay(near, glow("lamp", 16, stepsOf(WARM, 3, 0.22), 1, 0.08), w.x + w.w / 2 - 16, w.y + w.h / 2 - 16, 1, false);
  },
  wall(l, g) {
    if (view.camX < ROOF.x1) lay(g, glassEvening(), ROOF.x0 - view.camX, ROOF.y0 - view.camY);
    towerEdge(g, rgba("#ffdcb4", 0.6));
    ripples(l, g, [rgba(LOW, 0.16), rgba(PALE, 0.34)], 11);
    cast(l, g, { colour: "#160f38", a: 0.5, gone: 0.6, deep: 20, long: 0.5, lean: -1.4 });
  },
  ground(l, g) {
    const seen = tops(l.map);
    const y = WATER - view.camY;
    for (const s of seen) if (s.y === WATER && s.deep > TILE) across(g, QUAY_EVENING(), -view.camX, y, 1, false, s.x0 - view.camX, s.x1 - view.camX);
    if (view.camX < ROOF.x0) lay(g, block("at evening", stepsOf("#ffd2a4", 3, 0.6), stepsOf("#33245f", 3, 0.46)), -view.camX, ROOF.y0 - view.camY);
    thrown(g);
    pools(g, seen, lamps, stepsOf(WARM, 3, 0.26));
    harbour(l, g, [rgba(LOW, 0.2), rgba(PALE, 0.42), rgba("#fff0da", 0.75)], 0.62, 0.24);
    inWater(l, g, rgba(WARM, 0.36));
  }
};

// --- Twilight -------------------------------------------------------------------------------------------------------------------------------
const LILAC = "#d9d3ee";
const twilight: Fall = {
  edges: DAY_EDGES("#e9e4fa", "#0c1038", 1),
  him: { colour: "#ffd28a", shade: "#10164a", side: 1, at: (_l, x, y) => byWindow(x, y, 36) },
  most: {
    air: [["#d9d3ee", 0.36], ["#ffcf9a", 0.2]],
    wall: [["#fde6c8", 0.68, FOYER], ["#fad6ae", 0.51, FOYER], ["#121022", 0.5], ["#d9d3ee", 0.4], ["#f6c79c", 0.38, FOYER], ["#ff9ad0", 0.35, FOYER], ["#eeb48e", 0.27, FOYER]],
    ground: [["#080c22", 0.44], ["#ffcf9a", 0.4], ["#10164a", 0.36], ["#d9d3ee", 0.26], ["#efe9ff", 0.26], ["#d6dfef", 0.18]]
  },
  air(l) {
    if (!l.keep?.has(0.2)) {
      mirror(l.stage.depth(0.2), farRow(WATER - 18, 0.2), 16, 2.4, 0.5, l.t);
      road(l.stage.depth(0.2), l.t, view.w * 0.6, farRow(WATER - 18, 0.2) + 1, Math.max(farRow(WATER, 0.2) + 24, l.him + 50), [26, 90], [rgba(LILAC, 0.2), rgba(LILAC, 0.36), rgba("#f2eefa", 0.6)], 4, 2);
    }
    const near = l.stage.depth(0.8);
    for (const w of lamps) if (w.kind === "lamp") lay(near, glow("lamp", 20, stepsOf(WARM, 4, 0.2), 1, 0.08), w.x + w.w / 2 - 20, w.y + w.h / 2 - 20, 1, false);
  },
  wall(_l, g) {
    if (view.camX < ROOF.x1) {
      lay(g, foyer(), ROOF.x0 - view.camX, ROOF.y0 - view.camY, 0.82);
      const x0 = BILL.x - 26;
      lay(g, pinkOnMarble(), x0 - view.camX, Math.floor(roofAt(x0)) - view.camY, 0.7 * signShare());
    }
    towerEdge(g, rgba(LILAC, 0.4));
    for (const w of glass()) lay(g, glow("window", 13, HALO, 1.1, 0.1), w.x + w.w / 2 - 13 - view.camX, w.y + w.h / 2 - 12 - view.camY);
  },
  ground(l, g) {
    const seen = tops(l.map);
    const y = WATER - view.camY;
    for (const s of seen) if (s.y === WATER && s.deep > TILE) across(g, QUAY_NIGHT(), -view.camX, y, 0.8, false, s.x0 - view.camX, s.x1 - view.camX);
    if (view.camX < ROOF.x0) lay(g, block("at twilight", stepsOf("#efe9ff", 2, 0.26), stepsOf("#10164a", 3, 0.36), stepsOf(WARM, 3, 0.36)), -view.camX, ROOF.y0 - view.camY);
    if (view.camX < ROOF.x1 + 40)
      for (let x = ROOF.x0; x < ROOF.x1; x += 6) lay(g, pane(QUAY_PANE), x + 1 - paneLeft(QUAY_PANE) - view.camX, y, 0.8 * (0.5 + 0.5 * rnd(x, 3)) * Math.min(1, (ROOF.x1 - x) / 70 + 0.25));
    pools(g, seen, lamps, stepsOf(WARM, 4, 0.32));
    harbour(l, g, [rgba(LILAC, 0.14), rgba(LILAC, 0.26), rgba("#f2eefa", 0.45)], 0.6, 0.3);
    inWater(l, g, rgba(WARM, 0.4));
  }
};

export function langkaiaFalls(id: string, phase: Phase): Fall | undefined {
  return id === "langkaia" ? LIGHT[phase] : undefined;
}
const LIGHT: Partial<Record<Phase, Fall>> = { night, day, evening, twilight };
