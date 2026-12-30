import { carrierAt, carrierPeriod, carrierShown } from "@larshansen/pixelkit/carrier";
import { fellOut } from "@larshansen/pixelkit/checkpoint";
import { PLAYER, TILE, type Feel } from "@larshansen/pixelkit/config";
import { fire, launcherHit } from "@larshansen/pixelkit/launcher";
import { bounce, createBody, dashStep, feelOf, stepBody, type Body, type Carrier, type World } from "@larshansen/pixelkit/physics";
import { zonePush } from "@larshansen/pixelkit/zone";
import { MARKS, type LevelDef } from "../levels/types";
import { KIND, sizeOf } from "./enemies";
import { STOMP, cannonsOf, drumsOf, his, levelMap, type Box } from "./play";
import { SHEEP } from "./sheep";

// A search over where he can get to, for the tests. It plays the real `stepBody`, from every place
// he can stand, with a spread of jumps: standing and running, held and let go, steered and not,
// the second jump when he has the feather, and the dash when he has the ski pole. Moving ground is
// put everywhere it ever goes at once, ledges on a beat are always there, and every enemy he can
// land on, and every sheep, is a trampoline all along its patrol and at all its heights at once, at
// the highest bounce: a world with more to stand on and bounce off than the real one. Zones push as
// they do in the level (gusts on a beat are searched blowing all the time and again not at all).
// A jump keeps the speed of what it left (order 148): from ground that goes sideways each move is also made with that ground's
// greatest speed, each way it goes, which does not fade while he is anywhere over its way and then as it does in the game.
// Standing on moving ground where the map holds nothing, he may also drop through it, as he does
// when the real thing moves away from under him (a train's roof, put everywhere at once, would
// otherwise be a ceiling over every platform he could never get down from). So what this
// search cannot reach, he cannot reach either. (What it can reach is shown by the scripted players,
// which play the real level.)

export interface Spot {
  x: number;
  feet: number;
}

/** Spots closer than this across (on the same height) count as one. */
const BUCKET = 4;
const key = (s: Spot) => `${Math.round(s.x / BUCKET)},${Math.round(s.feet)}`;

/** Every place each carrier ever is, and the ledges on a beat, as ground that does not move. */
export function everywhere(def: LevelDef): Carrier[] {
  const out = new Map<string, Carrier>();
  const add = (x: number, y: number, w: number) => out.set(`${x},${y},${w}`, { x, y, w, dx: 0, dy: 0 });
  for (const d of def.carriers) {
    const period = carrierPeriod(d);
    const bobP = d.bob?.period ?? 1;
    const span = Math.max(period, 1) * Math.max(1, bobP === 1 ? 1 : Math.round(bobP / Math.max(1, gcd(period, bobP))));
    for (let t = 0; t < Math.min(span, 4000); t++) {
      if (!carrierShown(d, t)) continue;
      const at = carrierAt(d, t);
      add(at.x, at.y, d.w);
    }
  }
  for (const l of def.timed) add(l.x, l.y, l.w);
  // The level's own moving ground (rocking decks, sinking pads), every height it takes, as the logs are.
  for (const c of def.grounds?.everywhere() ?? []) add(c.x, c.y, c.w);
  // And the level's own (a statue, a step anywhere along its walk).
  for (const c of def.rules?.everywhere?.(def) ?? []) add(c.x, c.y, c.w);
  // Ledges at the same height that touch or overlap are one longer ledge: the same ground to stand
  // on, and far fewer things for each step to look at (a banner's path is hundreds of places).
  const byY = new Map<number, Carrier[]>();
  for (const c of out.values()) byY.set(c.y, [...(byY.get(c.y) ?? []), c]);
  const merged: Carrier[] = [];
  for (const [y, list] of byY) {
    list.sort((a, b) => a.x - b.x);
    let cur = { ...list[0] };
    for (const c of list.slice(1)) {
      if (c.x <= cur.x + cur.w) cur.w = Math.max(cur.w, c.x + c.w - cur.x);
      else {
        merged.push(cur);
        cur = { ...c };
      }
    }
    merged.push({ ...cur, y });
  }
  return merged;
}

/** Ground that goes sideways, for the search: from where to where, the most it does in a step each way, and where along it he can stand on it at each height. */
interface Roll {
  x0: number;
  x1: number;
  speeds: number[];
  tops: Map<number, { x: number; w: number }[]>;
}

/** Every ride of the level that goes sideways. */
function rolls(def: LevelDef): Roll[] {
  return def.carriers.flatMap((d) => {
    const speeds = [0, 0];
    const xs = new Map<number, Set<number>>();
    for (let t = 1; t <= Math.min(carrierPeriod(d), 4000); t++) {
      if (!carrierShown(d, t)) continue;
      const at = carrierAt(d, t);
      const dx = carrierShown(d, t - 1) ? at.x - carrierAt(d, t - 1).x : 0;
      speeds[dx > 0 ? 1 : 0] = dx > 0 ? Math.max(speeds[1], dx) : Math.min(speeds[0], dx);
      if (!xs.has(at.y)) xs.set(at.y, new Set());
      xs.get(at.y)!.add(at.x);
    }
    const way = speeds.filter((v) => v !== 0);
    if (!way.length) return [];
    const tops = new Map<number, { x: number; w: number }[]>();
    for (const [y, set] of xs) {
      const list: { x: number; w: number }[] = [];
      for (const x of [...set].sort((a, b) => a - b)) {
        const last = list[list.length - 1];
        if (last && x <= last.x + last.w) last.w = x + d.w - last.x;
        else list.push({ x, w: d.w });
      }
      tops.set(y, list);
    }
    const all = [...tops.values()].flat();
    return [{ x0: Math.min(...all.map((q) => q.x)), x1: Math.max(...all.map((q) => q.x + q.w)), speeds: way, tops }];
  });
}

function gcd(a: number, b: number): number {
  return b ? gcd(b, a % b) : a;
}

/** Something to bounce off: from x0 to x1, its top anywhere from y0 to y1, and how hard it throws him up. */
export interface Pad {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  speed: number;
}

/** Every enemy he can land on, and every sheep, as a pad over all of its patrol and all its heights. */
export function pads(def: LevelDef): Pad[] {
  const map = levelMap(def);
  const out: Pad[] = [];
  for (const e of def.enemies ?? []) {
    const k = KIND[e.kind];
    if (!k.stomp) continue;
    const { w, h } = sizeOf(e);
    const range = (e.range ?? 0) * TILE;
    const x = e.c * TILE + TILE / 2;
    const base = (e.r + 1) * TILE;
    // Its top: on a slope it rides the slope; a flyer waves; a jumper leaps out of its water.
    let y0 = base - h;
    let y1 = base - h;
    for (let dx = -range; dx <= range; dx += 4) {
      const ramp = map.rampAt(x + dx);
      if (ramp !== null && Math.abs(ramp - base) < TILE * 2) {
        y0 = Math.min(y0, ramp - h);
        y1 = Math.max(y1, ramp - h);
      }
    }
    if (e.kind === "flyer") {
      y0 -= e.rise ?? 10;
      y1 += e.rise ?? 10;
    }
    if (e.kind === "jumper") y0 -= e.rise ?? 40;
    out.push({ x0: x - range - w / 2, x1: x + range + w / 2, y0, y1, speed: STOMP.held });
  }
  for (const t of map.find(MARKS.sheep)) {
    const x = t.c * TILE + TILE / 2;
    const top = (t.r + 1) * TILE - SHEEP.h;
    const range = def.sheepRange === undefined ? SHEEP.range : def.sheepRange * TILE;
    out.push({ x0: x - range - SHEEP.w / 2, x1: x + range + SHEEP.w / 2, y0: top, y1: top + 1, speed: 7 });
  }
  return out;
}

/** The map as flat arrays, for speed: the search asks it a great many times. */
function fastWorld(def: LevelDef): World & { isWater(c: number, r: number): boolean; height: number } {
  const map = levelMap(def);
  const cols = map.cols;
  const rows = map.rows;
  const solid = new Uint8Array(cols * rows);
  const oneWay = new Uint8Array(cols * rows);
  const water = new Uint8Array(cols * rows);
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      solid[r * cols + c] = map.isSolid(c, r) ? 1 : 0;
      oneWay[r * cols + c] = map.isOneWay(c, r) ? 1 : 0;
      water[r * cols + c] = map.isWater(c, r) ? 1 : 0;
    }
  return {
    width: map.width,
    height: map.height,
    // Outside the map: ground at the sides and below, open sky above, as the map reader has it.
    isSolid: (c, r) => (c < 0 || c >= cols || r >= rows ? true : r < 0 ? false : solid[r * cols + c] === 1),
    isOneWay: (c, r) => c >= 0 && c < cols && r >= 0 && r < rows && oneWay[r * cols + c] === 1,
    isWater: (c, r) => c >= 0 && c < cols && r >= 0 && r < rows && water[r * cols + c] === 1,
    rampAt: map.ramps.length > 0 ? map.rampAt : () => null,
    hazards: map.hazards
  };
}

interface Move {
  dir: -1 | 0 | 1;
  /** Steps the jump key is held (0: no jump, he walks or runs off). */
  hold: number;
  /** Starting already at a run. */
  running: boolean;
  /** Steps after which the direction is let go (or turned round), or never. */
  release: number;
  turn: boolean;
  /** Steps into the air at which the second jump is pressed, with the feather. */
  second: number;
  /** Steps into the air at which he dashes, with the pole (0: never). */
  dash: number;
  /** Steps at the start in which moving ground does not hold him: he drops off it as it goes. */
  drop?: number;
  /** Steps after he has walked or run off an edge at which the jump is pressed (order 23, the edge's forgiveness: opt-in). */
  late?: number;
}

function moves(feather: boolean, pole: boolean): Move[] {
  const out: Move[] = [];
  for (const dir of [-1, 0, 1] as const)
    for (const hold of [0, 5, 12, 40])
      for (const running of dir === 0 ? [false] : [false, true])
        for (const release of dir === 0 ? [999] : [4, 10, 18, 999])
          for (const turn of release === 999 || hold === 0 ? [false] : [false, true])
            for (const second of feather && hold > 0 ? [0, 12, 20, 28] : [0]) out.push({ dir, hold, running, release, turn, second, dash: 0 });
  if (pole)
    for (const dir of [-1, 1] as const) for (const hold of [0, 40]) for (const dash of [1, 10, 18, 26]) out.push({ dir, hold, running: true, release: 999, turn: false, second: 0, dash });
  return out;
}

/** Dropping off moving ground: straight down, or walking either way. */
const DROPS: Move[] = ([-1, 0, 1] as const).map((dir) => ({ dir, hold: 0, running: false, release: 999, turn: false, second: 0, dash: 0, drop: 12 }));

/**
 * The search as a graph, for finding dead ends: for each spot, where its moves land, and whether a
 * move from it fell out (into water, a pit, off the map) or touched one of the boxes. Each is kept
 * twice over, as bits: 1 when a move without the dash did it, 2 when only a move with the dash did.
 */
export interface Graph {
  /** Where each spot's moves land: the spot's index times two, plus one when the move used the dash. */
  out: number[][];
  falls: Uint8Array;
  /** For each box, per spot. */
  touches: Uint8Array[];
}

/**
 * Where he can stand, from `start`, and every box his body passed through on the way. `boxes` are
 * checked while searching (the bracteate, the rune), so a touch in mid-air counts. With `graph`,
 * also the graph of which spot leads to which (see `Graph`); `spots[0]` is the start.
 */
export function search(def: LevelDef, start: Spot, feather: boolean, boxes: Box[], opts: { pole?: boolean; calm?: boolean; graph?: boolean; edge?: readonly number[]; feel?: Feel } = {}): { spots: Spot[]; hit: boolean[]; graph?: Graph } {
  const world = fastWorld(def);
  // The body searched (order 71): the classic one unless given, as the game plays it; every body below is made with it, and plays its numbers.
  const feel = his(opts.feel);
  const { dash: DASH, move: MOVE } = feelOf({ feel });
  const map = levelMap(def);
  // The moving ground, everywhere at once, in buckets of 64 px so each step only sees what is near.
  const buckets = new Map<number, Carrier[]>();
  for (const c of everywhere(def))
    for (let k = Math.floor((c.x - 16) / 64); k <= Math.floor((c.x + c.w + 16) / 64); k++) {
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k)!.push(c);
    }
  const surfaceAt = def.surfaceAt ? (x: number, y: number) => def.surfaceAt!(x, y, 0) : undefined;
  // Zones push as they do in the level: they are always there. Gusts on a beat blow all the time,
  // or (`calm`) never: the search is run both ways.
  const zones = opts.calm ? def.zones?.filter((z) => !z.beat) : def.zones;
  // Ground that carries him along whatever he does (the sledge), as a push across.
  const carry = def.rules?.carry;
  const pushed = (b: Body) => {
    const z = zonePush(zones, b);
    const c = carry?.(b.x + PLAYER.w / 2) ?? 0;
    return c ? { x: (z?.x ?? 0) + c, y: z?.y ?? 0 } : z;
  };
  const near = (b: Body, loose = false) => ({ carriers: loose ? [] : buckets.get(Math.floor((b.x + PLAYER.w / 2) / 64)) ?? [], surfaceAt, push: pushed(b) });
  const going = rolls(def);
  /** The speeds he may take along from where he stands: none, and those of each ride there. */
  const taken = (s: Spot) => {
    const out: (null | { v: number; x0: number; x1: number })[] = [null];
    for (const g of going) if (g.tops.get(s.feet)?.some((q) => s.x + PLAYER.w > q.x && s.x < q.x + q.w)) for (const v of g.speeds) if (!out.some((o) => o && o.v === v && o.x0 === g.x0 && o.x1 === g.x1)) out.push({ v, x0: g.x0, x1: g.x1 });
    return out;
  };
  const launchers = [...cannonsOf(def, map), ...drumsOf(def, map)];
  const trampolines = pads(def);
  const hit = boxes.map(() => false);
  const index = new Map<string, number>([[key(start), 0]]);
  const queue: number[] = [0];
  const all: Spot[] = [start];
  const list = moves(feather, !!opts.pole);
  // With `edge`: also walking or running off an edge and jumping that many steps after leaving it (the jump still
  // works there for `JUMP.coyoteSteps`): what a longer forgiveness at an edge could reach (`tools/review/edge.ts`).
  for (const late of opts.edge ?? []) for (const dir of [-1, 1] as const) for (const running of [false, true]) for (const hold of [5, 12, 40]) list.push({ dir, hold, running, release: 999, turn: false, second: 0, dash: 0, late });
  const out: number[][] = [];
  const falls: number[] = [];
  const touches: number[][] = boxes.map(() => []);
  // The spot being searched from, and whether this move uses the dash: what the graph records.
  let from = 0;
  let bit = 1;
  const touch = (b: Body) =>
    boxes.forEach((r, i) => {
      if (b.x < r.x + r.w && b.x + PLAYER.w > r.x && b.y < r.y + r.h && b.y + PLAYER.h > r.y) {
        hit[i] = true;
        touches[i][from] |= bit;
      }
    });
  const fell = () => {
    falls[from] |= bit;
  };
  const land = (b: Body) => {
    const s = { x: b.x, feet: b.y + PLAYER.h };
    const k = key(s);
    let i = index.get(k);
    if (i === undefined) {
      i = all.length;
      index.set(k, i);
      queue.push(i);
      all.push(s);
    }
    if (opts.graph) (out[from] ??= []).push(i * 2 + (bit === 2 ? 1 : 0));
  };
  /** Coming down onto a pad this step: thrown up again from the pad's height. */
  const bounced = (b: Body, prevFeet: number) => {
    if (b.vy <= 0) return false;
    const feet = b.y + PLAYER.h;
    for (const p of trampolines)
      if (b.x + PLAYER.w > p.x0 && b.x < p.x1 && feet >= p.y0 && prevFeet <= p.y1) {
        b.y = Math.max(p.y0, Math.min(p.y1, prevFeet)) - PLAYER.h;
        bounce(b, p.speed);
        return true;
      }
    return false;
  };
  /** Flies a thrown body to wherever it lands, leaning each way, bouncing again where it can. */
  const flyFrom = (b0: Body, depth = 0) => {
    for (const lean of [-1, 0, 1]) {
      const b = { ...b0 };
      for (let i = 0; i < 400; i++) {
        const prev = b.y + PLAYER.h;
        stepBody(b, { left: lean < 0, right: lean > 0, jumpHeld: true, jumpPressed: false }, world, { doubleJump: feather }, near(b));
        touch(b);
        if (fellOut(b, world)) {
          fell();
          break;
        }
        if (depth < 1 && bounced(b, prev)) {
          flyFrom(b, depth + 1);
          break;
        }
        if (b.onGround) {
          land(b);
          break;
        }
      }
    }
  };
  while (queue.length) {
    from = queue.pop()!;
    const s = all[from];
    const held = map.supports(createBody(s.x + PLAYER.w / 2, s.feet, feel));
    // Carried (on the sledge) he cannot dash: the sledge's rules take the key away.
    const carried = !!carry?.(s.x + PLAYER.w / 2);
    for (const kept of taken(s)) for (const m of held ? list : [...list, ...DROPS]) {
      if (carried && m.dash > 0) continue;
      // With a ride's speed only what goes its way, for that is where it gets him farther: at a run or from standing, held and let go.
      if (kept && (m.dir * kept.v < 0 || m.hold === 5 || m.turn || m.release === 4 || m.release === 18)) continue;
      bit = m.dash > 0 ? 2 : 1;
      const b = createBody(s.x + PLAYER.w / 2, s.feet, feel);
      if (m.running) b.vx = m.dir * MOVE.run;
      let air = 0;
      let dashing = 0;
      /** For a late jump off an edge: the step it was pressed. */
      let pressed = -1;
      for (let i = 0; i < 300; i++) {
        const dir = i < m.release ? m.dir : m.turn ? -m.dir : 0;
        const second = m.second > 0 && air === m.second;
        const prev = b.y + PLAYER.h;
        if (m.dash > 0 && air === m.dash && dashing === 0) dashing = DASH.steps;
        if (dashing > 0) {
          const way = (m.dir || 1) as 1 | -1;
          dashStep(b, way, DASH.speed, world);
          if (--dashing === 0) b.vx = way * MOVE.run;
          air++;
        } else {
          const loose = m.drop !== undefined && i < m.drop;
          if (loose) b.onGround = false;
          if (m.late !== undefined) {
            if (pressed < 0 && !b.onGround && air === m.late) pressed = i;
            stepBody(b, { left: dir < 0, right: dir > 0, jumpHeld: pressed >= 0 && i < pressed + m.hold, jumpPressed: pressed === i }, world, { doubleJump: feather }, near(b, loose));
          } else stepBody(b, { left: dir < 0, right: dir > 0, jumpHeld: (m.hold > 0 && i < m.hold) || second, jumpPressed: (m.hold > 0 && i === 0) || second }, world, { doubleJump: feather }, near(b, loose));
        }
        // Off the ride: its speed is his, all of it for as long as he is over any of its way. (Everything here stands still: else he has none.)
        if (!kept) b.kept = null;
        else if (!b.onGround && (air === 0 || (b.kept && b.x + PLAYER.w > kept.x0 && b.x < kept.x1))) b.kept = { v: kept.v, x: NaN, y: NaN, w: 0, at: b.x };
        touch(b);
        if (fellOut(b, world)) {
          fell();
          break;
        }
        const shot = launchers.find((l) => launcherHit(l, b));
        if (shot) {
          fire(shot, b);
          flyFrom(b);
          break;
        }
        if (bounced(b, prev)) {
          flyFrom(b);
          break;
        }
        if (!b.onGround) air++;
        else if (air > 0 || ((m.hold === 0 || m.late !== undefined) && i > 2)) {
          // A late jump off an edge counts only where it left the edge and jumped (walking on is the plain walk's).
          if (m.late === undefined || pressed >= 0) land(b);
          if (air > 0) break;
        }
        if ((m.hold === 0 || (m.late !== undefined && pressed < 0)) && i > 60) break;
      }
    }
  }
  if (!opts.graph) return { spots: all, hit };
  const n = all.length;
  const bits = (xs: number[]) => Uint8Array.from({ length: n }, (_, i) => xs[i] ?? 0);
  return { spots: all, hit, graph: { out: Array.from({ length: n }, (_, i) => out[i] ?? []), falls: bits(falls), touches: touches.map(bits) } };
}

/**
 * Dead ends in a searched level: spots he can get to from the start from which he can reach neither
 * a goal (the rune) nor a fall that puts him back (water, a pit). With `pole` false, moves that need
 * the dash count for nothing. Also the spots from which no goal can be reached without such a fall.
 */
export function deadEnds(g: Graph, pole: boolean, goals: number[]): { reached: number; dead: number[]; onlyByFalling: number[] } {
  const n = g.out.length;
  const counts = (bits: number) => (pole ? bits !== 0 : (bits & 1) !== 0);
  const reached = new Uint8Array(n);
  const back: number[][] = Array.from({ length: n }, () => []);
  const stack = [0];
  reached[0] = 1;
  while (stack.length) {
    const i = stack.pop()!;
    for (const e of g.out[i]) {
      if (!pole && e & 1) continue;
      const j = e >> 1;
      back[j].push(i);
      if (!reached[j]) {
        reached[j] = 1;
        stack.push(j);
      }
    }
  }
  const backFrom = (seed: (i: number) => boolean) => {
    const ok = new Uint8Array(n);
    const q: number[] = [];
    for (let i = 0; i < n; i++)
      if (reached[i] && seed(i)) {
        ok[i] = 1;
        q.push(i);
      }
    while (q.length) for (const j of back[q.pop()!]) if (!ok[j]) (ok[j] = 1), q.push(j);
    return ok;
  };
  const toGoal = (i: number) => goals.some((k) => counts(g.touches[k][i]));
  const out = backFrom((i) => toGoal(i) || counts(g.falls[i]));
  const won = backFrom(toGoal);
  const list = (ok: Uint8Array) => [...reached.keys()].filter((i) => reached[i] && !ok[i]);
  return { reached: reached.reduce((a, b) => a + b, 0), dead: list(out), onlyByFalling: list(won) };
}

/** Spots as "row r cols a-b (n)" by the floor they stand on, for a message. */
export function describeSpots(spots: Spot[]): string[] {
  const byFeet = new Map<number, number[]>();
  for (const s of spots) byFeet.set(Math.round(s.feet), [...(byFeet.get(Math.round(s.feet)) ?? []), Math.floor((s.x + PLAYER.w / 2) / TILE)]);
  return [...byFeet.entries()].sort((a, b) => a[1][0] - b[1][0]).map(([f, cs]) => `row ${(f / TILE).toFixed(1)} cols ${Math.min(...cs)}-${Math.max(...cs)} (${cs.length})`);
}
