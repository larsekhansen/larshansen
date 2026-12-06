import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { R, mix, view } from "@larshansen/pixelkit/paint";
import type { Play } from "../game/play";
import type { View } from "../levels/types";
import { frame, stamp, type Frame } from "./frames";
import { hash } from "./ground";

// What answers him (order 54): small things of a place that stir, fall, lift off or keep a mark because he came by: snow
// off a spruce's laden branch, a rose bed's petals, powder off a sledge run's bank, small birds lifting off a wall, grass and
// ferns bending aside as he walks through, his footprints in fresh snow, rings on water where he lands by it, a museum's
// rope barrier swinging. Of the place, small, natural and unhurried (ADR 0058's calm side); nothing in the warning red,
// a coin's copper or gold, the paint or any role's colour (ADR 0044), and nothing that moves like a tell (ADR 0040).
//
// They read the play and never write it. What each remembers (when it let go, where the prints are, how far a stem
// leans) is worked out each step from his place, his feet and his landing by `stepAnswers` (called by `render/feel.ts`'s
// step, in this file's chunk), never by the drawing, so a still picture after N steps shows what N steps left; the
// drawing is a function of that memory and the clock. No answer draws from any random stream (the places of its
// flakes and birds are a hash of the answer and their number).
//
// With reduced motion each is still or a single change of state with no movement: no snow or petal falls, no bird flies
// (a flock that lifts is gone at once, and back at once once he has long gone), no stem bends, and a print appears
// where his foot came down and stays. Nothing flickers.
//
// Cheap: at rest every answer is copies of pieces painted once (a perched bird, a tuft upright, a rope); what moves is a
// few rectangles while it moves (flakes, rings, prints). A level registers its answers (`answers`) and draws them in its art's
// `back` and `front` (`drawAnswers`), each where it stands, only while it is on the screen.

/** Behind the lane with the street's backdrop (a branch, a wall's top, a tuft at the lane's edge), or over the tiles (prints in the ground). */
export type Layer = "back" | "front";

/** What a step of the play gives every answer: where he is, his feet, whether he just landed. */
export interface Him {
  t: number;
  x: number;
  feet: number;
  ground: boolean;
  landed: boolean;
  vx: number;
}

/** Snow (or petals) let go by a branch when he passes under it or lands near it; re-armed once he has been away a while. */
export interface Shed {
  kind: "shed";
  name: string;
  layer: Layer;
  /** The branch: its left end and row, its width, and the ground the flakes fall to. */
  x: number;
  y: number;
  w: number;
  ground: number;
  /** He sets it off within this many pixels of the branch's ends at its ground's height, or landing within twice it. */
  reach: number;
  /** What falls, in its own colours, light first. */
  ink: readonly string[];
  /** How many flakes, how far they sway as they fall (petals more), and over how many rows under `y` they start (a tree's tiers). */
  n: number;
  sway: number;
  rows: number;
  /** Powder kicked up off a bank, not let fall: how fast it is thrown up (0: it falls). It is thrown back the way he came. */
  kick: number;
  /** Petals: how fast each flutters down (0: snow's own fall, quickening), how far a step it drifts back the way he came, and whether it lies where it lands until its time is up (`life` steps). */
  fall: number;
  /** How wide each flake or petal is (a petal lying on a path two pixels: order 55). */
  size: number;
  drift: number;
  rest: boolean;
  life: number;
  /** Memory: the step it let go (or -1), the step he went far from it (or -1), the way its powder is thrown (back from his way). */
  at: number;
  far: number;
  dir: 1 | -1;
}

/** A bird's look, perched and in flight, facing right; its colours are its species'. */
export interface Bird {
  name: string;
  perched: Frame;
  pecking: Frame;
  up: Frame;
  down: Frame;
  /** The same facing left. */
  left: { perched: Frame; pecking: Frame; up: Frame; down: Frame };
  /** Where its frames' top left is from its feet: half its width to the left, its height up (3 and 4 for the kit's 7 x 4). */
  ox: number;
  oy: number;
}

/** Small birds sitting along a wall's top, a ridge or a hedge, who lift off when he comes near or lands near and come back once he has long gone. */
export interface Flock {
  kind: "flock";
  name: string;
  layer: Layer;
  bird: Bird;
  /** Each bird's feet and the way it faces. */
  at: readonly { x: number; y: number; facing: 1 | -1 }[];
  /** He sets them off within this many pixels of the nearest, his feet within `height` of its feet (four tiles); landing, within twice it. */
  reach: number;
  height: number;
  /** Memory: the step they lifted (or -1), the way they fly (away from him), the step he went far (or -1). */
  lifted: number;
  dir: 1 | -1;
  far: number;
}

/** A plant's tuft: its stems, each a height and an offset, and its colours from the base up (two or three); painted at five leans. */
export interface Plant {
  name: string;
  /** What it is, for the page of every figure: grass, a fern. */
  family: string;
  stems: readonly { dx: number; h: number; leaf?: boolean }[];
  ink: readonly string[];
  /** Its pieces at leans -2 to 2 (index 0 to 4), and where a piece's top left is from the tuft's middle at its ground. */
  leans: readonly Frame[];
  ox: number;
  oy: number;
}

/** Tufts of a plant along the ground, each bending aside as he goes through it and springing back after (a stem leans away from his middle). */
export interface Tufts {
  kind: "stems";
  name: string;
  layer: Layer;
  plant: Plant;
  /** Each tuft's middle and its ground. */
  at: readonly { x: number; y: number }[];
  /** Memory: each tuft's lean and how fast it is moving. */
  lean: Float32Array;
  speed: Float32Array;
  /** Drawn by the level's own drawing, which reads each one's lean (`leanOf`: Østensjøvannet's reeds, order 55), not by `drawAnswers`. */
  own: boolean;
  /** How near his middle a stem is pushed aside (eight pixels; reeds taller than he is part wider, so that it shows past him). */
  reach: number;
}

/** His footprints in fresh snow: where his feet came down on ground of the named letters, kept in a ring. */
export interface Prints {
  kind: "prints";
  name: string;
  layer: Layer;
  /** The stretch of the level where the snow takes a print, and the ground's letters that do. */
  x0: number;
  x1: number;
  on: string;
  /** The dent's colour (the snow's shadow), the light on its far lip, and the crust's own tone it fades into. */
  ink: string;
  rim: string;
  crust: string;
  /** Its dent as pieces (order 56): fresh, fading and faint, each copied for a print. */
  pieces: readonly Frame[];
  /** Memory: the prints (x, y), the step each was made, how many, the next slot, where the last one was, which foot. */
  xs: Int32Array;
  ys: Int32Array;
  ts: Int32Array;
  n: number;
  next: number;
  last: number;
  side: number;
}

/** The water's edge that rings when he lands by it: spans of water surface, each a ring or two spreading on it, still again after. */
export interface Ripples {
  kind: "ripple";
  name: string;
  layer: Layer;
  /** The stretches of water: its left and right, its surface's row. */
  spans: readonly { x0: number; x1: number; y: number }[];
  /** He sets one off landing on the bank within this many pixels of a span's ends (or on something afloat over it), level with its surface. */
  reach: number;
  /** The ring's light and its shade on the water. */
  ink: readonly [string, string];
  /** Memory: two rings, each where and when (or -1). */
  xs: Int32Array;
  ys: Int32Array;
  at: Int32Array;
  next: number;
}

/**
 * Ropes hung between posts (a museum's barrier): one he brushes past as he walks by on the floor under it, or lands by, swings, its
 * sag deepening and easing a few times, and hangs still again. Painted at five depths of its sag, as pieces.
 */
export interface Ropes {
  kind: "rope";
  name: string;
  layer: Layer;
  /** Each span: from a post's right to the next post's left, the row it hangs from; how deep it sags at rest. */
  spans: readonly { x0: number; x1: number; y: number }[];
  sag: number;
  ink: string;
  /** Its pieces by span width and sag (a key each). */
  pieces: Map<string, Frame>;
  /** Memory: the step each span was brushed (or -1). */
  at: Int32Array;
}

/** A water bird afloat, facing right (its foot on the water line): at rest, its head down to the water now and then; and the same facing left. */
export interface Swimmer {
  name: string;
  afloat: Frame;
  dabbling: Frame;
  left: { afloat: Frame; dabbling: Frame };
  /** Its size, and the light its wake draws on the water (none where a glint on the water is a level's warning: ""). */
  w: number;
  h: number;
  wake: string;
}

/**
 * Water birds afloat (order 55: a pair of ducks on a lake), who paddle off away from him when he comes along the shore near them or lands
 * by them, and paddle back once he has long gone; a short wake behind each while it moves.
 */
export interface Paddle {
  kind: "paddle";
  name: string;
  layer: Layer;
  birds: readonly Swimmer[];
  /** Each bird's place on the water (its foot on the water line), the way it faces at rest, and which of `birds` it is. */
  at: readonly { x: number; y: number; facing: 1 | -1; bird: number }[];
  /** He sets them off within this many pixels of the nearest, his feet within `height` of the water; landing, within twice it. How far they paddle. */
  reach: number;
  height: number;
  dist: number;
  /** Memory: whether they have paddled off, the way they went (away from him), the step he went far (or -1), and each bird's distance from its place. */
  out: boolean;
  dir: 1 | -1;
  far: number;
  off: Float32Array;
}

/**
 * A crowd along a street (order 55: Slottet's on 17 May): each of its people with a hand flag lifts it high and waves it as he passes
 * close by, and lowers it again a second later. Nobody real and no new face: the crowd's own people and flags, the flag held up higher.
 * The level draws its crowd and leaves out a flag that is lifted (`cheerAt`); this draws the lifted ones.
 */
export interface Cheer {
  kind: "cheer";
  name: string;
  layer: Layer;
  /** The crowd's places: one every `pitch` pixels from `x0`, `n` of them; where each one's flag stands at rest, or null for one without. */
  x0: number;
  pitch: number;
  n: number;
  spot: (i: number) => { x: number; y: number; ground: number } | null;
  /** Draws a flag lifted `up` pixels over its place at rest (x, y), in its wave `k` (0 or 1). */
  wave: (x: number, y: number, k: number, up: number) => void;
  /** He sets one off within this many pixels of its flag's stick, his feet no more than `height` over the street there. */
  reach: number;
  height: number;
  /** Memory: the step each one lifted its flag (or -1). */
  at: Int32Array;
}

export type Answer = Shed | Flock | Tufts | Prints | Ripples | Ropes | Paddle | Cheer;

/** How long a branch's flakes take to come down, and a flock to fly out of sight, in steps. */
export const SHED_STEPS = 96;
export const FLIGHT_STEPS = 120;
/** How long he must have been away before a branch can let go again, or a flock comes back. */
export const AWAY_STEPS = 300;
export const BACK_STEPS = 480;
/** The prints a stretch of snow keeps (the oldest goes as a new one comes): more than five seconds' walk at his stride. */
export const PRINTS = 64;
/**
 * How long a print stays fresh, and when it has faded out, in steps (order 56): it fades in two steps of a second's half each after
 * four seconds and is gone at five; with reduced motion it stays as it came (nothing fades), until the ring takes its slot.
 */
export const PRINT_FRESH = 240;
export const PRINT_GONE = 300;
/** His stride on snow: a print every this many pixels, the far foot and the near foot in turn. */
export const STRIDE = 8;
/** How long a ring spreads on the water, in steps. */
export const RING_STEPS = 48;
/**
 * With reduced motion a flock that lifts is drawn once in the air, each bird where it would be a quarter of a second into its flight,
 * wings up, for this many steps, and then is gone (order 55: "they flew", still); with motion it flies.
 */
export const AIR_STEPS = 60;
/** How long a lifted flag is held up, in steps; it may lift again only this and a second after. */
export const CHEER_STEPS = 54;
export const CHEER_AGAIN = CHEER_STEPS + 60;
/** How fast water birds paddle off, and back, in pixels a step. */
const PADDLE_OFF = 0.4;
const PADDLE_BACK = 0.12;

// --- Making them ------------------------------------------------------------------------------------------------------

export function shed(
  name: string,
  x: number,
  y: number,
  w: number,
  ground: number,
  ink: readonly string[],
  o: { reach?: number; n?: number; sway?: number; rows?: number; kick?: number; fall?: number; drift?: number; rest?: boolean; life?: number; size?: number; layer?: Layer } = {}
): Shed {
  return { kind: "shed", name, layer: o.layer ?? "back", x, y, w, ground, reach: o.reach ?? 12, ink, n: o.n ?? 8, sway: o.sway ?? 0.6, rows: o.rows ?? 3, kick: o.kick ?? 0, fall: o.fall ?? 0, size: o.size ?? 1, drift: o.drift ?? 0, rest: o.rest ?? false, life: o.life ?? SHED_STEPS, at: -1, far: -1, dir: 1 };
}

export function flock(name: string, bird: Bird, at: readonly { x: number; y: number; facing: 1 | -1 }[], o: { reach?: number; height?: number; layer?: Layer } = {}): Flock {
  return { kind: "flock", name, layer: o.layer ?? "back", bird, at, reach: o.reach ?? 40, height: o.height ?? 4 * TILE, lifted: -1, dir: 1, far: -1 };
}

export function tufts(name: string, plant: Plant, at: readonly { x: number; y: number }[], layer: Layer = "back", own = false, reach = 8): Tufts {
  return { kind: "stems", name, layer, plant, at, lean: new Float32Array(at.length), speed: new Float32Array(at.length), own, reach };
}
/** How far tuft `i` leans now, in whole pixels at its tip (-2 to 2); with reduced motion upright. For a level that draws its own stems. */
export const leanOf = (a: Tufts, i: number): number => (view.reduced ? 0 : Math.max(-2, Math.min(2, Math.round(a.lean[i]))));

/**
 * Footprints (order 56; order 55's were a dent three pixels long, not seen as a trail at a phone's size): each a dent five pixels long
 * in the snow's crust, its far lip lit (`rim`, the snow's own white) over its shadow (`ink`), the shadow a pixel on from the lip as
 * the light comes from the top left. The far foot's print on the crust's top rows, the near foot's two rows lower and half a stride on,
 * so the trail behind him is a pair of dotted lines. Fresh, fading and faint, the dent mixed toward the crust (`crust`).
 */
export function prints(name: string, x0: number, x1: number, on: string, ink: string, rim: string, crust: string): Prints {
  const stage = (k: number, label: string) => frame(`${name}, a print${label}`, { r: mix(rim, crust, k), a: mix(ink, crust, k) }, [["rrrr.", ".aaaa"]]);
  return {
    kind: "prints",
    name,
    layer: "front",
    x0,
    x1,
    on,
    ink,
    rim,
    crust,
    pieces: [stage(0, ""), stage(0.45, ", fading"), stage(0.75, ", faint")],
    xs: new Int32Array(PRINTS),
    ys: new Int32Array(PRINTS),
    ts: new Int32Array(PRINTS),
    n: 0,
    next: 0,
    last: -9999,
    side: 0
  };
}

export function ripples(name: string, spans: readonly { x0: number; x1: number; y: number }[], ink: readonly [string, string], reach = 20): Ripples {
  return { kind: "ripple", name, layer: "front", spans, reach, ink, xs: new Int32Array(2), ys: new Int32Array(2), at: new Int32Array(2).fill(-1), next: 0 };
}

export function ropes(name: string, spans: readonly { x0: number; x1: number; y: number }[], sag: number, ink: string): Ropes {
  return { kind: "rope", name, layer: "back", spans, sag, ink, pieces: new Map(), at: new Int32Array(spans.length).fill(-1) };
}
export function paddle(name: string, birds: readonly Swimmer[], at: readonly { x: number; y: number; facing: 1 | -1; bird: number }[], o: { reach?: number; height?: number; dist?: number; layer?: Layer } = {}): Paddle {
  return { kind: "paddle", name, layer: o.layer ?? "back", birds, at, reach: o.reach ?? 48, height: o.height ?? 3 * TILE, dist: o.dist ?? 36, out: false, dir: 1, far: -1, off: new Float32Array(at.length) };
}
export function cheer(
  name: string,
  x0: number,
  pitch: number,
  n: number,
  spot: Cheer["spot"],
  wave: Cheer["wave"],
  o: { reach?: number; height?: number } = {}
): Cheer {
  return { kind: "cheer", name, layer: "front", x0, pitch, n, spot, wave, reach: o.reach ?? 14, height: o.height ?? 6 * TILE, at: new Int32Array(n).fill(-1) };
}
/** How far bird `i` of a paddle goes off (each its own, by a hash of its place). */
export const paddleDist = (a: Paddle, i: number) => Math.round(a.dist * (0.75 + hash(i, a.at[i].x, a.at[i].y, 9) * 0.5));
/** How high the one with a flag at `x` holds it now (0: at rest; 3: lifted), for the level's crowd: with reduced motion up or down, nothing between. */
export function cheerAt(a: Cheer, x: number, t: number): number {
  const i = Math.floor((x - a.x0) / a.pitch);
  if (i < 0 || i >= a.n || a.at[i] < 0) return 0;
  const age = t - a.at[i];
  if (age < 0 || age >= CHEER_STEPS) return 0;
  if (view.reduced) return 3;
  return age < 2 || age >= CHEER_STEPS - 3 ? 1 : age < 4 || age >= CHEER_STEPS - 6 ? 2 : 3;
}

/** How long a brushed rope swings, in steps. */
export const SWING_STEPS = 90;
/** A rope's piece: `w` wide, sagging `sag` at its middle, as the old drawing hung it (a sine from post to post). */
export function ropePiece(r: Ropes, w: number, sag: number): Frame {
  const key = `${w}|${sag}`;
  let f = r.pieces.get(key);
  if (!f) {
    const rows = Array.from({ length: sag + 1 }, () => [..."".padEnd(w, ".")]);
    for (let k = 0; k < w; k++) rows[Math.round(Math.sin(((k + 1) / (w + 1)) * Math.PI) * sag)][k] = "r";
    f = frame(`${r.name}, sagging ${sag}`, { r: r.ink }, [rows.map((row) => row.join(""))]);
    r.pieces.set(key, f);
  }
  return f;
}
/** How deep a span sags `a` steps after it was brushed (its rest, or a swing easing back to it). */
export function sagAt(r: Ropes, a: number): number {
  if (a < 0 || a >= SWING_STEPS) return r.sag;
  return Math.max(1, r.sag + Math.round(1.8 * Math.exp(-a / 32) * Math.sin(a * 0.22)));
}

/** The top of every stretch of `letters` in a map's rows (water, a bog) between two columns: its ends and its surface's row. */
export function surfaces(rows: readonly string[], letters: string, c0 = 0, c1 = rows[0].length - 1): { x0: number; x1: number; y: number }[] {
  const out: { x0: number; x1: number; y: number }[] = [];
  rows.forEach((row, r) => {
    let from = -1;
    for (let c = c0; c <= c1 + 1; c++) {
      const top = c <= c1 && letters.includes(row[c]) && (r === 0 || !letters.includes(rows[r - 1][c]));
      if (top && from < 0) from = c;
      if (!top && from >= 0) out.push({ x0: from * TILE, x1: c * TILE, y: r * TILE }), (from = -1);
    }
  });
  return out;
}

/** A bird's four letter maps, facing right: perched, pecking (or what it does now and then where it sits), and its wings up and down. */
export interface BirdRows {
  perched: string[];
  pecking: string[];
  up: string[];
  down: string[];
}

/**
 * A small bird, 7 x 4, facing right: perched (its tail down behind, its head up), pecking (its head down), and in flight with
 * its wings up and down. `ink`: b its body, B its back lit, h its head, n its nape or crown, e its eye, k its beak, t its tail,
 * f its feet, w its wings. A bird of another shape (order 66: a dipper, a wagtail, a fieldfare) brings its own letter maps, its feet
 * on the perched map's last row.
 */
export function bird(name: string, ink: Record<string, string>, own?: BirdRows): Bird {
  const rows: BirdRows = own ?? {
    perched: ["....nh.", "t.bBhek", ".tbbbb.", "...f..."],
    pecking: [".......", "t.bBnh.", ".tbbbhe", "...f.k."],
    up: ["w....w.", ".w..w..", "tbBbhek", "......."],
    down: [".......", "tbBbhek", ".w..w..", "w....w."]
  };
  const make = (r: BirdRows, side: string) => ({
    perched: frame(`${name} ${side}, perched`, ink, [r.perched]),
    pecking: frame(`${name} ${side}, pecking`, ink, [r.pecking]),
    up: frame(`${name} ${side}, wings up`, ink, [r.up]),
    down: frame(`${name} ${side}, wings down`, ink, [r.down])
  });
  const flip = (r: string[]) => r.map((row) => [...row].reverse().join(""));
  const right = make(rows, "facing right");
  const left = make({ perched: flip(rows.perched), pecking: flip(rows.pecking), up: flip(rows.up), down: flip(rows.down) }, "facing left");
  return { name, ...right, left, ox: rows.perched[0].length >> 1, oy: rows.perched.length };
}

/**
 * A plant's tuft painted at five leans (-2 to 2): each stem's top leans most and its foot not at all; a frond (`leaf`) has a
 * leaflet each side on every other row, leaning with its stem. Its origin is the tuft's middle at its ground.
 */
export function plant(name: string, stems: readonly { dx: number; h: number; leaf?: boolean }[], ink: readonly string[], family = "grass"): Plant {
  const letters = "abc".slice(0, ink.length);
  const colours = Object.fromEntries([...letters].map((l, i) => [l, ink[i]]));
  const left = Math.min(...stems.map((s) => s.dx)) - 5;
  const top = Math.max(...stems.map((s) => s.h));
  const w = Math.max(...stems.map((s) => s.dx)) - left + 6;
  const leans = [-2, -1, 0, 1, 2].map((lean) => {
    const grid = Array.from({ length: top }, () => [...".".repeat(w)]);
    for (const s of stems) {
      for (let j = 0; j < s.h; j++) {
        // j: rows from the top of the stem; its foot (j = h - 1) never moves.
        const up = s.h > 1 ? (s.h - 1 - j) / (s.h - 1) : 0;
        const off = Math.round(lean * up * up);
        const row = top - s.h + j;
        const col = s.dx - left + off;
        // Its tip in the lightest tone, its foot in the darkest.
        const tone = ink.length === 3 ? (j === 0 ? 2 : j >= s.h - 2 ? 0 : 1) : j === 0 ? 1 : 0;
        grid[row][col] = letters[tone];
        if (s.leaf && j > 0 && j < s.h - 1 && j % 2 === 1) {
          const lo = Math.round(lean * up * up * 1.2);
          // A leaflet a tone lighter than its stem there, as a frond catches the light.
          if (s.dx - left + lo - 1 >= 0) grid[row][s.dx - left + lo - 1] = letters[Math.min(tone + 1, ink.length - 1)];
          if (s.dx - left + lo + 1 < w) grid[row][s.dx - left + lo + 1] = letters[Math.min(tone + 1, ink.length - 1)];
        }
      }
    }
    return frame(`${name}, leaning ${lean}`, colours, [grid.map((r) => r.join(""))]);
  });
  return { name, family, stems, ink, leans, ox: left, oy: -top };
}

// --- The birds and plants several places share ------------------------------------------------------------------------

/** A jackdaw: the fortress's and the town's own small crow, near-black with its grey nape and pale eye (not the glammed crow, which is grey and plum and much larger). */
export const JACKDAW = bird("a jackdaw", { b: "#30313a", B: "#474953", h: "#26272e", n: "#8d8f96", e: "#dfe3ea", k: "#1c1c22", t: "#25262d", f: "#1c1c22", w: "#3b3d46" });
/** A coal tit: the spruce forest's small bird, a black cap over a white cheek, its back grey-olive, buff below. */
export const COAL_TIT = bird("a coal tit", { b: "#6b7066", B: "#868b7f", h: "#cfd6dc", n: "#1e1f24", e: "#1e1f24", k: "#2a2a2e", t: "#4e5249", f: "#4a4a4e", w: "#7a7f73" });
/**
 * A house sparrow: a grey-brown back streaked lighter, its grey crown, a pale grey cheek. Its browns greyer than a sparrow's warm
 * chestnut, which comes within 6 of a skilling's copper (after dark nearer still): nothing that answers him may look like something to take.
 */
export const SPARROW = bird("a sparrow", { b: "#6e6558", B: "#8a8070", h: "#c4c6c2", n: "#757068", e: "#2a2017", k: "#3d3128", t: "#4a4238", f: "#5a5246", w: "#7d7466" });

/**
 * A water bird afloat, facing right, from a letter map: its foot (the bottom row) on the water line. `rows` at rest and `dab` with its
 * head down to the water; `wake`: the light of the water it stirs.
 */
export function swimmer(name: string, ink: Record<string, string>, rows: readonly string[], dab: readonly string[], wake: string): Swimmer {
  const flip = (r: readonly string[]) => r.map((row) => [...row].reverse().join(""));
  return {
    name,
    afloat: frame(`${name} facing right, afloat`, ink, [rows]),
    dabbling: frame(`${name} facing right, dabbling`, ink, [dab]),
    left: { afloat: frame(`${name} facing left, afloat`, ink, [flip(rows)]), dabbling: frame(`${name} facing left, dabbling`, ink, [flip(dab)]) },
    w: rows[0].length,
    h: rows.length,
    wake
  };
}

/**
 * A feral pigeon (order 55): the town's own, on a mill's sill or a square's gravel. A dove grey lighter than a real one's blue-grey,
 * which comes within 5 of his helmet's iron; the green and violet of its neck dulled to a grey-green.
 */
export const PIGEON = bird("a pigeon", { b: "#8f979d", B: "#a9b0b4", h: "#8a9094", n: "#6f8079", e: "#3a2a26", k: "#4b4a4e", t: "#45494c", f: "#7a5f5a", w: "#9aa2a7" });
/** A blackbird (order 55): a park's own, near-black with its yellow beak dulled to a pale olive (an ochre comes within 7 of a coin's gold at evening). */
export const BLACKBIRD = bird("a blackbird", { b: "#2b2724", B: "#3a3531", h: "#221f1d", n: "#2b2724", e: "#141210", k: "#a09a6a", t: "#1d1b19", f: "#3a3531", w: "#34302c" });

/**
 * A gull at rest (order 55, Langkaia's bollards): a cool white (a warm one comes within 9 of a coin's glint after dark), its mantle and
 * wings grey, black wing tips, a beak dulled to a pale olive (a gull's yellow is a coin's gold at night).
 */
export const GULL = bird("a gull", { b: "#dde6f0", B: "#e4ecf4", h: "#dde6f0", n: "#d0dce8", e: "#2a2a2e", k: "#a09a6a", t: "#2a2a2e", f: "#8c96a0", w: "#a0a8b0" });

/**
 * A dipper (order 66, Korketrekkeren's gap): the country's own bird (fossekall), of fast streams, which it keeps through the winter;
 * plump and near-black, its head and nape a dark brown, a white bib, its short tail cocked. It bobs where it sits (its legs bending:
 * `pecking`). 7 x 5. Its brown is held off a coin's copper and its bib off the calm pale and a coin's glint (`alive/answers.test.ts`).
 */
export const DIPPER = bird(
  "a dipper",
  { b: "#3b3632", B: "#57504a", h: "#5a4434", H: "#6b5649", W: "#e3e8ea", w: "#47413c", e: "#16130f", k: "#26221e", f: "#6b625a", t: "#2c2825" },
  {
    perched: ["...HHh.", "t..hhek", "tbBbWW.", ".bbbWb.", "..f.f.."],
    pecking: [".......", "t..HHh.", "tbBhhek", ".bbbWW.", "..fbWf."],
    up: ["w...w..", ".w.w.Hh", "tbBbhek", "..bWW..", "......."],
    down: [".......", "..bBHHh", "tbBbhek", ".w.wWW.", "w...w.."]
  }
);
/**
 * A white wagtail (order 66, Langkaia's quay): the bird that runs ahead along a quay's edge (linerle), slim and grey, a black crown and
 * bib round a white face, its long black tail held level and wagged (`pecking`). 9 x 4.
 */
export const WAGTAIL = bird(
  "a white wagtail",
  { N: "#1f2024", W: "#dde5ee", g: "#8c8f92", G: "#a3a7ab", K: "#24252a", T: "#2a2b30", e: "#141416", k: "#2c2c30", f: "#3c3c40", w: "#4a4e54", b: "#d6dde5" },
  {
    perched: [".....NN..", "TTTgGgWek", "....bbKK.", ".....f.f."],
    pecking: ["T....NN..", ".TTgGgWek", "....bbKK.", ".....f.f."],
    up: ["...w...w.", "....w.wN.", "TTTgGgWek", ".....bK.."],
    down: ["......NN.", "TTTgGgWek", "....wbwK.", "...w...w."]
  }
);
/**
 * A fieldfare (order 66, Bygdøy's yard): the farmyard's and the lawn's thrush (gråtrost), a grey head and rump, a brown back, a black
 * tail, a buff breast speckled dark over a pale belly, upright as a thrush stands; its beak dulled to the blackbird's olive. 8 x 5.
 */
export const FIELDFARE = bird(
  "a fieldfare",
  { h: "#8a9096", H: "#a0a6ab", r: "#8d949a", B: "#7a604c", b: "#634d3d", t: "#26231f", e: "#141210", k: "#9a9466", s: "#4a3b2e", S: "#c4b495", w: "#dcd6c8", f: "#6a5a4a", n: "#3a3530" },
  {
    perched: [".....hH.", "t.rBbhek", ".tbbbSs.", "...wSsw.", "...f.f.."],
    pecking: ["........", "t.rBbH..", ".tbbbhhe", "...wSSsk", "...f.f.."],
    up: ["n....n..", ".n..n.hH", "trBbbhek", "...Ss...", "........"],
    down: ["......hH", "trBbbhek", ".n..nSs.", "n....n..", "........"]
  }
);

/**
 * Eiders afloat (order 66, Akershus's harbour): the fjord's own duck round the fortress and the islands (ærfugl), the drake white over a
 * black belly, a black cap and a dull green nape, the long sloping bill; the duck brown, barred darker. 11 x 6, their foot (the darker
 * water where the body sits) on the water line; with their heads down to the water now and then. A wake of the water's light.
 */
const EIDER_INK = { K: "#1f2023", W: "#e9ebe8", w: "#e8e1d4", n: "#93a88e", k: "#8c9583", e: "#111214", t: "#1f2023", d: "#3b6684", h: "#6a5442", H: "#7d6651", m: "#4b3b2f" };
export const EIDER_DRAKE = swimmer(
  "an eider drake",
  EIDER_INK,
  ["......KK...", "......nwekk", ".......ww..", "tt.WWWWWww.", ".tKKKKKKKw.", "..dddddddd."],
  ["...........", "...........", "tt.........", ".tWWWWWWw..", "..KKKKKKKwK", "..ddddddddn"],
  "#d4e3ec"
);
export const EIDER_DUCK = swimmer(
  "an eider duck",
  EIDER_INK,
  ["......Hh...", "......hhekk", ".......hm..", "hh.HmHmhmm.", ".hhmhmhmmm.", "..dddddddd."],
  ["...........", "...........", "hh.........", ".hHmHmHhm..", "..hmhmhmhmH", "..ddddddddh"],
  "#d4e3ec"
);

// --- Where one may rest (order 56) --------------------------------------------------------------------------------------

/**
 * How far an answer's figure where it rests (a bird, a water bird, a crowd's lifted flag) stands from anything a player must tell it
 * from: a tile between the two boxes (`alive/answers.test.ts` says why a tile, and holds every answer of every level to it).
 */
export const CLEAR = TILE;
type Box = { x: number; y: number; w: number; h: number };
/** The gap between two boxes, in pixels (nought where they meet or overlap). */
export const gapOf = (a: Box, b: Box) => Math.hypot(Math.max(0, b.x - (a.x + a.w), a.x - (b.x + b.w)), Math.max(0, b.y - (a.y + a.h), a.y - (b.y + b.h)));
/**
 * For a level that places many resting figures by a rule (a crowd along a street): whether a box stands `CLEAR` or more from every coin
 * ($), the cheese (&), the bracteate (o), the rune (r), every door's (its letters) and bench's (b) mark of the use cyan, every checkpoint's
 * flag (f, since order 65) and every enemy where it starts, as the play places them from the map's rows (an enemy's feet on its tile's floor: a pixel or two of a slope is in
 * the margin). The test holds the result as the play has it.
 */
export function clearOf(rows: readonly string[], doors: string, enemies: readonly { c: number; r: number; w: number; h: number }[], margin = 2): (b: Box) => boolean {
  const near: Box[] = [];
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === "$") near.push({ x: c * TILE + 4, y: r * TILE + 4, w: 8, h: 8 });
      else if (ch === "&") near.push({ x: c * TILE + 2, y: r * TILE + 4, w: 12, h: 10 });
      else if (ch === "o" || ch === "r") near.push({ x: c * TILE, y: r * TILE, w: TILE, h: TILE });
      else if (ch === "b") near.push({ x: c * TILE + TILE / 2 - 12, y: (r + 1) * TILE - 15, w: 24, h: 15 });
      // A checkpoint's flag (order 65): its pole and its cloth flying (the kit's `drawCheckpoint`), a tile from a lifted flag too.
      else if (ch === "f") near.push({ x: c * TILE + TILE / 2 - 2, y: (r + 1) * TILE - 34, w: 18, h: 34 });
      else if (doors.includes(ch)) near.push({ x: c * TILE - 1, y: (r - 1) * TILE - 1, w: TILE + 2, h: 2 * TILE + 1 });
    }
  });
  for (const e of enemies) near.push({ x: e.c * TILE + TILE / 2 - e.w / 2, y: (e.r + 1) * TILE - e.h, w: e.w, h: e.h });
  return (b) => near.every((n) => gapOf(b, n) >= CLEAR + margin);
}

/** A tuft of grass: four blades of three heights, in a level's own greens (its foot, its blade, its lit tip). */
export const grass = (name: string, ink: readonly string[]) => plant(name, [{ dx: -2, h: 4 }, { dx: 0, h: 6 }, { dx: 1, h: 5 }, { dx: 3, h: 3 }], ink);

// --- Registered by level, stepped by the play ----------------------------------------------------------------------------

const LEVELS = new Map<string, readonly Answer[]>();

/** A level's answers, registered by its file as it loads (for the step, the tests and the figures). */
export function answers(level: string, list: readonly Answer[]): readonly Answer[] {
  LEVELS.set(level, list);
  return list;
}
/** A level's answers, or none. */
export const answersOf = (level: string): readonly Answer[] => LEVELS.get(level) ?? [];
/**
 * What an answer draws that the page of every figure shows (a bird, a plant, a rope, water birds), as its kind there; null for flakes,
 * prints and rings, a crowd's flags (the crowd's own, on its sheet) and stems a level draws itself (Østensjøvannet's reeds).
 */
export const figureOf = (a: Answer): string | null =>
  a.kind === "flock"
    ? a.bird.name.replace(/^an? /, "")
    : a.kind === "stems"
      ? a.own
        ? null
        : a.plant.family
      : a.kind === "rope"
        ? "rope"
        : a.kind === "paddle"
          ? a.birds[0].name.replace(/^an? /, "")
          : null;
/** Every level's answers, for the tests and the figures. */
export const allAnswers = (): ReadonlyMap<string, readonly Answer[]> => LEVELS;

let current = "";
let lastT = -1;
let wasGround = true;
/** Where he was a step ago: how far he went is his speed, whatever carried him (the sledge moves him, not his keys). */
let lastX = NaN;

/** Every answer of the level at rest: nothing let go, the flock sitting, every stem upright, no print. */
export function resetAnswers(level: string) {
  current = level;
  lastT = -1;
  wasGround = true;
  lastX = NaN;
  for (const a of LEVELS.get(level) ?? []) rest(a);
}
/** Every level's answers at rest (a test leaves things as it found them). */
export function forgetAnswers() {
  for (const list of LEVELS.values()) for (const a of list) rest(a);
  current = "";
  lastT = -1;
}

function rest(a: Answer) {
  if (a.kind === "shed") (a.at = a.far = -1), (a.dir = 1);
  else if (a.kind === "flock") (a.lifted = a.far = -1), (a.dir = 1);
  else if (a.kind === "stems") a.lean.fill(0), a.speed.fill(0);
  else if (a.kind === "prints") (a.n = a.next = a.side = 0), (a.last = -9999);
  else if (a.kind === "ripple") a.at.fill(-1), (a.next = 0);
  else if (a.kind === "paddle") (a.out = false), (a.dir = 1), (a.far = -1), a.off.fill(0);
  else a.at.fill(-1);
}

/**
 * After the rules' step (`render/feel.ts`): each answer of the level he is in remembers what this step did to it. Read only:
 * nothing of the play is written. A level begun again (its clock gone back) starts its answers at rest.
 */
export function stepAnswers(p: Play) {
  const list = LEVELS.get(p.def.id);
  if (!list) return;
  if (p.def.id !== current || p.t < lastT) resetAnswers(p.def.id);
  if (p.t === lastT) return;
  lastT = p.t;
  const b = p.body;
  const him: Him = { t: p.t, x: b.x + PLAYER.w / 2, feet: b.y + PLAYER.h, ground: b.onGround, landed: b.onGround && !wasGround, vx: Number.isNaN(lastX) ? 0 : b.x - lastX };
  wasGround = b.onGround;
  lastX = b.x;
  for (const a of list) {
    if (a.kind === "shed") stepShed(a, him);
    else if (a.kind === "flock") stepFlock(a, him);
    else if (a.kind === "stems") stepTufts(a, him);
    else if (a.kind === "prints") stepPrints(a, him, p);
    else if (a.kind === "ripple") stepRipples(a, him);
    else if (a.kind === "paddle") stepPaddle(a, him);
    else if (a.kind === "cheer") stepCheer(a, him);
    else stepRopes(a, him);
  }
}

function stepPaddle(a: Paddle, h: Him) {
  let near = Infinity;
  let side = 0;
  let all = Infinity;
  for (const b of a.at) {
    const d = Math.abs(h.x - b.x);
    all = Math.min(all, d);
    if (Math.abs(h.feet - b.y) > a.height) continue;
    if (d < near) (near = d), (side = Math.sign(b.x - h.x));
  }
  if (all > a.reach * 3) a.far = a.far < 0 ? h.t : a.far;
  else a.far = -1;
  if (!a.out) {
    if (near <= a.reach || (h.landed && near <= 2 * a.reach)) {
      a.out = true;
      a.dir = side < 0 ? -1 : 1;
      a.far = -1;
    }
  } else if (a.far >= 0 && h.t - a.far > BACK_STEPS) a.out = false;
  for (let i = 0; i < a.at.length; i++) {
    const goal = a.out ? a.dir * paddleDist(a, i) : 0;
    const v = a.out ? PADDLE_OFF : PADDLE_BACK;
    const d = goal - a.off[i];
    a.off[i] = Math.abs(d) <= v ? goal : a.off[i] + Math.sign(d) * v;
  }
}

function stepCheer(a: Cheer, h: Him) {
  const i0 = Math.max(0, Math.floor((h.x - a.reach - a.x0) / a.pitch));
  const i1 = Math.min(a.n - 1, Math.floor((h.x + a.reach - a.x0) / a.pitch));
  for (let i = i0; i <= i1; i++) {
    const s = a.spot(i);
    if (!s || Math.abs(h.x - s.x) > a.reach || h.feet < s.ground - a.height || h.feet > s.ground + TILE) continue;
    if (a.at[i] < 0 || h.t - a.at[i] > CHEER_AGAIN) a.at[i] = h.t;
  }
}

function stepRopes(a: Ropes, h: Him) {
  for (let i = 0; i < a.spans.length; i++) {
    const s = a.spans[i];
    // Brushed: walking on the floor under it (his feet within a tile of the floor under the rope), or landing by it.
    const under = h.x > s.x0 - 2 && h.x < s.x1 + 2 && h.feet > s.y && h.feet < s.y + 2 * TILE;
    if (!under || !(h.landed || (h.ground && Math.abs(h.vx) > 0.3))) continue;
    if (a.at[i] < 0 || h.t - a.at[i] > SWING_STEPS * 0.6) a.at[i] = h.t;
  }
}

function stepRipples(a: Ripples, h: Him) {
  if (!h.landed) return;
  for (const s of a.spans) {
    if (h.x < s.x0 - a.reach || h.x > s.x1 + a.reach || Math.abs(h.feet - s.y) > 6) continue;
    // The ring starts at the water's edge nearest him (or under him, over the water).
    const k = a.next;
    a.xs[k] = Math.round(Math.max(s.x0 + 2, Math.min(s.x1 - 2, h.x)));
    a.ys[k] = s.y;
    a.at[k] = h.t;
    a.next = (k + 1) % a.at.length;
    return;
  }
}

function stepShed(a: Shed, h: Him) {
  const mid = a.x + a.w / 2;
  const dx = Math.abs(h.x - mid) - a.w / 2;
  const level = h.feet > a.y - TILE && h.feet <= a.ground + TILE;
  if (dx > a.reach * 3) a.far = a.far < 0 ? h.t : a.far;
  else a.far = -1;
  const armed = a.at < 0 || (h.t - a.at > a.life && a.far >= 0 && h.t - a.far > AWAY_STEPS);
  if (!armed) return;
  if ((dx <= a.reach && level) || (h.landed && dx <= 2 * a.reach && h.feet > a.y - 3 * TILE && h.feet <= a.ground + 2 * TILE)) {
    a.at = h.t;
    a.far = -1;
    a.dir = h.vx > 0 ? -1 : 1;
  }
}

function stepFlock(a: Flock, h: Him) {
  let near = Infinity;
  let side = 0;
  for (const b of a.at) {
    if (Math.abs(h.feet - b.y) > a.height) continue;
    const d = Math.abs(h.x - b.x);
    if (d < near) (near = d), (side = Math.sign(b.x - h.x));
  }
  const all = Math.min(...a.at.map((b) => Math.abs(h.x - b.x)));
  if (all > a.reach * 3) a.far = a.far < 0 ? h.t : a.far;
  else a.far = -1;
  if (a.lifted < 0) {
    if (near <= a.reach || (h.landed && near <= 2 * a.reach)) {
      a.lifted = h.t;
      a.dir = side < 0 ? -1 : 1;
      a.far = -1;
    }
  } else if (h.t - a.lifted > FLIGHT_STEPS && a.far >= 0 && h.t - a.far > BACK_STEPS) a.lifted = -1;
}

function stepTufts(a: Tufts, h: Him) {
  for (let i = 0; i < a.at.length; i++) {
    const t = a.at[i];
    const dx = t.x - h.x;
    const by = Math.abs(dx) < a.reach && h.feet > t.y - 6 && h.feet < t.y + 6;
    if (!by && a.lean[i] === 0 && a.speed[i] === 0) continue;
    // Pushed aside, away from his middle (further the nearer he is, and as he runs); let go, it springs back past upright and settles.
    const push = by ? Math.sign(dx || -h.vx || 1) * (Math.abs(dx) < 4 ? 2.4 : 1.7) * (Math.abs(h.vx) > 2 ? 1.2 : 1) : 0;
    a.speed[i] = (a.speed[i] + (push - a.lean[i]) * 0.22) * 0.72;
    a.lean[i] += a.speed[i];
    if (!by && Math.abs(a.lean[i]) < 0.05 && Math.abs(a.speed[i]) < 0.05) a.lean[i] = a.speed[i] = 0;
  }
}

function stepPrints(a: Prints, h: Him, p: Play) {
  if (!h.ground || h.x < a.x0 || h.x > a.x1) return;
  const ch = p.map.tileAt(Math.floor(h.x / TILE), Math.floor((h.feet + 1) / TILE));
  if (!a.on.includes(ch) || Math.abs(h.feet - Math.round(h.feet / TILE) * TILE) > 0.01) return;
  // Landing, both feet together, the far a little behind the near; walking, a print every stride, the far foot and the near in turn
  // (the near one two rows lower on the crust).
  const both = h.landed;
  if (!both && Math.abs(h.x - a.last) < STRIDE) return;
  const put = (x: number, near: number) => {
    a.xs[a.next] = Math.round(x);
    a.ys[a.next] = Math.round(h.feet) + 2 + near * 2;
    a.ts[a.next] = h.t;
    a.next = (a.next + 1) % PRINTS;
    a.n = Math.min(PRINTS, a.n + 1);
  };
  if (both) put(h.x - 4, 0), put(h.x - 1, 1);
  else put(h.x - 2, a.side), (a.side ^= 1);
  a.last = h.x;
}

// --- Drawn by the level, where each stands ------------------------------------------------------------------------------

/** A level's answers of one layer, those on the screen. */
export function drawAnswers(list: readonly Answer[], v: View, layer: Layer) {
  for (const a of list) {
    if (a.layer !== layer) continue;
    if (a.kind === "shed") drawShed(a, v.t);
    else if (a.kind === "flock") drawFlock(a, v.t);
    else if (a.kind === "stems") drawTufts(a);
    else if (a.kind === "prints") drawPrints(a, v.t);
    else if (a.kind === "ripple") drawRipples(a, v.t);
    else if (a.kind === "paddle") drawPaddle(a, v.t);
    else if (a.kind === "cheer") drawCheer(a, v.t);
    else drawRopes(a, v.t);
  }
}

/**
 * Water birds: at rest each afloat at its place, its head down to the water now and then; paddling off or back, facing the way it
 * goes, a short wake of the water's light behind it. With reduced motion each is where it is going at once (off, or back), still.
 */
function drawPaddle(a: Paddle, t: number) {
  for (let i = 0; i < a.at.length; i++) {
    const b = a.at[i];
    const s = a.birds[b.bird];
    const goal = a.out ? a.dir * paddleDist(a, i) : 0;
    const off = view.reduced ? goal : a.off[i];
    const x = Math.round(b.x + off);
    if (!onScreen(x - s.w, x + s.w, b.y - s.h, b.y + 2)) continue;
    const moving = !view.reduced && a.off[i] !== goal;
    const heading = moving ? Math.sign(goal - a.off[i]) : off !== 0 ? a.dir : b.facing;
    const looks = heading > 0 ? s : s.left;
    const dab = !moving && !view.reduced && Math.floor((t + i * 131 + b.x) / 70) % 6 === 5;
    const left = x - (s.w >> 1);
    stamp(dab ? looks.dabbling : looks.afloat, left, b.y - s.h);
    if (!moving || !s.wake) continue;
    // Its wake: a streak of light on the water behind it, and a shorter one a row under, further back.
    const tail = heading > 0 ? left - 1 : left + s.w;
    R(heading > 0 ? tail - 3 : tail, b.y, 4, 1, s.wake);
    R(heading > 0 ? tail - 7 : tail + 4, b.y + 1, 3, 1, s.wake);
  }
}

/** The lifted flags: held up three pixels over where they stand, on a longer stick, waving quicker; with reduced motion held up, still. */
function drawCheer(a: Cheer, t: number) {
  const i0 = Math.max(0, Math.floor((view.camX - 16 - a.x0) / a.pitch));
  const i1 = Math.min(a.n - 1, Math.floor((view.camX + view.w + 16 - a.x0) / a.pitch));
  for (let i = i0; i <= i1; i++) {
    if (a.at[i] < 0) continue;
    const s = a.spot(i);
    if (!s) continue;
    const up = cheerAt(a, s.x, t);
    if (!up) continue;
    a.wave(s.x, s.y, view.reduced ? 0 : Math.floor((t - a.at[i]) / 5) % 2, up);
  }
}

function drawRopes(a: Ropes, t: number) {
  for (let i = 0; i < a.spans.length; i++) {
    const s = a.spans[i];
    if (!onScreen(s.x0, s.x1, s.y, s.y + a.sag + 3)) continue;
    const sag = view.reduced || a.at[i] < 0 ? a.sag : sagAt(a, t - a.at[i]);
    stamp(ropePiece(a, s.x1 - s.x0, sag), s.x0, s.y);
  }
}

/**
 * A ring on the water seen from the side: two short dashes of light spreading out along the surface from where it began, its shade
 * a row under them, thinning as they go. With reduced motion none (the water holds still).
 */
function drawRipples(a: Ripples, t: number) {
  if (view.reduced) return;
  for (let k = 0; k < a.at.length; k++) {
    const age = t - a.at[k];
    if (a.at[k] < 0 || age < 0 || age >= RING_STEPS) continue;
    const x = a.xs[k];
    const y = a.ys[k];
    if (!onScreen(x - 24, x + 24, y - 1, y + 2)) continue;
    const r = 2 + Math.round(age * 0.5);
    const w = age < RING_STEPS * 0.4 ? 5 : age < RING_STEPS * 0.7 ? 4 : 2;
    const span = a.spans.find((s) => x >= s.x0 && x <= s.x1);
    const clip = (px: number, pw: number) => {
      const l = Math.max(px, span ? span.x0 : px);
      const rr = Math.min(px + pw, span ? span.x1 : px + pw);
      return rr > l ? [l, rr - l] : null;
    };
    for (const [px, pw] of [clip(x - r - w, w), clip(x + r, w)].filter((c): c is number[] => !!c)) {
      // A crest a pixel over the surface while it is young (a ring of the water's own foam would be lost among the surface's
      // sparkle without it), the ring on the surface, its shade under it.
      if (age < RING_STEPS * 0.6) R(px + (pw > 2 ? 1 : 0), y - 1, Math.max(1, pw - 2), 1, a.ink[0]);
      R(px, y, pw, 1, a.ink[0]);
      if (age < RING_STEPS * 0.75) R(px, y + 1, pw, 1, a.ink[1]);
    }
    // A second, smaller ring inside the first, after it.
    if (age > 10 && age < RING_STEPS - 6) {
      const r2 = 1 + Math.round((age - 10) * 0.3);
      for (const [px, pw] of [clip(x - r2 - 2, 2), clip(x + r2, 2)].filter((c): c is number[] => !!c)) R(px, y, pw, 1, a.ink[0]);
    }
  }
}

const onScreen = (x0: number, x1: number, y0: number, y1: number) => x1 >= view.camX - 4 && x0 <= view.camX + view.w + 4 && y1 >= view.camY - 4 && y0 <= view.camY + view.h + 4;

/** Where flake `i` of a branch is `a` steps after it let go, or null once it has come down (or not yet left). */
export function flake(s: Shed, i: number, a: number): { x: number; y: number } | null {
  const d = Math.floor(hash(i, s.x, s.y, 7) * 10);
  const k = a - d;
  if (k < 0) return null;
  const x0 = s.x + hash(i, s.x, s.y, 1) * s.w;
  const y0 = s.y + Math.floor(hash(i, s.x, s.y, 2) * s.rows);
  if (s.kick > 0) {
    // Powder thrown up and back off the bank, falling again onto it: gone once it is down, or after a second.
    const up = s.kick * (0.6 + hash(i, s.x, s.y, 5) * 0.6);
    const y = y0 - up * k + 0.5 * 0.07 * k * k;
    if (k > 60 || (k > 4 && y >= s.ground)) return null;
    return { x: Math.round(x0 + s.dir * k * (0.35 + hash(i, s.x, s.y, 6) * 0.5)), y: Math.round(Math.min(y, s.ground - 1)) };
  }
  if (s.fall > 0) {
    // A petal: fluttering down at its own pace, drifting back the way he came, and lying where it lands until its time is up.
    const land = Math.max(1, (s.ground - 1 - y0) / s.fall);
    const kk = Math.min(k, land);
    const x = x0 + s.dir * s.drift * kk * (0.6 + hash(i, s.x, s.y, 8) * 0.8);
    if (k >= land) return s.rest ? { x: Math.round(x), y: s.ground - 1 } : null;
    return { x: Math.round(x + s.sway * Math.sin(k * 0.2 + i * 1.7) * 1.5), y: Math.round(y0 + s.fall * k) };
  }
  // Falling, slowly at first, at most a pixel and a quarter a step; swaying as it falls.
  const fall = Math.min(0.5 * 0.03 * k * k, 18 + (k - 34) * 1.05);
  const y = y0 + Math.max(0, fall);
  if (y >= s.ground) return null;
  const sway = s.sway * Math.sin(k * 0.16 + i * 1.7) * Math.min(1, k / 12) * 2;
  return { x: Math.round(x0 + sway), y: Math.round(y) };
}

function drawShed(s: Shed, t: number) {
  if (s.at < 0 || view.reduced) return;
  const a = t - s.at;
  if (a < 0 || a >= s.life || !onScreen(s.x - 40, s.x + s.w + 40, s.y - 4, s.ground)) return;
  for (let i = 0; i < s.n; i++) {
    const f = flake(s, i, a);
    if (!f) continue;
    // A clump at first, breaking to flakes (petals keep their size).
    R(f.x, f.y, Math.max(s.size, i % 3 === 0 && a < 14 ? 2 : 1), 1, s.ink[i % s.ink.length]);
  }
}

/** Where bird `i` of a flock is `a` steps after it lifted, and its wings: null before it goes or once it is out of sight. */
export function flight(f: Flock, i: number, a: number): { x: number; y: number; up: boolean } | null {
  const k = a - i * 4;
  if (k < 0 || k >= FLIGHT_STEPS - i * 4) return null;
  const b = f.at[i];
  const sp = 0.8 + hash(i, b.x, b.y, 3) * 0.5;
  const climb = 0.55 + hash(i, b.x, b.y, 4) * 0.35;
  return { x: Math.round(b.x + f.dir * (k * sp + k * k * 0.004)), y: Math.round(b.y - k * climb - k * k * 0.002 + Math.sin(k * 0.35 + i) * 1.2), up: Math.floor((k + i) / 3) % 2 === 0 };
}

function drawFlock(f: Flock, t: number) {
  const a = f.lifted < 0 ? -1 : t - f.lifted;
  const { ox, oy } = f.bird;
  const near = (x: number, y: number) => onScreen(x - ox - 1, x + ox + 1, y - oy, y);
  if (a >= 0 && view.reduced) {
    // Still: each bird drawn once in the air a little off its perch, wings up, for a second, then gone (order 55).
    if (a >= AIR_STEPS) return;
    const wings = f.dir > 0 ? f.bird : f.bird.left;
    for (let i = 0; i < f.at.length; i++) {
      const fl = flight(f, i, i * 4 + 16);
      if (fl && near(fl.x, fl.y)) stamp(wings.up, fl.x - ox, fl.y - oy);
    }
    return;
  }
  for (let i = 0; i < f.at.length; i++) {
    const b = f.at[i];
    const looks = b.facing > 0 ? f.bird : f.bird.left;
    const fl = a >= 0 ? flight(f, i, a) : null;
    if (a < 0 || (!fl && a < i * 4)) {
      if (!near(b.x, b.y)) continue;
      // Sitting: now and then it pecks (with reduced motion it sits still).
      const peck = !view.reduced && Math.floor((t + i * 97 + b.x) / 50) % 5 === 4;
      stamp(peck ? looks.pecking : looks.perched, b.x - ox, b.y - oy);
      continue;
    }
    if (!fl || !near(fl.x, fl.y)) continue;
    const wings = f.dir > 0 ? f.bird : f.bird.left;
    stamp(fl.up ? wings.up : wings.down, fl.x - ox, fl.y - oy);
  }
}

function drawTufts(a: Tufts) {
  if (a.own) return;
  for (let i = 0; i < a.at.length; i++) {
    const t = a.at[i];
    if (!onScreen(t.x - 8, t.x + 8, t.y - 12, t.y)) continue;
    const lean = view.reduced ? 0 : Math.max(-2, Math.min(2, Math.round(a.lean[i])));
    stamp(a.plant.leans[lean + 2], t.x + a.plant.ox, t.y + a.plant.oy);
  }
}

function drawPrints(a: Prints, t: number) {
  for (let k = 0; k < a.n; k++) {
    const x = a.xs[k];
    const y = a.ys[k];
    if (!onScreen(x, x + 5, y, y + 2)) continue;
    // Fresh four seconds, then fading, then gone; with reduced motion it stays as it came.
    const age = view.reduced ? 0 : t - a.ts[k];
    if (age >= PRINT_GONE) continue;
    // A copy each (forty prints were eighty rectangles a frame).
    stamp(a.pieces[age < PRINT_FRESH ? 0 : age < (PRINT_FRESH + PRINT_GONE) / 2 ? 1 : 2], x, y);
  }
}
