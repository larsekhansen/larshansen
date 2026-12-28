import type { Phase } from "@larshansen/pixelkit/oslo";
import { ctx, mix, seeded, view } from "@larshansen/pixelkit/paint";
import { horizonColor } from "@larshansen/pixelkit/sky";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { TILE } from "@larshansen/pixelkit/config";
import { INK, WHITE } from "@larshansen/pixelkit/palette";
import type { SkyLook, View } from "../levels/types";
import { standsAt } from "../render/farpass";
import { custom, drawProp, known, type Piece } from "./ground";
import { come, comes } from "./comes";
import { hashed } from "./seeds";
import { skyDressed } from "./falling";
import { sped } from "./speeds";

// The upright phone (order 45). On a screen taller than it is wide the view is 216 art pixels wide or more (240 until order 84) and two and a half
// times as tall (ADR 0019); he stands two thirds of the way down above the pad (ADR 0021, 0043), so a tall sky stands over the far
// view and a tall band of what is under the ground lies below him. The kit's sky (a gradient, a sun or a moon, a few clouds, the
// stars and the northern lights at night) was made for a view about 200 high. This is the brush a level fills those two bands with,
// on an upright screen only (the page asks for it there: `art.sky`, `art.under`), so nothing changes on its side or on a desktop.
//
// The sky: what that level's sky would hold, in depth and sparingly: the air thickening toward the horizon, thin high streaks, a row
// of small far clouds low over the horizon, a winter's grey cover, stars thinning toward the horizon, the northern lights' curtains
// rising over the kit's band, far birds, a plane's trail. Drawn over the kit's sky on its canvas, in each sky's own colours (the
// sky's canvas is not tinted after dusk), from pieces painted once and copied (ADR 0036). What drifts goes by the level's clock and
// holds still with reduced motion; what is far moves with the camera at a sliver of its speed, as the kit's clouds do.
//
// Under the ground: the level's ground goes on down past the play into its own dark, a fixed depth under its surface wherever its
// body runs unbroken to the map's foot in the letters the level names (so never a tower's face or a ledge), with what lies in it
// (stones, roots, an old pipe) drawn first and darkened with it, in layers; and under a pit's foot the same dark. So it never reads
// as somewhere to go, and the pad's buttons stand on a dark ground.

/** The sky's own colours at its top and at the horizon (the kit's gradient, `pixelkit/sky.ts`). */
const TOP: Record<Phase, string> = { day: "#4f96d8", evening: "#2b3466", night: "#050a1d", twilight: "#1d2a5e" };
const LOW: Record<Phase, string> = { day: horizonColor("day"), evening: horizonColor("evening"), night: horizonColor("night"), twilight: horizonColor("twilight") };

/**
 * The colours the tall sky's pieces are painted in: the hour's (the kit's sky's), or a place's own sky's (order 82, `SkyLook`), its
 * clouds' lit colour and shade and its own top and horizon in place of the hour's. `id` names them in the pieces' keys.
 */
export interface Tone {
  id: string;
  phase: Phase;
  top: string;
  low: string;
  streak: string;
  far: string;
  cumulus: readonly [string, string, string, string, string];
  cover: readonly [string, string];
  /** What the far ridge's crest is lit toward. */
  rim: string;
}
const HOUR_TONES = new Map<Phase, Tone>();
const LOOK_TONES = new Map<SkyLook, Tone>();
/** The tone of the tall sky in an hour, under a place's own sky where it has one for that hour. */
export function toneOf(phase: Phase, look?: SkyLook): Tone {
  if (!look) {
    let t = HOUR_TONES.get(phase);
    if (!t)
      HOUR_TONES.set(
        phase,
        (t = { id: phase, phase, top: TOP[phase], low: LOW[phase], streak: streakColour(phase), far: farColour(phase), cumulus: cumulusTones(phase), cover: [coverColour(phase, 0), coverColour(phase, 1)], rim: phase === "day" ? WHITE : phase === "evening" ? "#c9a0a8" : LOW[phase] })
      );
    return t;
  }
  let t = LOOK_TONES.get(look);
  if (!t) {
    const lit = look.clouds?.lit ?? farColour(phase);
    const shade = look.clouds?.shade ?? mix(lit, look.top, 0.3);
    const id = `${phase} ${look.top} ${look.low} ${lit} ${shade}`;
    LOOK_TONES.set(
      look,
      (t = {
        id,
        phase,
        top: look.top,
        low: look.low,
        streak: mix(lit, look.top, 0.12),
        far: mix(lit, look.low, 0.15),
        cumulus: [lit, mix(lit, shade, 0.18), mix(lit, shade, 0.45), mix(lit, shade, 0.75), mix(shade, look.low, 0.3)],
        cover: [shade, mix(shade, lit, 0.3)],
        rim: lit
      })
    );
  }
  return t;
}

/** What a level's tall sky holds (each optional). */
export interface Weather {
  /** Thin high streaks of cloud (cirrus), 1 to 4. */
  streaks?: number;
  /** Small far clouds in a row low over the horizon, 1 to 6. */
  far?: number;
  /** A grey winter's cover: the upper sky drawn toward its grey, and long flat clouds under it, 1 to 3. */
  cover?: number;
  /** Stars thinning toward the horizon after dusk: how many over the upper sky. */
  stars?: number;
  /** The northern lights' curtains rising over the kit's band, where the sky has them: the world y of the horizon the page gives the kit's sky. */
  curtains?: number;
  /** Far birds: a few, or a skein of geese in a V. */
  birds?: "few" | "skein";
  /** A plane's trail across the high sky. */
  trail?: boolean;
  /** Order 86 (#256): after dusk a plane's light crossing the high sky slowly, blinking. */
  plane?: boolean;
  /** How far up the air thickens toward the horizon, in art pixels (0: none). */
  haze?: number;
  /** The level's own air at the horizon, where it has one (the haze goes toward it). */
  air?: string;
  /**
   * Fair-weather clouds nearer than the far ones, high over him, 1 to 3 (order 58): the largest at the top of the band, where an upright
   * screen looks most nearly overhead, smaller lower down toward the far ones; each lobed, lit on its top and shaded flat under its base.
   */
  near?: number;
  /** Where a level's near clouds stand and which shapes they take, so no two levels share one sky (order 58). */
  seed?: number;
  /**
   * Order 81 (G42): the far skyline lifted into the tall sky, a range of hills farther than the far layer's, pale with the air, its foot
   * behind the far view (none with 0; the hills' shape by the seed). On unless a level says no.
   */
  ridge?: number;
  /** Order 81 (G42): bands of small clouds between the high streaks and the far row, each at its own speed: how many (3 unless said; at night faint). */
  bands?: number;
  /** Order 82: the place's own skies (`LevelDef.looks`): in an hour it has one for, the tall sky takes its colours. */
  looks?: Partial<Record<Phase, SkyLook>>;
  /**
   * Order 82 (#247): how far lower the far ridge stands (art pixels), where the level's far view stands lower than most, so the ridge's
   * flat foot does not show as a stripe between its crest and the far view's hills.
   */
  ridgeDown?: number;
  /** Order 82 (#243): lit windows along the far ridge after dark, where a town lies on it: how many in the ridge's width. */
  windows?: number;
  /** Order 82 (#243): the glow over the ridge after dark and under the thin clouds: the city's (warm) where a town lies under it; the moon's unless said. */
  glow?: string;
  /**
   * Order 96 (#256): high thin cloud in bands (cirrus), by day and at evening, faint at twilight, none at night: how many bands, high over
   * him, each its own fibres drawn out along the wind and its own slow speed.
   */
  cirrus?: number;
  /** Order 96: gulls wheeling high by the sea, by day and at evening: how many (1 or 2). */
  gulls?: number;
  /**
   * Order 96: the world y of the horizon the page gives the kit's sky (`main.ts`), so the tall sky knows where the kit's moon stands: after
   * dark a soft halo round it (on a clear night; none under a cover or a look's own moon).
   */
  horizon?: number;
  /**
   * Order 137: the moon stands where the kit's does and is never lifted: a sky with a moon of its own over this one asks it (from Nordmarka's ledges the
   * far ridge hides the kit's, and there would be two).
   */
  still?: boolean;
  /**
   * Order 96: low cloud lying along the far ridge, in front of its foot, where the tall sky was a flat band of far land and air: how many.
   * By day lit on its top, at evening warm under it, after dark lit from under by the town's glow (`glow`) or touched by the moon.
   */
  low?: number;
}

/**
 * Order 96 (#256, ADR 0078): what this order adds to the tall sky (the cirrus, the gulls, the moon's halo, the low clouds lit from under,
 * the cover's bellies and seam, the trail's slow crossing), on unless `?debug&tall=0` asks to compare without it.
 */
export const TALL96 = { on: !(typeof location !== "undefined" && ((q) => q.has("debug") && q.get("tall") === "0")(new URLSearchParams(location.search))) };

/** The northern lights as a level has them for itself (order 136, `alive/dressed.ts`'s `Overhead`; `render/feel.ts` gives it): true where they are drawn. */
export const LIGHTS: { draw?: (v: View, top: number) => boolean; on?: (phase: Phase) => boolean } = {};

/** Where the sky band runs: from the top of the canvas to the row of his eyes where he stands, less a margin. */
function eyeRow(v: View) {
  return Math.round(standsAt(v) - view.camYf + 1e-6) - 10;
}

/** A far thing's x on the screen: `x0` in a span a little wider than the view, moving with the camera at `f` of its speed and drifting by `drift` a step. */
export function across(x0: number, f: number, t: number, drift: number, w: number) {
  // Held back in the speeds test while another speed is drawn (order 103): far off the screen.
  if (!sped(f)) return -1e6;
  const span = view.w + w + 40;
  const tt = view.reduced ? 0 : t;
  return ((((x0 - view.camXf * f + tt * drift) % span) + span) % span) - w - 20;
}

/** A piece in screen pixels (`drawProp` takes the world's). */
const put = (p: Piece, x: number, y: number, w: number) => void (x < view.w && x + w > 0 && drawProp(p, Math.round(x) + view.camX, Math.round(y) + view.camY, w));

// --- The pieces of the sky, painted once a sky ------------------------------------------------------------------------

/** A thin high streak: rows of one or two pixels drawn out, thinner at the ends, its upper edge a shade lighter. */
function streak(tone: Tone, k: number): Piece {
  const w = 46 + ((k * 23) % 30);
  const body = tone.streak;
  const lit = tone.phase === "night" ? body : mix(body, WHITE, 0.3);
  return custom(`sky streak ${tone.id} ${k}`, w, 4, (x, y) => {
    const r = seeded(hashed(31, k, y));
    const a = 2 + Math.floor(r() * 10) + y * 3;
    const b = w - 2 - Math.floor(r() * 10) - (3 - y) * 2;
    if (x < a || x > b) return null;
    if ((x + y * 5 + k) % 9 === 0) return null;
    return y === 0 || (y === 1 && x % 4 === 0) ? lit : body;
  });
}
function streakColour(phase: Phase) {
  return phase === "day" ? "#e7eff7" : phase === "evening" ? "#d9a7a5" : phase === "twilight" ? "#56638f" : "#121b3d";
}

/** A small far cloud low over the horizon: a flat foot, a rounded top, its underside a shade toward the horizon's air. */
function farCloud(tone: Tone, k: number): Piece {
  const w = 12 + ((k * 7) % 10);
  const h = 4 + (k % 3);
  const lit = tone.far;
  const under = mix(lit, tone.low, 0.45);
  return custom(`sky far ${tone.id} ${k}`, w, h, (x, y) => {
    const mid = (w - 1) / 2;
    const top = Math.round(Math.abs(x - mid) * (h / mid) * 0.8 - ((x * 3 + k) % 2));
    if (y < top) return null;
    return y >= h - 2 ? under : lit;
  });
}
function farColour(phase: Phase) {
  return phase === "day" ? "#f2f6fa" : phase === "evening" ? "#e7b39a" : phase === "twilight" ? "#6f7cab" : "#1c2752";
}

/**
 * A fair-weather cloud nearer than the far ones (cumulus, order 58), `w` wide: lobes rounded on a flat base, the middle ones the
 * tallest; lit along its top, a seam of shade where a lower lobe's rim lies in front of a higher one's, and shaded in rows over its
 * base toward the sky's own colour under it. Its shape by `k`.
 */
export function cumulus(tone: Tone, w: number, k: number): Piece {
  const key = `sky cumulus ${tone.id} ${w} ${k}`;
  const had = known(key);
  if (had) return had;
  const h = Math.round(w * 0.42);
  const [light, body, seam, shade, foot] = tone.cumulus;
  const r = seeded(hashed(211, k, w));
  const n = 4 + (k % 3);
  // Lobes standing on the base, the middle ones the largest; the end ones smaller, so its sides round in to a base narrower than it.
  const lobes: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i < n; i++) {
    const f = 0.12 + (0.76 * i) / (n - 1);
    const mid = 1 - Math.abs(f - 0.5) * 2;
    const rad = (h / 2) * (0.42 + 0.58 * mid) * (0.86 + r() * 0.14);
    lobes.push({ x: f * (w - 1) + (r() - 0.5) * 3, y: h - rad - (i % 2 ? 1 : 0), r: rad });
  }
  const left = lobes[0].x;
  const right = lobes[n - 1].x;
  // The lobe a pixel belongs to (the smaller and lower stands in front), n for the body between the end lobes over the base, or -1.
  const lobe = (x: number, y: number) => {
    if (y > h - 1 || x < 0 || x >= w) return -1;
    let best = -1;
    for (let i = 0; i < n; i++) {
      const l = lobes[i];
      if ((x - l.x) ** 2 + (y - l.y) ** 2 <= l.r * l.r && (best < 0 || l.y > lobes[best].y)) best = i;
    }
    if (best < 0 && x >= left && x <= right && y >= h - lobes[0].r) return n;
    return best;
  };
  return custom(key, w, h, (x, y) => {
    const me = lobe(x, y);
    if (me < 0) return null;
    // The flat base, ragged by a pixel, and the rows over it in shade.
    if (y >= h - 1) return (x * 7 + k) % 5 === 0 ? shade : foot;
    if (y >= h - 3) return shade;
    // Its top lit: the pixel over it (or up and to the left) is sky.
    if (lobe(x, y - 1) < 0 || lobe(x - 1, y - 1) < 0) return light;
    if (me === n) return seam;
    // Each lobe round: lit to its upper left, in shade to its lower right, and a seam where it lies in front of a higher one.
    const l = lobes[me];
    const dx = (x - l.x) / l.r;
    const dy = (y - l.y) / l.r;
    const behind = lobe(x + 1, y + 1);
    if (behind >= 0 && behind !== me && behind !== n && lobes[behind].y > l.y) return seam;
    const rim = dx * dx + dy * dy > 0.6;
    if (rim && dx + dy < -0.5) return light;
    if ((rim && dx + dy > 0.7) || dy > 0.62) return seam;
    return body;
  });
}
function cumulusTones(phase: Phase): [string, string, string, string, string] {
  // By day white with a blue-grey base; at evening lit warm from below, its top in the evening's violet.
  if (phase === "day") return [WHITE, "#f1f5f9", "#dde6ef", "#c8d1dc", "#bcc6d1"];
  if (phase === "evening") return ["#c9a0a8", "#a9879a", "#8f7389", "#e2a68e", "#f2bf98"];
  if (phase === "twilight") return ["#7d89b8", "#5f6c9c", "#55618f", "#4a5583", "#434d79"];
  return ["#1f2a55", "#1a2349", "#161e40", "#131a39", "#111733"];
}

/** A long flat cloud of a grey cover (stratus): its foot ragged and darker, its top uneven and lit, broken at its ends. */
export function stratus(tone: Tone, k: number): Piece {
  const w = 110 + ((k * 41) % 60);
  const h = 9;
  const grey = tone.cover[k % 2];
  const shade = mix(grey, INK, 0.14);
  const light = mix(grey, WHITE, 0.22);
  return custom(`sky stratus ${tone.id} ${k}`, w, h, (x, y) => {
    const end = Math.min(x, w - 1 - x);
    const head = Math.round(3 - Math.min(3, end / 6) + 1.5 * Math.sin(x * 0.09 + k * 3) + 1.5);
    const foot = h - 1 - Math.round(1.5 + 1.5 * Math.sin(x * 0.13 + k * 2));
    if (y < head || y > foot || (end < 10 && (x * 7 + y * 3) % 4 === 0)) return null;
    return y === head ? light : y >= foot ? shade : grey;
  });
}
function coverColour(phase: Phase, k: number) {
  return phase === "day" ? (k % 2 ? "#aebac7" : "#bec8d3") : phase === "evening" ? "#5d5676" : phase === "twilight" ? "#34406a" : "#0d1530";
}

/** The stars over the upper sky, thinning toward the horizon: a sheet as wide as any view, kept, its top at the canvas's top; `seed` its own. */
function starSheet(n: number, phase: Phase, h: number, seed = 97): Piece {
  const key = `sky stars ${n} ${phase} ${h}${seed === 97 ? "" : ` ${seed}`}`;
  const had = known(key);
  if (had) return had;
  const w = 300;
  const r = seeded(seed);
  const at = new Map<number, string>();
  const bright = phase === "twilight" ? "#e9e4d8" : "#e4e9f7";
  const dim = phase === "twilight" ? "#6f7cad" : "#8f9cc4";
  for (let i = 0; i < n; i++) {
    const x = Math.floor(r() * w);
    // Thinning: most near the top, few near the horizon.
    const y = Math.floor(Math.pow(r(), 1.8) * (h - 2));
    at.set(y * w + x, r() < 0.25 ? bright : dim);
  }
  return custom(key, w, h, (x, y) => at.get(y * w + x) ?? null, { dots: at });
}

/** Rain falling far off: thin slanting strokes under a cloud, a view's width of them, kept. */
export function rainPiece(colour: string): Piece {
  const key = `look rain ${colour}`;
  const had = known(key);
  if (had) return had;
  const w = 120;
  const h = 48;
  const r = seeded(83);
  const at = new Set<number>();
  for (let i = 0; i < 46; i++) {
    const x0 = Math.floor(r() * w);
    const y0 = Math.floor(r() * (h - 8));
    const n = 4 + Math.floor(r() * 5);
    for (let k = 0; k < n; k++) at.add((y0 + k) * w + ((x0 - (k >> 1) + w) % w));
  }
  return custom(key, w, h, (x, y) => (at.has(y * w + x) ? colour : null));
}

/** The moon's light after dark, and the twilight's last light low in the north (order 82, #243): what thin clouds are lit by. */
const MOONLIT: Partial<Record<Phase, string>> = { night: "#7d8bb8", twilight: "#c3b4d2" };

/**
 * A thin cloud after dark (order 82, #243): a long lens of cloud eight rows high at most, thinning to its ragged ends, its body a little
 * lighter than the sky round it, its top lit by the moon (or the twilight's last light), its foot by `glow` where a city lies under it.
 */
function wisp(tone: Tone, k: number, glow: string | undefined): Piece {
  const w = 70 + ((k * 37) % 60);
  const h = 6 + (k % 3);
  const moon = MOONLIT[tone.phase] ?? tone.rim;
  const body = mix(tone.top, moon, 0.3);
  const lit = mix(body, moon, 0.5);
  const foot = glow ? mix(body, glow, 0.45) : mix(body, tone.top, 0.3);
  return custom(`sky wisp ${tone.id} ${k} ${glow ?? ""}`, w, h, (x, y) => {
    // Its thickness along it: a lens, ragged by a slow wave and a pixel here and there.
    const f = Math.sin((Math.PI * x) / (w - 1));
    const thick = Math.round(h * Math.pow(Math.max(0, f), 0.6) * (0.7 + 0.3 * Math.sin(x * 0.13 + k)) + ((x * 7 + k) % 5 === 0 ? -1 : 0));
    const from = h - thick;
    if (y < from) return null;
    return y === from ? lit : y === h - 1 ? foot : body;
  });
}

/** A plane's trail: a line a pixel wide drawn out and sloping a little, wider and fainter behind it, the plane a lit point at its head. */
function trail(tone: Tone): Piece {
  const w = 120;
  const h = 14;
  const line = tone.phase === "day" ? "#f4f7fa" : "#e3b6a6";
  const old = mix(line, tone.top, 0.22);
  return custom(`sky trail ${tone.id}`, w, h, (x, y) => {
    const at = Math.round(h - 2 - x * 0.1);
    if (x > w - 3 && y === at) return x === w - 1 ? WHITE : line;
    if (y === at) return x < 40 ? old : line;
    // Behind the plane it spreads, faintly.
    if (x < 60 && y === at + 1 && x % 3 !== 0) return old;
    return null;
  });
}

/**
 * The far ridge (order 81): a range of hills as wide as `RIDGE_W`, its two ends meeting so it runs on without a seam, `h` high at most;
 * its body in one tone, a lighter rim along its crest where the sky's light falls, and its foot run down `RIDGE_FOOT` under it.
 */
const RIDGE_W = 480;
/** A far window lit after dark (order 82, #243): warm and dim, so it reads as far and never as a coin. */
const WINDOW = "#d9d0b4";
const RIDGE_FOOT = 112;
/** The ridge's crest, its first row down from its top at each column of its piece (`ridge`). */
function crestOf(k: number, h: number): (x: number) => number {
  const r = seeded(hashed(401, k));
  const waves = [0, 1, 2, 3].map((i) => ({ n: [2, 3, 5, 9][i], a: [0.45, 0.28, 0.17, 0.1][i], p: r() * Math.PI * 2 }));
  return (x: number) => {
    let y = 0;
    for (const w of waves) y += w.a * (0.5 + 0.5 * Math.sin((x / RIDGE_W) * Math.PI * 2 * w.n + w.p));
    return Math.round(h - y * h);
  };
}

function ridge(tone: Tone, air: string, k: number, h: number, windows = 0, under = false): Piece {
  // Order 136: under what hangs in the sky it stands where the coins over the roofs are seen, and lies in its light: no darker than the air there was.
  const body = under ? mix(ridgeColour(tone.phase, air), air, 0.72) : ridgeColour(tone.phase, air);
  const lamps = windows && (tone.phase === "night" || tone.phase === "twilight");
  const key = `sky ridge ${tone.id} ${air} ${k} ${h}${lamps ? ` w${windows}` : ""}${under ? " u" : ""} f`;
  const had = known(key);
  if (had) return had;
  // After dark, a town's windows along it (order 82, #243): a pixel each, warm and dim, a few rows under its crest.
  const lit = new Set<number>();
  if (lamps) {
    const r = seeded(hashed(733, k));
    for (let i = 0; i < windows; i++) lit.add(Math.floor(r() * RIDGE_W) * 64 + 3 + Math.floor(r() * 9));
  }
  // Its crest lit by the sky: by day toward white, at evening toward the clouds' violet light (toward the low sun's orange it came within
  // 9 of the coins' copper), after dark toward the horizon's glow; under a place's own sky toward its clouds' light.
  const rim = mix(body, tone.rim, 0.25);
  // Each column's crest worked out once, one to its left too: every pixel asks (order 125).
  const at = crestOf(k, h);
  const crests = Int16Array.from({ length: RIDGE_W + 1 }, (_, x) => at(x - 1));
  const crest = (x: number) => crests[x + 1];
  // At evening toward the clouds' violet light, not the low sun's orange (between the ridge's dark and the orange lie a coin's browns).
  const into = tone.phase === "evening" ? mix(air, "#c9a0a8", 0.6) : air;
  const fade = Array.from({ length: 14 }, (_, i) => mix(body, into, Math.min(0.7, (i + 1) * 0.05)));
  return custom(key, RIDGE_W, h + RIDGE_FOOT, (x, y) => {
    const c = crest(x);
    if (y < c) return null;
    if (lit.size && lit.has(x * 64 + y - c)) return WINDOW;
    if (y === c || (y === c + 1 && crest(x - 1) > c)) return rim;
    // Order 82 (#247): its foot fades into the air in steps, as far land does into the haze over a valley, so where the far view
    // stands low under it (Holmenkollen) its body is not a flat stripe.
    const d = Math.floor((y - c) / 3) * 3;
    return d < 9 ? body : fade[Math.min(fade.length - 1, (d - 9) / 3)];
    // (With windows a column's lamps come again 64 rows down: `lit` by `x * 64`.)
  }, lit.size ? {} : { solid: [h + 9 + 3 * fade.length, fade[fade.length - 1]] });
}
/** The ridge's tone: the sky low down drawn a little toward the game's dark, so it reads as land far off in the air. */
function ridgeColour(phase: Phase, air: string) {
  return phase === "day" ? mix(air, "#5d7590", 0.32) : phase === "evening" ? mix(air, "#3a2f55", 0.45) : phase === "twilight" ? mix(air, "#1a2245", 0.5) : mix(air, "#03050d", 0.5);
}

/** A cloudlet of a band (order 81): 10 to 21 pixels wide, a flat foot, a rounded top lit, its foot a shade toward the horizon's air. */
function cloudlet(tone: Tone, k: number): Piece {
  const w = 10 + ((k * 5) % 12);
  const h = 3 + (k % 2);
  // After dark lit a little by the moon (order 82, #243), so the bands are seen at all.
  const moon = MOONLIT[tone.phase];
  const lit = moon ? mix(mix(tone.far, tone.top, 0.18), moon, 0.2) : mix(tone.far, tone.top, 0.18);
  const foot = mix(lit, tone.low, 0.4);
  return custom(`sky cloudlet ${tone.id} ${k}${moon ? " m" : ""}`, w, h, (x, y) => {
    const mid = (w - 1) / 2;
    if (y === 0 && Math.abs(x - mid) > w * 0.3) return null;
    if (y > 0 && (x === 0 || x === w - 1) && y < h - 1) return null;
    return y === h - 1 ? foot : lit;
  });
}

/**
 * A band of high thin cloud (cirrus, order 96): fibres a pixel high drawn out along the wind, each rising a pixel every few as the wind
 * shears it, many in the band's middle and few toward its ragged ends; a few lit, the rest the body. `w` wide, `h` high, its shape by `k`.
 * After the low sun has set under it (evening) its lower fibres are lit from under in the horizon's warmth.
 */
function cirrus(tone: Tone, k: number): Piece {
  const key = `sky cirrus ${tone.id} ${k}`;
  const had = known(key);
  if (had) return had;
  const w = 150 + ((k * 37) % 70);
  const h = 12;
  const r = seeded(hashed(613, k, w));
  const dim = tone.phase === "twilight" ? 0.5 : tone.phase === "evening" ? 0.22 : 0.3;
  // By day toward the air between the top and the horizon, not the top's blue: a blue as deep as the top's, so pale, is the calm outline's.
  const body = mix(tone.streak, tone.phase === "day" ? mix(tone.top, tone.low, 0.5) : tone.top, dim);
  const lit = tone.phase === "twilight" ? mix(tone.streak, tone.top, 0.3) : mix(tone.streak, WHITE, tone.phase === "day" ? 0.35 : 0.12);
  const under = tone.phase === "evening" ? mix(tone.streak, tone.low, 0.45) : body;
  const at = new Map<number, string>();
  // The band's thickness along it: a lens, ragged.
  const half = (x: number) => (h / 2) * Math.pow(Math.max(0, Math.sin((Math.PI * x) / (w - 1))), 0.7);
  const n = Math.round(w / 5);
  for (let i = 0; i < n; i++) {
    const x0 = Math.floor(r() * w);
    const len = 6 + Math.floor(r() * 26);
    const y0 = Math.round(h / 2 + (r() - 0.5) * 2 * half(x0));
    const rise = 9 + Math.floor(r() * 8);
    const c = r() < 0.3 ? lit : y0 > h * 0.6 ? under : body;
    for (let j = 0; j < len; j++) {
      const x = x0 + j;
      const y = y0 - Math.floor(j / rise);
      if (x >= w || y < 0 || y >= h || Math.abs(y + 0.5 - h / 2) > half(x) + 0.5) continue;
      // Broken here and there, as a fibre thins.
      if ((x * 5 + y * 3 + k) % 13 === 0) continue;
      at.set(y * w + x, c);
    }
  }
  return custom(key, w, h, (x, y) => at.get(y * w + x) ?? null, { dots: at });
}

/**
 * The kit's moon's halo on a clear night (order 96): rings of its light round it, each fainter outward, their edges broken pixel by pixel,
 * seen through over the sky's own colour (so it lightens the sky round the moon and never darkens it); nothing over the moon itself.
 */
function halo(phase: Phase): Piece {
  const R = 19;
  const a = phase === "twilight" ? [0.08, 0.055, 0.03] : [0.12, 0.08, 0.045];
  const light = "216, 222, 240";
  const rings = a.map((k) => `rgba(${light}, ${k})`);
  return custom(`sky halo ${phase}`, R * 2 + 1, R * 2 + 1, (x, y) => {
    const d = Math.hypot(x - R, y - R);
    // A pixel on a ring's edge goes to the ring inside or outside it by a checker, so the edge is broken, not drawn with a compass.
    const e = d + ((x + y) % 2 ? 0.35 : -0.35);
    if (e <= 7.6 || e > R) return null;
    return e <= 11 ? rings[0] : e <= 15 ? rings[1] : rings[2];
  });
}

/** The kit's moon's radius and its crescent (`pixelkit/sky.ts`): its lit pixels only, so the sky shows where its dark side is. */
const MOON_R = 6;

/** Whether the kit's moon (at cx, cy) is wholly behind the ridge where it stands: only then is a moon drawn over it (never two). */
function hidden(cx: number, cy: number, ridgeY: number, crest: (x: number) => number): boolean {
  const x0 = -(((Math.floor(view.camXf * 0.06) % RIDGE_W) + RIDGE_W) % RIDGE_W);
  for (let c = cx - MOON_R; c <= cx + MOON_R; c++) if (ridgeY + crest((((c - x0) % RIDGE_W) + RIDGE_W) % RIDGE_W) > cy - MOON_R) return false;
  return true;
}
/**
 * How far the moon has gone over from the kit's place to the lifted one (order 138). The view goes up on to a roof, the kit's moon sets behind
 * the ridge, and the lifted one was there in the next frame, eighty pixels up: it comes in half a second now, and goes in one.
 */
const RAISED = come();
function moon(): Piece {
  return custom("sky moon", MOON_R * 2 + 1, MOON_R * 2 + 1, (x, y) => {
    const dx = x - MOON_R;
    const dy = y - MOON_R;
    if (dx * dx > MOON_R * MOON_R - dy * dy) return null;
    const half = Math.floor(Math.sqrt(MOON_R * MOON_R - dy * dy));
    if (Math.abs(dx) > half) return null;
    const bdy = dy + 2;
    const br = MOON_R - 1;
    if (Math.abs(bdy) <= br && Math.abs(dx - 3) <= Math.floor(Math.sqrt(br * br - bdy * bdy))) return null;
    return "#e9eefb";
  });
}

/**
 * Low cloud lying along the far ridge (order 96): a long flat cloud, its top uneven, its ends ragged, nearer than the ridge so it lies in
 * front of its foot. By day its top lit and its foot a shade toward the horizon's air; at evening its foot warm from the low sun; after
 * dark lit from under by a town's `glow` (or, with none, only touched by the moon), so it reads as cloud between the stars and the town.
 */
function lowCloud(tone: Tone, glow: string | undefined, k: number): Piece {
  const w = 120 + ((k * 53) % 70);
  const h = 8;
  const dark = tone.phase === "night" || tone.phase === "twilight";
  const moon = MOONLIT[tone.phase] ?? tone.rim;
  const sky = mix(tone.top, tone.low, 0.55);
  const body = dark ? mix(sky, glow ?? moon, glow ? 0.28 : 0.2) : mix(tone.far, tone.low, tone.phase === "day" ? 0.55 : 0.4);
  const top = dark ? mix(body, moon, 0.32) : mix(tone.far, WHITE, tone.phase === "day" ? 0.4 : 0.1);
  const foot = dark ? (glow ? mix(body, glow, 0.55) : mix(body, sky, 0.3)) : tone.phase === "evening" ? mix(body, tone.cumulus[4], 0.45) : mix(body, tone.low, 0.35);
  return custom(`sky low ${tone.id} ${glow ?? ""} ${k}`, w, h, (x, y) => {
    const end = Math.min(x, w - 1 - x);
    const head = Math.round(2.5 - Math.min(2.5, end / 9) + 1.4 * Math.sin(x * 0.11 + k * 2) + 1.4);
    const bottom = h - 1 - Math.round(0.6 + 0.6 * Math.sin(x * 0.17 + k));
    if (y < head || y > bottom || (end < 12 && (x * 7 + y * 5 + k) % 3 === 0)) return null;
    return y === head ? top : y >= bottom - 1 ? foot : body;
  });
}

/**
 * The underside of a grey cover (order 96): its base hanging in broad bellies, each darker at its foot, and a lighter seam along the top of
 * each where the cover's layers part: a strip as wide as `RIDGE_W` whose ends meet, so it runs on without a seam of its own.
 */
function bellies(tone: Tone, k: number): Piece {
  const key = `sky bellies ${tone.id} ${k}`;
  const had = known(key);
  if (had) return had;
  const w = RIDGE_W;
  const h = 12;
  const grey = tone.cover[0];
  const deep = mix(grey, INK, 0.12);
  const seam = mix(grey, WHITE, 0.25);
  const r = seeded(hashed(877, k));
  // Each belly: where it starts, how wide, how deep.
  const lobes: { x: number; w: number; d: number }[] = [];
  for (let x = Math.floor(r() * 20); x < w - 20; ) {
    const lw = 26 + Math.floor(r() * 30);
    lobes.push({ x, w: lw, d: 4 + Math.floor(r() * 6) });
    x += lw - 4 + Math.floor(r() * 8);
  }
  const depth = (x: number) => {
    let best = -1;
    for (const l of lobes) {
      const u = (x - l.x) / l.w;
      if (u >= 0 && u <= 1) best = Math.max(best, Math.round(l.d * Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2))));
    }
    return best;
  };
  return custom(key, w, h, (x, y) => {
    const d = depth(x);
    if (d < 0 || y > d + 1) return null;
    // The seam: the top row of each belly, lit; its last two rows the deep shade; between, the cover's own grey.
    if (y === 0) return d >= 2 ? seam : null;
    return y >= d ? deep : grey;
  });
}

/** A gull high over the sea (order 96): a white body and two wings in a shallow bend, their tips grey; wings up on a beat. */
function gull(x: number, y: number, up: boolean, body: string, tip: string) {
  const g = ctx();
  g.fillStyle = body;
  if (up) {
    g.fillRect(x - 2, y, 2, 1);
    g.fillRect(x + 1, y, 2, 1);
    g.fillRect(x, y + 1, 1, 1);
    g.fillStyle = tip;
    g.fillRect(x - 3, y - 1, 1, 1);
    g.fillRect(x + 3, y - 1, 1, 1);
  } else {
    g.fillRect(x - 2, y, 2, 1);
    g.fillRect(x + 1, y, 2, 1);
    g.fillRect(x, y + 1, 1, 1);
    g.fillStyle = tip;
    g.fillRect(x - 3, y + 1, 1, 1);
    g.fillRect(x + 3, y + 1, 1, 1);
  }
}

// --- The sky band ------------------------------------------------------------------------------------------------------

/** What the level's tall sky holds over the far view, on an upright screen, under the bar's `top` rows; `w` says what (`Weather`). */
export const skyBand = (v: View, w: Weather, top: number) => skyDressed(() => band(v, w, top));
function band(v: View, w: Weather, top: number) {
  const phase = v.sky.phase;
  const tone = toneOf(phase, w.looks?.[phase]);
  // Order 136: under what hangs in the sky the far ridge stands lower (it came up over it).
  const under = !!LIGHTS.on?.(phase);
  const eye = under ? Math.max(eyeRow(v), Math.round(view.h * 0.64)) : eyeRow(v);
  const span = eye - top;
  if (span < 60) return;
  const t = v.t;
  const g = ctx();
  const dark = phase === "night" || phase === "twilight";
  // Stars, thinning toward the horizon: over the kit's (which stand evenly over the upper three fifths). After dark every sky has them
  // (order 82, #243), in two sheets each at its own speed with the camera, the brighter few nearer.
  const stars = w.stars ?? (dark ? (phase === "night" ? 60 : 24) : 0);
  if (stars && phase !== "day") {
    const sh = 20 * Math.max(2, Math.min(15, Math.floor((span - 40) / 20)));
    if (!dark) put(starSheet(stars, phase, sh), (view.w - 300) / 2, top, 300);
    else
      for (const [n, f, seed] of [
        [stars, 0.004, 97],
        [Math.ceil(stars / 3), 0.009, 151]
      ])
        if (sped(f)) for (let x = -((((view.camXf * f) % 300) + 300) % 300); x < view.w; x += 300) put(starSheet(n, phase, sh, seed), x, top, 300);
  }
  const more = TALL96.on;
  // Order 136: the northern lights as he has made them, and as they come back when he has gone: behind the moon and the clouds.
  const hung = w.curtains !== undefined && !!LIGHTS.draw?.(v, top);
  // Order 96: the kit's moon's halo on a clear night, where the kit's moon is (`drawSky`: at 0.78 across, 96 over the horizon). Not under a
  // cover (the moon is behind it) nor where a place's own look draws its own sky.
  const horizon = w.horizon ?? w.curtains;
  const ridgeH = 26 + (((w.seed ?? 0) * 7) % 12);
  const ridgeY = eye - 56 - ridgeH + (w.ridgeDown ?? 0);
  if (more && dark && horizon !== undefined && !w.cover && !w.looks?.[phase]) {
    // Order 117 (#409 point 3): upright the far view stands round him, lifted (order 45), and the kit's moon, 96 over the world's horizon,
    // stayed behind it: the wide view's night had a moon and the tall one none. Where the far ridge hides the kit's whole disc (`hidden`;
    // part of it showing, it stays, so never two) one is drawn lifted as the far view is, 96 over the ridge's foot (no higher than the
    // band's top rows), with its halo.
    const kit = Math.max(14, horizon - view.camY - 96);
    const cx = Math.round(view.w * 0.78);
    const lifted = w.ridge !== 0 && !w.still && hidden(cx, kit, ridgeY, crestOf(w.seed ?? 0, ridgeH));
    const high = Math.max(top + 30, ridgeY + ridgeH - 96);
    const up = comes(RAISED, w.seed, lifted ? 1 : 0, t, 30);
    for (const [at, a] of [[kit, 1 - up], [high, up]] as const) {
      if (!a) continue;
      const cy = Math.round(at);
      g.globalAlpha = a;
      put(halo(phase), cx - 19, cy - 19, 39);
      if (at === high || hung) put(moon(), cx - MOON_R, cy - MOON_R, MOON_R * 2 + 1);
    }
    g.globalAlpha = 1;
  }
  // Order 82 (#243): after dark, the sky's glow low over the far ridge (the city's where it has one), so the ridge stands dark against
  // a lighter sky; where the northern lights are, they are its glow, and nothing is drawn over them.
  if (dark && w.ridge !== 0 && !v.sky.aurora) {
    const glow = w.glow ?? mix(tone.low, MOONLIT[phase]!, 0.3);
    const grad = g.createLinearGradient(0, ridgeY - 36, 0, ridgeY + ridgeH);
    grad.addColorStop(0, `${glow}00`);
    grad.addColorStop(1, `${glow}b3`);
    g.fillStyle = grad;
    g.fillRect(0, ridgeY - 36, view.w, ridgeH + 36);
  }
  if (w.curtains !== undefined && !hung) curtains(v, w.curtains);
  // A winter's grey cover: the upper sky drawn toward its grey, and long flat clouds under it, the nearer lower and darker.
  if (w.cover) {
    const grey = tone.cover[0];
    const wash = g.createLinearGradient(0, top, 0, top + span * 0.7);
    wash.addColorStop(0, `${grey}d9`);
    wash.addColorStop(1, `${grey}00`);
    g.fillStyle = wash;
    g.fillRect(0, top - 8, view.w, Math.round(span * 0.7) + 8);
    for (let k = 0; k < w.cover; k++) {
      const p = stratus(tone, k);
      put(p, across(40 + k * 157, 0.02 + k * 0.012, t, 0.01 + k * 0.006, 170), Math.round(top + 8 + k * span * 0.16 + (k % 2) * 6), 170);
    }
    // Order 96: the cover's own shape, its base in broad bellies with a lighter seam on each, two rows of them going away (the farther
    // lower, slower, and drawn toward the air), so a grey day is a cover and not an empty grey.
    if (more)
      for (let k = 1; k >= 0; k--) {
        if (!sped(0.018 - k * 0.006)) continue;
        const y = Math.round(top + span * (0.2 + k * 0.17));
        const o = Math.floor(view.camXf * (0.018 - k * 0.006) + (view.reduced ? 0 : t * (0.008 - k * 0.003)));
        const x0 = -(((o % RIDGE_W) + RIDGE_W) % RIDGE_W);
        const p = bellies(k ? { ...tone, id: `${tone.id} far`, cover: [mix(tone.cover[0], tone.low, 0.45), tone.cover[1]] } : tone, k);
        for (let x = x0; x < view.w; x += RIDGE_W) put(p, x, y, RIDGE_W);
      }
  }
  // Order 96: high thin cloud in bands, by day and at evening (faint at twilight), the highest the largest and the quickest with the
  // camera; drifting with the wind a pixel in four seconds or so.
  if (more && phase !== "night" && !w.cover)
    for (let k = 0; k < (w.cirrus ?? 0); k++) {
      const s = (w.seed ?? 0) * 5 + k;
      const p = cirrus(tone, s);
      const pw = 150 + ((s * 37) % 70);
      // The first at the band's top, cut by it, as if it ran on over him; the rest lower down, smaller with the distance.
      const y = Math.round(top - 3 + span * k * 0.13 + ((s * 7) % 9));
      put(p, across(60 + k * 173 + s * 29, 0.02 - k * 0.004, t, 0.004 - k * 0.001, pw), y, pw);
    }
  // Thin high streaks, in the upper third.
  for (let k = 0; k < (w.streaks ?? 0); k++) {
    const p = streak(tone, k);
    const y = Math.round(top + 14 + ((k * 37) % 30) + k * span * 0.09);
    put(p, across(30 + k * 113, 0.015 + k * 0.004, t, 0.004 + k * 0.002, 80), y, 80);
  }
  // A plane's trail, high: since order 96 crossing slowly (about two pixels a second), still with reduced motion.
  if (w.trail && (phase === "day" || phase === "evening")) put(trail(tone), across(160, 0.01, more ? t : 0, more ? 0.035 : 0, 120), top + 26, 120);
  // Order 86 (#256): after dusk a plane's light crossing high and slowly, a pale light blinking brighter now and then (never red: red hurts).
  if (w.plane && phase !== "day" && !view.reduced) {
    const x = Math.round(across(90, 0.004, t, 0.05, 4));
    const y = Math.round(top + 20 + span * 0.08 + ((w.seed ?? 0) % 7));
    g.fillStyle = Math.floor(t / 40) % 3 === 0 ? "#f4f2ea" : "#9a9caa";
    g.fillRect(x, y, 1, 1);
  }
  // Fair-weather clouds high over him (order 58): the largest near the top of the band, the nearest moving most with the camera.
  for (let k = 0; k < (phase === "night" ? 0 : (w.near ?? 0)); k++) {
    const s = w.seed ?? 0;
    const cw = 84 - k * 20 + ((s * 7 + k * 5) % 9);
    const p = cumulus(tone, cw, s + k);
    const y = Math.round(top + 12 + k * span * 0.15 + ((s * 11 + k * 13) % 14));
    put(p, across(70 + k * 131 + s * 47, 0.07 - k * 0.015, t, 0.012 - k * 0.003, cw), y, cw);
  }
  // Far birds, half way down the sky: a few, or a skein of geese.
  if (w.birds) {
    const dark = phase === "day" ? "#3e4247" : "#1a1f33";
    const n = w.birds === "skein" ? 7 : 3;
    const x0 = across(200, 0.05, t, 0.08, 40);
    const y0 = Math.round(top + span * 0.4);
    const flap = view.reduced ? 0 : Math.floor(t / 9) % 2;
    g.fillStyle = dark;
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1;
      const rank = Math.ceil(i / 2);
      const bx = Math.round(w.birds === "skein" ? x0 - rank * 5 : x0 + i * 13 + (i % 2) * 4);
      const by = Math.round(w.birds === "skein" ? y0 + rank * 3 * side * side + (side > 0 ? 0 : rank) : y0 + ((i * 7) % 9));
      g.fillRect(bx, by, 1, 1);
      g.fillRect(bx - 1, by - 1 + ((flap + i) % 2), 1, 1);
      g.fillRect(bx + 1, by - 1 + ((flap + i) % 2), 1, 1);
    }
  }
  // Order 96: gulls wheeling high by the sea, by day and at evening: slow wide circles, flattened as seen from under them, gliding, the
  // wings beating twice now and then (a beat in a fifth of a second, under three a second). Still with reduced motion.
  if (more && w.gulls && (phase === "day" || phase === "evening"))
    for (let i = 0; i < w.gulls; i++) {
      const s = hashed(919, w.seed ?? 0, i);
      const ph = (s % 628) / 100;
      const tt = view.reduced ? 0 : t;
      const cx = across(50 + (s % 140), 0.06 + i * 0.01, t, 0.012, 60) + 30;
      const cy = top + span * (0.2 + i * 0.12) + ((s >> 4) % 12);
      const a = tt * (0.0035 + i * 0.0008) + ph;
      const beat = !view.reduced && (tt + (s % 200)) % 220 < 24 && Math.floor(tt / 12) % 2 === 1;
      const body = phase === "day" ? "#f4f4ef" : mix("#f4f4ef", tone.low, 0.3);
      const tip = phase === "day" ? "#8d969c" : mix("#8d969c", tone.top, 0.3);
      gull(Math.round(cx + Math.cos(a) * 24), Math.round(cy + Math.sin(a) * 6), beat, body, tip);
    }
  // Order 81: bands of cloudlets between the streaks and the far row, each at its own speed, the lower slower and smaller.
  for (let b = 0; b < (w.bands ?? 3); b++) {
    const y0 = Math.round(top + span * (0.36 + b * 0.13));
    const f = 0.05 - b * 0.01;
    for (let i = 0; i < 5; i++) {
      const k = (w.seed ?? 0) * 3 + b * 7 + i;
      put(cloudlet(tone, k), across(17 + i * 61 + b * 29 + ((k * 31) % 23), f, t, 0.006 - b * 0.0015, 22), y0 + ((k * 13) % 11) - 5, 22);
    }
  }
  // Order 82: a rainy place's rain falling far off over the whole tall sky, down to the far ridge, moving a little with the camera.
  const rain = w.looks?.[phase]?.rain;
  if (rain && sped(0.03))
    for (let y = top + 24, row = 0; y < eye - 90; y += 44, row++)
      for (let x = -((((view.camXf * 0.03 + row * 37) % 120) + 120) % 120); x < view.w; x += 120) put(rainPiece(rain), x, y, 120);
  // Order 82 (#243): after dark, thin clouds across the upper sky, lit on top by the moon (or the twilight's last light) and from under
  // by a city's glow where one lies under them, each at its own speed.
  if (dark)
    for (let k = 0; k < 9; k++) {
      const s = (w.seed ?? 0) + k;
      const y = Math.round(top + 10 + span * (0.04 + k * 0.075) + ((s * 11) % 9));
      put(wisp(tone, s, w.glow), across(40 + k * 89 + s * 37, 0.01 + k * 0.004, t, 0.003 + k * 0.0008, 144), y, 144);
    }
  // Order 81: the far skyline lifted into the sky, its foot behind the far view (which stands round where he stands, `farDown`).
  if (w.ridge !== 0) {
    const p = ridge(tone, w.air ?? tone.low, w.seed ?? 0, ridgeH, w.windows, under);
    const o = Math.floor(view.camXf * 0.06);
    const x = -(((o % RIDGE_W) + RIDGE_W) % RIDGE_W);
    if (sped(0.06)) for (let k = x; k < view.w; k += RIDGE_W) put(p, k, ridgeY, RIDGE_W);
  }
  // Order 96: low cloud lying along the ridge, in front of its foot (where the far land and the air under it were one flat band), the
  // nearer lower and a little quicker with the camera than the ridge, drifting with the wind.
  if (more && w.low && w.ridge !== 0)
    for (let k = 0; k < w.low; k++) {
      const s = (w.seed ?? 0) * 3 + k;
      const pw = 120 + ((s * 53) % 70);
      const y = Math.round(ridgeY + ridgeH - 9 + k * 15 + ((s * 7) % 5));
      put(lowCloud(tone, dark ? w.glow : undefined, s), across(30 + k * 151 + s * 41, 0.07 + k * 0.008, t, 0.005 + k * 0.002, pw), y, pw);
    }
  // Small far clouds low over the horizon, smaller and paler the nearer it.
  for (let k = 0; k < (w.far ?? 0); k++) {
    const p = farCloud(tone, k);
    const y = Math.round(eye - 70 + ((k * 17) % 34));
    put(p, across(20 + k * 61, 0.03, t, 0.006, 24), y, 24);
  }
  // The air thickening toward the horizon: the sky's own colour there, over the lower part of the band.
  if (w.haze) {
    const low = w.air ?? tone.low;
    const top = eye - w.haze;
    const grad = g.createLinearGradient(0, top, 0, eye + 20);
    grad.addColorStop(0, `${low}00`);
    grad.addColorStop(1, `${low}b3`);
    g.fillStyle = grad;
    g.fillRect(0, top, view.w, w.haze + 20);
  }
}

/** The northern lights' curtains: faint rays a view wide, brighter at their foot, kept (they are still; the kit's band under them waves). */
function curtainSheet(phase: Phase): Piece {
  const w = 330;
  const h = 44;
  const night = TOP[phase];
  const foot = ["#1b5a50", "#1a4a5a", "#2b2e5c"];
  const head = foot.map((c) => mix(c, night, 0.55));
  return custom(`sky curtains ${phase}`, w, h, (x, y) => {
    if (x % 3 !== 0) return null;
    const len = Math.round(18 + 14 * Math.sin(x * 0.031 + 1) + 6 * Math.sin(x * 0.13) + 4 * Math.sin(x * 0.0190 * 3));
    const up = h - 1 - y;
    if (len < 10 || up >= len) return null;
    const k = Math.floor(x / 23) % 3;
    return up < len * 0.45 ? foot[k] : head[k];
  });
}

/** The northern lights' curtains rising from the kit's band (`pixelkit/sky.ts`: its top over the horizon it is given), on an upright screen. */
export function curtains(v: View, horizonY: number) {
  if (!v.sky.aurora || !sped(0.1)) return;
  const foot = Math.max(8, horizonY - view.camY - 112) + 4;
  const x = -((((view.camXf * 0.1) % 330) + 330) % 330);
  const p = curtainSheet(v.sky.phase);
  put(p, x, foot - 44, 330);
  if (x + 330 < view.w) put(p, x + 330, foot - 44, 330);
}

// --- Snow falling behind the lane -----------------------------------------------------------------------------------------

/**
 * A sheet of far flakes (order 58), a pixel each, scattered over a tile as wide as any view and twice as tall, kept: the farther
 * sheet fainter and thicker, the nearer brighter and sparser.
 */
function flakeSheet(depth: number): Piece {
  const key = `snow behind ${depth}`;
  const had = known(key);
  if (had) return had;
  const w = 300;
  const h = 640;
  const r = seeded(401 + depth * 17);
  const at = new Map<number, string>();
  // Opaque: the street's tint after dusk darkens them as it darkens what is far (with an alpha too, they were lost in the night).
  const colour = depth ? "#f4f7fb" : "#d9e0ea";
  for (let i = 0; i < (depth ? 120 : 190); i++) at.set(Math.floor(r() * h) * w + Math.floor(r() * w), colour);
  return custom(key, w, h, (x, y) => at.get(y * w + x) ?? null, { dots: at });
}

/**
 * Snow falling behind the lane on an upright screen (order 58): the kit's flakes fall in front of everything, as many over a tall view
 * as over a wide one, so upright they were sparse. Two sheets of far flakes fall behind the lane, slower and fainter than the kit's
 * the farther they are, moving with the camera at a fraction of its speed: the air full of snow over the sky and the far view, never
 * over anything he meets (it is drawn before the lane). With reduced motion they hold still, as the kit's do, and move only with the
 * camera. Drawn in the street's backdrop pass, so the haze and the night's tint lie over it as over what is far.
 */
export function snowBehind(v: View) {
  const tt = view.reduced ? 0 : v.t;
  for (let depth = 0; depth < 2; depth++) {
    if (!sped(0.08 + depth * 0.08)) continue;
    const p = flakeSheet(depth);
    const sway = view.reduced ? 0 : Math.sin(tt * 0.011 + depth * 2) * 3;
    const x0 = ((((sway - view.camXf * (0.08 + depth * 0.08) - tt * 0.05) % 300) + 300) % 300) - 300;
    const y0 = (((tt * (0.16 + depth * 0.1)) % 640) + 640) % 640 - 640;
    for (let y = y0; y < view.h; y += 640) for (let x = x0; x < view.w; x += 300) put(p, x, y, 300);
  }
}

// --- Under the ground --------------------------------------------------------------------------------------------------

/**
 * Water's own tones going down (order 46): the tiles' deep water (`DEEP` in `render/tiles.ts`) to a dark teal. Toward the game's ink
 * it passed within 10 of his tunic's navy (`render/upright.test.ts`).
 */
export const DEEP_WATER: readonly string[] = ["#2b6a8e", "#143c3a"];

/** What lies under a level's ground, and how deep its dark is. */
export interface Under {
  /** The letters its ground's body is made of: a column whose run of these reaches the map's foot is ground to its surface. */
  letters: string;
  /** Tiles under the surface where the dark begins to come on. */
  from: number;
  /** How far down it takes to come on, in art pixels. */
  over: number;
  /** The level's dark: what the ground darkens to (and a pit's foot, always). */
  dark: string;
  /** How dark at its darkest (0 to 1). */
  most?: number;
  /**
   * The tones its ground goes down through, top to bottom, by the letter at a column's foot (order 46): its own material's darkest
   * ramp steps (snow to packed blue-grey snow and then rock, earth to dark wet earth, stone to its shaded courses, marble to its
   * shadowed grey), in place of `dark`; or by the column, where one letter is several materials. A column whose foot is not named
   * darkens to `dark`. Where they are water's (`DEEP_WATER`), its lines are the water's depth strips, not a layer's joints.
   */
  deep?: Readonly<Record<string, readonly string[]>> | ((c: number, foot: string) => readonly string[] | undefined);
  /** The tones for a column open to the map's foot (a run's hill, drawn by its level), in place of `dark`. */
  open?(c: number): readonly string[] | undefined;
  /** What lies in the ground, drawn first (each tile of a column `depth` tiles under its surface, at its world x, y). */
  things?(c: number, depth: number, x: number, y: number): void;
  /** An old pipe laid along the level this many tiles under its surface, in these tones (its body, its lit top, its joints). */
  pipe?: { depth: number; tones: readonly [string, string, string] };
}

/** Each column's surface: the top row of the run of `letters` that reaches the map's foot (or -1), per map, kept. */
const SURFACES = new WeakMap<TileMap, Map<string, Int16Array>>();
function surfaces(map: TileMap, letters: string): Int16Array {
  let m = SURFACES.get(map);
  if (!m) SURFACES.set(map, (m = new Map()));
  let s = m.get(letters);
  if (s) return s;
  s = new Int16Array(map.cols).fill(-1);
  for (let c = 0; c < map.cols; c++) {
    let r = map.rows - 1;
    if (!letters.includes(map.tileAt(c, r))) continue;
    while (r > 0 && letters.includes(map.tileAt(c, r - 1))) r--;
    s[c] = r;
  }
  m.set(letters, s);
  return s;
}

/** The band under the ground, on an upright screen: what lies in it, then its dark coming on a fixed depth under the surface. */
export function underBand(map: TileMap, u: Under) {
  const s = surfaces(map, u.letters);
  const c0 = Math.max(0, Math.floor(view.camX / TILE));
  const c1 = Math.min(map.cols - 1, Math.floor((view.camX + view.w) / TILE));
  const bottom = view.camY + view.h;
  const g = ctx();
  if (u.things)
    for (let c = c0; c <= c1; c++) {
      if (s[c] < 0) continue;
      for (let r = s[c] + 1; r * TILE < bottom; r++) if ((r + 1) * TILE > view.camY) u.things(c, r - s[c], c * TILE, r * TILE);
    }
  // The dark, a column group at a time: one fill each, a gradient from nothing to its darkest. It comes on under the deepest
  // surface two columns either way, so it steps less often than the ground does.
  const at = (c: number) => {
    if (s[c] < 0) return -1;
    let r = s[c];
    for (let k = Math.max(0, c - 2); k <= Math.min(map.cols - 1, c + 2); k++) if (s[k] > r) r = s[k];
    return r;
  };
  // The pipe follows the ground a column group at a time, under the dark as everything in the ground is.
  if (u.pipe)
    for (let c = c0; c <= c1; ) {
      let e = c;
      while (e + 1 <= c1 && s[e + 1] === s[c]) e++;
      if (s[c] >= 0) {
        const y = (s[c] + u.pipe.depth) * TILE + 6 - view.camY;
        const x = c * TILE - view.camX;
        g.fillStyle = u.pipe.tones[0];
        g.fillRect(x, y, (e - c + 1) * TILE, 4);
        g.fillStyle = u.pipe.tones[1];
        g.fillRect(x, y, (e - c + 1) * TILE, 1);
        g.fillStyle = u.pipe.tones[2];
        // A joint every five tiles, where the pipe's lengths meet.
        for (let k = c; k <= e; k++) if (k % 5 === 0) g.fillRect(k * TILE - view.camX, y - 1, 2, 6);
      }
      c = e + 1;
    }
  // Where the ground is open to the map's foot (a pit, a gully), nothing is drawn under the foot and the far layers showed
  // through as if the pit had a floor: the same dark comes on there from two tiles over the foot, so a pit reads as one.
  const pit = (c: number) => (s[c] < 0 && !map.isSolid(c, map.rows - 1) && !map.isWater(c, map.rows - 1) ? map.rows - u.from - 2 : -1);
  // Where the ground goes down through its own tones (order 46), a column's are its foot's material's; a pit's foot is the dark.
  const foot = (c: number) => map.tileAt(c, map.rows - 1);
  const deep = u.deep;
  const tones = (c: number) => (deep && at(c) >= 0 ? (typeof deep === "function" ? deep(c, foot(c)) : deep[foot(c)]) ?? null : u.open?.(c) ?? null);
  for (let c = c0; c <= c1; ) {
    const r = at(c) >= 0 ? at(c) : pit(c);
    const t = tones(c);
    let e = c;
    while (e + 1 <= c1 && (at(e + 1) >= 0 ? at(e + 1) : pit(e + 1)) === r && tones(e + 1) === t) e++;
    if (r >= 0) {
      const y = (r + u.from) * TILE - view.camY;
      if (y < view.h) {
        g.fillStyle = darkening(g, y, view.h, u, t);
        g.fillRect(c * TILE - view.camX, y, (e - c + 1) * TILE, view.h - y);
      }
    }
    c = e + 1;
  }
}

/** A tone `f` of the way down the band's `over`: through each of `tones` in turn, the last from `over` on. */
function toneAt(tones: readonly string[], f: number): string {
  const n = tones.length;
  if (n === 1 || f <= 1 / n) return tones[0];
  if (f >= 1) return tones[n - 1];
  const k = f * n - 1;
  const i = Math.floor(k);
  return mix(tones[i], tones[i + 1], k - i);
}

/** The ground's layers: lines this many pixels under where the dark begins, each a pixel lit and a pixel deeper. */
const STRATA = [14, 33, 57, 84, 116, 152, 194];

/**
 * The dark under the ground from screen row `y` to `bottom`: nothing at `y`, its darkest `over` pixels down, the ground's layers in it;
 * in `tones` (its material's own, order 46) where it has them, else in the level's dark.
 */
function darkening(g: CanvasRenderingContext2D, y: number, bottom: number, u: Under, tones: readonly string[] | null = null): CanvasGradient {
  const water = tones === DEEP_WATER;
  const most = u.most ?? 0.8;
  const len = Math.max(1, bottom - y);
  const grad = g.createLinearGradient(0, y, 0, bottom);
  const a = (d: number) => most * Math.min(1, d / u.over);
  const hex = (k: number) => Math.round(Math.max(0, Math.min(1, k)) * 255).toString(16).padStart(2, "0");
  const tone = (d: number) => (tones ? toneAt(tones, d / u.over) : u.dark);
  const stop = (d: number, k: number, c = tone(d)) => d >= 0 && d <= len && grad.addColorStop(d / len, `${c}${hex(k)}`);
  stop(0, 0);
  for (const s of STRATA) {
    if (s + 2 > len) break;
    stop(s - 0.01, a(s));
    if (tones) {
      // In its own tones a layer's lines are its tone lit and its tone in the joint's shade: by alpha alone, over ground of nearly
      // its own colour, they would hardly show (order 46).
      // In water the lines are its depth strips: the light from above, a pixel and a fainter one, no joint.
      const lit = mix(tone(s), WHITE, water ? 0.22 : 0.12);
      const joint = water ? mix(tone(s), WHITE, 0.1) : mix(tone(s), INK, 0.45);
      // Seen from the first layer on, where the dark has hardly begun: the ground goes down in layers before it darkens.
      stop(s, Math.max(0.3, a(s)), lit);
      stop(s + 0.99, Math.max(0.3, a(s)), lit);
      stop(s + 1, Math.max(0.4, a(s) + 0.13), joint);
      stop(s + 1.99, Math.max(0.4, a(s) + 0.13), joint);
    } else {
      stop(s, a(s) - 0.09);
      stop(s + 0.99, a(s) - 0.09);
      stop(s + 1, a(s) + 0.13);
      stop(s + 1.99, a(s) + 0.13);
    }
    stop(s + 2, a(s + 2));
  }
  stop(Math.min(len, u.over), a(Math.min(len, u.over)));
  stop(len, a(len));
  return grad;
}

/** What lies in a level's ground (order 45): a stone in about one in `every` tiles from `deep` tiles down, a root under the surface in about one column in twelve. */
export function inTheGround(o: { stone: string; root?: string; every?: number; deep?: number }) {
  const every = o.every ?? 24;
  const lit = mix(o.stone, WHITE, 0.22);
  const shade = mix(o.stone, INK, 0.3);
  return (c: number, depth: number, x: number, y: number) => {
    const h = (c * 73 + depth * 151 + 17) % (every * 4);
    if (o.root && depth === 1 && h % 12 === 1) {
      // A root under the surface: a thread going down and aside, a finer one off it.
      const g = ctx();
      g.fillStyle = o.root;
      const sx = Math.round(x) - view.camX + 3 + (h % 9);
      const sy = Math.round(y) - view.camY;
      g.fillRect(sx, sy, 1, 6);
      g.fillRect(sx + 1, sy + 5, 1, 5);
      g.fillRect(sx - 2, sy + 3, 2, 1);
      return;
    }
    if (depth < (o.deep ?? 2) || h > 3) return;
    // A stone: rounded, lit on its top, its foot in shadow.
    const w = 5 + (h % 3) * 2;
    const g = ctx();
    const sx = Math.round(x) - view.camX + 3 + ((c * 5) % 5);
    const sy = Math.round(y) - view.camY + 5;
    g.fillStyle = lit;
    g.fillRect(sx + 1, sy, w - 2, 1);
    g.fillStyle = o.stone;
    g.fillRect(sx, sy + 1, w, 3);
    g.fillStyle = shade;
    g.fillRect(sx + 1, sy + 4, w - 2, 1);
  };
}
