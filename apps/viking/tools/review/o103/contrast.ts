// Order 103: how far the figures stand from the layer between, as it is drawn in each level under its own sky (hazed toward the level's
// far air at `betweenHaze`, tinted after dusk), beside how far they stand from what was behind him before (the mid-ground at its haze,
// the street's backdrop at the street's). For each layer, the colours covering 2 % of its area or more; for each figure's colour (his
// and the enemies', `ROLES.COLOURS`), the nearest of them (CIE76 delta E): the lowest such pair, and the median over the figures' colours.
//
//   bun tools/review/o103/contrast.ts [--level=id]

import { COLOURS } from "@larshansen/pixelkit/swatches/roles";
import { BUILT, loadLevel } from "../../../src/levels/index";
import { deltaE, levelPaint, mixRgb, parseColour, tinted, type Rgb } from "../../../src/render/fields";
import { backHazeOf, farAirOf, hazeOf } from "../../../src/render/haze";
import { betweenHaze } from "../../../src/alive/between";
import { midHaze } from "../../../src/alive/midground";
import "../../../src/render/feel";
import "../../../src/alive/props";
import type { Phase } from "@larshansen/pixelkit/oslo";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=") as [string, string]));
const FIG = [...COLOURS.him.map((c) => ({ who: "him", c })), ...COLOURS.enemy.map((c) => ({ who: "enemy", c }))].map((f) => ({ ...f, rgb: parseColour(f.c)!.rgb }));
const ids = args.level ? [args.level] : [...BUILT.map((s) => s.id), "encore"];
console.log("| Level | sky | layer between: lowest (figure, layer colour), median | before (mid-ground and backdrop): lowest, median |");
console.log("|---|---|---|---|");
for (const id of ids) {
  const def = await loadLevel(id);
  const phase = (def.sky === "winterday" || def.sky === "17mai" || def.sky === "winter" ? "day" : def.sky ?? "night") as Phase;
  const p = levelPaint(def, phase);
  const air = parseColour(farAirOf(def, phase))!.rgb;
  const haze = hazeOf(def);
  const as = (m: Map<string, number>, k: number) => {
    const total = [...m.values()].reduce((a, b) => a + b, 0) || 1;
    return [...m].filter(([, a]) => a / total >= 0.02).map(([c, a]) => ({ c, a, rgb: tinted(mixRgb(parseColour(c)!.rgb, air, k), phase) as Rgb }));
  };
  const between = as(p.between, betweenHaze(haze[2]));
  const before = [...as(p.midground, midHaze(haze[2])), ...as(p.lane, backHazeOf(def))];
  const measure = (layer: { c: string; rgb: Rgb }[]) => {
    let low = { d: Infinity, fig: "", col: "" };
    const near: number[] = [];
    for (const f of FIG) {
      let best = Infinity;
      for (const l of layer) {
        const d = deltaE(f.rgb, l.rgb);
        if (d < best) best = d;
        if (d < low.d) low = { d, fig: `${f.who} ${f.c}`, col: l.c };
      }
      near.push(best);
    }
    near.sort((a, b) => a - b);
    return { low, median: near[near.length >> 1] ?? NaN };
  };
  const a = measure(between);
  const b = measure(before);
  console.log(`| ${id} | ${phase} | ${a.low.d.toFixed(1)} (${a.low.fig}, ${a.low.col}), ${a.median.toFixed(1)} | ${b.low.d.toFixed(1)} (${b.low.fig}, ${b.low.col}), ${b.median.toFixed(1)} |`);
}
