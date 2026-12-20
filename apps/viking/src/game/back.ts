// Where he was (order 111, ADR 0093): a run kept as he plays, so a killed tab or a closed page brings him back to the last flag or
// bench he reached, with what he had there, and never to anything better than playing on would have given him. Pure functions: what
// is kept (`keepRun`), whether a kept run may come back (`readRun`) and putting it back on a new play of its level (`resumeRun`). The
// page keeps it in localStorage["viking.run"], beside the progress, and asks these (`alive/back.ts`, feel's file's).
//
// What it holds and what it costs:
// - at a flag or a bench: the place (as a lost life would put him: in a boss's fight never before the bench before it), the hearts as
//   they are (a reload fills none), the lives, the clock to the step (the time away is not counted: the clock is steps, not hours), the
//   skilling and enemies he took and beat, the bracteate, the cheese, the shield, help, and a boss as a lost life would leave it;
// - before the first flag: what starting the level again keeps (the lives, the purse and what paid into it, the cheese), and nothing
//   of the run: he is at the start with the clock at nought, as the pause card's Start again puts him;
// - in the air: what landing would have given, with nothing pressed from there (`fallsOut`): a fall into water or a pit costs its heart.
import { fellOut } from "@larshansen/pixelkit/checkpoint";
import { hazardTouched } from "@larshansen/pixelkit/hazard";
import { placeBody, stepBody, type Body } from "@larshansen/pixelkit/physics";
import { zonePush } from "@larshansen/pixelkit/zone";
import type { LevelDef } from "../levels/types";
import { HURT } from "./hurt";
import { HEARTS, bossAwake, bossBench, extraGround, fullHearts, type Play } from "./play";

/**
 * `play.ts`'s lives at a start, five hearts with help and the steps he blinks after a lost life, written out here so the first script
 * need not hand them to feel's file (each name a lazy file takes from it costs it bytes, order 108); `back.test.ts` holds them alike.
 */
export const OWN = { lives: 3, helpHearts: 5, safe: 90 };

export const BACK_KEY = "viking.run";
/** The kept run's own version mark: a run of another shape is not read. */
export const BACK_VERSION = 1;
/** How long a run is kept: an interrupted visit (a call, a meal, a ride), not the next one (ADR 0012: a returning visitor has three lives). */
export const BACK_MS = 60 * 60 * 1000;

type Prim = number | string | boolean | null;

/** A kept run, as stored. Small: a few hundred bytes. */
export interface Kept {
  v: number;
  /** The level, and its shape when kept: a level changed since (its map, its enemies) does not take it back. */
  id: string;
  shape: string;
  /** When it was kept (Date.now()), for the hour. */
  at: number;
  /** The body and help it was played with: a best time is kept under them (`timeKey`). */
  feel: string;
  help: boolean;
  /** Where it comes back: the flag or bench (x, bottom), or null for the level's start. */
  save: [number, number] | null;
  lives: number;
  purse: number;
  /** What has paid into the purse from this level in this visit (`Play.paid`): skilling by index, beaten enemies as -1 - index. */
  paid: number[];
  cheese: boolean;
  /** The rest only with a flag or a bench: the run's clock in steps, his hearts, whether he was hurt, and what he took and beat. */
  steps?: number;
  hearts?: number;
  hurt?: boolean;
  /** Raised flags, skilling taken, enemies beaten: one letter a thing, "1" or "0". */
  flags?: string;
  coins?: string;
  beaten?: string;
  gold?: boolean;
  gift?: boolean;
  /** The troll's and a boss's own state, its plain values (its def is the level's). */
  troll?: Record<string, Prim>;
  boss?: Record<string, Prim>;
}

/** A level's shape: a hash of its map and its enemies, so a run kept on a level since changed is dropped, not misplaced. */
export function shapeOf(def: LevelDef): string {
  let s = def.map.join("\n");
  try {
    s += JSON.stringify(def.enemies ?? []);
  } catch {
    /* an enemy that cannot be written: the map alone */
  }
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x1000193);
  return (h >>> 0).toString(36);
}

const marks = (xs: boolean[]) => xs.map((x) => (x ? "1" : "0")).join("");
const plain = (o: object | null | undefined) => (o ? Object.fromEntries(Object.entries(o).filter(([, v]) => v === null || ["number", "string", "boolean"].includes(typeof v))) : undefined);
const NOTHING = { left: false, right: false, jumpHeld: false, jumpPressed: false };

/**
 * Where a fall from here ends with nothing pressed (the page stopped as he was in the air): true when it ends in water, a pit or on
 * something that hurts, as landing would: the step it would, or null. Steps a copy of his body alone, with the level's ground as it
 * would be then; the play is not moved.
 */
export function fallsOut(p: Play, most = 300): number | null {
  if (p.body.onGround || p.loaded || p.sitting) return null;
  const b: Body = { ...p.body };
  const q = { ...p, body: b };
  for (let i = 1; i <= most; i++) {
    const t = p.t + i;
    stepBody(b, NOTHING, p.map, { doubleJump: false }, { carriers: extraGround(q, t), surfaceAt: p.def.surfaceAt ? (x, y) => p.def.surfaceAt!(x, y, t) : undefined, push: zonePush(p.def.zones, b, t) });
    if (fellOut(b, p.map) || (t >= p.safeUntil && hazardTouched(p.def.hazards, b, t, HURT.side, HURT.top))) return t;
    if (b.onGround) return null;
  }
  return null;
}

/**
 * What to keep of a play now, or null when nothing is (the map, a run not begun, over or done, or a fall that would end the game).
 * `now` is Date.now().
 */
export function keepRun(p: Play, now: number): Kept | null {
  if (p.def.id === "kart" || p.run.state === "over" || p.run.state === "done" || (p.run.state === "idle" && p.run.steps === 0 && p.lives >= OWN.lives)) return null;
  let hearts = p.hearts;
  let lives = p.lives;
  // Knocked in while he still blinks, the fall only puts him back, as in `stepPlay`.
  const fell = fallsOut(p);
  if (fell !== null && fell >= p.safeUntil && --hearts <= 0) {
    hearts = fullHearts(p);
    if (--lives <= 0) return null;
  }
  // In a boss's fight a lost life never puts him further back than the bench before it (`loseLife`): nor does a reload.
  const bench = bossAwake(p) && bossBench(p);
  const at = bench && (!p.save || p.save.x < bench.x) ? bench : p.save;
  const k: Kept = {
    v: BACK_VERSION,
    id: p.def.id,
    shape: shapeOf(p.def),
    at: now,
    feel: p.body.feel?.name ?? "classic",
    help: p.help,
    save: at ? [at.x, at.bottom] : null,
    lives,
    purse: p.purse,
    paid: [...p.paid],
    cheese: !!p.cheese && p.cheese.at !== null
  };
  if (!at) return k;
  return {
    ...k,
    steps: p.run.steps,
    hearts,
    hurt: p.hurt || hearts < p.hearts,
    flags: marks(p.raisedAt.map((r) => r !== null)),
    coins: marks(p.skilling.map((s) => s.at !== null)),
    beaten: marks(p.enemies.map((e) => !e.alive)),
    gold: p.bracteateAt !== null,
    gift: p.giftAt !== null,
    troll: plain(p.troll),
    boss: plain(p.boss?.state as object)
  };
}

const whole = (n: unknown, lo: number, hi = Infinity): n is number => typeof n === "number" && Number.isInteger(n) && n >= lo && n <= hi;
const ones = (s: unknown, n: number): s is string => typeof s === "string" && s.length === n && /^[01]*$/.test(s);

/**
 * A kept run, if it may come back on this new play of a level: the same level and shape, the same body, kept less than `BACK_MS`
 * ago, its place a flag or bench of the level, and every number whole and in reach. Anything else is null: today's start.
 */
export function readRun(raw: string | null | undefined, p: Play, now: number): Kept | null {
  if (!raw) return null;
  let k: Kept;
  try {
    k = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!k || typeof k !== "object" || k.v !== BACK_VERSION || k.id !== p.def.id || k.shape !== shapeOf(p.def)) return null;
  const age = now - k.at;
  if (!(age >= 0 && age < BACK_MS) || k.feel !== (p.body.feel?.name ?? "classic") || typeof k.help !== "boolean") return null;
  if (!whole(k.lives, 1, 99) || !whole(k.purse, 0, 99) || !Array.isArray(k.paid) || !k.paid.every((n) => Number.isInteger(n))) return null;
  if (k.save === null) return k;
  const [x, bottom] = Array.isArray(k.save) ? k.save : [];
  const places = [...p.flags, ...p.benches];
  if (!places.some((f) => f.x === x && f.bottom === bottom)) return null;
  if (!whole(k.steps, 0) || !whole(k.hearts, 1, k.help ? OWN.helpHearts : HEARTS) || typeof k.hurt !== "boolean") return null;
  if (!ones(k.flags, p.flags.length) || !ones(k.coins, p.skilling.length) || !ones(k.beaten, p.enemies.length)) return null;
  return k;
}

/**
 * Puts a kept run back on a new play of its level (from `newPlay`, nothing stepped): at its flag or bench standing, as a lost life puts
 * him there (still, blinking a moment, nothing in the air), with what was kept. Before any flag, only what starting again keeps.
 */
export function resumeRun(p: Play, k: Kept) {
  p.lives = k.lives;
  p.purse = k.purse;
  p.paid = new Set(k.paid);
  if (p.cheese && k.cheese) p.cheese.at = -1;
  p.help = k.help;
  p.hearts = fullHearts(p);
  if (!k.save) return;
  const [x, bottom] = k.save;
  placeBody(p.body, x, bottom);
  p.save = { x, bottom };
  p.lastGround = { x, bottom };
  p.hearts = k.hearts!;
  p.hurt = k.hurt!;
  p.run = { steps: k.steps!, state: "idle" };
  p.safeUntil = OWN.safe;
  [...k.flags!].forEach((f, i) => f === "1" && (p.raisedAt[i] = -999));
  const raised = k.flags!.lastIndexOf("1");
  p.checkpoints = { reached: raised < 0 ? null : raised };
  [...k.coins!].forEach((c, i) => c === "1" && (p.skilling[i].at = -999));
  p.found = [...k.coins!].filter((c) => c === "1").length;
  [...k.beaten!].forEach((e, i) => e === "1" && ((p.enemies[i].alive = false), (p.enemies[i].beatenAt = -999)));
  if (k.gold && p.bracteate) p.bracteateAt = -999;
  if (k.gift && p.gift) {
    p.giftAt = -1;
    if (p.shield) p.shield.has = true;
  }
  // A boss as a lost life leaves it: its hits on him kept, asleep where it began; turned to stone or beaten, as it was.
  // Its own clock (`since`) is the level's, which starts again at nought: what it was doing is long over.
  if (p.troll && k.troll && p.def.trollRules) (Object.assign(p.troll, k.troll, { since: -999 }), p.def.trollRules.reset(p.troll, 0));
  if (p.boss && k.boss) (Object.assign(p.boss.state as object, k.boss, { since: -999 }), p.boss.rules.reset(p.boss.state, 0));
}
