import { seen, stamp } from "@larshansen/pixelkit/kept";
import { R, mix, view } from "@larshansen/pixelkit/paint";
import { ENEMY, FOREST, INK, ROLES, WHITE } from "@larshansen/pixelkit/palette";
import { SPRUCE, TROLL, logAt, spruces, type Troll } from "../game/troll";
import { outlined, plain } from "../render/sprite";
import type { View } from "./types";

// The troll's last tree (order 149, ADR 0135), drawn: the young spruce that stands at each end of the clearing, the hole it leaves, the same tree in
// the troll's hands (tugged at, over its head like a parasol, thrown), and lying, rolling: seen from its cut end, a wheel of broken boughs.

/** The tree: its trunk under the boughs, its height over the roots, and half its width at the lowest tier. */
export const TREE = { trunk: 7, h: 37, half: 11 };
const NEEDLES = [mix(FOREST.needlesDark, INK, 0.25), FOREST.needlesDark, FOREST.needles, FOREST.needlesLight, mix(FOREST.needlesLight, WHITE, 0.2)];
const WOOD = [FOREST.trunkDark, FOREST.trunk, mix(FOREST.trunk, WHITE, 0.25)];
const EARTH = mix(FOREST.trunkDark, INK, 0.2);

/** Half its width `u` up from the root: four tiers, each spreading to its foot and drawn in under the next; a spire on top. */
function halfAt(u: number): number {
  const k = u - TREE.trunk;
  if (k < 0) return u < 0 ? -1 : 1;
  const most = TREE.h - TREE.trunk;
  if (k >= most) return -1;
  const tier = Math.floor(k / 7.5);
  const inTier = (k - tier * 7.5) / 7.5;
  return Math.max(0.8, (TREE.half - tier * 2.4) * (1 - 0.62 * inTier));
}

/**
 * The tree with its root at (x, y), turned `a` (0 upright, a quarter turn lying with its top to the right) and foreshortened to `long` of its
 * length (thrown, it comes down across the clearing, its cut end to us). `roots`: pulled up, its roots and the earth on them.
 */
export function drawTree(x: number, y: number, a = 0, long = 1, roots = false) {
  const s = Math.sin(a);
  const c = Math.cos(a);
  // Only as far as it reaches, turned so: its top one way, its roots the other, its boughs to both sides.
  const b = TREE.half + 1;
  const [top, wide] = [TREE.h * long + 1, 6 * long + 1];
  const x0 = Math.floor(Math.min(s * top, -s * wide) - Math.abs(c) * b);
  const x1 = Math.ceil(Math.max(s * top, -s * wide) + Math.abs(c) * b);
  const y0 = Math.floor(Math.min(-c * top, c * wide) - Math.abs(s) * b);
  const y1 = Math.ceil(Math.max(-c * top, c * wide) + Math.abs(s) * b);
  let start = 0;
  for (let dy = y0; dy <= y1; dy++) {
    let was = "";
    for (let dx = x0; dx <= x1 + 1; dx++) {
      // Up along its trunk, and across it.
      const u = (dx * s - dy * c) / long;
      const w = dx * c + dy * s;
      let ink = "";
      if (dx <= x1) {
        const half = halfAt(u);
        if (Math.abs(w) <= half) {
          if (u < TREE.trunk) ink = WOOD[w < 0 ? 1 : 0];
          else {
            const tier = Math.floor((u - TREE.trunk) / 7.5);
            const low = (u - TREE.trunk) / 7.5 - tier;
            // Lit at its left and along each tier's upper edge, dark under the next, its foot broken into sprays.
            if (low < 0.14 && Math.abs(Math.round(w)) % 3 === 1 && Math.abs(w) > 2) ink = "";
            else ink = NEEDLES[Math.max(0, Math.min(4, 2 + (w < -half * 0.45 ? 1 : w > half * 0.4 ? -1 : 0) + (low > 0.82 ? -1 : Math.abs(w) > half - 1.3 && w < 0 ? 1 : 0)))];
          }
        } else if (roots && u < 1 && u > -5 && Math.abs(w) < 5 + u * 0.4 && (Math.round(w * 2 + u * 3) & 3) !== 0) ink = u > -2.5 ? EARTH : WOOD[0];
      }
      if (ink === was) continue;
      if (was) R(x + start, y + dy, dx - start, 1, was);
      was = ink;
      start = dx;
    }
  }
}

/** The hole it stood in: dark in the moss, the earth thrown up on both sides of it, a torn root sticking out. */
function hole(x: number, y: number) {
  const lit = mix(FOREST.trunk, WHITE, 0.12);
  R(x - 5, y - 1, 10, 4, INK);
  R(x - 3, y + 3, 6, 1, INK);
  for (const s of [-1, 1]) {
    R(s < 0 ? x - 11 : x + 5, y - 2, 6, 2, FOREST.trunk);
    R(s < 0 ? x - 9 : x + 5, y - 4, 4, 2, FOREST.trunk);
    R(s < 0 ? x - 9 : x + 6, y - 5, 2, 1, lit);
    R(s < 0 ? x - 11 : x + 9, y - 3, 2, 1, lit);
  }
  R(x + 3, y - 6, 1, 4, WOOD[1]);
  R(x + 4, y - 7, 2, 1, WOOD[1]);
}

/** The holes they left, over the ground's edge. */
export const holes = (t: Troll) => spruces(t.def).forEach((x, i) => (t.felled ?? 0) & (i + 1) && seen(x - 12, x + 12) && plain(() => hole(x, t.def.floor)));

/** The two young spruces at the clearing's ends, where they still stand. */
export function standing(t: Troll) {
  spruces(t.def).forEach((x, i) => {
    if (!seen(x - 14, x + 14)) return;
    if (!((t.felled ?? 0) & (i + 1))) stamp("nm-young spruce", x - 13 - view.camX, t.def.floor - 40 - view.camY, 26, 41, () => drawTree(13, 40));
  });
}

/** How the tree is in its hands `age` steps into its pulling: how far up out of the ground, over its head or not, how it leans; and what its face does. */
export function pulling(t: Troll, age: number) {
  const { up, hold, throws } = SPRUCE;
  if (age < up) {
    // Three heaves, each a little more of it out of the ground.
    const heave = age / up;
    const n = Math.floor(heave * 3);
    const k = heave * 3 - n;
    return { over: 0, out: Math.round(n * 2 + 2 * Math.sin(Math.min(1, k * 1.4) * (Math.PI / 2))), lean: view.reduced ? 0 : 0.12 * Math.sin(k * Math.PI) * (n % 2 ? 1 : -1), pull: k < 0.6 ? 1 : 0, face: "strain" as const };
  }
  const k = Math.min(1, (age - up) / 7);
  const left = up + hold + throws - age;
  return { over: k, out: 6, lean: left < throws ? 0.5 * t.dir * (1 - left / throws) : 0, pull: 0, face: age < up + hold * 0.62 ? ("shade" as const) : ("look" as const) };
}

/** How high over the floor it holds the tree's root: clear of its hair, so that there is air between them and it is seen to hold it up. */
export const HELD = 59;
/** The tree in the troll's hands: at its foot, or over its head like a parasol. What it holds up can hurt soon: outlined in the red. */
export function drawPulled(t: Troll, v: View) {
  const age = v.t - t.since;
  const p = pulling(t, age);
  const at = spruces(t.def)[t.x < (t.def.x0 + t.def.x1) / 2 ? 0 : 1];
  const x = Math.round(at + (t.x + t.dir * 2 - at) * p.over);
  const y = t.def.floor - Math.round(p.out + (HELD - p.out) * Math.sin((p.over * Math.PI) / 2));
  outlined(() => drawTree(x, y, p.lean, 1, true), undefined, p.over ? ENEMY.warning : ROLES.calm);
  // Earth thrown up at each heave.
  if (!view.reduced && age < SPRUCE.up + 10) plain(() => [0, 1, 2, 3, 4, 5].forEach((i) => R(at - 9 + i * 3 + ((i * 5) % 3), t.def.floor - 2 - ((age * (1 + (i % 2)) + i * 5) % 9), 1 + (i % 2), 1, i % 2 ? EARTH : FOREST.moss)));
}

/** Once thrown: over in the air, its cut end coming round to us, and then a wheel of broken boughs rolling along the ground. */
export function drawLog(t: Troll, v: View) {
  const at = logAt(t, v.t);
  if (!at || !t.log) return;
  const x = Math.round(at.x);
  const age = v.t - t.log.at;
  const floor = t.def.floor;
  if (!at.down) {
    const k = age / SPRUCE.air;
    outlined(() => drawTree(x, floor - Math.round(at.up) - Math.round((HELD - TROLL.h - 3) * (1 - k)), t.log!.dir * (0.5 + k * 1.1), 1 - 0.72 * k, true));
    return;
  }
  // As far round as it has rolled: its size and the way it has gone.
  const turn = Math.floor(((age - SPRUCE.air) * SPRUCE.speed) / 4) % 8;
  outlined(() => wheel(x, floor - 6, t.log!.dir > 0 ? turn : 7 - turn));
  // It leaves needles where it goes.
  if (!view.reduced) plain(() => [1, 2, 3, 4].forEach((i) => R(x - t.log!.dir * (6 + i * 6), floor - 1 - ((age + i * 7) % 5 === 0 ? 3 : 0), 2, 1, NEEDLES[2 + (i % 2)])));
}

/** The trunk seen from its cut end, `turn` eighths round: eight stubs of boughs, long and short, needles between them, the rings pale in the middle. */
function wheel(x: number, y: number, turn: number) {
  for (let dy = -8; dy <= 5; dy++)
    for (let dx = -8; dx <= 8; dx++) {
      const r = Math.hypot(dx, dy);
      const a = (Math.atan2(dy, dx) / (Math.PI / 4) - turn * 0.5 + 16) % 8;
      const near = Math.abs(a - Math.round(a));
      const long = Math.round(a) % 2 ? 8 : 6.4;
      if (r > (near < 0.22 ? long : 5)) continue;
      const lit = dx + dy < -3 ? 1 : dx + dy > 4 ? -1 : 0;
      const ink = r < 1.2 ? WOOD[1] : r < 3.2 ? mix(FOREST.trunk, WHITE, r < 2.2 ? 0.5 : 0.32) : r < 4 ? WOOD[0] : NEEDLES[2 + lit];
      R(x + dx, y + dy, 1, 1, ink);
    }
}
