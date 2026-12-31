import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { autopilot, type Move } from "../game/bot";
import { stepPlay, type Play } from "../game/play";

// Whoever falls in gets out again (order 152). Two questions of every surface he can stand on. First plain tries: run so long, jump, hold so long, keep going, or only
// walk; and then the way back to the proved run, by its hardest single jump. Where that jump seldom comes off, two dozen who have no plan are set down there to run and
// jump about, for twenty seconds each: it is hard to leave if fewer than half of them come away. The first question alone tells a two-tile step for a trap;
// the second alone would take about an hour, by reckoning. For `levels/out.test.ts` and `tools/review/ways.ts`; nothing on the page fetches it.

const [T, H, W] = [16, 14, 10];
const STILL = { left: false, right: false, jumpHeld: false, jumpPressed: false };

/** Under this share of the tries, the hardest jump of a way out is asked about again. */
const SELDOM = 0.25;

/** Tiles beside each other that can be stood on: their row, the first column and the last. */
export interface Surface {
  r: number;
  a: number;
  b: number;
}

export interface Doubt extends Surface {
  /** Of his tries, how many come off at the hardest jump on the easiest way out. */
  best: number;
  /** Of those who have no plan, how many are away in twenty seconds (of the ones who live). */
  away: number;
  /** Where he comes from to stand here (`on`: the proved run goes there). */
  from: (Surface & { on: boolean })[];
}

/** Every way he may run and jump off a surface: from where on it, which way, how long before he jumps, how long he holds it, and how long he keeps going. */
const tries = (wide: number) =>
  (wide <= 48 ? [0.15, 0.5, 0.85] : [0, 0.02, 0.25, 0.5, 0.75, 0.98, 1]).flatMap((f) =>
    [-1, 1].flatMap((dir) => [0, 6, 14].flatMap((before) => [[3, 5], [10, 14], [10, 60], [30, 14], [30, 60]].map(([hold, keep]) => ({ f, dir, before, hold, keep }))))
  );
/** And the plainest of all: he holds one way and goes, seven seconds. It is one thing to do of two, so what it takes him to counts as half. */
const WALKS = [-1, 1].map((dir) => ({ f: 0.5, dir, before: 0, hold: 0, keep: 420 }));

const OVER = -2;
const DONE = -3;

/** The surfaces of a level that the plain tries seldom take him from, the worst first, and how those who have no plan fare there. `quick`: a third of the tries. */
export function ways(begin: () => Play, moves: Move[], quick = false) {
  const guide = begin();
  const m: TileMap = guide.map;
  const stand = (c: number, r: number) => (m.isSolid(c, r) || m.isOneWay(c, r)) && !m.isSolid(c, r - 1);
  const of = new Map<number, number>();
  const key = (c: number, r: number) => r * 4096 + c;
  const all: Surface[] = [];
  for (let r = 1; r < m.height / T; r++)
    for (let c = 0; c < m.width / T; c++) {
      if (!stand(c, r)) continue;
      const l = of.get(key(c - 1, r));
      if (l !== undefined) all[l].b = c;
      of.set(key(c, r), l ?? all.push({ r, a: c, b: c }) - 1);
    }
  const at = (p: Play) => {
    const r = Math.round((p.body.y + H) / T);
    for (const x of [W / 2, 0, W])
      for (const q of [r, r + 1, r - 1]) {
        const l = of.get(key(Math.floor((p.body.x + x) / T), q));
        if (l !== undefined && Math.abs(q * T - (p.body.y + H)) < 9) return l;
      }
    return -1;
  };
  const on = (i: number, f: number) => {
    const p = begin();
    const q = all[i];
    Object.assign(p.body, { x: Math.max(q.a * T + 1, Math.min((q.b + 1) * T - W - 1, (q.a + f * (q.b - q.a + 1)) * T - W / 2)), y: q.r * T - H, vx: 0, vy: 0, onGround: true });
    return p;
  };
  // What the proved run touches.
  const proved = new Set<number>();
  const go = autopilot(moves);
  for (let n = 0; n < 60 * 300 && guide.run.state !== "done" && guide.run.state !== "over"; n++) {
    stepPlay(guide, go(guide) ?? STILL);
    if (guide.body.onGround) proved.add(at(guide));
  }
  proved.delete(-1);
  /** Where one try lands him: a surface, -1 none other, or it cost him a life, or the level is done. Who only walks goes on, and `past` is told of all he stands on. */
  const land = (i: number, { f, dir, before, hold, keep }: ReturnType<typeof tries>[number], past?: (l: number) => void) => {
    const p = on(i, f);
    const lives = p.lives;
    const j = 4 + before;
    let left = false;
    for (let k = 0; k < Math.max(110, keep); k++) {
      const runs = k >= 4 && k < j + keep;
      stepPlay(p, { left: runs && dir < 0, right: runs && dir > 0, jumpHeld: k >= j && k < j + hold, jumpPressed: hold > 0 && k === j });
      if (p.run.state === "done") return DONE;
      if (p.lives < lives || p.run.state === "over") return OVER;
      if (!p.body.onGround) left = true;
      else {
        const l = at(p);
        if (l >= 0 && l !== i) {
          if (!past) return l;
          past(l);
        }
        if (hold && left && k > j + 4) return -1;
      }
    }
    return -1;
  };
  // In another order than they are listed, so that a third of them are of every kind.
  const to = all.map((q, i) => {
    const t = tries((q.b - q.a + 1) * T);
    const some = Array.from({ length: quick ? Math.ceil(t.length / 3) : t.length }, (_, k) => land(i, t[(k * 37) % t.length]));
    const n = new Map<number, number>();
    for (const l of some) n.set(l, (n.get(l) ?? 0) + 1 / some.length);
    const half = (l: number) => n.set(l, Math.max(0.5, n.get(l) ?? 0));
    for (const w of WALKS) half(land(i, w, half));
    return n;
  });
  // The way whose hardest jump is the easiest.
  const best: number[] = all.map((_, i) => (proved.has(i) || to[i].has(DONE) ? 1 : 0));
  for (let again = true; again; ) {
    again = false;
    all.forEach((_, i) => {
      if (best[i] < 1) for (const [l, v] of to[i]) if (l >= 0 && Math.min(v, best[l]) > best[i] + 1e-9) (best[i] = Math.min(v, best[l])), (again = true);
    });
  }
  // Where he can come at all.
  const comes = new Set(proved);
  for (const i of comes) if (proved.has(i) || !to[i].has(DONE)) for (const l of to[i].keys()) if (l >= 0) comes.add(l);
  const doubts: Doubt[] = all.flatMap((q, i) =>
    best[i] < SELDOM && comes.has(i)
      ? [{ ...q, best: best[i], away: wander(() => on(i, 0.5), (p) => best[at(p)] >= SELDOM), from: all.flatMap((k, l) => (to[l].has(i) && comes.has(l) ? [{ ...k, on: proved.has(l) }] : [])) }]
      : []
  );
  return { all, on: proved.size, guide, doubts: doubts.sort((a, b) => a.away - b.away) };
}

const random = (s: number) => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

/** Of `many` who run and jump about without a plan, how many stand where it is `out` in twenty seconds; who loses his life there is not counted. */
export function wander(begin: () => Play, out: (p: Play) => boolean, many = 24, most = 20 * 60) {
  let [away, lived] = [0, 0];
  for (let seed = 0; seed < many; seed++) {
    const r = random(seed * 7919 + 13);
    const p = begin();
    const lives = p.lives;
    let [dir, turns, holds, gap, gone] = [0, 0, 0, 20, false];
    for (let i = 0; i < most && !gone && p.lives >= lives; i++) {
      if (--turns <= 0) {
        const q = r();
        dir = q < 0.42 ? 1 : q < 0.84 ? -1 : 0;
        turns = 12 + r() * 50;
      }
      const press = holds <= 0 && --gap <= 0;
      if (holds > 0) holds--;
      else if (press) (holds = 8 + r() * 26), (gap = 6 + r() * 40);
      stepPlay(p, { left: dir < 0, right: dir > 0, jumpHeld: holds > 0, jumpPressed: press });
      gone = p.run.state === "done" || (p.body.onGround && out(p));
    }
    if (gone) away++;
    if (gone || p.lives >= lives) lived++;
  }
  return lived ? away / lived : 1;
}
