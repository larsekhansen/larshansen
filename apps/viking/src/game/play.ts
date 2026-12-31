import { carriersNear, type CarrierDef } from "@larshansen/pixelkit/carrier";
import { fellOut, respawnAt, touchFlags, type Checkpoints, type Flag } from "@larshansen/pixelkit/checkpoint";
import { CLASSIC, PLAYER, STEP_MS, TILE, type Feel } from "@larshansen/pixelkit/config";
import { hazardTouched } from "@larshansen/pixelkit/hazard";
import { keep } from "@larshansen/pixelkit/keep";
import { HURT, hurtOver } from "./hurt";
import { LOAD_STEPS, cannon, drum, fire, launcherHit, type Launcher } from "@larshansen/pixelkit/launcher";
import { bounce, createBody, dashStep, feelOf, launch, placeBody, stepBody, type Body, type Carrier, type Intent, type StepResult, type World } from "@larshansen/pixelkit/physics";
import { timedCarriers, timedPhase } from "@larshansen/pixelkit/timed";
import { footOf, tileMap, type TileMap } from "@larshansen/pixelkit/tilemap";
import { zonePush } from "@larshansen/pixelkit/zone";
import { MARKS, type Boss, type Grounds, type LevelDef } from "../levels/types";
import { KIND, createEnemies, enemyBox, shotBox, stepEnemies, type Enemy, type Shot } from "./enemies";
import { SHEEP, createSheep, stepSheep, stomped, type Sheep } from "./sheep";
import type { Troll, TrollEvent } from "./troll";

// The rules of a level, as pure state and one step function: no page, no sound, no drawing. The
// page plays it, and the tests play it with a scripted player, so both run exactly the same rules.
//
// He has three hearts and some lives. An enemy's touch, or a fall into water or a pit, takes a
// heart; with no hearts left a life goes, and with no lives left the level is over (and starts
// again from the beginning). Flags keep the spot when touched; a bench keeps it and fills the
// hearts when he sits on it. Skilling are counted, 100 make a life, and a slice of brown cheese is
// a life. With the ski pole (from Holmenkollen) he can dash. Zones push him (a waterfall down), and
// in Nordmarka the troll waits at the end: the rune shows when it has turned to stone.

/** Hearts he has when a level starts or a life begins; lives he starts the game with. */
export const HEARTS = 3;
export const LIVES = 3;
/** Hearts with help (order 106, ADR 0088): help is the player's choice on the line map, off unless pressed. */
export const HELP_HEARTS = 5;
/** Steps he blinks and cannot be hurt after a hit or a fall: a second and a half. */
export const SAFE_STEPS = 90;
/** The knock a hit gives him, away from what hit him. */
export const KNOCK = { vx: 1.8, vy: 3.2 };
/** How high landing on an enemy throws him: with the jump held, and without. */
export const STOMP = { held: 6, plain: 4.2 };
/** Skilling that make a life. */
export const PURSE_LIFE = 100;
/** Steps between two dashes, so the pole is a move, not a way to fly. */
export const DASH_REST = 24;
/**
 * Presses kept (order 78, ADR 0061, amending 0059: no body's number changes). A dash pressed while it cannot happen (resting after the
 * last, spent in the air, the shield coming up) is kept as long as the body keeps a jump (`jump.bufferSteps`: 6 classic, 8 snappy) and
 * made on the first step it can. A jump pressed during a dash is kept and made on the step the dash ends (from the ground if he dashed
 * along it, in the air if he has a jump there, or kept on into his landing as the body keeps a jump). Pressed in the dash's last
 * `DASH_CANCEL` steps with ground under him, or a jump in the air left, it ends the dash and he jumps at once. Undo: `KEEP = false`.
 */
export const KEEP = true;
export const DASH_CANCEL = 3;

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Whether his feet are on ground (a tile's top, solid or one-way, or a ramp): a dash leaves him level there, with his footing taken away.
 * Given moving ground (`carriers`, the snappy body's `deck`, order 97, #202), a carrier's top under his feet counts too and he is put on
 * it (the kit's `assist.deck`): where it is after this step's move, or (`before`) where it was before it.
 */
function standing(b: Body, map: TileMap, carriers?: readonly Carrier[], before = false): boolean {
  const feet = b.y + PLAYER.h;
  const ramp = map.rampAt(b.x + PLAYER.w / 2);
  if (ramp !== null && Math.abs(ramp - feet) < 0.5) return true;
  const r = Math.round(feet / TILE);
  if (Math.abs(feet - r * TILE) <= 0.01) for (const c of [Math.floor(b.x / TILE), Math.floor((b.x + PLAYER.w - 0.01) / TILE)]) if (map.isSolid(c, r) || map.isOneWay(c, r)) return true;
  return !!carriers && feelOf(b).assist!.deck(b, carriers, before);
}

/** How far into moving ground his feet may end a dash and be put on its top (order 98, #341): a raft bobs a pixel at a time. */
export const SETTLE = 2;

/**
 * At a dash's end, both bodies (order 98, #341): moving ground whose top his feet have gone into by up to `SETTLE` (a raft risen under
 * him while he dashed level) puts him on its top, as a dash over still ground ends level on it; the next step lands him there. Before,
 * from inside it nothing landed him, and he fell through into the water.
 */
function settle(b: Body, carriers: readonly Carrier[]) {
  const feet = b.y + PLAYER.h;
  for (const c of carriers) if (b.x + PLAYER.w > c.x && b.x < c.x + c.w && feet - c.y > 0.01 && feet - c.y <= SETTLE) return void (b.y = c.y - PLAYER.h);
}

/** What the player asks for this step: the keys, plus sitting down (up at a bench), the dash, and the shield (down, held). */
export interface PlayIntent extends Intent {
  sit?: boolean;
  dash?: boolean;
  shield?: boolean;
}

/** The shield he holds (ADR 0024): whether he has it, how many steps it has been coming up, and the way it faces. */
export interface ShieldState {
  has: boolean;
  raise: number;
  facing: 1 | -1;
  /** Steps a jump pressed while it was up is kept (see `shield.ts`). */
  jump?: number;
  /** Order 97 (the snappy body's `tap`): steps down pressed in the air is kept for his landing, and steps a tapped shield is still held. */
  tap?: number;
  least?: number;
}

/**
 * The shield's rules, from their own file (`game/shield.ts`), which the page fetches when he has the
 * shield or goes where it is given: play.ts runs them through `Play.shield`.
 */
export interface ShieldRules {
  /**
   * Before his body moves: down on the ground raises it. The keys he is left with (no walking or jumping while it comes up or is up; with
   * the snappy body a jump, or a dash that could go (`dash`), leaves it, order 92).
   */
  step(s: ShieldState, b: Body, intent: PlayIntent, dash?: boolean, kept?: boolean): PlayIntent;
  /** A thrown thing that reaches its face from in front: stopped. */
  stops(s: ShieldState, b: Body, shot: Shot, box: Box): boolean;
  /** Something that runs into him from `fromX` (its box, when it has one; `from`, when it comes from above or below): held off. */
  holds(s: ShieldState, b: Body, fromX: number, box: { y: number; h: number } | null, from?: "above" | "below"): boolean;
  /** An enemy that ran into it: pushed back a tile, the way `dir` points, and turned away. */
  shove(e: Enemy, map: TileMap, dir: 1 | -1): void;
}

export interface Play {
  def: LevelDef;
  map: TileMap;
  body: Body;
  /** The level's clock in steps since it began: carriers and ledges on a beat run on it. */
  t: number;
  /** The run against the clock: it starts on his first move and stops at the rune. */
  run: { steps: number; state: "idle" | "running" | "done" | "over" };
  feather: boolean;
  /** The ski pole: the dash. */
  pole: boolean;
  start: { x: number; bottom: number };
  flags: Flag[];
  checkpoints: Checkpoints;
  /** The step each flag went up, or null. */
  raisedAt: (number | null)[];
  /** Where a fall or a lost life puts him: the last flag raised or bench sat on. */
  save: { x: number; bottom: number } | null;
  cannons: Launcher[];
  /** In a cannon's barrel: which one, and since when. */
  loaded: { i: number; at: number } | null;
  firedAt: number[];
  drums: Launcher[];
  drummedAt: number[];
  rune: Box | null;
  runeAt: number | null;
  bracteate: Box | null;
  bracteateAt: number | null;
  sheep: Sheep[];
  /** The last firm ground he stood on (not moving ground), where water puts him back before any flag. */
  lastGround: { x: number; bottom: number };
  hearts: number;
  lives: number;
  /** He lost a heart somewhere in this run (the card's waffle mark is for a run without). */
  hurt: boolean;
  /** Until this step he blinks and nothing hurts him. */
  safeUntil: number;
  enemies: Enemy[];
  shots: Shot[];
  benches: { x: number; bottom: number }[];
  /** Sitting on a bench: which, and since when. */
  sitting: { i: number; since: number } | null;
  /** Each skilling on the map: a box, and the step it was taken, or null. */
  skilling: { box: Box; at: number | null }[];
  /** Skilling taken from the map in this run. */
  found: number;
  /** All skilling taken, carried from level to level until a hundred make a life. */
  purse: number;
  /**
   * What has gone into the purse from this level in this visit: skilling by their index on the map,
   * beaten enemies as -1 - their index. Taken again after a restart they still count on the card,
   * but they pay nothing towards a life twice.
   */
  paid: Set<number>;
  /** For the chime that climbs: how many were taken close together, and when the last was. */
  chain: { n: number; at: number };
  cheese: { box: Box; at: number | null } | null;
  /** Dashing: steps left and the way (and a jump pressed in it, kept: order 78); whether the dash is spent until he lands; when the last one ended. */
  dash: { left: number; dir: 1 | -1; jump?: boolean } | null;
  dashSpent: boolean;
  dashEnded: number;
  /** A dash pressed and kept, the steps it is kept yet; a jump kept from a dash, for the step after it (order 78, `KEEP`). */
  dashKept: number;
  jumpKept: boolean;
  /** The troll, in the level that has one. */
  troll: Troll | null;
  /** The last boss, in the level that has one: its rules (from the level's own module) and its state. */
  boss: { rules: Boss; state: unknown } | null;
  /** The level is over in a boss's fight (the boss was awake when the last life went): he may go on from the bench before it. */
  overAtBoss: boolean;
  /** Help is on (order 106, ADR 0088): five hearts, and a Game over anywhere goes on (`goesOnFrom`). The page sets it on a Game over's offer. */
  help: boolean;
  /** The shield, when its rules are here (he has it, or this level gives it). */
  shield: (ShieldState & { rules: ShieldRules }) | null;
  /** Where the level gives the shield (Bygdøy's prow), and when he took it (-1: he had it already). */
  gift: Box | null;
  giftAt: number | null;
  /** The level's own moving ground (decks, pads): its rules and its state. */
  grounds: { rules: Grounds; state: unknown } | null;
  /** On a sledge he cannot stop (the level's own rules say when): a hit does not knock him off it. */
  riding: boolean;
  /** Ducking on the sledge: what hangs at his head's height (a branch, a barrier) passes over him. */
  ducking: boolean;
}

/** How much lower his head is while he ducks on the sledge. */
export const DUCK = 7;

export interface Events {
  step: StepResult;
  /** He moved by himself this step (the clock starts on the first). */
  moved: boolean;
  splash: boolean;
  /** The index of a flag that went up, a cannon that took him in or fired, a bell he landed on. */
  flag: number | null;
  loaded: number | null;
  fired: number | null;
  drum: number | null;
  bell: number | null;
  bleat: boolean;
  bracteate: boolean;
  rune: boolean;
  /** A skilling taken: its place in a run of them taken close together (for the climbing chime). */
  coin: number | null;
  /** An enemy he landed on, which is beaten (and gives a skilling). */
  stomp: number | null;
  /** A heart lost, to a touch or a fall; a life lost; a life won; the level over. */
  hurt: boolean;
  lifeLost: boolean;
  life: boolean;
  over: boolean;
  bench: number | null;
  dash: boolean;
  /** Throwers that threw this step. */
  thrown: number[];
  /** What the troll did this step: woke, raised its club, slammed it down, was hit by the dawn, turned to stone. */
  troll: TrollEvent;
  /** What the last boss did this step, in its own words ("wake", "windup", "hit", "beaten"...), or null. */
  boss: string | null;
  /** He touched a hazard (the third rail): it sparks. */
  zap: boolean;
  /** The shield stopped something this step: a throw, an enemy, a boss. */
  blocked: boolean;
  /** He took the shield where the level gives it. */
  gift: boolean;
  /** He came down on a boss that cannot be hurt just now (reeling from a hit): a bounce, and no harm to it. */
  dud: boolean;
}

/** The tiles marked with a letter, as boxes or feet. */
const marks = (map: TileMap, letter: string) => map.find(letter);

/** The level's map, with its hazards for the snappy body's rules (order 89): none of them moves him into one. */
export function levelMap(def: LevelDef): TileMap & Pick<World, "hazards"> {
  return Object.assign(tileMap({ map: def.map, legend: def.legend, ramps: def.ramps }), { hazards: def.hazards });
}

/** Map letters left to right (then top to bottom): the order the level's lists of cannons and signs follow. */
export const leftToRight = <T extends { c: number; r: number }>(tiles: T[]) => tiles.sort((a, b) => a.c - b.c || a.r - b.r);

/** The cannons on the map, left to right, with the level's velocities. */
export function cannonsOf(def: LevelDef, map: TileMap = levelMap(def)): Launcher[] {
  return leftToRight(map.find((ch) => ch === MARKS.cannonRight || ch === MARKS.cannonLeft)).map((t, i) => {
    const dir = t.ch === MARKS.cannonRight ? 1 : -1;
    const c = def.cannons[i] ?? { vx: 4, vy: 6 };
    return cannon(t.c * TILE - 4, (t.r + 1) * TILE, dir, c.vx, c.vy);
  });
}

/** The bass drums on the map: each stands on the floor of its tile and throws him straight up. */
export function drumsOf(def: LevelDef, map: TileMap = levelMap(def)): Launcher[] {
  return leftToRight(marks(map, MARKS.drum)).map((t) => drum(t.c * TILE, (t.r + 1) * TILE, def.drum ?? 7));
}

/** The flags, in the order he meets them: left to right. */
export function flagsOf(map: TileMap): Flag[] {
  return leftToRight(marks(map, MARKS.flag)).map(footOf);
}

export function benchesOf(map: TileMap): { x: number; bottom: number }[] {
  return leftToRight(marks(map, MARKS.bench)).map(footOf);
}

/** The gold bracteate: a 12 x 12 disc in the middle of its tile. */
export function bracteateOf(map: TileMap): Box | null {
  const t = marks(map, MARKS.bracteate)[0];
  return t ? { x: t.c * TILE + 2, y: t.r * TILE + 2, w: 12, h: 12 } : null;
}

export function runeOf(map: TileMap): Box | null {
  const t = marks(map, MARKS.rune)[0];
  return t ? { x: t.c * TILE, y: t.r * TILE, w: TILE, h: TILE } : null;
}

/** A skilling: an 8 x 8 box round the coin in the middle of its tile, a little larger than it looks. */
export function skillingOf(map: TileMap): Box[] {
  return marks(map, MARKS.skilling).map((t) => ({ x: t.c * TILE + 4, y: t.r * TILE + 4, w: 8, h: 8 }));
}

/** Where the level gives the shield: a disc the size of a tile, leaning where the map says. */
export function giftOf(map: TileMap): Box | null {
  const t = marks(map, MARKS.shield)[0];
  return t ? { x: t.c * TILE + 2, y: t.r * TILE + 2, w: 12, h: 14 } : null;
}

export function cheeseOf(map: TileMap): Box | null {
  const t = marks(map, MARKS.cheese)[0];
  return t ? { x: t.c * TILE + 2, y: t.r * TILE + 4, w: 12, h: 10 } : null;
}

export interface PlayOptions {
  feather?: boolean;
  pole?: boolean;
  start?: { x: number; bottom: number };
  /** Lives and skilling carried from the level before. */
  lives?: number;
  purse?: number;
  /** The brown cheese was taken earlier in this visit: it is not there again. */
  cheeseTaken?: boolean;
  /** What this level has paid into the purse earlier in this visit (see `Play.paid`). */
  paid?: readonly number[];
  /** The shield's rules, when they are here, and whether he has it already. */
  shield?: ShieldRules;
  hasShield?: boolean;
  /** The body he plays (order 71, ADR 0059): the classic one unless given. The page gives the one chosen, snappy by default. */
  feel?: Feel;
  /** Help (order 106, ADR 0088): five hearts, and a Game over away from a boss goes on from the last flag or bench. Off unless given. */
  help?: boolean;
}

const bodies = new Map<Feel, Feel>();
/**
 * His body as this game plays it, both of them (order 148, ADR 0129): a jump keeps the speed of what it left. The kit's own bodies, the
 * front page's and the maze's, have no such rule. The one place it is given: the page, the tests and the tools all make him here.
 */
export const his = (feel: Feel = CLASSIC): Feel => {
  if (!feel.keep && !bodies.has(feel)) bodies.set(feel, { ...feel, keep });
  return bodies.get(feel) ?? feel;
};

export function newPlay(def: LevelDef, opts: PlayOptions = {}): Play {
  const grounds = def.grounds ? { rules: def.grounds, state: def.grounds.create() } : null;
  const map = grounds?.rules.map?.(grounds.state, levelMap(def)) ?? levelMap(def);
  const start = opts.start ?? map.spawn();
  const flags = flagsOf(map);
  const cannons = cannonsOf(def, map);
  const drums = drumsOf(def, map);
  const cheese = cheeseOf(map);
  return {
    def,
    map,
    body: createBody(start.x, start.bottom, his(opts.feel)),
    t: 0,
    run: { steps: 0, state: "idle" },
    feather: !!opts.feather,
    pole: !!opts.pole,
    start,
    flags,
    checkpoints: { reached: null },
    raisedAt: flags.map(() => null),
    save: null,
    cannons,
    loaded: null,
    firedAt: cannons.map(() => -999),
    drums,
    drummedAt: drums.map(() => -999),
    rune: runeOf(map),
    runeAt: null,
    bracteate: bracteateOf(map),
    bracteateAt: null,
    sheep: createSheep(marks(map, MARKS.sheep).map(footOf), def.sheepRange),
    lastGround: { ...start },
    hearts: opts.help ? HELP_HEARTS : HEARTS,
    lives: Math.max(1, opts.lives ?? LIVES),
    hurt: false,
    safeUntil: 0,
    enemies: createEnemies(def.enemies ?? [], map),
    shots: [],
    benches: benchesOf(map),
    sitting: null,
    skilling: skillingOf(map).map((box) => ({ box, at: null })),
    found: 0,
    purse: Math.max(0, opts.purse ?? 0),
    paid: new Set(opts.paid ?? []),
    chain: { n: 0, at: -999 },
    cheese: cheese ? { box: cheese, at: opts.cheeseTaken ? -1 : null } : null,
    dash: null,
    dashSpent: false,
    dashEnded: -999,
    dashKept: 0,
    jumpKept: false,
    troll: def.troll && def.trollRules ? def.trollRules.create(def.troll) : null,
    boss: def.boss ? { rules: def.boss, state: def.boss.create() } : null,
    overAtBoss: false,
    help: !!opts.help,
    shield: opts.shield ? { rules: opts.shield, has: !!opts.hasShield, raise: 0, facing: 1 } : null,
    gift: giftOf(map),
    giftAt: opts.hasShield ? -1 : null,
    grounds,
    riding: false,
    ducking: false
  };
}

export const overlaps = (b: Body, r: Box) => b.x < r.x + r.w && b.x + PLAYER.w > r.x && b.y < r.y + r.h && b.y + PLAYER.h > r.y;

/**
 * The level's own rides put where this run has them (order 148: Rådhuset's wait for him, `levels/waits.ts`). As a step begins, and before
 * anybody asks of this run where they are when another run of the level has been stepped since: a route's keys, a look ahead.
 */
export const restore = (p: Play) => p.grounds?.rules.put?.(p.grounds.state);

/** Moving ground this step: the carriers near him and the ledges on a beat that are there. */
export function extraGround(p: Play, t = p.t): Carrier[] {
  const out = [...carriersNear(p.def.carriers, t, p.body), ...timedCarriers(p.def.timed, t), ...(p.def.rules?.ground?.(p) ?? [])];
  if (p.grounds) out.push(...p.grounds.rules.carriers(p.grounds.state, t, p.body));
  // The troll turned to stone is a boulder he can stand on.
  if (p.troll?.phase === "stone" && p.def.trollRules) {
    const box = p.def.trollRules.box(p.troll);
    out.push({ x: box.x, y: box.y, w: box.w, dx: 0, dy: 0 });
  }
  return out;
}

/** The ledge on a beat he stands on, if any. */
function bellUnder(p: Play): number | null {
  const b = p.body;
  if (!b.onGround) return null;
  const feet = b.y + PLAYER.h;
  const i = p.def.timed.findIndex((l) => Math.abs(l.y - feet) < 0.01 && b.x + PLAYER.w > l.x && b.x < l.x + l.w && timedPhase(p.t, l) !== "off");
  return i < 0 ? null : i;
}

/** The bench he stands at, if any: on its ground, within a few pixels of it. */
export function benchAt(p: Play): number | null {
  const b = p.body;
  if (!b.onGround) return null;
  const cx = b.x + PLAYER.w / 2;
  const i = p.benches.findIndex((s) => Math.abs(cx - s.x) < 12 && Math.abs(b.y + PLAYER.h - s.bottom) < 0.5);
  return i < 0 ? null : i;
}

/** Puts him down standing at (x, bottom), still, after a fall. */
function putBack(p: Play, at: { x: number; bottom: number }) {
  placeBody(p.body, at.x, at.bottom);
  p.body.launched = false;
  p.dash = null;
  p.sitting = null;
}

/** No hearts left: a life goes, and he starts again at the last flag or bench with full hearts; with no lives left, the level is over. */
function loseLife(p: Play, ev: Events) {
  p.lives--;
  ev.lifeLost = true;
  if (p.lives <= 0) {
    p.lives = 0;
    p.run.state = "over";
    p.overAtBoss = bossAwake(p);
    ev.over = true;
    return;
  }
  p.hearts = fullHearts(p);
  // In a boss's fight a lost life never puts him further back than losing all three would: the bench before it.
  const bench = bossAwake(p) && bossBench(p);
  if (bench && (!p.save || p.save.x < bench.x)) p.save = { ...bench };
  putBack(p, p.save ?? p.start);
  p.safeUntil = p.t + SAFE_STEPS;
  if (p.troll) p.def.trollRules?.reset(p.troll, p.t);
  if (p.boss) p.boss.rules.reset(p.boss.state, p.t);
}

/** A touch from something that hurts, from `fromX`: a heart, a knock away from it, and a moment of safety. */
function hit(p: Play, ev: Events, fromX: number) {
  if (p.t < p.safeUntil || p.run.state === "done" || p.run.state === "over") return;
  p.hearts--;
  p.hurt = true;
  ev.hurt = true;
  p.safeUntil = p.t + SAFE_STEPS;
  p.dash = null;
  p.sitting = null;
  if (p.hearts <= 0) return loseLife(p, ev);
  // On the sledge he keeps riding, blinking.
  if (!p.riding) launch(p.body, (p.body.x + PLAYER.w / 2 < fromX ? -1 : 1) * KNOCK.vx, -KNOCK.vy);
}

/** A skilling for the purse: every hundred is a life. `what` is the coin or the beaten enemy (see `Play.paid`): each pays once a visit. */
function addToPurse(p: Play, ev: Events, what: number) {
  if (p.paid.has(what)) return;
  p.paid.add(what);
  p.purse++;
  if (p.purse >= PURSE_LIFE) {
    p.purse -= PURSE_LIFE;
    p.lives++;
    ev.life = true;
  }
}

/** The enemies: they move, they throw, and he either lands on them or is hurt by them. */
function meetEnemies(p: Play, ev: Events, intent: PlayIntent, prevBottom: number) {
  const b = p.body;
  const own = p.def.rules?.enemy;
  ev.thrown = stepEnemies(p.enemies, p.shots, p.map, p.t, b, own && ((e) => own(e, p)));
  if (p.run.state === "done") return;
  for (let i = 0; i < p.enemies.length; i++) {
    const e = p.enemies[i];
    const box = enemyBox(e, p.t);
    if (!box || !overlaps(b, box)) continue;
    // Coming down on it from above: his feet were over its top (as it was, or as it is now) a step ago.
    const top = Math.min(box.y, e.prevY - e.h);
    const fromAbove = b.vy > 0 && prevBottom <= Math.max(box.y, e.prevY - e.h) + 2 && b.y + PLAYER.h - 1 <= top + Math.max(4, b.vy + 2);
    if (fromAbove && KIND[e.def.kind].stomp) {
      e.alive = false;
      e.beatenAt = p.t;
      ev.stomp = i;
      // Beaten in the step it threw: the throw never leaves its hand.
      for (let k = p.shots.length - 1; k >= 0; k--) if (p.shots[k].by === i && p.shots[k].born === p.t) p.shots.splice(k, 1);
      ev.thrown = ev.thrown.filter((x) => x !== i);
      bounce(b, intent.jumpHeld ? STOMP.held : STOMP.plain);
      b.y = box.y - PLAYER.h;
      p.dashSpent = false;
      addToPurse(p, ev, -1 - i);
      break;
    }
    // Only afraid of him (order 149: a pigeon flying up): nothing happens.
    if (e.shy) continue;
    // Run into the shield from in front: pushed back a tile, and no harm done (a jumper comes from below).
    const sh = p.shield;
    if (!fromAbove && sh && e.def.kind !== "jumper" && sh.rules.holds(sh, b, e.x, box)) {
      sh.rules.shove(e, p.map, sh.facing);
      ev.blocked = true;
      continue;
    }
    // Landing on a spiky thing hurts, and throws him up off it so he is not left standing on it. (Order 99: if it reaches his hurt area.)
    if (!p.def.rules?.whole?.(e) && !hurtOver(b, box)) continue;
    hit(p, ev, e.x);
    if (fromAbove && !ev.lifeLost) launch(b, (b.x + PLAYER.w / 2 < e.x ? -1 : 1) * KNOCK.vx, -KNOCK.vy - 1);
    break;
  }
  for (let k = p.shots.length - 1; k >= 0; k--) {
    const s = p.shots[k];
    if (s.spent !== undefined) continue;
    const box = shotBox(s);
    // Stopped by the shield's face: it falls, harmless.
    if (p.shield?.rules.stops(p.shield, b, s, box)) {
      s.spent = p.t;
      s.vx = -s.vx * 0.25;
      s.vy = Math.min(s.vy, 0);
      ev.blocked = true;
      continue;
    }
    if (hurtOver(b, box)) {
      p.shots.splice(k, 1);
      hit(p, ev, s.x - s.vx * 4);
    }
  }
}

/** Something that hurts him from `fromX`, unless the shield holds it off (then `shoved` pushes it back). */
function hurtUnlessHeld(p: Play, ev: Events, hurt: { fromX: number; from?: "above" | "below" }, box: { y: number; h: number } | null, shoved?: (dir: 1 | -1) => void) {
  const sh = p.shield;
  if (sh && sh.rules.holds(sh, p.body, hurt.fromX, box, hurt.from)) {
    shoved?.(sh.facing);
    ev.blocked = true;
  } else hit(p, ev, hurt.fromX);
}

/** The troll: it moves, it hurts, and the dawn hits it. Once it is stone the rune shows on top of it. */
function meetTroll(p: Play, ev: Events) {
  const t = p.troll;
  const rules = p.def.trollRules;
  if (!t || !rules || p.run.state === "done") return;
  ev.troll = rules.step(t, p.t, p.body);
  if (ev.troll === "stone" && p.rune) p.rune = { ...p.rune, x: t.x - p.rune.w / 2, y: rules.box(t).y - p.rune.h - 4 };
  const hurt = rules.hurts(t, p.t, p.body);
  if (hurt) hurtUnlessHeld(p, ev, hurt, rules.box(t), (dir) => rules.shoved?.(t, p.t, dir));
}

/** The last boss: it moves, it hurts, and coming down on it from above is a hit (or, while it is reeling, a bounce off it). */
function meetBoss(p: Play, ev: Events, intent: PlayIntent, prevBottom: number) {
  const bs = p.boss;
  if (!bs || p.run.state === "done") return;
  const b = p.body;
  ev.boss = bs.rules.step(bs.state, p.t, b);
  // The encore ends when he has gone (order 29): no rune, the clock stops.
  if (bs.rules.ends?.(bs.state)) p.run.state = "done";
  const landed = bs.rules.stomped(bs.state, p.t, b, prevBottom);
  if (landed) {
    b.y = landed.top - PLAYER.h;
    bounce(b, landed.speed ?? (intent.jumpHeld ? STOMP.held : STOMP.plain));
    p.dash = null;
    p.dashSpent = false;
    if (landed.hit) ev.boss = "hit";
    else if (landed.event) ev.boss = landed.event;
    else ev.dud = true;
    return;
  }
  const hurt = bs.rules.hurts(bs.state, p.t, b);
  if (hurt) hurtUnlessHeld(p, ev, hurt, null, (dir) => bs.rules.shoved?.(bs.state, p.t, dir));
  // Standing still, it is a wall: he cannot walk through it to what lies behind.
  const wall = bs.rules.blocks?.(bs.state);
  if (wall && b.x + PLAYER.w > wall.x && b.x < wall.x + wall.w && b.y + PLAYER.h > wall.y + 2 && b.y < wall.y + wall.h) {
    b.x = b.x + PLAYER.w / 2 < wall.x + wall.w / 2 ? wall.x - PLAYER.w : wall.x + wall.w;
    b.vx = 0;
  }
}

/** True while a boss is in its fight: awake, and not yet stone or beaten. */
export const bossAwake = (p: Play) => (!!p.troll && p.troll.phase !== "asleep" && p.troll.phase !== "stone") || (!!p.boss && !p.boss.rules.beaten(p.boss.state) && p.boss.rules.awake(p.boss.state));

/** The bench right before the boss, where a Game over in its fight lets him go on from: the last bench in the level. */
export const bossBench = (p: Play) => p.benches.at(-1) ?? null;

/** His hearts when full: three, or five with help (order 106, ADR 0088). */
export const fullHearts = (p: Play) => (p.help ? HELP_HEARTS : HEARTS);

/**
 * Where a Game over lets him go on from, or null where it starts the level again: in a boss's fight the bench before it (ADR 0017);
 * elsewhere with help on, the last flag or bench he reached, or the level's start (order 106, ADR 0088).
 */
export const goesOnFrom = (p: Play) => (p.run.state !== "over" ? null : p.overAtBoss ? bossBench(p) : p.help ? (p.save ?? p.start) : null);

/**
 * After a Game over in a boss's fight: on again from the bench before it, with three lives and full
 * hearts, and the boss asleep again with none of its hits, as if he had just come. The clock, the
 * flags, the skilling and what else he has found stay as they were. With help on (order 106, ADR 0088) the same after a Game over
 * anywhere else, from the last flag or bench (`goesOnFrom`), the boss left as it is.
 */
export function againAtBoss(p: Play) {
  const at = goesOnFrom(p);
  if (!at) return;
  const boss = p.overAtBoss;
  p.lives = LIVES;
  p.hearts = fullHearts(p);
  p.run.state = "running";
  p.overAtBoss = false;
  p.save = { ...at };
  putBack(p, at);
  p.lastGround = { ...at };
  p.shots = [];
  p.safeUntil = p.t + SAFE_STEPS;
  if (!boss) return;
  if (p.def.troll && p.def.trollRules) p.troll = p.def.trollRules.create(p.def.troll);
  if (p.boss) p.boss.state = p.boss.rules.create();
}

/** True when nothing stands between him and the rune any more: no troll, or it is stone; no boss, or it is beaten. */
export const runeFree = (p: Play) => (!p.troll || p.troll.phase === "stone") && (!p.boss || p.boss.rules.beaten(p.boss.state));

/** One step of the level. Pure apart from `p`, which it moves on. */
export function stepPlay(p: Play, intent: PlayIntent): Events {
  const ev: Events = {
    step: { jumped: false, landed: 0 },
    moved: false,
    splash: false,
    flag: null,
    loaded: null,
    fired: null,
    drum: null,
    bell: null,
    bleat: false,
    bracteate: false,
    rune: false,
    coin: null,
    stomp: null,
    hurt: false,
    lifeLost: false,
    life: false,
    over: false,
    bench: null,
    dash: false,
    thrown: [],
    troll: null,
    boss: null,
    zap: false,
    blocked: false,
    gift: false,
    dud: false
  };
  if (p.run.state === "over") return ev;
  restore(p);
  p.t++;
  if (p.run.state === "running") p.run.steps++;
  const b = p.body;

  // In a cannon: he waits in the barrel, unseen, then it fires.
  if (p.loaded) {
    const l = p.cannons[p.loaded.i];
    b.vx = 0;
    b.vy = 0;
    if (p.t - p.loaded.at >= LOAD_STEPS) {
      fire(l, b);
      p.firedAt[p.loaded.i] = p.t;
      ev.fired = p.loaded.i;
      p.loaded = null;
    }
    return ev;
  }
  if (p.run.state === "done") intent = { left: false, right: false, jumpHeld: false, jumpPressed: false };

  // On a bench he sits until he walks or jumps off it.
  if (p.sitting) {
    if (intent.left || intent.right || intent.jumpPressed) p.sitting = null;
    else intent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
  } else if (intent.sit) {
    const i = benchAt(p);
    if (i !== null) {
      p.sitting = { i, since: p.t };
      p.hearts = fullHearts(p);
      p.save = { ...p.benches[i] };
      b.vx = 0;
      ev.bench = i;
      intent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
    }
  }

  // The level's own rules first (on the sledge down is a duck, not the shield); then the shield: down
  // on the ground raises it, and while it comes up and is up he stands.
  if (p.def.rules?.intent) intent = p.def.rules.intent(p, intent);
  // A jump kept from the dash that has just ended (order 78): pressed now, as far as the shield and the body are concerned.
  if (p.jumpKept) {
    p.jumpKept = false;
    if (!p.dash) intent = { ...intent, jumpPressed: true };
  }
  // A dash pressed is kept whatever the shield makes of this step (order 78); the shield, up or coming up, still holds it off. One only
  // tapped in the air (order 97) does not: it goes for a dash kept into this step (`kept`, the dash able to go), as for one pressed.
  const dashPressed = !!intent.dash;
  const may = !!p.pole && !p.dash && !p.dashSpent && p.t - p.dashEnded >= DASH_REST;
  if (p.shield && !p.sitting) intent = p.shield.rules.step(p.shield, b, intent, dashPressed && may, p.dashKept > 1 && may);

  // The ski pole: a dash, level, the way he faces or steers, once each time he is off the ground.
  const { dash: DASH, move: MOVE, jump: JUMP } = feelOf(b);
  if (KEEP) p.dashKept = dashPressed ? JUMP.bufferSteps : Math.max(0, p.dashKept - 1);
  const wanted = intent.dash || (KEEP && p.dashKept > 0 && !(p.shield && p.shield.raise > 0));
  if (p.pole && wanted && !p.dash && !p.dashSpent && !p.sitting && p.t - p.dashEnded >= DASH_REST) {
    p.dash = { left: DASH.steps, dir: intent.left ? -1 : intent.right ? 1 : b.facing };
    p.dashSpent = true;
    p.dashKept = 0;
    b.facing = p.dash.dir;
    ev.dash = true;
    ev.moved = true;
  }

  const prevBottom = b.y + PLAYER.h;
  // A jump pressed during a dash (order 78): in its last steps, from the ground or with a jump in the air left, the dash ends and he
  // jumps now; otherwise it is kept for the step the dash ends.
  // Moving ground counts as still ground does (order 97, the snappy body's `deck`).
  const deck = feelOf(b).deck;
  if (KEEP && p.dash && intent.jumpPressed) {
    const ground = standing(b, p.map, deck ? extraGround(p) : undefined, true);
    if (p.dash.left <= DASH_CANCEL && (ground || (p.feather && b.airJumps > 0))) {
      if (ground) (b.onGround = true), (p.dashSpent = false);
      b.vx = p.dash.dir * MOVE.run;
      p.dash = null;
      p.dashEnded = p.t;
    } else p.dash.jump = true;
  }
  if (p.dash) {
    const going = dashStep(b, p.dash.dir, DASH.speed, p.map);
    if (--p.dash.left <= 0 || !going) {
      b.vx = p.dash.dir * MOVE.run;
      // The jump kept: on the ground he dashed along, he stands there for it (the dash took his footing away).
      if (p.dash.jump) {
        p.jumpKept = true;
        if (standing(b, p.map, deck ? extraGround(p) : undefined)) (b.onGround = true), (p.dashSpent = false);
      }
      if (!b.onGround) settle(b, extraGround(p));
      p.dash = null;
      p.dashEnded = p.t;
    }
  } else {
    ev.step = stepBody(b, intent, p.map, { doubleJump: p.feather }, { carriers: extraGround(p), surfaceAt: p.def.surfaceAt ? (x, y) => p.def.surfaceAt!(x, y, p.t) : undefined, push: zonePush(p.def.zones, b, p.t) });
    if (b.onGround) p.dashSpent = false;
  }
  if (p.grounds) p.grounds.rules.after?.(p.grounds.state, p.t, b);
  ev.moved = ev.moved || intent.left || intent.right || ev.step.jumped;
  if (ev.moved && p.run.state === "idle") p.run.state = "running";

  // Sheep: coming down on one from above is a trampoline.
  for (const s of p.sheep) stepSheep(s);
  for (const s of p.sheep)
    if (stomped(b, prevBottom, s)) {
      bounce(b, 7);
      b.y = s.bottom - SHEEP.h - PLAYER.h;
      s.squash = SHEEP.squashSteps;
      ev.bleat = true;
      break;
    }

  // A cannon takes him in; a drum throws him up.
  p.cannons.forEach((l, i) => {
    if (!p.loaded && launcherHit(l, b) && !b.launched) {
      p.loaded = { i, at: p.t };
      ev.loaded = i;
      b.x = l.x + l.w / 2 - PLAYER.w / 2;
      b.y = l.y + l.h - PLAYER.h;
      p.dash = null;
    }
  });
  p.drums.forEach((l, i) => {
    if (!launcherHit(l, b)) return;
    // Landing on its skin, he leaves from the top of it; walking into it, from where he is.
    if (prevBottom <= l.y + 2) b.y = l.y - PLAYER.h;
    fire(l, b);
    p.drummedAt[i] = p.t;
    p.dash = null;
    p.dashSpent = false;
    ev.drum = i;
  });

  meetEnemies(p, ev, intent, prevBottom);
  if (ev.over) return ev;
  meetTroll(p, ev);
  if (ev.over) return ev;
  meetBoss(p, ev, intent, prevBottom);
  if (ev.over) return ev;
  p.def.rules?.after?.(p);
  // The third rail, a spark: a heart, as an enemy's touch is. It throws him up clear of it, a tile
  // over its top, and back the way he came, so a rail at the bottom of a trench throws him out of it.
  const zapped = hazardTouched(p.def.hazards, p.ducking ? { x: b.x, y: b.y + DUCK } : b, p.t, HURT.side, HURT.top);
  if (zapped && p.t >= p.safeUntil && p.run.state !== "done") {
    ev.zap = true;
    if (!p.riding) b.y = Math.min(b.y, zapped.y - TILE - PLAYER.h);
    hit(p, ev, b.x + PLAYER.w / 2 + b.facing);
    if (ev.over) return ev;
  }

  const before = p.checkpoints.reached;
  p.checkpoints = touchFlags(p.checkpoints, p.flags, b);
  if (p.checkpoints.reached !== before && p.checkpoints.reached !== null) {
    ev.flag = p.checkpoints.reached;
    p.raisedAt[ev.flag] = p.t;
    p.save = { ...p.flags[ev.flag] };
  }

  if (ev.step.landed > 0) ev.bell = bellUnder(p);

  // Skilling, the brown cheese, the bracteate and the rune.
  p.skilling.forEach((s, i) => {
    if (s.at !== null || !overlaps(b, s.box)) return;
    s.at = p.t;
    p.found++;
    p.chain = { n: p.t - p.chain.at < 40 ? p.chain.n + 1 : 0, at: p.t };
    ev.coin = p.chain.n;
    addToPurse(p, ev, i);
  });
  if (p.cheese && p.cheese.at === null && overlaps(b, p.cheese.box)) {
    p.cheese.at = p.t;
    p.lives++;
    ev.life = true;
  }
  // The shield, where the level gives it: from now on he has it.
  if (p.gift && p.giftAt === null && overlaps(b, p.gift)) {
    p.giftAt = p.t;
    if (p.shield) p.shield.has = true;
    ev.gift = true;
  }
  if (p.bracteate && p.bracteateAt === null && overlaps(b, p.bracteate)) {
    p.bracteateAt = p.t;
    ev.bracteate = true;
  }
  if (p.rune && p.runeAt === null && runeFree(p) && overlaps(b, p.rune)) {
    p.runeAt = p.t;
    p.run.state = "done";
    ev.rune = true;
  }

  // Water, a pit, or off the bottom of the map: a heart, and back to the last flag or bench (the last firm ground before any).
  if (fellOut(b, p.map)) {
    ev.splash = true;
    if (p.run.state === "done") {
      putBack(p, p.lastGround);
      return ev;
    }
    const back = p.save ?? (p.checkpoints.reached === null ? p.lastGround : respawnAt(p.checkpoints, p.flags, p.start));
    // Knocked in while he still blinks from a hit: the hit was the heart; the fall only puts him back.
    if (p.t < p.safeUntil) putBack(p, back);
    else {
      p.hearts--;
      p.hurt = true;
      ev.hurt = true;
      if (p.hearts <= 0) loseLife(p, ev);
      else {
        putBack(p, back);
        p.safeUntil = p.t + SAFE_STEPS;
      }
    }
  } else if (b.onGround && firmUnder(p.map, b)) p.lastGround = { x: b.x + PLAYER.w / 2, bottom: b.y + PLAYER.h };
  return ev;
}

/** True when he stands on firm ground (a tile, a ledge or a slope, not moving ground) under all of him, not hanging over an edge. */
function firmUnder(map: TileMap, b: Body): boolean {
  if (!map.supports(b)) return false;
  const feet = b.y + PLAYER.h;
  return [b.x + 1, b.x + PLAYER.w - 1].every((x) => {
    const ramp = map.rampAt(x);
    if (ramp !== null && Math.abs(ramp - feet) < 1.5) return true;
    const r = Math.round(feet / TILE);
    const c = Math.floor(x / TILE);
    return map.isSolid(c, r) || map.isOneWay(c, r);
  });
}

export const elapsedMs = (p: Play) => p.run.steps * STEP_MS;

/** True while he blinks after a hit: drawn every other few steps. */
export const blinking = (p: Play) => p.t < p.safeUntil && p.run.state === "running";

/** 0:00.0, as in a header clock. */
export function formatTime(ms: number): string {
  const tenths = Math.floor(ms / 100);
  const m = Math.floor(tenths / 600);
  const s = Math.floor((tenths % 600) / 10);
  return `${m}:${String(s).padStart(2, "0")}.${tenths % 10}`;
}

/** Where a cannon will throw him: his centre every few steps for a second, over the level's tiles. */
export function cannonArc(p: Play, i: number, steps = 60, every = 3): { x: number; y: number }[] {
  const b = createBody(0, 0, p.body.feel);
  fire(p.cannons[i], b);
  const out: { x: number; y: number }[] = [];
  for (let s = 1; s <= steps; s++) {
    stepBody(b, { left: false, right: false, jumpHeld: false, jumpPressed: false }, p.map);
    if (s % every === 0) out.push({ x: b.x + PLAYER.w / 2, y: b.y + PLAYER.h / 2 });
    if (b.onGround) break;
  }
  return out;
}

/** Where a carrier def is in the list, for drawing it. */
export const carrierIndex = (p: Play, d: CarrierDef) => p.def.carriers.indexOf(d);
