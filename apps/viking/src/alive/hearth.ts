import { seen } from "@larshansen/pixelkit/kept";
import type { Light } from "@larshansen/pixelkit/dark";
import { R, ctx, mix, view } from "@larshansen/pixelkit/paint";
import { FIRE, FOREST, INK, WHITE } from "@larshansen/pixelkit/palette";
import { frame, stamp } from "./frames";
import { clock } from "./parts";
import { rgba, sheet, wave, whole } from "./falling";
import { lampFlicker } from "./things";

// A small fire somebody has left, in the forest at night (order 152, ADR 0141): burnt down to the good part, in a ring of stones, a log to sit on beside it
// and a snapped-off branch over it. The only warm light in the wood once Loki's lamps are out. It lies a little behind the path: he walks in front of it,
// it is no edge, it hurts nobody. The dark is cut open round it (`hearthLights`), and what stands there takes its light (`hearthGlow`). Drawing only.

export interface Hearth {
  /** The fire's middle, and the ground it lies on. */
  x: number;
  y: number;
  /** The branch: where it leaves the trunk, and its end, where somebody may sit. */
  branch: { x: number; to: number; y: number };
  /** What stands near enough to have a lit side: a column, from a row down to another, and which way it looks. */
  sides: readonly { x: number; y0: number; y1: number }[];
}

const [W, H, FRAMES] = [13, 17, 8];
const EMBER = "#a8341c";
/** Its flames, drawn a frame each: a tall tongue that leans and two lower ones that come and go, in five clean steps from its rim to its heart. */
const BURNING = Array.from({ length: FRAMES }, (_, n) => {
  const a = (n / FRAMES) * Math.PI * 2;
  const tongues = [
    { x: 6, h: 14 + 2 * Math.sin(a), w: 3.5, lean: 1.5 * Math.sin(a + 1) },
    { x: 2.8, h: 7.5 + 2.5 * Math.sin(a * 2 + 2), w: 2.3, lean: 1.2 * Math.sin(a + 3) },
    { x: 9.4, h: 8.5 + 2.5 * Math.sin(a + 4), w: 2.4, lean: 1.2 * Math.sin(a * 2 + 5) }
  ];
  const rows = Array.from({ length: H }, (_, y) =>
    Array.from({ length: W }, (_, x) => {
      const up = H - 1 - y;
      let heat = 0;
      for (const t of tongues) {
        const q = up / t.h;
        if (q > 1) continue;
        const wide = t.w * (q < 0.2 ? 0.8 + q : (1 - q) ** 0.75 * 1.18);
        const mid = t.x + t.lean * q * q * 1.6 + Math.sin(a * 2 - up * 0.7) * 0.7 * q;
        heat = Math.max(heat, (1 - Math.abs(x - mid) / Math.max(0.5, wide)) * (1.12 - 0.62 * q));
      }
      return heat <= 0.05 ? "." : heat < 0.26 ? "e" : heat < 0.5 ? "f" : heat < 0.72 ? "g" : heat < 0.9 ? "c" : "w";
    }).join("")
  );
  // A lick of it, let go.
  if (n === 3) rows[0] = ".......e.....";
  if (n === 6) rows[1] = "....e........";
  return frame(`campfire ${n + 1}`, { e: EMBER, f: FIRE.flame, g: mix(FIRE.flame, FIRE.core, 0.4), c: FIRE.core, w: mix(FIRE.core, WHITE, 0.55) }, [rows]);
});
/** What it burns in: charred sticks across each other, the embers between them, and stones round it, lit on the side that is toward it. */
const RING = frame("its stones", { s: "#4a4350", S: "#8a5f4a", h: "#d98a4a", d: "#2b2733", b: "#1a1418", o: EMBER, f: FIRE.flame }, [
  [
    "..bb.........bb..",
    "...bbb.o.o.bbb...",
    "dss.obbbobbbo.ssd",
    "sSShfbfbbbfbfhSSs",
    "ssShdsSShhSsdhSss",
    ".dd.dssSdSssd.dd."
  ]
]);
const BARK = [mix(FOREST.trunkDark, INK, 0.35), FOREST.trunkDark, FOREST.trunk, mix(FOREST.trunk, WHITE, 0.14)];
/** The log he sits on: moss on its cold side, its sawn end toward the fire. */
const LOG = frame("a log", { D: BARK[0], d: BARK[1], b: BARK[2], B: BARK[3], m: FOREST.moss, M: FOREST.mossLight, e: "#c98a55", E: "#8d5a38", o: "#ffb265" }, [
  [
    "...M.......................",
    "...bMMMm.BBBBmmMMBBBBBBoo..",
    ".mmmmBBbbbbBBBmmbbbbbBBeeo.",
    ".mBBbbbbdbbbbbbbbdbbbbeEeo.",
    "BBbbdbbbbbbbdbbbbbbbdbeEEeo",
    "dbbbbbbddbbbbbbbddbbbbeEEeo",
    "dddbdbbbbbddbbbbbbbddbeEeo.",
    ".dDdddddbdddddddbdddddeeo..",
    "..DDDDDdDDDDDDdDDDDDDDDD..."
  ]
]);

const still = () => view.reduced;
/** How it burns just now, 0 to 2, as an oil lamp does: mostly 1. */
const burns = (t: number) => lampFlicker(t + clock.held, 5);

/** Instead of the park's bench. */
export function log(x: number, bottom: number) {
  stamp(LOG, x - 16, bottom - 9);
}
/** The branch, the stones and the fire, behind him. */
export function hearth(h: Hearth, t: number) {
  const { x, y, branch: b } = h;
  if (!seen(b.x - 4, x + 30)) return;
  // Snapped off long ago: thick at the trunk, a splinter at its end.
  R(b.x, b.y, b.to - b.x, 2, BARK[3]);
  R(b.x, b.y + 2, Math.round((b.to - b.x) * 0.45), 1, BARK[1]);
  R(b.x, b.y - 1, 3, 1, BARK[2]);
  R(b.to, b.y - 1, 1, 2, BARK[3]);
  R(b.to - 7, b.y + 2, 1, 2, BARK[1]);
  // The fire has their under side.
  R(b.x + 2, b.y + 1, b.to - b.x - 2, 1, "#a5673c");
  flames(h, t);
  stamp(RING, x - 8, y - 5);
}
const flames = (h: Hearth, t: number) => stamp(BURNING[still() ? 0 : Math.floor((t + clock.held) / 5) % FRAMES], h.x - (W >> 1), h.y - 3 - H + 1);
/** Its flames over the dark and over the mist in his lamp's light, so that they burn; behind him who walks past it, whose middle is at `him`. */
export function hearthBurns(h: Hearth, t: number, him: number) {
  if (Math.abs(him - h.x) > 13 && seen(h.x - 8, h.x + 8)) flames(h, t);
}
/** What it opens in the dark. */
export function hearthLights(h: Hearth, t: number): Light[] {
  const k = burns(t);
  return [{ x: h.x, y: h.y - 9, rings: [[66 + k, 0.86], [54 + k, 0.72], [42 + k, 0.5], [31 + k, 0.26], [20 + k, 0.08], [12, 0]] }];
}
/** Its light in five steps, a little ragged. */
const [R0, DEEP] = [70, 62];
const GLOW = () =>
  sheet("campfire", R0 * 2 + 1, DEEP * 2 + 1, ["rgba(210, 52, 16, 0.07)", "rgba(230, 62, 14, 0.14)", "rgba(245, 74, 12, 0.23)", "rgba(255, 88, 14, 0.33)", "rgba(255, 104, 24, 0.44)"], (x, y) => {
    const [dx, dy] = [(x - R0) / R0, (y - DEEP) / DEEP];
    const d = Math.hypot(dx, dy) + (wave(((Math.atan2(dy, dx) + Math.PI) / Math.PI) * 9, 6) - 0.5) * 0.06;
    return d >= 1 ? 0 : Math.min(5, Math.ceil((1 - d) ** 1.35 * 5.4));
  });
/** The light itself, laid on everything that stands there, him too, before the dark goes over the rest. `a`: how much of it the morning has left. */
export function hearthGlow(h: Hearth, t: number, a: number) {
  if (a <= 0 || !seen(h.x - 80, h.x + 80)) return;
  const g = ctx();
  const c = whole(GLOW());
  g.globalCompositeOperation = "lighter";
  g.globalAlpha = a * (0.86 + 0.14 * burns(t));
  g.drawImage(c, h.x - (c.width >> 1) - view.camX, h.y - 10 - (c.height >> 1) - view.camY);
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = a;
  for (const s of h.sides)
    for (let y = s.y0; y < s.y1; y++) {
      const far = Math.hypot(s.x - h.x, y - h.y + 8) / 62;
      if (far < 1 && (y * 7) % 5) R(s.x, y, far < 0.4 ? 2 : 1, 1, rgba(far < 0.4 ? "#ffb265" : "#d9793a", +(0.75 * (1 - far)).toFixed(2)));
    }
  g.globalAlpha = 1;
  if (still()) return;
  t += clock.held;
  // A spark now and then, and it goes out on its way.
  for (let i = 0; i < 3; i++) {
    const [age, n] = [(t + i * 61) % 183, Math.floor((t + i * 61) / 183)];
    if (age < 46) R(h.x + Math.round(((n * 7 + i * 3) % 5) - 2 + Math.sin(age * 0.13 + i + n) * 3), h.y - 14 - Math.round(age * 0.62), 1, 1, age < 20 ? FIRE.core : age < 34 ? FIRE.flame : EMBER);
  }
}
