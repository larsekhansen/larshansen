// The shape of each level (order 100, G26, S2.2 and S2.7): along the perfect route, the stretches where something can reach him (a
// group) and the stretches where nothing can (a rest), and the checkpoints (flags and benches) with the longest time between two, on
// the perfect route and on the sloppy player's median clear.
//
//   bun tools/review/rhythm.ts [level ...] [--sloppy=N] [--json]
//
// The body is the one `common.ts` plays: the classic body, or `FEEL=snappy ROUTES=snappy` for the snappy one on its own routes.
//
// Something is within reach when, at a step:
// - an enemy that is alive is within `REACH` of his middle (five tiles across, four up or down); a thrower within its throw;
// - a thrown thing that is not spent is within `REACH`; a boss's body within twice `REACH` across;
// - a hazard of the level (the third rail, a spark, a jet: `def.hazards`) is within two tiles;
// - the ground two tiles ahead of him or behind him is water or nothing (a pit), or he stands over either on what carries him.
// A rest is a stretch of `REST` steps (two seconds) or more with nothing within reach; everything between two rests is one group.
// The four-part brief's names (teach, practise, twist, set piece) are not the tool's to give: DESIGN.md names them against its table.
import { LEVELS, POLE, play as P } from "./common.ts";
const { PLAYER } = await import("../../../../packages/pixelkit/src/config.ts");
const { playMoves } = await import("../../src/game/bot.ts");
const { THROW_REACH } = await import("../../src/game/enemies.ts");
const { reference, sloppyRun } = await import("./sloppy.ts");
const { bossBody } = await import("../../src/alive/arena.ts");

const TILE = 16;
/** Within reach: across and up or down from his middle. */
export const REACH = { x: 5 * TILE, y: 4 * TILE };
/** The least rest, in steps. */
export const REST = 120;
/** A hazard of the level's within this of him. */
const NEAR_HAZARD = 2 * TILE;
/** What to tell S2.7-1 by: the longest stretch between checkpoints, in seconds. */
export const CHECKPOINT_MOST = 60;

const args = process.argv.slice(2);
const json = args.includes("--json");
const sloppyN = Number(args.find((a) => a.startsWith("--sloppy="))?.slice(9) ?? 0);
const ids = args.filter((a) => !a.startsWith("--"));

/** What can reach him at this step, by name (empty: nothing). */
function within(p: any): string[] {
  const b = { x: p.body.x, y: p.body.y, w: PLAYER.w, h: PLAYER.h };
  const mx = b.x + b.w / 2;
  const my = b.y + b.h / 2;
  const out: string[] = [];
  for (const e of p.enemies ?? []) {
    if (!e.alive) continue;
    const far = e.def.kind === "thrower" ? { x: Math.max(REACH.x, THROW_REACH.x), y: Math.max(REACH.y, THROW_REACH.y) } : REACH;
    if (Math.abs(e.x - mx) < far.x && Math.abs(e.y - e.h / 2 - my) < far.y) out.push(`${e.def.look}@${e.def.c}`);
  }
  for (const s of p.shots ?? []) if (s.spent === undefined && Math.abs(s.x - mx) < REACH.x && Math.abs(s.y - my) < REACH.y) out.push("thrown");
  // A boss, by the body the camera frames (`bossBody`), within twice the reach across.
  const bb = bossBody(p);
  if (bb && Math.abs(bb.x + bb.w / 2 - mx) < 2 * REACH.x) out.push("boss");
  for (const h of p.def.hazards ?? [])
    if (mx > h.x - NEAR_HAZARD && mx < h.x + h.w + NEAR_HAZARD && b.y + b.h > h.y - 3 * TILE && b.y < h.y + h.h + NEAR_HAZARD) out.push("hazard");
  const feet = b.y + b.h;
  for (const dx of [-2 * TILE, 0, 2 * TILE]) {
    const x = mx + dx;
    if (x < 0 || x >= p.map.width) continue;
    // Water first (null), or nothing to stand on down to the map's foot: a pit.
    const s = p.map.surfaceBelow(x, feet - 1);
    if (s === null || s >= p.map.height) {
      out.push(s === null ? "water" : "pit");
      break;
    }
  }
  return out;
}

interface Stretch {
  kind: "group" | "rest";
  from: number;
  to: number;
  c0: number;
  c1: number;
  what: string[];
}

/** Steps of "within reach" or not, into groups and rests: a quiet stretch shorter than `REST` belongs to the group around it. */
function shape(marks: { t: number; c: number; what: string[] }[]): Stretch[] {
  const out: Stretch[] = [];
  let i = 0;
  while (i < marks.length) {
    let j = i;
    const quiet = marks[i].what.length === 0;
    while (j + 1 < marks.length && (marks[j + 1].what.length === 0) === quiet) j++;
    const len = j - i + 1;
    const kind = quiet && len >= REST ? "rest" : "group";
    const last = out.at(-1);
    const what = [...new Set(marks.slice(i, j + 1).flatMap((m) => m.what))];
    if (last && last.kind === kind) {
      last.to = marks[j].t;
      last.c1 = marks[j].c;
      last.what = [...new Set([...last.what, ...what])];
    } else out.push({ kind, from: marks[i].t, to: marks[j].t, c0: marks[i].c, c1: marks[j].c, what });
    i = j + 1;
  }
  return out;
}

/** The steps at which a checkpoint is his (the start, each flag raised or bench reached that moves his save on), and the end. */
function checkpoints(saves: { t: number; x: number }[], end: number): { at: number[]; longest: number; where: string } {
  const at = [0, ...saves.map((s) => s.t), end];
  let longest = 0;
  let where = "";
  for (let k = 1; k < at.length; k++)
    if (at[k] - at[k - 1] > longest) {
      longest = at[k] - at[k - 1];
      where = k === 1 ? "start to the first" : k === at.length - 1 ? "the last to the rune" : `${k - 1} to ${k}`;
    }
  return { at, longest: longest / 60, where };
}

const rows: any[] = [];
for (const [id, def, moves] of LEVELS) {
  if (ids.length && !ids.includes(id)) continue;
  const p = P.newPlay(def, { pole: POLE.has(id) });
  const marks: { t: number; c: number; what: string[] }[] = [];
  const saves: { t: number; x: number }[] = [];
  let save: any = null;
  const watched = (moves as any[]).map((m: any) => ({
    name: m.name,
    keys: (q: any, s: any) => {
      // A move that is done hands the same step to the next: one mark a step.
      if (marks.at(-1)?.t !== q.t) marks.push({ t: q.t, c: Math.floor((q.body.x + PLAYER.w / 2) / TILE), what: within(q) });
      if (q.save && (!save || q.save.x !== save.x)) {
        save = { ...q.save };
        saves.push({ t: q.t, x: save.x });
      }
      return m.keys(q, s);
    }
  }));
  const r = playMoves(p, watched, { max: 60 * 300 });
  const st = shape(marks);
  const cp = checkpoints(saves, marks.at(-1)?.t ?? 0);
  let sloppy: { median: number; longest: number; n: number } | null = null;
  if (sloppyN > 0) {
    // The sloppy player's runs that clear (k = 2, seeds 201 on): the step each passes each checkpoint, and the median run's longest stretch.
    const ref = reference(def, moves as any[], POLE.has(id));
    const longs: { secs: number; longest: number }[] = [];
    for (let seed = 201; seed < 201 + sloppyN; seed++) {
      const got: number[] = [];
      let sv: any = null;
      let n = 0;
      (globalThis as any).__onStep = (q: any) => {
        n++;
        if (q.save && (!sv || q.save.x !== sv.x)) {
          sv = { ...q.save };
          got.push(n);
        }
      };
      const rr = sloppyRun(id, def, moves as any[], ref, { k: 2, drop: 0, overhold: 0, seed, pole: POLE.has(id) });
      (globalThis as any).__onStep = undefined;
      if (rr.outcome === "clear") longs.push({ secs: rr.steps / 60, longest: checkpoints(got.map((t) => ({ t, x: 0 })), rr.steps).longest });
    }
    longs.sort((a, b) => a.secs - b.secs);
    const mid = longs[Math.floor(longs.length / 2)];
    sloppy = mid ? { median: mid.secs, longest: mid.longest, n: longs.length } : null;
  }
  const groups = st.filter((s) => s.kind === "group");
  const rests = st.filter((s) => s.kind === "rest");
  // S2.2-1: a group that runs into a checkpoint with no rest between (the group's last step at or past a checkpoint's step, with no
  // rest after it before that checkpoint).
  const noRest: string[] = [];
  for (const t of cp.at.slice(1, -1)) {
    const k = st.findIndex((s) => s.from <= t && t <= s.to + 1);
    if (k >= 0 && st[k].kind === "group" && !(st[k + 1]?.kind === "rest" && st[k].to - t < REST)) noRest.push(`checkpoint at ${(t / 60).toFixed(1)} s in a group (col ${cols(st[k], " to ")})`);
  }
  rows.push({ id, feel: process.env.FEEL ?? "classic", clear: r.seconds, stretches: st, groups: groups.length, rests: rests.length, restShare: rests.reduce((n, s) => n + s.to - s.from + 1, 0) / marks.length, cp, sloppy, noRest });
}

/** A stretch's columns low to high (order 123, #357 item 5): in a boss's arena the route walks back, and printed as found it read 202-201. */
function cols(s: Stretch, to = "-") {
  return `${Math.min(s.c0, s.c1)}${to}${Math.max(s.c0, s.c1)}${s.c1 < s.c0 ? ", going back" : ""}`;
}

if (json) console.log(JSON.stringify(rows));
else
  for (const r of rows) {
    console.log(`${r.id} (${r.feel}): clear ${r.clear.toFixed(1)} s; ${r.groups} groups, ${r.rests} rests (${(100 * r.restShare).toFixed(0)} % at rest); checkpoints ${r.cp.at.length - 2}, longest between two ${r.cp.longest.toFixed(1)} s (${r.cp.where})${r.sloppy ? `; sloppy median clear ${r.sloppy.median.toFixed(1)} s, its longest ${r.sloppy.longest.toFixed(1)} s (${r.sloppy.n} clears)` : ""}${r.cp.longest > CHECKPOINT_MOST ? "  OVER A MINUTE" : ""}`);
    for (const s of r.stretches) console.log(`   ${s.kind === "group" ? "G" : "r"} ${(s.from / 60).toFixed(1)}-${(s.to / 60).toFixed(1)} s, col ${cols(s)}${s.kind === "group" ? `: ${s.what.slice(0, 6).join(", ")}` : ""}`);
    for (const n of r.noRest) console.log(`   no rest before a checkpoint: ${n}`);
  }
