import { ENEMY } from "@larshansen/pixelkit/palette";
import { windingUp, type Enemy } from "../game/enemies";
import { clock, moving, parts, step4 } from "./parts";
import { frame, type Frame, type Piece } from "./frames";
import { NEON_A, NEON_B, glamFrame } from "./glamour";
import { glowing } from "../render/sprite";

// The enemies of line 1's first three levels drawn as frames (order 23, section 1; way 3 of `docs/games/GRAIN.md`),
// in the enemy palette's ramps: plum (light, plum, dark, the near-black), white (the eye's pale, white, its shade),
// orange, green and pink (their light, their colour, the near-black). Each has an idle of two frames, a move cycle of
// four (walkers by the distance they cover, so their feet hold; flyers by their own clock), a wind-up pose where it
// throws; its death is the page's (three frames from its own shape: `render/feel.ts`).
//
// Each is drawn through `parts`, as every look is: mirrored when it faces left, and squashed to its box's height
// where a level keeps the boxes enemies had before order 18. The frames are data: drawn twice as fine they would be
// the same rows at another scale.

const E = ENEMY;
/**
 * The enemy palette's ramps by letter: M m d plum (light, plum, dark); W w white (white, shade); O o orange; G g green; p pink;
 * l the near-black; e an eye; a the pale of a beak's tip or a claw. The glamour's (order 27): N and n the level's two neons
 * (its lean: the marks and the sheen), X magenta, V v purple (and its dark), L lime.
 */
export const FOE_INK: Record<string, string> = {
  M: E.plumLight,
  m: E.plum,
  d: E.plumDark,
  W: E.white,
  w: E.whiteShade,
  O: E.orangeLight,
  o: E.orange,
  Y: E.amber,
  G: E.poisonLight,
  g: E.poison,
  p: E.pink,
  l: E.line,
  e: E.eye,
  a: E.pale,
  N: NEON_A,
  n: NEON_B,
  X: E.magenta,
  V: E.purple,
  v: E.purpleDark,
  L: E.lime
};

const make = (name: string, ...pieces: Piece[]) => frame(name, FOE_INK, ...pieces);
const at = (rows: readonly string[], dx = 0, dy = 0): Piece => [rows, dx, dy];
/** A glam mark (order 27): drawn over the figure, gone from its natural self, and what flies off when the glamour breaks. */
export const mark = (rows: readonly string[], dx = 0, dy = 0): Piece => [rows, dx, dy, true];
/**
 * The marks every look picks from, in the level's two neons (N, n) and the near-black. Shades, side on: the arm back to
 * the ear in the second neon, the lens dark over the eye, its glint at the front (the eye's pixel, so it still shines
 * after dark).
 */
export const SHADES = ["nlle"];
/**
 * A fire that hurts, under the glamour (order 27, Lars: "the brazier should now also have magenta / lime green fire"): its
 * flames (drawn in the orange's light and middle, their tips the pale) burn magenta with lime tongues and tips. Its natural
 * self burns an ordinary orange (`alive/natural.ts`). Fires and lamps that are only scenery stay warm.
 */
export const glamFire = (rows: readonly string[]) => rows.map((r) => r.replace(/O/g, "X").replace(/[oa]/g, "L"));

/** A look's frames: still (two), moving (four), and a wind-up pose for one that throws. */
export interface Looks {
  w: number;
  h: number;
  idle: Frame[];
  move: Frame[];
  windup?: Frame;
  /** Steps an idle frame shows: a second (a breath), or less (a flame). */
  rate?: number;
  /**
   * Drawn from this many rows over its box's top, at its own height whatever box its level keeps, never squashed to a kept one
   * (order 38: the birds on the wing, whose raised wing stands over the box as far as the stomp rule allows).
   */
  above?: number;
  /** Drawn for the box its levels keep, at its own height, not squashed to it (order 25's `fit`; the scooter since order 38). */
  fit?: boolean;
  /**
   * The neon it glows in after dark, one colour through its beat (order 50): where the commonest of the glamour's colours changes
   * from frame to frame (a wing beat, a flame), its glamour colour or its own light, as the frames' letters have it (the level's
   * lean applies). None: each frame's commonest, which is one colour for every look that does not name one.
   */
  glow?: string;
}

// --- The pigeon: 13 x 11, head on the right ----------------------------------------------------------------
const PIGEON_HEAD = ["..MM..", ".Mmem.", ".mmmmo", "..gG.."];
const PIGEON_BODY = [
  "....MMMMMgGm.",
  "..mMMMMMmOOo.",
  "mmmmddmmmOoo.",
  ".mmmmmddmoo..",
  "...ddddddd..."
];
const PIGEON_LEGS = {
  stand: ["....p..p.....", "...pp.pp....."],
  a: ["...p....p....", "..pp....pp..."],
  b: [".....pp......", ".....ppp....."],
  c: ["....p..p.....", "....pp.pp...."]
};
const pigeon = (name: string, head: [number, number], legs: string[]) =>
  make(name, at(PIGEON_BODY, 0, 4), at(PIGEON_HEAD, 7 + head[0], head[1]), at(legs, 0, 9), mark(SHADES, 8 + head[0], 1 + head[1]), mark(["NN"], 9 + head[0], head[1]));
export const PIGEON: Looks = {
  w: 13,
  h: 11,
  idle: [pigeon("pigeon, still", [0, 0], PIGEON_LEGS.stand), pigeon("pigeon, pecking", [1, 2], PIGEON_LEGS.stand)],
  // Its head goes forward as a foot lands and comes back as it passes, as a pigeon's does.
  move: [pigeon("pigeon, walking 1", [1, 0], PIGEON_LEGS.a), pigeon("pigeon, walking 2", [0, 0], PIGEON_LEGS.b), pigeon("pigeon, walking 3", [1, 0], PIGEON_LEGS.c), pigeon("pigeon, walking 4", [0, 0], PIGEON_LEGS.b)]
};

// --- The rat: 13 x 10, snout on the right ------------------------------------------------------------------
const RAT_BODY = [
  ".........pp..",
  "....dmMMMmp..",
  "...dmMMMMMmm.",
  "..ddmmmmmmmle",
  "..ddmmmmmmmmm",
  "..dddmmmmmdmp",
  "...ddddddd..."
];
/**
 * Its tail (order 26, section 3d: three pixels were a stub): one pixel thin, pink, as long as its body, from its rump down to
 * the ground and trailing along it behind, its tip lifting, swinging a little over the run (11 x 4, from 9 left of its box).
 */
const RAT_TAIL = {
  a: ["..........p", "pp.......p.", "..pp....p..", "....pppp..."],
  b: ["..........p", ".........p.", "pp.....pp..", "..ppppp...."],
  c: ["..........p", "........pp.", "p.....pp...", ".ppppp....."]
};
const RAT_LEGS = {
  stand: ["...p....p....", "..pp...pp...."],
  a: ["..p......p...", ".pp......pp.."],
  b: ["....p..p.....", "...pp.pp....."],
  c: ["...p.....p...", "..pp.....pp.."]
};
const rat = (name: string, tail: string[], legs: string[], nose = 0) =>
  make(name, at(RAT_BODY, 0, 1), at(tail, -9, 6), at(legs, 0, 8), ...(nose ? [[["a"], 12, 5] as Piece] : []), mark(SHADES, 9, 4));
export const RAT: Looks = {
  w: 13,
  h: 10,
  idle: [rat("rat, still", RAT_TAIL.a, RAT_LEGS.stand), rat("rat, sniffing", RAT_TAIL.b, RAT_LEGS.stand, 1)],
  move: [rat("rat, running 1", RAT_TAIL.a, RAT_LEGS.a), rat("rat, running 2", RAT_TAIL.b, RAT_LEGS.b), rat("rat, running 3", RAT_TAIL.c, RAT_LEGS.c), rat("rat, running 4", RAT_TAIL.b, RAT_LEGS.b)]
};

// --- The birds on the wing: the gull and the crow, 17 wide, head on the right (order 38, redrawn) -------------------------
// Order 23's gull was a lens with a beak: wings three rows over a body squashed to the box its level keeps, the black of its
// wingtips running into the outline, and the crow was the same frames in plum. Now each is its own bird with a wing beat that
// reads: the near wing raised tall over its back, swept level and back with its tip trailing over the tail, pressed down under
// its belly, and half raised and bent at the wrist coming up again; its body sinks as the wing lifts and rises as it presses
// down. A frame is drawn from two rows over its box's top, whatever box its level keeps (`above`): every frame's top within two
// pixels of the box's top, so its back is where he lands on it, while the raised wing stands as tall as the rule allows.

/**
 * The gull: a herring gull as one is seen over the harbour. A white body lit along its back, its belly in the white's shade, a
 * round head with a dark eye and a heavy orange bill, a short square tail; its wings in the plum ramp (its natural self a
 * herring gull's grey mantle), lit along the leading edge, shaded along the trailing edge, the tip black with a white mirror.
 */
const GULL_BODY = [
  "...........WWW...",
  "w.....WWWWWWWWelO",
  "wwwwWWWWWWWWWWWoo",
  "..wwwwwwwwwwwww.."
];
/** The near wing in each of its four places, in rows from the frame's top (two over the box's). */
const GULL_WING: Record<string, readonly string[]> = {
  up: ["..ll..l..........", "..lWl.dl.........", "...lMMdd.........", "...dmMMMd........", "....dmmMMM.......", ".....ddmmMMM....."],
  level: ["", "", "", ".....MMMMMM......", "lWlddmmmMMMM.....", ".lldddmmmm.......", "...lldddd........", ".....dd.........."],
  down: ["", "", "", "", "", ".......ddmMM.....", "......dmmMM......", ".....ldmM........", "....lWld.........", "...ll............"],
  high: ["", "lWl..............", ".lldMM...........", "....dmMM.........", ".....dmmMM......."]
};
/** Where its body stands in each frame (its crown's row): sunk as the wing lifts, raised as it presses down. */
const LIFT: Record<string, number> = { up: 5, level: 3, down: 2, high: 4 };
/** A teased crest (order 27): swept up and back off its crown, in the level's two neons. */
const CREST = ["n.N.", ".NNN"];
const wing = (rows: readonly string[]): Piece => [rows.map((r) => r || "................."), 0, 0];
const gull = (name: string, w: string, lift = LIFT[w]) => make(name, at(GULL_BODY, 0, lift), wing(GULL_WING[w]), mark(CREST, 10, lift - 1));
export const GULL: Looks = {
  w: 17,
  h: 10,
  above: 2,
  // Its wings' plum (order 50): the beat made the plum, its light, the crest's neon and the sheen's each the commonest in turn.
  glow: E.plum,
  // Gliding (a flyer that keeps its place): wings level, rising and falling a pixel on the air.
  idle: [gull("gull, gliding", "level", 2), gull("gull, gliding, lower", "level")],
  // Its wing beat, four frames on its own clock: up, pressed level, down, and half raised coming up again.
  move: [gull("gull, wings up", "up"), gull("gull, wings level", "level"), gull("gull, wings down", "down"), gull("gull, wings half up", "high")]
};

/**
 * The crow: a hooded crow, Oslo's own. A heavy head with a thick straight bill, a rounded tail fanned behind, broad wings ending
 * in splayed fingers. Glammed its mantle and belly in the plum's light, its head, wings and tail in the plum and its dark; its
 * natural self grey with a black head, wings and tail, as a hooded crow is. Its marks are the gull's crest, as before.
 */
const CROW_BODY = [
  "..........mmm....",
  "dd....MMMMMmmelll",
  "dddMMMMMMMMMmmll.",
  ".dd.MMMMMMMMM...."
];
const CROW_WING: Record<string, readonly string[]> = {
  up: [".l.l..l..........", "..l.l.ll.........", "...ldmdd.........", "...ddmmmd........", "....ddmmmm.......", ".....dddmmmm....."],
  level: ["", "", "", ".....mmmmmm......", "l.lddddmmmmm.....", ".l.ldddddm.......", "..l.lddd.........", ".....dd.........."],
  down: ["", "", "", "", "", ".......dddmm.....", "......dddmm......", ".....dddm........", "....l.ld.........", "...l.l.l........."],
  high: ["", "l.l..............", ".l.ldm...........", "....ddmm.........", ".....dddmm......."]
};
const crow = (name: string, w: string, lift = LIFT[w]) => make(name, at(CROW_BODY, 0, lift), wing(CROW_WING[w]), mark(CREST, 10, lift - 1));
export const CROW: Looks = {
  w: 17,
  h: 10,
  above: 2,
  // Its head's, wings' and tail's plum (order 50): its mantle's light was the commonest with the wings raised or pressed down.
  glow: E.plum,
  idle: [crow("crow, gliding", "level", 2), crow("crow, gliding, lower", "level")],
  move: [crow("crow, wings up", "up"), crow("crow, wings level", "level"), crow("crow, wings down", "down"), crow("crow, wings half up", "high")]
};

/** The looks drawn as frames, by name: a level's own add theirs (`foeLooks`). */
export const FOES: Record<string, Looks> = { pigeon: PIGEON, rat: RAT, crow: CROW };
/** Gulls on the wing (a gull that throws stands: Rådhuset's is its own look). */
const FLYING: Record<string, Looks> = { gull: GULL };

/** A look's frames, by name: Rådhuset's standing gull and the levels' own register theirs here. */
export function foeLooks(more: Record<string, Looks>) {
  Object.assign(FOES, more);
}

/**
 * The frame an enemy shows: winding up, its pose; moving, its cycle (a walker by the distance it covers, three pixels
 * a frame, so its feet hold; a flyer by its own clock); still, its idle (two frames, a second each). Reduced motion keeps
 * them all: they are how a player reads it.
 */
export function foeFrame(e: Enemy, t: number, l: Looks): Frame {
  if (l.windup && windingUp(e, t)) return l.windup;
  const own = clock.t + (e.def.offset ?? 0) + (e.def.phase ?? 0);
  if (moving(e)) return e.def.kind === "flyer" ? l.move[Math.floor(own / 6) % l.move.length] : l.move[step4(e) % l.move.length];
  return l.idle[Math.floor(own / (l.rate ?? 60)) % l.idle.length];
}

/**
 * Draws a frame as a look: through `parts`, its foot at the enemy's feet. `fit`: the frame was drawn for the box its
 * level keeps (order 25), so it is not squashed to it. `glow`: the look's glow after dark, one colour through its beat (order 50).
 */
export function drawFoe(e: Enemy, f: Frame, w: number, h: number, fit = false, glow?: string) {
  // As the glamour stands (order 27): glammed, its natural self, or what flies off when it breaks.
  const g = glamFrame(f);
  if (!g) return;
  if (glow) glowing(glow);
  const r = parts(e, w, true, fit);
  const runs = g.runs;
  for (let i = 0; i < runs.length; i += 4) r(runs[i], runs[i + 1] - h, runs[i + 2], 1, g.ink[runs[i + 3]]);
}

/** An enemy in one of the looks drawn as frames, and says so; false for any other. */
export function drawFoeLook(e: Enemy, t: number): boolean {
  const look = e.def.drawAs ?? e.def.look;
  const l = look === "gull" ? (e.def.kind === "flyer" ? FLYING.gull : FOES.gullStanding) : FOES[look];
  if (!l) return false;
  if (l.above !== undefined) drawFoe(e, foeFrame(e, t, l), l.w, e.h + l.above, true, l.glow);
  else drawFoe(e, foeFrame(e, t, l), l.w, l.h, l.fit, l.glow);
  return true;
}

/** For the sheets: every look drawn as frames, by name. */
export const ALL_FOES = (): Record<string, Looks> => ({ ...FOES, gull: GULL });
