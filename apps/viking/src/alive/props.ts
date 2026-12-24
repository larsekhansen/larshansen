import type { Door } from "@larshansen/pixelkit/doors";
import { shakeX } from "@larshansen/pixelkit/doors";
import { R, light, mix, view } from "@larshansen/pixelkit/paint";
import { DOORWAY, FACADE, INK, LAMP, METAL, PAINT, PALETTE, TRAM, WHITE } from "@larshansen/pixelkit/palette";
import { STOVE_SMOKE, lampPool, smoke } from "@larshansen/pixelkit/props";
import { TEXTURED } from "../render/tiles";
import { MADE, custom, drawProp, hash, known, type Piece } from "./ground";
import { saunaNeon } from "./invasion";
import { langkaiaFar } from "./langkaiafar";

/**
 * A level's key light (order 122, #314 item 1, ADR 0072 amended): its moon or low sun, the glow of its sky, their reflection, the stage's
 * beams; the light a place is about (`docs/games/COLOUR.md`). Registered as a light of its own colour, it is drawn as a soft light of
 * that colour is (the kit draws any light with a colour of its own in that colour), but the quality ladder's rung 1 keeps it: rung 1
 * drops the kit's soft lights (the small lamp pools, glows and soft panes) and never this, the kit's kind it keeps.
 */
export const KEY = "window" as const;

// The last flat things (order 28, ADR 0051): the props at arm's length that orders 23 to 27 left in rectangles, drawn as
// order 26 drew the ground: each a per-pixel piece in three to five tones of one material, a lit side, a shadowed foot and
// the material's grain, painted once and copied. Every prop is of its place: a lamp post in Gamlebyen is the old town's
// cast iron, at Rådhuset the square's lamp with its broad hat, at the harbour plain steel; a railing is the place's own
// (steel tube at Ekeberg's viewpoint, cast-iron bars on Rådhuset's balcony, a rope at Vigelandsparken's broken span).
//
// Three questions were asked of every one (ADR 0051): what he does with it (a thing he stands on keeps the yellow top
// that the page paints over it, a thing he uses keeps its cyan corners, a thing that hurts its red outline: no detail
// here makes a harmless thing look like any of them, so no flat lit top over a shadow line, nothing in a coin's amber or
// a rune's gold, nothing the shape of a door that is not one); whether it fits its level; and whether the glamour should
// touch it (no: props are Oslo, and Oslo is natural; `props.test.ts` holds that no prop paints a neon).
//
// The first script carries only the hooks (`TEXTURED.prop` and `TEXTURED.walls` in `render/tiles.ts`, for Langkaia, which
// is in it); the levels fetched later import what they use from here.

/** A prop's material: three to five tones of one hue, darkest first (the shadow, the shade, the face, the light, a highlight). */
export interface Stuff {
  name: string;
  ramp: readonly string[];
}

const P = PALETTE;
/** Natural wood: planks, a boat's strakes, a jetty's posts. */
export const WOOD: Stuff = { name: "wood", ramp: [P.woodDark, mix(P.woodDark, P.wood, 0.3), P.wood, mix(P.wood, WHITE, 0.25)] };
/** Old wood, a post's: the sign posts, the legs under a deck. */
export const POST: Stuff = { name: "post", ramp: [mix(P.woodDark, INK, 0.4), P.woodDark, mix(P.woodDark, WHITE, 0.08), mix(P.woodDark, WHITE, 0.15)] };
/** Tarred timber: the sauna rafts' cabins and the club's hut. */
export const TAR: Stuff = { name: "tar", ramp: [mix(PAINT.tar, INK, 0.45), PAINT.tar, mix(PAINT.tar, WHITE, 0.08), mix(PAINT.tar, WHITE, 0.15)] };
/** Cast iron, painted black-green: the old town's lamp posts, a balcony's bars, a basket for a fire. */
export const CAST: Stuff = { name: "cast iron", ramp: [mix(METAL.castIron, INK, 0.4), METAL.castIron, METAL.lampPost, METAL.lampHat] };
/** Galvanised steel: the harbour's lamps, a tube railing, a ladder, a roof's posts. */
export const STEEL: Stuff = { name: "steel", ramp: [METAL.pipeCap, METAL.pipe, mix(METAL.pipe, METAL.rail, 0.5), METAL.rail] };
/** White-painted concrete: the diving tower's legs, the map's piers. */
export const CONCRETE: Stuff = { name: "concrete", ramp: [FACADE.marbleSeam, mix(FACADE.marbleWall, FACADE.marbleSeam, 0.45), FACADE.marbleWall, mix(FACADE.marbleWall, WHITE, 0.55)] };
/** A rope, hemp. */
export const ROPE: Stuff = { name: "rope", ramp: [mix(P.woodDark, INK, 0.2), mix(P.wood, P.woodDark, 0.4), mix(P.wood, WHITE, 0.2)] };

/** Painted planks or a painted door in `color`, its joints in `line`: the shadow and the shade from the line, the grain between the face and the line (no tone lighter than the paint: a lighter one came nearer his skin and the coins). */
const painteds = new Map<string, Stuff>();
export function painted(color: string, line: string): Stuff {
  let s = painteds.get(color + line);
  if (!s) painteds.set(color + line, (s = { name: `painted ${color}`, ramp: [mix(line, INK, 0.3), line, color, mix(color, line, 0.45)] }));
  return s;
}

/**
 * For the tests: every prop kind drawn and every material it drew in; and (order 33) with `near` set, the most pixels of any one
 * piece of each kind whose colour `near` names (`nearest`: the warning red's, in `props.test.ts`).
 */
export const PROPS: { used?: Set<string>; stuffs?: Set<Stuff>; inks?: Map<string, Set<string>>; near?: (ink: string) => boolean; nearest?: Map<string, number>; pieces?: Map<string, Map<string, { w: number; piece: Piece }>> } = {};

type Ink = string | null;
interface Grid {
  w: number;
  h: number;
  c: Ink[];
  /** The columns painted now (order 125): a large piece's painter is run once for each stretch of it that comes into view, and only its dots there count. A loop over many pixels, each worked out, keeps to them. */
  from: number;
  to: number;
}
function dot(g: Grid, x: number, y: number, c: Ink) {
  if (x >= g.from && y >= 0 && x < g.to && y < g.h) g.c[y * g.w + x] = c;
}
function box(g: Grid, x: number, y: number, w: number, h: number, c: Ink) {
  const a = Math.max(0, Math.ceil(g.from - x));
  const b = Math.min(w, g.to - x);
  for (let j = 0; j < h; j++) for (let i = a; i < b; i++) dot(g, x + i, y + j, c);
}
const T = (s: Stuff, i: number) => s.ramp[Math.max(0, Math.min(s.ramp.length - 1, i))];

/** How wide a stretch of a large piece its painter is run for (order 125, ADR 0103): more, and it holds a frame; less, and it is run too often. */
const STRETCH = 96;
/**
 * A prop's piece, painted the first time it is asked for, kept by its key: a stretch of its columns at a time as it comes into view. So a
 * painter only ever puts down dots (it never reads them), and puts down the same ones each time it is run.
 */
function made(key: string, w: number, h: number, paint: (g: Grid) => void): Piece {
  const had = known(key);
  if (had) return had;
  MADE.grid?.(key, w, h, (from, to) => {
    const c = new Array<Ink>(w * h).fill(null);
    paint({ w, h, c, from, to });
    return c;
  });
  let c: Ink[] | null = null;
  const n = Math.max(1, Math.round(w / STRETCH));
  const got = new Uint8Array(n);
  const edge = (i: number) => Math.round((i * w) / n);
  const ready = (a: number, b: number) => {
    c ??= new Array<Ink>(w * h).fill(null);
    for (let i = 0; i < n; i++) {
      if (got[i] || edge(i + 1) <= a || edge(i) >= b) continue;
      let end = i + 1;
      while (end < n && !got[end] && edge(end) < b) end++;
      paint({ w, h, c, from: edge(i), to: edge(end) });
      got.fill(1, i, end);
    }
  };
  // Asked for a pixel it was not told of (where there is no page a piece is made whole), all of it.
  return custom(key, w, h, (x, y) => (c ?? ready(0, w), c![y * w + x]), { ready });
}

/** Copies a prop's piece with its top left at world (x, y), noting for the tests what drew it. */
function put(kind: string, stuffs: Stuff[], key: string, w: number, h: number, x: number, y: number, paint: (g: Grid) => void) {
  PROPS.used?.add(kind);
  if (PROPS.stuffs) for (const s of stuffs) PROPS.stuffs.add(s);
  const p = made(`${kind}|${key}`, w, h, paint);
  // For the figures' page (order 35): every piece of every kind, to be drawn on its own.
  if (PROPS.pieces) (PROPS.pieces.get(kind) ?? PROPS.pieces.set(kind, new Map()).get(kind)!).set(key, { w, piece: p });
  if (PROPS.inks) {
    const set = PROPS.inks.get(kind) ?? new Set<string>();
    for (const c of p.ink) set.add(c);
    PROPS.inks.set(kind, set);
  }
  if (PROPS.near && PROPS.nearest) {
    let n = 0;
    for (let i = 0; i < p.runs.length; i += 4) if (PROPS.near(p.ink[p.runs[i + 3]])) n += p.runs[i + 2];
    PROPS.nearest.set(kind, Math.max(PROPS.nearest.get(kind) ?? 0, n));
  }
  drawProp(p, x, y, w);
}

/** A column of material `s`, `w` wide: lit on its left, shaded on its right, a grain of darker streaks if asked. */
function column(g: Grid, s: Stuff, x: number, y: number, w: number, h: number, grain = 0, seed = 0) {
  const lit = T(s, 3);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      let c = w === 1 ? T(s, 2) : i === 0 ? lit : i === w - 1 ? T(s, 1) : T(s, 2);
      if (grain && i > 0 && i < Math.max(2, w - 1) && hash(seed, i, (y + j) >> 2, 41) < grain) c = T(s, 1);
      dot(g, x + i, y + j, c);
    }
}

// --- Posts --------------------------------------------------------------------------------------------------------

/**
 * A post `w` wide from `top` down to `bottom`: lit on its left, shaded on its right. Iron (order 40: it was a bar with a lit top)
 * has a cap with a dark line under it, a collar a quarter of the way down and a plinth at its foot; wood its grain, a knot now and
 * then, a bolt near its top, and its foot dark and wet where it stands.
 */
export function post(s: Stuff, x: number, top: number, bottom: number, w = 2) {
  const h = Math.round(bottom - top);
  if (h <= 0) return;
  put("post", [s], `${s.name}|${w}|${h}`, w, h, Math.round(x), Math.round(top), (g) => {
    const iron = s === CAST || s === STEEL;
    column(g, s, 0, 0, w, h, iron || s === CONCRETE ? 0 : 0.14, w * 31 + h);
    const across = (y: number, c: (i: number) => number) => {
      for (let i = 0; i < w; i++) dot(g, i, y, T(s, c(i)));
    };
    across(0, (i) => (i === w - 1 ? 2 : 3));
    if (iron && h > 8) {
      across(1, () => 0);
      across(2 + Math.round((h - 8) / 4), (i) => (i === w - 1 ? 2 : 3));
      across(h - 3, (i) => (i === 0 ? 3 : 2));
      across(h - 2, (i) => (i === w - 1 ? 0 : 1));
    } else if (!iron && h > 8) {
      // A bolt through it near its top; a knot every so often down its face.
      dot(g, w - 2, 3, T(s, 0));
      dot(g, Math.max(0, w - 3), 3, T(s, 3));
      for (let y = 9; y < h - 4; y += 11) dot(g, w > 2 ? 1 : 0, y + (w * 3 + h) % 4, T(s, 0));
      across(h - 3, (i) => (i === 0 ? 2 : 1));
      across(h - 2, (i) => (i === 0 ? 1 : 0));
    } else if (h > 6) for (let i = 1; i < w; i++) dot(g, i, h - 2, T(s, 1));
    across(h - 1, () => 0);
  });
}

// --- Lamp posts, by place -------------------------------------------------------------------------------------------

/**
 * A lamp post, of its place:
 * - `old`: the old town's cast-iron lantern on a fluted post (Gamlebyen, Vålerenga): a stepped plinth, a collar, a lantern
 *   of glass panes in a frame under a little roof with a finial;
 * - `square`: the city square's lamp with its broad hat (Rådhuset), the front page's lamp in cast iron, on a plinth;
 * - `harbour`: plain galvanised steel with an arm and a flat head (the harbour's new quays);
 * - `park`: a park's lantern on a slim green post with a ring foot (Vigelandsparken).
 * `x` is the post's left as the old drawing had it, `ground` where it stands, `tall` the post's height. Its glass is
 * registered as a lamp's light, so it comes on after dark; `lit` paints it lit by day too (Vålerenga's, Ekeberg's once cleared).
 */
export type LampKind = "old" | "square" | "harbour" | "park";
export function lamp(kind: LampKind, x: number, ground: number, tall: number, lit = false, park: Stuff = PARK) {
  x = Math.round(x);
  ground = Math.round(ground);
  const glass = lit ? LAMP : METAL.lampGlass;
  if (kind === "old") {
    // 9 wide, the post's three columns from x - 1; the lantern 13 rows over the post.
    const H = tall + 13;
    const y0 = ground - H;
    put("lamp old", [CAST], `${tall}|${lit ? 1 : 0}`, 9, H, x - 3, y0, (g) => {
      const C = (i: number) => T(CAST, i);
      dot(g, 4, 0, C(3));
      box(g, 3, 1, 3, 1, C(2));
      dot(g, 3, 1, C(3));
      box(g, 2, 2, 5, 1, C(2));
      dot(g, 2, 2, C(3));
      dot(g, 6, 2, C(1));
      box(g, 1, 3, 7, 1, C(1));
      dot(g, 1, 3, C(2));
      // The lantern: its frame, the panes, a mullion.
      for (let y = 4; y < 10; y++) {
        dot(g, 1, y, C(2));
        dot(g, 7, y, C(1));
        for (let i = 2; i < 7; i++) dot(g, i, y, i === 4 ? C(1) : glass);
      }
      box(g, 1, 10, 7, 1, C(2));
      dot(g, 1, 10, C(3));
      dot(g, 7, 10, C(1));
      box(g, 2, 11, 5, 1, C(1));
      box(g, 3, 12, 3, 1, C(1));
      dot(g, 3, 12, C(2));
      // The post, fluted: its lit edge, a fluting line, its shaded side; a collar a third of the way up.
      const foot = H - 6;
      for (let y = 13; y < foot; y++) {
        dot(g, 3, y, C(3));
        dot(g, 4, y, (y >> 1) % 3 === 0 ? C(1) : C(2));
        dot(g, 5, y, C(1));
      }
      const collar = 13 + Math.round((foot - 13) * 0.62);
      box(g, 2, collar, 5, 2, C(2));
      dot(g, 2, collar, C(3));
      box(g, 2, collar + 1, 5, 1, C(1));
      // The plinth in two steps, lit on top, its shadow on the ground.
      box(g, 2, foot, 5, 3, C(2));
      dot(g, 2, foot, C(3));
      box(g, 3, foot, 3, 1, C(3));
      dot(g, 6, foot + 1, C(1));
      dot(g, 6, foot + 2, C(1));
      box(g, 1, foot + 3, 7, 2, C(1));
      box(g, 1, foot + 3, 7, 1, C(2));
      dot(g, 1, foot + 3, C(3));
      box(g, 1, foot + 5, 7, 1, C(0));
    });
    light(x - 1, y0 + 4, 5, 6, "lamp");
    return;
  }
  if (kind === "square") {
    // The old drawing's shape: the post two wide at x, the hat ten wide over it, the glass under the hat.
    const top = ground - tall;
    const H = tall + 7;
    put("lamp square", [CAST], `${tall}|${lit ? 1 : 0}`, 10, H, x - 4, top - 7, (g) => {
      const C = (i: number) => T(CAST, i);
      box(g, 1, 0, 8, 1, C(3));
      dot(g, 0, 0, C(2));
      dot(g, 9, 0, C(2));
      box(g, 0, 1, 10, 1, C(1));
      box(g, 1, 2, 8, 1, C(2));
      box(g, 2, 3, 6, 3, glass);
      box(g, 3, 6, 4, 1, C(1));
      dot(g, 3, 6, C(2));
      const foot = H - 5;
      for (let y = 7; y < foot; y++) {
        dot(g, 4, y, C(3));
        dot(g, 5, y, C(1));
      }
      for (const cy of [9, Math.round(7 + (foot - 7) * 0.55)]) {
        box(g, 3, cy, 4, 1, C(2));
        dot(g, 3, cy, C(3));
      }
      box(g, 3, foot, 4, 2, C(2));
      dot(g, 3, foot, C(3));
      dot(g, 6, foot + 1, C(1));
      box(g, 2, foot + 2, 6, 2, C(1));
      box(g, 2, foot + 2, 6, 1, C(2));
      dot(g, 2, foot + 2, C(3));
      box(g, 2, foot + 4, 6, 1, C(0));
    });
    light(x - 2, top - 4, 6, 3, "lamp");
    return;
  }
  if (kind === "harbour") {
    // A plain steel pole two wide at x, bent over at its top into an arm with a flat head, its lens under it.
    const H = tall + 2;
    const y0 = ground - H;
    put("lamp harbour", [STEEL], `${tall}|${lit ? 1 : 0}`, 10, H, x - 1, y0, (g) => {
      const S = (i: number) => T(STEEL, i);
      box(g, 1, 0, 7, 1, S(3));
      box(g, 1, 1, 6, 1, S(1));
      box(g, 5, 1, 5, 2, S(0));
      box(g, 5, 1, 5, 1, S(1));
      box(g, 6, 3, 3, 1, glass);
      for (let y = 1; y < H - 2; y++) {
        dot(g, 1, y, S(3));
        dot(g, 2, y, S(1));
      }
      // A hatch low on the pole, and a flange at its foot.
      box(g, 2, H - 12, 1, 3, S(0));
      box(g, 0, H - 2, 4, 1, S(2));
      dot(g, 0, H - 2, S(3));
      box(g, 0, H - 1, 4, 1, S(0));
    });
    light(x + 5, y0 + 3, 3, 1, "lamp");
    return;
  }
  // A park's lantern: a slim post painted dark green on a ring foot, a round lantern with a cap.
  const H = tall + 9;
  const y0 = ground - H;
  const green = park;
  put("lamp park", [green], `${green.name}|${tall}|${lit ? 1 : 0}`, 7, H, x - 2, y0, (g) => {
    const C = (i: number) => T(green, i);
    dot(g, 3, 0, C(3));
    box(g, 2, 1, 3, 1, C(2));
    dot(g, 2, 1, C(3));
    box(g, 1, 2, 5, 1, C(1));
    for (let y = 3; y < 7; y++) {
      dot(g, 1, y, C(2));
      dot(g, 5, y, C(1));
      box(g, 2, y, 3, 1, glass);
    }
    box(g, 1, 7, 5, 1, C(1));
    dot(g, 1, 7, C(2));
    box(g, 2, 8, 3, 1, C(1));
    for (let y = 9; y < H - 3; y++) {
      dot(g, 2, y, C(3));
      dot(g, 3, y, C(1));
    }
    box(g, 1, H - 3, 4, 2, C(2));
    dot(g, 1, H - 3, C(3));
    dot(g, 4, H - 2, C(1));
    box(g, 0, H - 1, 6, 1, C(0));
  });
  light(x, y0 + 3, 3, 4, "lamp");
}
/**
 * A lamp's light on what it stands over (order 32, ADR 0054): a small warm pool, brightest under the lamp at `cx` and gone
 * `half` pixels either side, lying on the surface `under(x)` (the top of what is lit at x, or null where there is none) and
 * following it where it is not flat, as the kit's `lampPool` lies on flat ground. Registered as lights, so it is there after
 * dark only; register it where what it lies on is already drawn (a level's `front`), or the tiles cover it.
 */
export function poolAlong(cx: number, half: number, under: (x: number) => number | null, rows = 3, step = 2) {
  for (let x = cx - half; x < cx + half; x += step) {
    const mid = x + step / 2;
    const t = 1 - Math.abs(mid - cx) / half;
    const y = under(mid);
    if (t <= 0 || y === null) continue;
    light(x, y, step, rows, "soft", `rgba(255, 186, 96, ${(0.34 * t * t).toFixed(3)})`);
  }
}

/**
 * A lamp's light on flat ground under it (order 32): the kit's `lampPool` (26 wide, a rectangle a column after dusk), registered
 * only while it is on the screen, as a light is drawn whether it is or not.
 */
export function pool(x: number, ground: number) {
  if (x + 13 >= view.camX && x - 13 <= view.camX + view.w) lampPool(x, ground);
}

/** A park's lamp posts, painted the dark green of park iron. */
const PARK: Stuff = { name: "park iron", ramp: [mix("#1f3a2c", INK, 0.35), "#1f3a2c", "#2c4a39", "#34503f"] };

// --- Railings and fences ------------------------------------------------------------------------------------------

/**
 * A railing from x0 to x1, its top rail at `top`, `h` tall down to where its posts stand:
 * - `tube`: steel tube (Ekeberg's viewpoint, a terrace): a top rail and a middle rail, each a line with a glint now and
 *   then, never a lit top over a shadow (nothing here may look like somewhere to stand), posts with a foot plate;
 * - `bars`: cast-iron bars under a rail (a balcony), every third pixel, a knob on each;
 * - `rope`: a rope sagging between wooden posts (a cordon).
 * Drawn as one piece a span and copied along.
 */
export type RailKind = "tube" | "bars" | "rope";
export function railing(kind: RailKind, x0: number, x1: number, top: number, h: number, span = 24, s: Stuff = kind === "bars" ? CAST : kind === "rope" ? ROPE : STEEL) {
  x0 = Math.round(x0);
  top = Math.round(top);
  for (let x = x0; x < x1; x += span) {
    const w = Math.min(span, x1 - x);
    const last = x + span >= x1;
    put(`rail ${kind}`, kind === "rope" ? [s, POST] : [s], `${s.name}|${w}|${h}|${span}|${last ? 1 : 0}`, w + (last ? 2 : 0), h, x, top, (g) => {
      const S = (i: number) => T(s, i);
      if (kind === "tube") {
        for (let i = 0; i < w + (last ? 2 : 0); i++) {
          dot(g, i, 0, hash(span, i, 1, 43) < 0.12 ? S(3) : S(2));
          dot(g, i, Math.round(h * 0.45), hash(span, i, 2, 43) < 0.08 ? S(3) : S(1));
        }
        const posts = last ? [0, w] : [0];
        for (const px of posts) {
          dot(g, px, 0, S(3));
          for (let y = 1; y < h - 1; y++) {
            dot(g, px, y, S(3));
            dot(g, px + 1, y, S(1));
          }
          box(g, px - 1, h - 1, 4, 1, S(0));
        }
      } else if (kind === "bars") {
        for (let i = 0; i < w; i++) {
          dot(g, i, 0, hash(span, i, 3, 43) < 0.15 ? S(3) : S(2));
          dot(g, i, 1, S(1));
          dot(g, i, h - 1, S(1));
          if (i % 3 === 0) {
            for (let y = 2; y < h - 1; y++) dot(g, i, y, S(1));
            dot(g, i, Math.round(h * 0.55), S(3));
          }
        }
      } else {
        // The rope sags between posts at each end of the span.
        for (let i = 0; i <= w; i++) {
          const sag = Math.round(Math.sin((i / w) * Math.PI) * 3);
          dot(g, i, 1 + sag, S(1));
          if (i % 3 === 1) dot(g, i, 1 + sag, S(2));
        }
        for (const px of last ? [0, w] : [0]) {
          for (let y = 0; y < h; y++) {
            dot(g, px, y, T(POST, 3));
            dot(g, px + 1, y, T(POST, 1));
          }
          dot(g, px, 0, T(POST, 2));
        }
      }
    });
  }
}

// --- Walls of planks, doors -----------------------------------------------------------------------------------------

/**
 * Painted plank walls from `top` down to `ground`, as the front page has them, drawn plank by plank: the joints in `line`,
 * each plank's grain and a nail now and then, a shadow under the eaves, the foot darker where it meets the ground, the
 * white trim at the corners.
 */
export function plankWall(x: number, top: number, w: number, color: string, line: string, ground: number) {
  const h = Math.round(ground - top);
  const s = painted(color, line);
  put("plank wall", [s], `${color}|${line}|${w}|${h}`, w, h, Math.round(x), Math.round(top), (g) => {
    for (let y = 0; y < h; y++)
      for (let i = 0; i < w; i++) {
        let c: string;
        const isTrim = i < 2 || i >= w - 2;
        if (isTrim) c = PAINT.trim;
        else if (i >= 3 && (i - 3) % 4 === 0) c = T(s, 1);
        else {
          const plank = Math.floor((i - 3) / 4);
          c = T(s, 2);
          // The grain: a streak down the plank now and then, a few pixels long, in a tone between the face and the joint.
          const j = (i - 3) % 4;
          if (j > 0 && hash(plank, j, (y + plank * 3) >> 2, 47) < 0.13) c = T(s, 3);
          if ((y === 3 || y === h - 4) && (i - 3) % 4 === 2) c = T(s, 1);
        }
        if (!isTrim && y < 2) c = y === 0 ? T(s, 0) : T(s, 1);
        else if (!isTrim && y >= h - 2) c = T(s, 3);
        dot(g, i, y, c);
      }
  });
}

/**
 * A painted door with two raised panels (the kiosk's, the home's), drawn as the kit's: each panel shaded on its bottom and
 * right edge (no tone lighter than the panel: a lighter one came nearer the coins), a brass knob and a keyhole under it, a kick rail at its foot;
 * open, a dark hole with its frame's shadow. Padlocked while what is behind it is to come.
 */
export function panelDoor(d: Door, color: string, panel: string) {
  const ox = shakeX(d.shake);
  const top = d.bottom - d.h;
  const s = painted(color, mix(color, INK, 0.3));
  put("panel door", [s], `${color}|${panel}|${d.w}|${d.h}|${d.open ? 1 : 0}`, d.w, d.h, d.x + ox, top, (g) => {
    if (d.open) {
      box(g, 0, 0, d.w, d.h, DOORWAY.wood);
      box(g, 0, 0, d.w, 2, mix(DOORWAY.wood, INK, 0.35));
      box(g, 0, 0, 1, d.h, mix(DOORWAY.wood, INK, 0.25));
      return;
    }
    const dark = mix(color, INK, 0.3);
    box(g, 0, 0, d.w, d.h, color);
    for (let y = 0; y < d.h; y++) {
      dot(g, 0, y, panel);
      dot(g, d.w - 1, y, dark);
    }
    box(g, 0, 0, d.w, 1, panel);
    for (const py of [2, 17]) {
      const pw = d.w - 4;
      // The raised panel in the panel's colour, its bevel shaded below and on the right, the door's own colour in its grain.
      box(g, 2, py, pw, 12, panel);
      box(g, 2, py + 11, pw, 1, dark);
      box(g, 1 + pw, py, 1, 12, dark);
      for (let y = py + 2; y < py + 10; y++) if (hash(d.w, y >> 2, py, 49) < 0.4) dot(g, 4 + ((y * 3) % (pw - 4)), y, color);
    }
    box(g, 1, d.h - 2, d.w - 2, 2, dark);
    box(g, 1, d.h - 2, d.w - 2, 1, mix(color, dark, 0.5));
    box(g, d.w - 4, 15, 2, 2, METAL.brass);
    dot(g, d.w - 3, 16, mix(METAL.brass, INK, 0.3));
    dot(g, d.w - 3, 18, INK);
  });
  if (d.soon) {
    const px = d.x + ox + 5;
    const py = top + 10;
    R(px, py + 3, 6, 5, METAL.padlock);
    R(px + 1, py, 4, 3, METAL.shackle);
    R(px + 2, py + 1, 2, 2, METAL.keyhole);
  }
}

// --- Ladders, boats, legs ----------------------------------------------------------------------------------------

/** A steel ladder `w` wide from `top` to `bottom`: its two stiles lit on their left, a rung every five rows lit on its top. */
export function ladder(x: number, top: number, bottom: number, w = 7, s: Stuff = STEEL) {
  const h = Math.round(bottom - top);
  put("ladder", [s], `${s.name}|${w}|${h}`, w, h, Math.round(x), Math.round(top), (g) => {
    for (let y = 0; y < h; y++) {
      dot(g, 0, y, T(s, 3));
      dot(g, w - 1, y, T(s, 1));
    }
    for (let y = 3; y < h; y += 5) {
      box(g, 1, y, w - 2, 1, T(s, 2));
      dot(g, 1, y, T(s, 3));
    }
  });
}

/** A concrete leg `w` wide from `top` to `bottom`, white-painted: lit on its left, the formwork's joints, rust under a tie now and then, darker and wet at its foot. */
export function leg(x: number, top: number, bottom: number, w = 6, s: Stuff = CONCRETE, wet = 0) {
  const h = Math.round(bottom - top);
  put("leg", [s], `${s.name}|${w}|${h}|${wet}`, w, h, Math.round(x), Math.round(top), (g) => {
    for (let y = 0; y < h; y++)
      for (let i = 0; i < w; i++) {
        let c = i === 0 ? T(s, 3) : i >= w - 1 ? T(s, 0) : i === w - 2 ? T(s, 1) : T(s, 2);
        if (y % 12 === 11 && i > 0 && i < w - 1) c = T(s, 1);
        if (i > 0 && i < w - 1 && hash(w, i, y, 51) < 0.03) c = T(s, 1);
        if (wet && y >= h - wet) c = mix(c, T(s, 0), 0.5);
        dot(g, i, y, c);
      }
  });
}

/** A clinker-built rowing boat seen side on, w + 4 wide at its gunwale: strakes lit along their tops, each lap's shadow, the gunwale lit, a thwart and two oarlocks; tar along its waterline. Its top is where the old drawing's was (he stands on it: the page paints it). */
export function rowboat(x: number, y: number, w: number) {
  x = Math.round(x);
  y = Math.round(y);
  put("rowboat", [WOOD], `${w}`, w + 4, 9, x - 2, y - 3, (g) => {
    const W = (i: number) => T(WOOD, i);
    // The oarlocks and the thwart's ends over the gunwale.
    dot(g, 6, 1, W(0));
    dot(g, 6, 2, W(0));
    dot(g, w + 1, 1, W(0));
    dot(g, w + 1, 2, W(0));
    box(g, 5, 0, w - 6, 1, W(0));
    for (let r = 0; r < 6; r++) {
      const left = r;
      const len = w + 4 - r * 2;
      for (let i = 0; i < len; i++) {
        let c = r === 0 ? W(3) : r === 5 ? mix(PAINT.tar, W(0), 0.4) : r % 2 ? W(1) : W(2);
        if (r > 0 && r < 5 && r % 2 === 0 && hash(w, i >> 2, r, 53) < 0.18) c = W(1);
        if (r === 0 && (i === 0 || i === len - 1)) c = W(2);
        dot(g, left + i, 3 + r, c);
      }
    }
    // The thwart he steps on, across the boat: its planks, under the gunwale.
    box(g, 4, 3, w - 4, 2, W(2));
    box(g, 4, 3, w - 4, 1, W(3));
  });
}

/**
 * A sauna raft's pontoons and its cabin (Langkaia): tarred planks, lit on the left corner and dark on the right; a small door of
 * tarred boards with a brass knob; the window with the stove's light behind it in a frame of wood; the pontoons under the
 * deck, a dark band lit on its top, wet under; the stove pipe and its smoke.
 */
/**
 * A stove's chimney pipe through a roof, 5 wide and `h` tall (order 40: it was a bar under a flat cap): a rain cap on two little
 * legs with the dark of the flue under it, soot round the pipe's mouth, the round pipe lit down its left and shaded down its
 * right, a joint's collar halfway up a tall one, and the flashing where it goes through the roof.
 */
function stovePipe(x: number, y: number, h: number) {
  put("stove pipe", [STEEL], h > 10 ? "tall" : "", 5, h, x, y, (g) => {
    const soot = mix(T(STEEL, 0), INK, 0.55);
    // The cap: its peak, its brim lit on the left, its legs, the flue's dark under it.
    box(g, 1, 0, 3, 1, T(STEEL, 1));
    dot(g, 1, 0, T(STEEL, 2));
    dot(g, 0, 1, T(STEEL, 3));
    box(g, 1, 1, 3, 1, T(STEEL, 2));
    dot(g, 4, 1, T(STEEL, 0));
    dot(g, 1, 2, T(STEEL, 1));
    dot(g, 2, 2, soot);
    dot(g, 3, 2, T(STEEL, 0));
    // The pipe, round: lit, its face, shaded; soot at its mouth.
    for (let yy = 3; yy < h - 2; yy++) {
      dot(g, 1, yy, yy === 3 ? soot : T(STEEL, 3));
      dot(g, 2, yy, yy === 3 ? soot : T(STEEL, 2));
      dot(g, 3, yy, T(STEEL, yy === 3 ? 0 : 1));
    }
    // A joint's collar halfway up a tall pipe.
    if (h > 10) {
      const j = Math.round(h / 2);
      dot(g, 0, j, T(STEEL, 3));
      box(g, 1, j, 3, 1, T(STEEL, 2));
      dot(g, 4, j, T(STEEL, 0));
    }
    // The flashing where it goes through the roof, and its foot in the roof's shadow.
    dot(g, 0, h - 2, T(STEEL, 2));
    box(g, 1, h - 2, 3, 1, T(STEEL, 1));
    dot(g, 4, h - 2, T(STEEL, 0));
    box(g, 0, h - 1, 5, 1, T(STEEL, 0));
  });
}

export function pontoons(x: number, y: number, rw: number) {
  // Order 40: its floats, where it was a dark band under the deck's edge. Under the deck (its top five rows, which the deck covers)
  // a row of tarred drums, each lit on its upper left and rounded, a gap of water between them; at the waterline the water darkens
  // them, and under it they fade into the fjord.
  put("pontoons", [TAR], `${rw}`, rw, 9, Math.round(x), Math.round(y), (g) => {
    const F = 8;
    for (let f = 2; f + F <= rw - 2; f += F + 2)
      for (let i = 0; i < F; i++) {
        const end = i === 0 || i === F - 1;
        const lit = i < 3 ? 3 : i < F - 2 ? 2 : 1;
        dot(g, f + i, 4, T(TAR, 0));
        dot(g, f + i, 5, end ? T(TAR, 1) : T(TAR, lit));
        dot(g, f + i, 6, mix(T(TAR, end ? 0 : lit - 1), P.water, 0.35));
        dot(g, f + i, 7, mix(T(TAR, end ? 0 : 1), P.water, 0.55));
        if (!end) dot(g, f + i, 8, mix(T(TAR, 0), P.water, 0.7));
      }
  });
}
export function saunaCabin(x: number, y: number, t: number) {
  x = Math.round(x);
  y = Math.round(y);
  const cx = x + 16;
  put("sauna cabin", [TAR, WOOD], "", 32, 18, cx, y - 18, (g) => {
    for (let yy = 0; yy < 18; yy++)
      for (let i = 0; i < 32; i++) {
        let c = (i - 2) % 4 === 0 && i > 1 ? T(TAR, 0) : T(TAR, 1);
        if (c !== T(TAR, 0) && hash(i >> 2, yy >> 2, 3, 55) < 0.2 && (i + yy) % 3 === 0) c = T(TAR, 2);
        if (i === 0) c = T(TAR, 3);
        if (i === 31) c = INK;
        if (yy === 0) c = T(TAR, 0);
        dot(g, i, yy, c);
      }
    // The door, its boards and a band across.
    box(g, 4, 5, 7, 13, mix(T(TAR, 0), INK, 0.3));
    for (let yy = 5; yy < 18; yy++) dot(g, 4, yy, T(TAR, 2));
    for (const yy of [8, 14]) box(g, 5, yy, 6, 1, T(TAR, 1));
    dot(g, 9, 10, METAL.brass);
    // The window's frame and the stove's light behind it.
    box(g, 17, 4, 10, 7, T(WOOD, 0));
    box(g, 18, 5, 8, 5, LAMP);
    box(g, 22, 5, 1, 5, T(WOOD, 0));
  });
  light(cx + 18, y - 13, 4, 5, "soft");
  light(cx + 23, y - 13, 3, 5, "soft");
  // The stove pipe through the roof.
  stovePipe(cx + 23, y - 28, 8);
  if (!view.reduced) smoke(cx + 24, y - 30, t, { ...STOVE_SMOKE, rise: 18 });
}

// --- Langkaia, which is in the first script: its props through one hook -------------------------------------------

/** The diving tower at Sørenga (Langkaia): white concrete legs out of the water, a steel ladder, a tube railing round the top; its board ochre. */
function divingTower(x0: number, top: number, water: number) {
  for (const lx of [x0 + 4, x0 + 80 - 10]) leg(lx, top, water, 6, CONCRETE, 6);
  ladder(x0 + 38, top, water);
  railing("tube", x0, x0 + 80, top - 9, 9, 8);
  R(x0 + 80, top + 2, 24, 3, PAINT.ochre);
  R(x0 + 80, top + 2, 24, 1, mix(PAINT.ochre, WHITE, 0.4));
}

/** The club's hut on its pier: tarred plank walls, a lit window, a door; the stove pipe's smoke. */
function clubHut(x: number, top: number, w: number, water: number, t: number) {
  plankWall(x, top, w, PAINT.tar, mix(PAINT.tar, INK, 0.35), water);
  R(x - 2, top, w + 4, 1, INK);
  R(x + 8, top + 4, 12, 7, P.woodDark);
  R(x + 9, top + 5, 10, 5, LAMP);
  R(x + 14, top + 5, 1, 5, P.woodDark);
  light(x + 9, top + 5, 10, 5, "soft");
  put("hut door", [TAR], "", 9, 16, x + 40, top + 3, (g) => {
    box(g, 0, 0, 9, 16, mix(T(TAR, 0), INK, 0.2));
    for (let y = 0; y < 16; y++) dot(g, 0, y, T(TAR, 2));
    box(g, 1, 4, 8, 1, T(TAR, 1));
    box(g, 1, 11, 8, 1, T(TAR, 1));
    dot(g, 6, 8, T(TAR, 3));
  });
  stovePipe(x + 51, top - 15, 14);
  if (!view.reduced) smoke(x + 52, top - 18, t + 30, STOVE_SMOKE);
}

TEXTURED.walls = (x, top, w, color, line, ground) => (plankWall(x, top, w, color, line, ground), true);
TEXTURED.prop = (kind, a, b, c = 0, d = 0, e = 0) => {
  switch (kind) {
    case "pontoons":
      pontoons(a, b, c);
      return true;
    case "raft":
      saunaCabin(a, b, c);
      // The glamour's neon on it (order 49, `alive/invasion.ts`): round its window, down its corners.
      saunaNeon(Math.round(a) + 16, Math.round(b) - 18, 32, 18, 17, 4, 10, 7);
      return true;
    case "rowboat":
      rowboat(a, b, c);
      return true;
    case "tower":
      divingTower(a, b, c);
      return true;
    case "hut":
      clubHut(a, b, c, d, e);
      saunaNeon(a, b, c, d - b, 8, 4, 12, 7);
      return true;
    case "post":
      post(POST, a, b, c, 3);
      return true;
    case "islands":
      langkaiaFar(a);
      return true;
  }
  return false;
};

// --- The blue tram ---------------------------------------------------------------------------------------------------

/** The tram's blue (order 31): its skirt, a shade, its body, the light on it, darkest first. */
export const TRAM_BLUE: Stuff = { name: "tram blue", ramp: [TRAM.skirt, mix(TRAM.body, TRAM.skirt, 0.3), TRAM.body, mix(TRAM.body, WHITE, 0.16)] };
/** Its windows by day: the glass, dark with the sky in it, and a glint. They are lit after dark (the caller registers each). */
const TRAM_GLASS = [mix(TRAM.glass, TRAM.skirt, 0.62), mix(TRAM.glass, TRAM.skirt, 0.42), mix(TRAM.glass, TRAM.skirt, 0.35)];

/**
 * The side of Oslo's blue tram (order 31; ADR 0051), Ekeberg's and Vålerenga's, `w` x `h` at (x, y), its windows' band
 * `winTop` rows down and `winH` tall: two cars joined by bellows at the middle, a door with its glass in each, windows framed
 * with their pillars between, glass by day with the sky's glint in its corner, the roof's edge lit, its lit end and its
 * shaded end, a belt line, panel joints, the dark skirt. One piece, copied: it was a blue box with lamp-yellow windows
 * by day, drawn a column at a time. The page paints his yellow on its roof as on anything that carries him. Returns its
 * panes, in the world, for the caller to light after dark (as far as they show).
 */
export function tramSide(x: number, y: number, w: number, h: number, winTop: number, winH: number): { x: number; y: number; w: number; h: number }[] {
  const mid = w / 2;
  const door = (dx: number) => (dx >= mid - 16 && dx < mid - 10) || (dx >= w - 16 && dx < w - 10);
  const pane = (dx: number) => dx > 2 && dx < w - 3 && dx % 8 < 6 && Math.abs(dx - mid + 0.5) > 1.5 && !door(dx);
  const skirt = h - 4;
  put("tram", [TRAM_BLUE], `${w}|${h}|${winTop}|${winH}`, w, h, Math.round(x), Math.round(y), (g) => {
    const B = (i: number) => T(TRAM_BLUE, i);
    for (let dx = 0; dx < w; dx++) {
      const bellows = Math.abs(dx - mid + 0.5) <= 1.5;
      for (let r = 0; r < h; r++) {
        let c: string | null = r < 2 ? (r === 0 ? mix(TRAM.body, WHITE, 0.3) : B(3)) : dx === 0 ? B(3) : dx === w - 1 ? B(1) : B(2);
        if ((dx === 0 || dx === w - 1) && r === 0) c = null;
        if (bellows && r >= 1) c = r >= skirt ? B(0) : r % 3 === 0 ? mix(B(0), INK, 0.4) : B(0);
        else if (r >= skirt) c = r === skirt ? B(1) : B(0);
        else if (door(dx) && r >= winTop - 1) {
          const edge = dx === mid - 16 || dx === mid - 11 || dx === w - 16 || dx === w - 11;
          const glass = r >= winTop && r < winTop + winH && !edge;
          c = edge || r === winTop - 1 ? B(0) : glass ? TRAM_GLASS[r === winTop ? 2 : 0] : B(1);
        } else if (r === winTop - 1 || r === winTop + winH) c = dx > 1 && dx < w - 2 && !bellows ? B(1) : c;
        else if (r >= winTop && r < winTop + winH && pane(dx)) c = r === winTop && dx % 8 === 0 ? TRAM_GLASS[2] : r === winTop + winH - 1 ? TRAM_GLASS[0] : TRAM_GLASS[dx % 8 === 0 || r === winTop ? 1 : 0];
        else if (r === winTop + winH + 3 && dx > 0 && dx < w - 1) c = B(1);
        else if (r > winTop + winH + 3 && r < skirt && dx > 0 && dx < w - 1 && dx % 16 === 7) c = B(1);
        dot(g, dx, r, c);
      }
    }
  });
  const panes: { x: number; y: number; w: number; h: number }[] = [];
  for (let dx = 3; dx < w - 3; dx++) if (pane(dx) && !pane(dx - 1)) {
    let n = 1;
    while (pane(dx + n)) n++;
    panes.push({ x: Math.round(x) + dx, y: Math.round(y) + winTop, w: n, h: winH });
  }
  return panes;
}

/** For a level's own props: a kept piece painted pixel by pixel (`prop`), and the grid's pen (`dot`, `box`) and a material's tone (`tone`). */
export { put as prop, made, dot, box, T as tone, type Grid };

/**
 * A sculpted shape (order 51): rows of letters at (ox, oy) in the grid, each pixel in a material's ramp lit from the top left by its own
 * outline: its face in the middle tone, a pixel whose top or left neighbour is outside the shape in the lit tone, one whose right or
 * bottom neighbour is outside it in the shade. Letters: `o` the shape (shaded so), `x` a crease (the darkest tone), `s` a shade, `h` a
 * highlight, `m` the face's own tone where the rule would light or shade it; `.` nothing. A figure in bronze or stone, an animal's body:
 * drawn from its silhouette and a few marks, the light falling on it the same way everywhere.
 */
export function sculpt(g: Grid, rows: readonly string[], s: Stuff, ox = 0, oy = 0) {
  const at = (r: number, c: number) => (rows[r]?.[c] ?? ".") !== ".";
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === ".") continue;
      let i = ch === "x" ? 0 : ch === "s" ? 1 : ch === "h" ? 3 : 2;
      if (ch === "o") i = !at(r - 1, c) || !at(r, c - 1) ? 3 : !at(r + 1, c) || !at(r, c + 1) ? 1 : 2;
      dot(g, ox + c, oy + r, T(s, i));
    }
  });
}

/** A grid of letters `w` x `h`, all `.`, to draw a silhouette into for `sculpt`; `fill` sets a letter where `inside` says. */
export function silhouette(w: number, h: number) {
  // A row is laid out when something is first set in it (order 125: a frieze is sixteen of these, each a figure).
  const g: string[][] = [];
  const none = ".".repeat(w);
  const set = (x: number, y: number, ch = "o") => {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && y >= 0 && x < w && y < h) (g[y] ??= new Array<string>(w).fill("."))[x] = ch;
  };
  return {
    set,
    /** A disc or an oval round (cx, cy). */
    oval(cx: number, cy: number, rx: number, ry: number, ch = "o") {
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
        for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (((x - cx) / (rx + 0.35)) ** 2 + ((y - cy) / (ry + 0.35)) ** 2 <= 1) set(x, y, ch);
    },
    /** A limb: a stroke `wide` pixels across from (x0, y0) to (x1, y1). */
    limb(x0: number, y0: number, x1: number, y1: number, wide: number, ch = "o") {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let k = 0; k <= n; k++) {
        const x = x0 + ((x1 - x0) * k) / n;
        const y = y0 + ((y1 - y0) * k) / n;
        for (let d = 0; d < wide; d++) set(x - (wide - 1) / 2 + d, y, ch);
      }
    },
    rect(x: number, y: number, rw: number, rh: number, ch = "o") {
      for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) set(x + i, y + j, ch);
    },
    /** A mark on what is already drawn (a crease, a highlight): only where the shape is. */
    mark(x: number, y: number, ch: string) {
      x = Math.round(x);
      y = Math.round(y);
      if (g[y]?.[x] && g[y][x] !== ".") g[y][x] = ch;
    },
    rows: () => Array.from({ length: h }, (_, y) => g[y]?.join("") ?? none)
  };
}

// --- The national romantic kind (order 48; DESIGN, "Calm Oslo, loud glamour") ----------------------------------------------
// Details of Oslo's old timber, where the place truly has them, one or two a screen: a dragon-style house's carved dragon heads and
// barge boards (Frognerseteren), skis against a wall (anywhere up the hill in winter). Each a piece kept and copied; its material the
// level's own (`carvedWood`, `skiWood`).

/** Carved wood: a level's carving tone, its dark the tarred logs it is carved on, lit from the top left. */
export const carvedWood = (carved: string, logs: string): Stuff => ({ name: "carved wood", ramp: [mix(logs, INK, 0.25), mix(carved, logs, 0.55), carved, mix(carved, WHITE, 0.22)] });
/** Ski wood: the hickory of an old pair of wooden skis, tarred underneath. */
export const skiWood = (wood: string): Stuff => ({ name: "ski wood", ramp: [mix(wood, INK, 0.45), mix(wood, INK, 0.2), wood, mix(wood, WHITE, 0.25)] });

/**
 * A dragon head at a ridge's end, 18 x 20, as the dragon style carves them (order 50, redrawn: order 48's was a neck a pixel or two
 * thin with a small head, which at a phone's size read as a bird on a pole): a thick neck growing out of the ridge's end and leaning
 * out, a long head with its jaws open, the upper jaw's tip curled up, a tongue curling out between them, an eye, and a crest curling
 * back off its crown; lit from the top left, its underside in shade (the digits are the carving's tones, 1 its shade to 3 its lit side).
 */
const DRAGON = [
  "...3333...........",
  "..32..32..........",
  "..3...3223.....33.",
  "......32o2333332..",
  "......3222222222..",
  "......32221111111.",
  "......3221...333..",
  "......3221..3.11..",
  "......322222222...",
  "......32221111....",
  ".....32221........",
  ".....3222.........",
  "....32221.........",
  "....3222..........",
  "...32221..........",
  "...3222...........",
  "..32221...........",
  "..3222............",
  ".322221...........",
  "3222221..........."
];
/**
 * Draws a dragon head with its neck's foot at (x, y), looking out the way `facing` says. Kept by its carving's tones as well as its
 * way (order 51: Gamlebyen's market hall carves them in its own weathered timber, Frognerseteren in its own).
 */
export function dragonHead(s: Stuff, x: number, y: number, facing: 1 | -1) {
  put("dragon head", [s], `${facing > 0 ? "r" : "l"}|${s.ramp.join(",")}`, 18, 20, facing > 0 ? x : x - 17, y - 20, (g) =>
    DRAGON.forEach((row, r) =>
      [...row].forEach((ch, c) => {
        if (ch === ".") return;
        dot(g, facing > 0 ? c : 17 - c, r, ch === "o" ? INK : T(s, Number(ch)));
      })
    )
  );
}
/** A barge board along eaves from xa to xb, its top at y: a carved band, a row of round holes, its lower edge cut in scallops. */
export function bargeBoard(s: Stuff, xa: number, xb: number, y: number) {
  put("barge board", [s], String(xb - xa), xb - xa, 4, xa, y, (g) => {
    box(g, 0, 0, xb - xa, 1, T(s, 3));
    box(g, 0, 1, xb - xa, 1, T(s, 2));
    for (let k = 1; k < xb - xa; k += 4) dot(g, k, 1, T(s, 0));
    for (let k = 0; k < xb - xa; k += 4) {
      box(g, k, 2, 3, 1, T(s, 1));
      dot(g, k + 1, 3, T(s, 0));
    }
  });
}
/** Two pairs of wooden skis and a pole leaning on a wall, 11 x 30 from their foot at (x, ground). */
export function skis(s: Stuff, x: number, ground: number) {
  put("skis", [s, CAST], "", 11, 30, x, ground - 30, (g) => {
    for (const [sx, lean] of [[1, 0], [5, 1]] as const)
      for (let r = 2; r < 30; r++) {
        const dx = Math.floor(((30 - r) * (2 + lean)) / 30);
        dot(g, sx + dx, r, T(s, r < 4 ? 3 : 2));
        dot(g, sx + dx + 1, r, T(s, r < 4 ? 2 : 1));
        if (r === 18) dot(g, sx + dx, r, T(CAST, 0)), dot(g, sx + dx + 1, r, T(CAST, 0));
      }
    // The tips, curled up and back.
    dot(g, 3, 1, T(s, 3)), dot(g, 4, 0, T(s, 2)), dot(g, 8, 1, T(s, 3)), dot(g, 9, 0, T(s, 2));
    // A pole, its basket near the foot.
    for (let r = 4; r < 30; r++) dot(g, 10 - Math.floor((30 - r) / 12), r, T(CAST, 2));
    box(g, 8, 26, 3, 1, T(CAST, 1));
  });
}

// --- Log walls and shingles (order 67) ---------------------------------------------------------------------------------------------
// Oslo's old timber, for any level that has it: the yard's storehouses at Bygdøy, Frognerseteren up the hill. Each paints into the
// level's own piece (`prop`), in the level's own material.

/**
 * A wall of round logs laid one on another, as the old timber houses are built: each log `log` pixels deep, lit along its top and turning
 * into shade toward its underside, the dark chinking between it and the next; a check along a log now and then, a knot; at each corner
 * the logs' ends standing out `ends` pixels past the wall, each round end lit at its top left. Painted into a grid at (x, y), `w` wide
 * between the corners, `h` high; `seed` keeps one wall's checks and knots apart from another's.
 */
export function logWall(g: Grid, s: Stuff, x: number, y: number, w: number, h: number, log = 5, ends = 3, seed = 0) {
  const top = s.ramp.length - 1;
  for (let r = 0; r < h; r++) {
    const j = r % log;
    const L = Math.floor(r / log);
    for (let i = -ends; i < w + ends; i++) {
      const end = i < 0 || i >= w;
      if (end) {
        // A log's end: round, its top corner cut, lit at its top left, its end grain in the face's tone, in shade at its foot.
        const out = i < 0 ? -i - 1 : i - w;
        if (j === log - 1) continue;
        if (out === ends - 1 && (j === 0 || j === log - 2)) continue;
        dot(g, x + i, y + r, j === 0 || out === ends - 1 ? T(s, top) : j === log - 2 ? T(s, 1) : T(s, 2));
        continue;
      }
      let c = j === log - 1 ? T(s, 0) : j === 0 ? T(s, top) : j === log - 2 ? T(s, 1) : T(s, 2);
      if (j > 0 && j < log - 2) {
        // A check along the log, a short dark line; a knot, dark with a lit rim over it.
        if (hash(seed, L, i >> 3, 167) < 0.14 && i % 8 > 1 && i % 8 < 7) c = T(s, 1);
        if (hash(seed, L, i >> 4, 168) < 0.08 && i % 16 === 9) c = T(s, 0);
      }
      dot(g, x + i, y + r, c);
    }
  }
}

/**
 * A roof of shingles from its eaves at row `eaves` up `rows` rows, its eaves running from `left` to `right` and each row in from the one
 * under it by `slope` pixels a side (0 for a wall of shingles): courses of round-ended shingles three rows deep, each overlapping the one
 * under it and set half a shingle over, the left verge lit and the right in shade. `under` is drawn at the verges' edge (a barge board's
 * tone) if given.
 */
export function shingles(g: Grid, s: Stuff, left: number, right: number, eaves: number, rows: number, slope = 1, under?: string) {
  for (let k = 0; k < rows; k++) {
    const a = left + Math.floor(k * slope);
    const b = right - Math.floor(k * slope);
    const course = Math.floor(k / 3);
    const within = k % 3;
    for (let i = a; i <= b; i++) {
      const sx = (i + (course % 2) * 2) % 4;
      let n = within === 0 ? (sx === 0 ? 0 : sx === 2 ? 2 : 1) : within === 1 ? (sx === 0 ? 1 : 2) : sx === 0 ? 0 : 1;
      if (i - a < 6 && n > 0) n++;
      else if (b - i < 6 && n > 0) n--;
      let c = T(s, Math.max(0, Math.min(s.ramp.length - 1, n)));
      if (i === a) c = under ?? T(s, s.ramp.length - 1);
      else if (i === b) c = T(s, 0);
      dot(g, i, eaves - k, c);
    }
  }
}
