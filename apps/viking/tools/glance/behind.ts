// Order 88 (G36, ADR 0070): what stands right behind the lane, against the figures. For every level and the encore, the view (320 x 200
// art px, the camera where it rests on the street) every 160 px along the level by day: the street's own backdrop (`art.back`, with the
// street's haze toward the level's air, as the page draws it) and the mid-ground (with its haze), each as saturation and value (HSV)
// weighted by the area each colour covers. The figures (him, the enemies, the paint, what he takes) have a middle saturation of 0.69;
// a backdrop "within 0.1 of the figures" is one whose loudest tenth (its ninetieth percentile of saturation) is 0.59 or more in a view
// where it covers a tenth of the picture or more.
//
// Order 104 (#303 item 5): as the page draws it after dusk. Under a level's own hour the street's layer is tinted (`TINT`, as `composed`
// tints every pass), and where a level has a dark of its own (`dark`, `render/night.ts`: Vålerenga's lane in Gamle Oslo, the forest) the
// night's colour lies over it as deep as the dark is, its depth over a view the mean of its columns'. Until order 104 the tool drew
// Gamle Oslo without its night, so it measured louder than the eye sees. `--plain` measures as before (no tint, no dark).
//
// Order 105 (#371 item 4): a near-black is not loud. HSV's saturation of a dark colour says how far its few channels are apart, not how
// much colour the eye sees: Nordmarka's night blue at a value of 0.15 measured 0.70 and made 17 of the 19 loud views. A colour darker
// than a value of `FLOOR` (0.25) counts as unsaturated; both figures are printed (the loud views with the floor, and without it), and
// `--plain` keeps the tool as order 88 had it (no tint, no dark; the floor's figure beside it).
//
//   bun tools/glance/behind.ts [--md] [--level=id] [--plain]

import { ROLES } from "@larshansen/pixelkit/palette";
import { target, view } from "@larshansen/pixelkit/paint";
import { newPlay } from "../../src/game/play";
import { BUILT, loadLevel } from "../../src/levels/index";
import type { View } from "../../src/levels/types";
import { areaRecorder, mixRgb, parseColour, percentile, satVal, skyOf, tinted } from "../../src/render/fields";
import { NIGHT } from "../../src/render/night";
import { airOf, backHazeOf, hazeOf } from "../../src/render/haze";
import { LANGKAIA_MID, drawMidground, midHaze } from "../../src/alive/midground";
import { skyFor } from "@larshansen/pixelkit/oslo";
import { streetAt } from "../../src/alive/rise";
import "../../src/render/feel";
import "../../src/alive/props";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=") as [string, string]));
const md = "md" in args;
const FIGURES = ["him", "enemy", "stand", "take"].flatMap((r) => ROLES.COLOURS[r]).map((c) => satVal(parseColour(c)!.rgb));
const figS = percentile(FIGURES.map((f) => ({ x: f.s, w: 1 })), 0.5);
const figV = percentile(FIGURES.map((f) => ({ x: f.v, w: 1 })), 0.5);
const LOUD = figS - 0.1;
const SHARE = 0.1;
/** A colour darker than this value (HSV) is not counted as saturated (order 105): near-black is not loud. */
const FLOOR = 0.25;

type Stat = { s50: number; s90: number; v50: number; v90: number; share: number; s90f: number };
const plain = "plain" in args;
const NIGHT_RGB = NIGHT.split(",").map(Number) as [number, number, number];
/** A colour as the page shows it: hazed toward the air, then (unless `--plain`) tinted for the hour and under the level's own dark. */
type Seen = { phase: Parameters<typeof tinted>[1]; dark: number };
function stats(area: Map<string, number>, air: [number, number, number], haze: number, whole: number, seen?: Seen): Stat | null {
  const xs: { s: number; v: number; w: number }[] = [];
  let sum = 0;
  for (const [c, a] of area) {
    const p = parseColour(c);
    if (!p) continue;
    let rgb = mixRgb(p.rgb, air, haze);
    if (seen && !plain) rgb = mixRgb(tinted(rgb, seen.phase), NIGHT_RGB, seen.dark);
    xs.push({ ...satVal(rgb), w: a });
    sum += a;
  }
  if (!sum) return null;
  const q = (k: "s" | "v", f: number) => percentile(xs.map((x) => ({ x: x[k], w: x.w })), f);
  const s90f = percentile(xs.map((x) => ({ x: x.v < FLOOR ? 0 : x.s, w: x.w })), 0.9);
  return { s50: q("s", 0.5), s90: q("s", 0.9), v50: q("v", 0.5), v90: q("v", 0.9), share: sum / whole, s90f };
}

const rows: string[] = [];
if (md)
  rows.push(
    `The figures' middle saturation ${figS.toFixed(2)}, their middle value ${figV.toFixed(2)}; loud: the loudest tenth (s90) ${LOUD.toFixed(2)} or more where it covers ${SHARE * 100} % of the view or more. With the floor: a colour darker than a value of ${FLOOR} counts as unsaturated.`,
    "",
    "| Level | Backdrop behind the lane: s50 / s90, v50 (whole level) | Its loudest view: s90 at x (share) | Mid-ground: s50 / s90, v50 | Loud views, with the floor | Without it |",
    "|---|---|---|---|---|---|"
  );
let total = 0;
let totalF = 0;
const ids = args.level ? [args.level] : [...BUILT.map((s) => s.id), "encore"];
for (const id of ids) {
  const def = await loadLevel(id);
  const play = newPlay(def, {});
  const map = play.map;
  // Under its own hour where it has one (Gamle Oslo's night, the neighbourhood's winter night), else by day.
  const phase = def.sky && def.sky !== "winterday" ? skyFor(new Date(2026, 0, 15, 12), def.sky).phase : "day";
  const sky = { ...skyOf(def, "day"), phase };
  const air = parseColour(airOf(def, phase))!.rgb;
  const back = backHazeOf(def);
  const mh = midHaze(hazeOf(def)[2]);
  const mids = def.art.midground ?? (def.id === "langkaia" ? LANGKAIA_MID : undefined);
  const was = { ...view };
  Object.assign(view, { w: 320, h: 200, k: 1, reduced: true });
  const v: View = { sky, t: 0, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x: 0, y: 0 }, flourish: null, facing: 1, troll: null, flags: [], enemies: [], boss: null, cleared: [], runeAt: null, grounds: null };
  const allBack = new Map<string, number>();
  const allMid = new Map<string, number>();
  let worst: { s90: number; x: number; share: number } | null = null;
  const darkAll: number[] = [];
  const loud: number[] = [];
  const loudF: number[] = [];
  for (let x = 0; x + view.w <= map.width + 160; x += 160) {
    const y = def.underground ? Math.round(map.height - 200) : Math.round(streetAt(map, def, x + 160) - 130);
    view.camX = view.camXf = x;
    view.camY = view.camYf = y;
    v.him = { x: x + 160, y: y + 130 };
    const rb = areaRecorder();
    target(rb.ctx);
    def.art.back(v);
    const rm = areaRecorder();
    target(rm.ctx);
    if (mids) drawMidground(def, mids, map, def.art.ground(0).top);
    for (const [c, a] of rb.area) allBack.set(c, (allBack.get(c) ?? 0) + a);
    for (const [c, a] of rm.area) allMid.set(c, (allMid.get(c) ?? 0) + a);
    // The level's own dark over this view: the mean of its columns' (every 8 px), as deep as `drawNight` lays it.
    let dark = 0;
    if (def.dark) {
      for (let dx = 0; dx < view.w; dx += 8) dark += Math.max(0, Math.min(1, def.dark(x + dx, v)));
      dark /= view.w / 8;
    }
    darkAll.push(dark);
    const s = stats(rb.area, air, back, view.w * view.h, { phase, dark });
    if (s && s.share >= SHARE) {
      if (!worst || s.s90 > worst.s90) worst = { s90: s.s90, x, share: s.share };
      if (s.s90 >= LOUD) loud.push(x);
      if (s.s90f >= LOUD) loudF.push(x);
    }
  }
  Object.assign(view, was);
  const meanDark = darkAll.length ? darkAll.reduce((a, b) => a + b, 0) / darkAll.length : 0;
  const b = stats(allBack, air, back, 1, { phase, dark: meanDark });
  const m = stats(allMid, air, mh, 1, { phase, dark: meanDark });
  const f = (s: Stat | null) => (s ? `${s.s50.toFixed(2)} / ${s.s90.toFixed(2)}, ${s.v50.toFixed(2)}` : "none");
  const w = worst ? `${worst.s90.toFixed(2)} at ${worst.x} (${(worst.share * 100).toFixed(0)} %)` : "none";
  const list = (xs: number[]) => (xs.length ? `${xs.length}: ${xs.slice(0, 8).join(", ")}${xs.length > 8 ? " ..." : ""}` : "none");
  const [l, lf] = [list(loud), list(loudF)];
  total += loud.length;
  totalF += loudF.length;
  rows.push(md ? `| ${id} | ${f(b)} | ${w} | ${f(m)} | ${lf} | ${l} |` : `${id.padEnd(16)} back ${f(b)}; loudest ${w}; mid ${f(m)}; loud views ${lf} (without the floor ${l})`);
}
rows.push(md ? `| all | | | | ${totalF} | ${total} |` : `all: ${totalF} loud views with the floor, ${total} without it`);
console.log(rows.join("\n"));
