import type { Voice } from "@larshansen/pixelkit/sfx";
import type { CarrierDef } from "@larshansen/pixelkit/carrier";
import type { Flag } from "@larshansen/pixelkit/checkpoint";
import type { Light } from "@larshansen/pixelkit/dark";
import type { Launcher } from "@larshansen/pixelkit/launcher";
import type { Surface as Footing } from "@larshansen/pixelkit/surface";
import type { Enemy, EnemyDef, Shot } from "../game/enemies";
import type { BedKind } from "../game/score/beds";
import type { FightKind } from "../game/score/fights";
import type { Place } from "../game/score/places";
import type { Music } from "../game/tune";
import type { Door } from "@larshansen/pixelkit/doors";
import type { Phase, Sky, SkyName } from "@larshansen/pixelkit/oslo";
import type { LedgeLook } from "@larshansen/pixelkit/props";
import type { TimedLedge } from "@larshansen/pixelkit/timed";
import type { Hazard } from "@larshansen/pixelkit/hazard";
import type { Body, Carrier } from "@larshansen/pixelkit/physics";
import type { Ramp, TileMap } from "@larshansen/pixelkit/tilemap";
import type { Board } from "@larshansen/pixelkit/text";
import type { Zone } from "@larshansen/pixelkit/zone";
import type { Edges, Layer, Lit } from "../alive/falling";
import type { Troll, TrollDef, TrollEvent } from "../game/troll";
import type { Play, PlayIntent } from "../game/play";
import type { Standing } from "../render/stand";
import type { Band } from "../alive/band";
import type { Midground } from "../alive/midground";
import type { Between } from "../alive/between";
import type { Air } from "../alive/air";
import type { Overhead, Worn } from "../alive/dressed";
import type { Wardrobe } from "../alive/wardrobe";

// What a level is, as data: its map and legend, the things in it, its words, and how it is drawn.
// One runner (game/play.ts for the rules, main.ts and render/ for the page) plays any of them.

/** A boss's arena, for the camera (order 83): its ends, and where he is in it from (world x). */
export interface Arena {
  x0: number;
  x1: number;
  from: number;
  /**
   * How far the boss is drawn past its body ahead of it, art px (order 95): what the camera keeps in view with it, its tells with it (the
   * troll's club held or stuck in the ground, the plough's blade). None if left out.
   */
  ahead?: number;
}

/**
 * A level drawn closer on an upright phone (order 130). `down`: where a drop is deeper than the closer view shows of itself, the view looks
 * down: between `x0` and `x1` (world x), with his feet at `y` or higher, by `by` art px, eased in over four tiles across and two up; by
 * `short` where the screen is short (`SHORT` in `alive/closer.ts`: a browser's bars take a fifth of it), `by` if left out.
 * `opens`: how much farther ahead the view stands as the level opens, before he runs, art px: a far layer goes less than the lane does, so what
 * it shows ahead of him there is less than in the page's own view (Loki on his tower at Langkaia).
 */
export interface Closer {
  opens?: number;
  down?: readonly { x0: number; x1: number; y: number; by: number; short?: number }[];
}

export interface Words {
  nb: string;
  en: string;
}

/** Map letters every level shares. Doors add their own letters (DoorDef.tile). */
export const MARKS = {
  start: "S",
  rune: "r",
  bracteate: "o",
  flag: "f",
  cannonRight: "c",
  cannonLeft: "C",
  sign: "i",
  sheep: "e",
  /** A skilling, the small copper coin: never needed, counted on the card. */
  skilling: "$",
  /** A slice of brown cheese: a life. One per level, in a secret. */
  cheese: "&",
  /** A park bench: sit on it (up) to fill the hearts and keep the spot. */
  bench: "b",
  /** A bass drum: steps on it and it throws him straight up. */
  drum: "d",
  /** Where the shield is given (Bygdøy's prow): he takes it by touching it. */
  shield: "y"
} as const;

export interface SignDef {
  /** The word on the board. */
  label: Words;
  /** What the sign says in a bubble when he stands by it, first line on top. */
  lines: { nb: string[]; en: string[] };
  /** The same for a touch screen with no keyboard, where the lines name keys. */
  touch?: { nb: string[]; en: string[] };
  /** It warns (order 137): it names what takes a heart or a life just ahead, or says how to keep clear of it. It may go before a sign that only tells (`render/read.ts`). */
  warns?: true;
  /**
   * It keeps quiet (order 150, ADR 0138): its words come when he stands by it for half a second, or is carried past it standing on something, and not
   * when he runs by. A small mark over its board says that there is something to read. What it says is for whoever wants it, never what he needs.
   */
  quiet?: true;
}

export interface DoorDef {
  id: string;
  /** Its letter on the map. */
  tile: string;
  /** The words on the board above it. */
  sign: string;
  /** Where it leads: an address, or "#kart" for the line map. */
  href: string;
}

export interface CannonDef {
  /** Velocity it throws him with: across, in the way it faces, and up. */
  vx: number;
  vy: number;
}

/** A ledge on a beat that rings a bell when he lands on it. */
export interface BellLedge extends TimedLedge {
  /** Which note of the pentatonic set it rings. */
  note?: number;
}

/** A surface for the ground letter `#`: its top band, the dots on it, and the earth below. */
export interface Surface {
  top: string;
  dot: string;
  fill: string;
  /** How its top is laid in the textured set (order 26): grass (the default), sand, paving, gravel, moss, setts, snow, reed. */
  kind?: "grass" | "sand" | "paving" | "gravel" | "moss" | "setts" | "snow" | "reed";
}

/** What the drawing gets to know each frame. */
export interface View {
  sky: Sky;
  /** The level's clock, in steps: what carriers and ledges on a beat run on. */
  t: number;
  /** How far the screen is between this step and the next. */
  alpha: number;
  doors: Map<string, Door>;
  /** The real (or frozen) time, for a clock face. */
  now: Date;
  /** Where he is (his centre), for things that notice him. */
  him: { x: number; y: number };
  /** The height he stands at (order 138, `render/farpass.ts`: not where he is in a jump): what is far away is placed and lit by it (`standsAt`), never by `him`. */
  stands?: number;
  /** Steps since the rune was taken, while the level's flourish plays; otherwise null. */
  flourish: number | null;
  /** The way he faces, for a headlamp. */
  facing: 1 | -1;
  /** The troll, in a level that has one. */
  troll: Troll | null;
  /** The flags and when each went up, and the enemies, for a level that lights them in the dark. */
  flags: readonly { x: number; bottom: number; raisedAt: number | null }[];
  enemies: readonly Enemy[];
  /** The last boss's state, in the level that has one. */
  boss: unknown;
  /** The levels he has cleared, by id: Ekeberg lights them in the city below. */
  cleared: readonly string[];
  /** When the rune was taken (a step), or null: the Pi's light turns green. */
  runeAt: number | null;
  /** The state of the level's own moving ground (`LevelDef.grounds`), for drawing it. */
  grounds: unknown;
}

export interface Art {
  /** The line map (order 144): a bracteate fell into its place at this step, and where: for its sound. */
  landed?(t: number): number | null;
  /** The three far layers, at depths 0.12, 0.2 and 0.4. */
  far?(v: View): void;
  /**
   * Colours the far layer paints as sky, not as a layer standing in it (Ekeberg's Scream bands, order 105): the depth check
   * (`render/depthcheck.ts`) leaves them open, so the sky seen between a band and the ridge under it is sky, not a hole.
   */
  farSky?: readonly string[];
  mid?(v: View): void;
  near?(v: View): void;
  /**
   * The far layers that do not stand still in the world as the view goes up and down, by their depth: the world y each hangs on, for him at
   * `x`, standing at `stands`, and the camera as it is (order 138, `render/glide.ts`). What it is over a whole pixel is not drawn, but moved.
   */
  hangs?: Readonly<Record<number, (x: number, stands: number) => number>>;
  /** Buildings and things behind the tiles, in the street layer. */
  back(v: View): void;
  /** Things in front of the tiles (but behind him and the words). */
  front?(v: View): void;
  /** The ground letter's look along the level. */
  ground(c: number): Surface;
  /**
   * The edge of everything he can stand on that is no ledge (order 146, ADR 0128): the light of its upper two rows and the dark of its lower
   * two, in the level's own light. Left out, a warm light and the game's dark. The light is no yellow: that is the paint's.
   */
  edge?: readonly [light: string, dark: string];
  /** Draws a tile the level has its own look for, and says so (true); false leaves it to the shared drawing. */
  tile?(t: string, c: number, r: number, x: number, y: number, map: TileMap, sky: Sky): boolean;
  /** The look of each one-way letter. */
  ledges: Record<string, LedgeLook>;
  /** Draws carrier `i` at its drawn place; when absent the kit's plain carrier is drawn. */
  carrier?(i: number, at: { x: number; y: number }, v: View): void;
  /** Draws timed ledge `i`; when absent the kit's plain one is drawn. */
  timed?(i: number, v: View): void;
  /** Draws cannon `i`: the kit's iron cannon (`launcherart.ts`) or its own (a snow cannon). A level with cannons draws them (order 42). */
  cannon?(i: number, l: Launcher, loadedAt: number, firedAt: number, v: View): void;
  /** Draws enemy `i` (its look), when the level has its own drawing for it. */
  enemy?(e: Enemy, v: View): boolean;
  /** Draws something thrown, when the level has its own drawing for it (a slinger's stone). */
  shot?(s: Shot, v: View): boolean;
  /** The flourish after the rune, `age` steps in: lights coming on, a flag going up. */
  flourish?(age: number, v: View): void;
  /** Draws flag `i` its own way (a blue-painted trunk) and says so; false leaves it to the kit's flagpole. */
  flag?(i: number, f: Flag, raisedAt: number | null, v: View): boolean;
  /** Draws a bench its own way (a log by a fire, order 152) and says so; false leaves it to the page's. */
  bench?(x: number, bottom: number): boolean;
  /** In a dark level: what shows through the dark besides his headlamp (lit windows, painted trunks), in world pixels. */
  lights?(v: View): Light[];
  /** In a dark level: what is drawn over the dark, so it shines (eyes, a lamp's own flame). */
  overDark?(v: View): void;
  /** In a dark level: the dark itself, with his headlamp (`render/night.ts`, which comes with the level). */
  night?(v: View, him: Body, boards: readonly Board[], map: TileMap): void;
  /** Draws the troll. */
  troll?(t: Troll, v: View): void;
  /** Draws the last boss, from its state. */
  boss?(state: unknown, v: View): void;
  /** On an upright screen only (order 45): what the tall sky over the far view holds, drawn over the kit's sky on its canvas (`alive/upright.ts`); `top` is the rows the bar covers. */
  sky?(v: View, top: number): void;
  /** On an upright screen only (order 45): what lies under the ground, past the play, darkening downward; drawn over the tiles. */
  under?(v: View, map: TileMap): void;
  /** Draws bass drum `i`: the kit's drum (`launcherart.ts`) or its own (a clothesline). A level with drums draws them (order 42). */
  drum?(i: number, l: Launcher, firedAt: number, v: View): void;
  /** The near band along the foot of the view, in front of the ground (order 81, `alive/band.ts`): what it is made of. */
  band?: Band;
  /** The mid-ground between the near layer and the street, at 0.6 of the camera's speed (order 81, `alive/midground.ts`). */
  midground?: Midground;
  /** The place's own things close behind him, at 0.8 of the camera's speed, a few nearer at 0.9 (order 103, `alive/between.ts`). */
  between?: Between;
  /** What Loki has put on the place's own things, and which flag takes it off (order 129, ADR 0107, `alive/dressed.ts`), made with his wardrobe. */
  dressed?: (his: Wardrobe) => readonly Worn[];
  /** What he has hung over the whole place, in its sky (order 136, ADR 0115), which each flag lets go a part of. */
  overhead?: (his: Wardrobe) => Overhead;
  /** The air that moves (order 86, `alive/air.ts`): what drifts far, in the mid-ground, behind the lane and in front of it. */
  air?: Air;
}

/**
 * The troll's rules, from its own module (`game/troll.ts`), which comes with Nordmarka's file: play.ts
 * runs them through the level, so the page does not carry them until the level is fetched.
 */
export interface TrollRules {
  create(def: TrollDef): Troll;
  /** He lost a life: back to sleep, the stone it has turned to kept. */
  reset(t: Troll, step: number): void;
  step(t: Troll, step: number, him: Body): TrollEvent;
  /** Its body (and, stone, what he stands on). */
  box(t: Troll): { x: number; y: number; w: number; h: number };
  hurts(t: Troll, step: number, him: Body): { fromX: number; from?: "above" | "below" } | null;
  /** It ran into his raised shield: pushed back the way `dir` points. */
  shoved?(t: Troll, step: number, dir: 1 | -1): void;
}

/**
 * The last boss's rules, from its own module, which comes with its level: play.ts runs them each
 * step as it runs the troll's. The state is the module's own.
 */
export interface Boss<S = unknown> {
  create(): S;
  /** One step of it; `him` is where he is. What it did, in its own words ("wake", "windup"...), or null. */
  step(s: S, t: number, him: Body): string | null;
  /**
   * He came down on it (or on something of its own, a clothesline) from above this step: where its top
   * is, whether that was a hit or only a bounce off it, how hard it throws him up if not as a stomp
   * does, and what to call it. Null when he did not.
   */
  stomped(s: S, t: number, him: Body, prevBottom: number): { top: number; hit: boolean; speed?: number; event?: string } | null;
  /** What hurts him this step, and from where (and whether from above or below); null when nothing does. */
  hurts(s: S, t: number, him: Body): { fromX: number; from?: "above" | "below" } | null;
  /** It ran into his raised shield: pushed back a tile the way `dir` points (ADR 0024). */
  shoved?(s: S, t: number, dir: 1 | -1): void;
  /** Its body as a wall he cannot walk through this step (a machine standing still), or null. */
  blocks?(s: S): { x: number; y: number; w: number; h: number } | null;
  /** He lost a life: back to where it waits, keeping the hits it has taken. */
  reset(s: S, t: number): void;
  /** In its fight: woken, and not back asleep or parked. */
  awake(s: S): boolean;
  /** The top of it, in the middle (world x, y), and how wide it is: its words are shown beside it. */
  top(s: S): { x: number; y: number; w?: number };
  /** Where its gold bursts the step it is beaten (order 95, #161: the serpent's head, where it lay); 6 px under its top if left out. */
  end?(s: S): { x: number; y: number };
  /** Beaten for good: the rune shows. */
  beaten(s: S): boolean;
  /** The level is over with no rune (the encore, order 29: he has left the stage): the clock stops, as at a rune. */
  ends?(s: S): boolean;
}

/**
 * Moving ground a level brings with it that is not a carrier on the clock: rocking decks and sinking
 * pads (`deck.ts` and `sink.ts` in the kit). It comes with its level's file, so the first script does
 * not carry it; play.ts runs it each step. Its state is plain data.
 */
export interface Grounds<S = unknown> {
  create(): S;
  /**
   * The level's own carriers and ledges put where this run has them (order 148, `waits.ts`): they are the level's, one set for every play of
   * it. As each step begins, and before anybody looks ahead for a run (`restore` in play.ts).
   */
  put?(s: S): void;
  /** The ground it gives him this step, as the physics takes it. */
  carriers(s: S, t: number, him: Body): Carrier[];
  /** After his step: what it notices of him (the pad he stands on). */
  after?(s: S, t: number, him: Body): void;
  /** Everywhere it ever is, as still ground: for the reach search. */
  everywhere(): Carrier[];
  /** Ground of its own in the map (Gamlebyen's stones that rise as he passes and stay): the map he plays on, from the level's own. */
  map?(s: S, base: TileMap): TileMap;
  /** Its tops as he sees them this step, and whether each holds, moves or gives way: the page marks them (order 18). */
  stands?(s: S, t: number): Standing[];
}

/**
 * A level's own rules, from its own file, for what only it has: statues that move while his back is
 * turned, swans that mind their water, the sledge he cannot stop. play.ts runs them each step, as it
 * runs the troll's, so the first script does not carry them.
 */
export interface LevelRules {
  /** One step of an enemy the level has rules of its own for (by its look); true when it moved it. */
  enemy?(e: Enemy, p: Play): boolean;
  /**
   * An enemy of its own that hurts at his whole body, not his hurt area (order 99, ADR 0081): Vigelandsparken's statues, which turn to
   * stone the step their body meets his (`watched`), so their touch is that step's or never.
   */
  whole?(e: Enemy): boolean;
  /** Ground of its own this step: a statue he looks at, turned to stone. */
  ground?(p: Play): Carrier[];
  /** Everywhere that ground can ever be in this level, as still ground: for the reach search. */
  everywhere?(def: LevelDef): Carrier[];
  /** After the enemies have moved: what the level's own things do to him (a statue of stone is in his way). */
  after?(p: Play): void;
  /** Before his body moves: the keys he is left with (on the sledge he cannot walk or stop, and down ducks). */
  intent?(p: Play, intent: PlayIntent): PlayIntent;
  /** How fast the ground carries him along at x, for the reach search (the sledge's speed), or 0. */
  carry?(x: number): number;
  /** On the sledge: how far ahead of him the camera looks, in a view `w` art pixels wide. */
  lead?(w: number): number;
}

/**
 * A place's own sky in an hour (order 82, ADR 0064): the kit's hour (`pixelkit/sky.ts`) in this place's colours and weather. It is a
 * variant of that hour, not a new one: the night's tint, the dark line after dusk and the lights still come from the hour. The far
 * layers' haze, the band's tones and the upright sky's clouds and ridge go toward its `low` and take its clouds' colours.
 */
/** A colour of light or shade, the most of it that may lie on one pixel, and, where it does not reach everything, the colours of the place it lies on (`on`) or never lies on (`not`). */
export type Laid = readonly [colour: string, most: number, where?: { on?: readonly string[]; not?: readonly string[] }];
/**
 * The light that falls in a place in one hour (order 124, ADR 0102): what is drawn, with the tools of `alive/falling.ts`, once the layers
 * behind the street are drawn (`air`), on the street's backdrop (`wall`) and on the ground (`ground`); and `most`, the most light and the
 * most shade that lies on any one pixel of each, which the palette test holds off every role's colours.
 */
export interface Fall {
  air?(l: Lit): void;
  wall?(l: Lit, g: CanvasRenderingContext2D): void;
  ground?(l: Lit, g: CanvasRenderingContext2D): void;
  /** How the pieces of each layer take the light: a lit edge, a side in shade (painted once with each piece). */
  edges?: Partial<Record<Layer, Edges>>;
  most: { air?: readonly Laid[]; wall?: readonly Laid[]; ground?: readonly Laid[] };
  /** What reaches him: the light's colour and the shade's, which side it comes from (1 the right, -1 the left, 0 ahead of him: his own lamp's), and how much there is of it at world (x, y), 0 to 1 (0.5 if not given; more in a shaft); below 0, how deep a shade. */
  him?: { colour: string; shade: string; side: 1 | -1 | 0; at?(l: Lit, x: number, y: number): number };
  /** The ground is wet, and holds him upside down: how much of him. */
  wet?: number;
}
export interface SkyLook {
  /** The sky's colour at its top and at its horizon. */
  top: string;
  low: string;
  /** A colour between them, and where (0 the top, 1 the horizon): a morning's or a sunset's band. */
  band?: readonly [string, number];
  /** The sun (the moon after dusk): across the view (0 its left, 1 its right), how far over the horizon (art pixels), its colour; none under a cover. */
  sun?: { x: number; up: number; colour: string };
  /** Its clouds: their kind, how many, their lit colour and their shade, and their seed (where they stand, their shapes). */
  clouds?: { kind: "puffs" | "streaks" | "deck"; n: number; lit: string; shade: string; seed: number };
  /** Rain falling far off, under its clouds, in the sky only: its colour. */
  rain?: string;
}

/**
 * Where the raven sits in a level (order 150, ADR 0136): five to seven places (four at the least on line 2, order 155), left to right, each a thing that stands there anyway (a bench's back, a
 * flag's top, a mast). None where a player lands, none that hides an edge, something to take or an enemy.
 */
export interface Ravens {
  /** Where his feet are, in the level's pixels; or the index of the flag he sits on top of. */
  perches: readonly ({ flag?: undefined; x: number; y: number } & Perch | ({ flag: number } & Perch))[];
  /** The flag he calls from when it goes up: the level's first, but where something else is to answer (order 151). */
  call?: number;
  /** Line 2 (order 155, ADR 0149): he does not call here, does not look when a crow is landed on, and is not put out when he is run past. */
  quiet?: true;
  /** He is in the middle of a sentence as the level begins (order 156, `word.ts`): at his first place, and on his way from it. */
  mutters?: true;
  /** It rains on him: now and then he shakes himself. */
  wet?: true;
  /** What he has to say belongs where he says it, and is not said at the rune instead: it waits for another time (order 152). */
  here?: true;
  /** What answers his call here, and is not who he called for: rung at each of `ANSWERS` in `raven.ts`; gives what is heard, and where. */
  answers?: (k: number, t: number) => { parts: readonly Voice[]; x: number };
  /** Where somebody far down answers him, and it is who he called for (order 158): the water he may come up in, from `x` to `to`, for it is under whoever walks by; and how high the word comes. Only to whoever has had the end and has it told again. */
  below?: { x: number; to: number; y: number };
  /**
   * What answers him here with the wrong word (order 152): heard when he has called and listened, from the loudspeaker nearest `him`; and where the one is
   * that he makes for before he has heard it out.
   */
  wrong?: { x: number; y: number; hears: (t: number, him: number, /** It is said again, while they talk and the clock stands: its picture is to stand too. */ held?: boolean) => { parts: readonly Voice[]; x: number } };
  /** Somebody has set out a chair here, with a bottle cap on it (order 151, `alive/chair.ts`): the middle of its feet, and the way one in it looks; `stage`, the middle of the curtain it is set out before. */
  chair?: { x: number; y: number; faces: 1 | -1; stage?: number };
  /** Out there, far off, Loki is, with the one he has in the chair (order 160, `show/raft.ts`): where he is when the picture's middle is `x`, and how much of its way he goes with it. */
  raft?: { x: number; y: number; at: number };
  /** Loki is seen here, before this curtain, and he flies straight at him; and then he sits down in the chair. */
  loki?: { x: number; y: number };
  /** A wind sock on its pole, whose foot is here: it always blows, but while they talk (order 156, `raven/sock.ts`). */
  sock?: { x: number; y: number };
  /** What happens here one time and never again (order 153, `raven/once.ts`): laid over the level, which knows nothing of it but how quiet it is afterwards. */
  once?: Once;
  /** Here somebody stops him and talks to him, one time and never again (order 154, `raven/again.ts`): laid over the level, as `once`. */
  again?: Again;
}
/** The last show (order 157, ADR 0156). */
export interface Last {
  /** The two chairs from Ekeberg, in front of the stage: the middle of each one's feet, and what they stand on. The first is the one somebody has been propped up in. */
  chairs: readonly [number, number];
  floor: number;
  /** Where the raven stands before he sits down in the second. */
  perch: number;
  /** What the stage's own drawing is told of it (`raven/front.ts`): where they are while they are there, or null; who draws them, among the crowd; and that Loki is to do nothing but stand there, when he has asked. */
  house: House;
}
export interface House {
  at: number | null;
  draw: (() => void) | null;
  quiet: boolean;
}
/** Where the raven stops him in the middle of a step, once (order 154, ADR 0147): the level's own places for it, in its pixels. */
export interface Again {
  /** What he sits on when the page goes: where his feet are. */
  stone: { x: number; y: number };
  /** From here on, on the ground, the viking is stopped; and here it is too late, and the level goes on as it always does. */
  opens: number;
  late: number;
  /** The place, of `perches`, that he flies on to. */
  to: number;
  /** The level begins, for the first time or as ever: what there is of it in the sky and in the lane. */
  begins(p: Play, first: boolean): void;
}
/**
 * Where the right word comes back (order 153, ADR 0143): the level's own places for it, in its pixels. All `x` are middles.
 */
export interface Once {
  /** The flag he calls from; and steps from when it is touched till what else happens there is over. */
  flag: number;
  after: number;
  /** From here on there is nothing to take and nobody to meet, that one time. */
  bare: number;
  /** The boards he runs on; the top of the railing, and between which two the raven can sit on it. */
  floor: number;
  rail: { y: number; x0: number; x1: number };
  /** The chair, and the one that is there afterwards; from where the page opens; where he stands when it is gone; the feather; the poster on its stand. */
  chair: number;
  second: number;
  opens: number;
  stands: number;
  feather: number;
  poster: number;
  /** The step the wind stopped on, or null: then the level is as it always is. */
  readonly still: number | null;
  /** The wind stops, in the rules and in the picture, and the lights of the town are out; or (null) all is as ever. */
  stop(at: number | null): void;
}
interface Perch {
  /** Something large goes on here (order 156: the serpent), and he looks on: where it is just now, across, and whether it is up; null while there is nothing. */
  watches?: (boss: unknown) => { x: number; up: boolean } | null;
  /** He has flown in from ahead when the viking comes: he was not sitting there. */
  lands?: true;
  /** Here he says what he has to say, if it is not said: the level's own (`true`), or another of its talks by its name (order 155). */
  talk?: true | string;
  /** It is broad enough for a hop to the side. */
  room?: true;
  /** There is something to his left or right he looks at a little too long, once (order 151). */
  stares?: -1 | 1;
  /** He looks into what is on this side of him (a fire), and does not go on from here before the viking has, also when he has said what he had to say (order 152). */
  stays?: -1 | 1;
  /** What he has to say here he says out to this side, with his back to whoever hears it, till he turns round (order 156). */
  out?: -1 | 1;
  /** One waits a little way off here, and is spoken to there too: how far to either side, where it is more than an arm's length (order 152). */
  reach?: number;
  /** Where one comes to stand a little past him (order 155): how far past him whoever stops may be and still be spoken to, before he goes on. */
  far?: number;
  /** So many steps somebody has to stand there before he speaks, if not as many as anywhere else (order 155). */
  soon?: number;
  /** What he sits on is about to be sat on (order 155: the sledge): whoever comes running has it to himself. */
  slips?: true;
  /**
   * Out of it all (order 160): while the boss is awake he sits up on a mast beyond the street, which goes this much of the picture's way, and is not to be got at; when it is over he goes on.
   * `x` is where he is when the picture's middle is there, `foot` where the mast stands; `where` the boss is, for he has his back to it.
   */
  aside?: { at: number; foot: number; over(boss: unknown): boolean; where(boss: unknown): number };
  /** Where he is instead when the view lies down (a phone on its side, a wide screen), and the place itself is over its edge (order 160). */
  low?: { x: number; y: number };
  /** The last of them, over the door (order 160): here he stays, also when the rune is taken, and looks the way he wants to go; and whoever has taken it looks at the door, and up at him. */
  ends?: 1 | -1;
  /** There is water round it: he bathes there, till somebody sees it (order 152). */
  bathes?: true;
  /** From here the balcony is seen: he does not go on before Loki has been there, or is not. */
  waits?: true;
}

export interface LevelDef {
  /** The raven's places here (order 150). */
  ravens?: Ravens;
  /** The story ends here, one time (order 157, `raven/home.ts`): laid over the level, which knows nothing of it. */
  last?: Last;
  id: string;
  /** Which of the ten runes of LARS HANSEN it ends at, 0 to 9. */
  rune: number;
  name: string;
  /** A shorter name for its board on the line map, when the full one is long. */
  short?: string;
  landmark: Words;
  /** Where in Oslo, for the line map. */
  place: Words;
  /** A sky it always has, or null for Oslo's real one. */
  sky: SkyName | "winterday" | null;
  /**
   * Its own sky in an hour (order 82, the colour script, `docs/games/COLOUR.md`, ADR 0064): the kit's hour in this place's colours and
   * weather, drawn instead of the kit's sky (`alive/heavens.ts`); in an hour it does not name, the kit's.
   */
  looks?: Partial<Record<Phase, SkyLook>>;
  /** The light that falls in it, an hour each (order 124, ADR 0102; the tools in `alive/falling.ts`); none, and it is drawn as before. */
  falls?: Partial<Record<Phase, Fall>>;
  map: readonly string[];
  /** Solid, one-way and water letters. Everything else on the map is open, or a mark from MARKS or a door. */
  legend: { solid: string; oneWay: string; water: string };
  ramps: Ramp[];
  carriers: CarrierDef[];
  /**
   * Carriers (by index) that swing between two landings and come in to each (Bjørvika's hooks): they sound
   * as a lift does, a clunk as one comes in, the ding-dong as it turns and goes (order 20).
   */
  landings?: readonly number[];
  /** Ledges on a beat: as one-way ledges while on or warning. */
  timed: BellLedge[];
  /** By the cannon letters on the map, left to right, top to bottom. */
  cannons: CannonDef[];
  /** By the sign letters on the map, in the same order. */
  signs: SignDef[];
  doors: DoorDef[];
  /** The things out to get him: kind, place, patrol, look. None in the first three levels. */
  enemies?: EnemyDef[];
  /** Ground that is not plain ground (ice, an inrun), at his feet (x, y) at step t; null or absent for plain ground. */
  surfaceAt?(x: number, y: number, t: number): Footing | null;
  /** How fast the bass drums throw him up (the sheep's bounce is 7). */
  drum?: number;
  /** Steps the level's flourish plays after the rune is taken, before the card; the art draws it. */
  flourish?: number;
  /** Bells (notes of the pentatonic set) that ring one after another while the flourish plays, in place of the cheer. */
  chime?: number[];
  /** The lowest world y the view shows around world x, when that is above the bottom of the map (so a street is not all cellar). */
  floor?(x: number): number;
  /** How far the view looks up while the flourish plays, so it shows (the palace's roof, its flag). */
  flourishLook?: number;
  /** The level ends under a sky he has won (order 137): once he has the rune he looks up at it, and on an upright screen the card comes up low, under it. */
  skyEnd?: boolean;
  /** Where fireworks burst when the rune is taken, if anywhere: world x and y. */
  fireworks?: [number, number][];
  /** Zones that push him while he is in them: a waterfall pushes down, a current along. */
  zones?: Zone[];
  /** A level under the trees at night: how dark it is at world x, 0 (open sky) to 1 (black), as things are now. */
  dark?(x: number, v: View): number;
  /** The boss at the end, in the level that has one: the troll of Nordmarka. The rune shows when it has turned to stone. */
  troll?: TrollDef;
  /** Its rules, which come with the level (see `TrollRules`); needed with `troll`. */
  trollRules?: TrollRules;
  /** The last boss, in Nabolaget: its rules come with the level. The rune shows when it is beaten. */
  boss?: Boss<any>;
  /** What the page says when the boss does something, by its event's name. */
  bossWords?: Record<string, Words>;
  /** A line of `bossWords` spoken in a character's own voice, as a talk panel instead of a bubble (order 47, ADR 0057). */
  talk?: Talk;
  /**
   * Who says which lines of `bossWords` in his own voice, by their event's name (order 107, ADR 0089): those lines come with his talk
   * blips (`render/feel.ts`). A line not named is the narrator's (a hint, what a boss is doing), with none.
   */
  spoken?: { who: "hero" | "raven" | "loki" | "troll" | "plough" | "serpent"; keys: readonly string[] };
  /**
   * The level has earned the closer view on an upright phone (order 130, ADR 0109, `alive/closer.ts`): he sees as far ahead there, and what he
   * lands on, as with the page's own width. `game/closer.test.ts` holds it; DESIGN.md says what an author must check.
   */
  closer?: Closer;
  /**
   * The boss's arena (order 83, ADR 0065): while he is in it and the boss is awake, the camera frames it (`alive/arena.ts`). World x:
   * its two ends, and where he is in it from (where he wakes the boss, or a little before).
   */
  arena?: Arena;
  /**
   * A height the camera keeps clear of the bar while he is from `x0` to `x1` (world px), eased in and out over four tiles past them
   * (order 95, #149: Frognerseteren's dragon heads on a phone on its side, `lookUp` in `alive/arena.ts`). `y`: the top row kept clear.
   */
  above?: { x0: number; x1: number; y: number };
  /**
   * The boss's name on a plate as it first wakes in a visit (order 83, ADR 0065, `alive/moments.ts`): the name in the calm Oslo hand,
   * a short line under it in the colour of its glamour.
   */
  plate?: { name: Words; line: Words; glam: string };
  /**
   * The level's own music (order 34: the encore's tune, `game/tune.ts`), asked once a frame with the page's sound while the level is
   * played (null otherwise: it stops), the boss and the clock; it plays what is due and says which of `bossWords` is shouted now.
   */
  music?: Music;
  /**
   * The bed of sound under the level's music (order 79, ADR 0062): the place's own (`game/score/beds.ts`: the harbour, a street, the
   * tunnels, snow, the forest at night, the river, a park, a lake). The page plays it from the score's file, fetched as it starts.
   */
  bed?: BedKind;
  /**
   * The level's boss's layer over its music (order 80, ADR 0062): which of the three (`game/score/fights.ts`), coming in on the next
   * bar as it wakes and going with a fall on the next beat as it is beaten.
   */
  fight?: FightKind;
  /**
   * Its sounds of place (order 80, ADR 0062, G67): what in it is heard now and then, and where (`game/score/places.ts`): louder as he
   * comes near, panned to its side.
   */
  places?: readonly Place[];
  /** The last line of its card, from the runes of its line he has and the bracteates left to find (Gamlebyen's, the end of line 2). */
  cardLine?: { nb: (runes: number, left: number) => string; en: (runes: number, left: number) => string };
  /** What a padlocked door says (Quintle's kiosk), when not the front page's "coming soon". */
  soon?: Words;
  /** Order 99 (ADR 0081): the colour its boss's burst flashes in when a blow lands, its own, not the enemies' white. */
  bossFlash?: string;
  /** Things that hurt to touch: the third rail. */
  hazards?: Hazard[];
  /** How far either side of home the sheep graze, in tiles, when not four: on a knoll, they stand. */
  sheepRange?: number;
  /** How much the far, mid and near layers fade towards the level's air (`HAZE` in `render/haze.ts` when not said): under the ground, nothing does. */
  haze?: [number, number, number];
  /** The air the far layers fade into by day when it is not the sky's at the horizon: a grey-white in snow and mist (order 22). */
  air?: string;
  /**
   * Order 86 (#255): the far view's own light in an hour: where said, the far layers and the mid-ground fade toward it instead of the
   * air (`farAirOf` in `render/haze.ts`), so a place's far view takes its light (a morning's lilac shade, rain's green slate) and stands off its neighbours'..
   */
  farLight?: Partial<Record<Phase, string>>;
  /** Under the ground, with no sky: its far layers fill the whole view, however tall, and are not moved down on an upright screen. */
  underground?: boolean;
  /** Its own moving ground: rocking decks, sinking pads. */
  grounds?: Grounds<any>;
  /** Its own rules (see `LevelRules`). */
  rules?: LevelRules;
  /** Letters that are open until they rise (`Grounds.map`), and then solid or one-way: for the tests and the reach search. */
  risen?: { solid: string; oneWay: string };
  /** Where the level first asks for the shield (world x, from and to): its key is shown over him there. */
  shieldLesson?: [number, number];
  art: Art;
}

/** A level on the plan, not built yet: on the line map behind the fence. */
export interface Planned {
  id: string;
  rune: number;
  name: string;
  place: Words;
}

/** What the page hands a talk panel to keep off (order 47), CSS pixels of the window: the bar's foot, the touch pad's controls as shown. */
export interface TalkRoom {
  bar: number;
  pad: readonly { x: number; y: number; w: number; h: number }[];
}

/**
 * A level's talk panel (order 47, ADR 0057): given the boss's line up now (its key, words, and the steps it came up and goes) and
 * what the music has him shout, whether one of them is spoken in a character's own voice, and if so a way to draw its panel over
 * the picture; null where none is, or where there is no room clear of the play, the pad and a notch (the page keeps its bubble).
 */
export type Talk = (
  line: { lines: string[]; until: number; key?: string; since?: number } | null,
  shout: string | null,
  sung: string[] | null | undefined,
  room: TalkRoom,
  boss: unknown,
  steps: number
) => (() => void) | null;
