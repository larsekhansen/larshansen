// Where one falls in and does not get out again (order 152): `src/levels/ways.ts` for every level, with the run files' own guide (`common.ts`: his pole, his shield and
// his route in this body), so that it comes to the rune in all seventeen. Told: surfaces that plain tries seldom take him from; `TRAP`, where fewer than half of
// those who have no plan are away in twenty seconds.
//
// Run:  FEEL=snappy ROUTES=snappy bun ways.ts levels=nabolaget,ekeberg|all [quick=1]
import { LEVELS, play, POLE } from "./common.ts";
import { ways } from "../../src/levels/ways.ts";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.split("=") as [string, string]));
const pc = (n: number) => `${(n * 100).toFixed(0)} in 100`;
for (const [id, def, moves] of LEVELS as any) {
  if (args.levels && args.levels !== "all" && !args.levels.split(",").includes(id)) continue;
  const since = Date.now();
  const w = ways(() => play.newPlay(def, { pole: POLE.has(id) }), moves, !!args.quick);
  const rune = w.guide.runeAt === null ? "" : ", with the rune";
  console.log(`${id}: ${w.all.length} surfaces, the run touches ${w.on} (${w.guide.run.state} at x ${Math.round(w.guide.body.x)}${rune}); ${w.doubts.length} asked twice, ${w.doubts.filter((q) => q.away < 0.5).length} traps (${((Date.now() - since) / 1000).toFixed(1)} s)`);
  for (const q of w.doubts)
    console.log(`  ${q.away < 0.5 ? "TRAP " : ""}row ${q.r} col ${q.a}-${q.b}: plain tries ${pc(q.best)}, without a plan ${pc(q.away)}; he comes from ${q.from.slice(0, 5).map((f) => `row ${f.r} col ${f.a}${f.on ? "*" : ""}`).join(", ")}`);
}
