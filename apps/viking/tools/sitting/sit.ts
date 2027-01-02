// One save, from an empty browser to «Igjen», and on to the first flag the second time (README.md beside this).
//
//   bun tools/sitting/sit.ts <dist> <out> [--as=reads|runs|passes|old] [--lang=nb|en] [--feel=snappy|classic] [--phone=360x780@3] [--port=5300] [--pics] [--every=90] [--to=<level>] [--from=<out>/kept-<level>.json]
//
// Into <out>: met.jsonl (all that was met, in order), told.md (the same to read, with the seconds), and with --pics a picture of each thing and one every second and a half on the way (pics.jsonl says when).
// It says what was told and where, and stops with a picture (stopped.png) and a 1 at the first thing that is not as it should be.
import { appendFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { openPage } from "./page";
import type { Manner, Met } from "./hands";

const args = process.argv.slice(2);
const opt = (n: string, or: string) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? or;
const [dist, out] = args.filter((a) => !a.startsWith("--")).map((a) => resolve(a));
if (!dist || !out) throw new Error("usage: bun sit.ts <dist> <out> [--as=reads|runs|passes|old] [--lang=nb|en] [--feel=snappy|classic] [--pics] [--to=<level>]");
const as = opt("as", "reads") as Manner | "old";
const lang = opt("lang", "nb") as "nb" | "en";
const feel = opt("feel", "snappy");
const pics = args.includes("--pics");
const to = opt("to", "");
/** What the browser had kept as an earlier sitting came back to the map (`kept-<level>.json` in its folder): to go on from there. */
const from = opt("from", "");
const kept: Record<string, string> = from ? await Bun.file(from).json() : {};
/** Steps between two looks, and with --pics between two pictures on the way. */
const EVERY = Number(opt("every", pics ? "90" : "240"));
const PORT = Number(opt("port", "5300"));
/** A level nobody gets through in this many steps of its clock is one he is stuck in. */
const STUCK = 60 * 60 * 4;
/** And nothing stands still for this long, in pumped pictures, without the clock or a word moving. */
const SILENT = 60 * 45;

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const ORDER = ["langkaia", "akershus", "radhuset", "slottet", "holmenkollen", "akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen"];
/** What is to have been told when a level is done, whoever plays: what comes to everybody, also to one who stops nowhere. Elsewhere (`here`, `passing`, a second talk) it is for whoever stands still. */
const TOLD: Record<string, string[]> = {
  reads: ["opening", "langkaia", "slottet", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy/bench", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen", "gamlebyen/bench", "encore"],
  runs: ["opening", "langkaia", "slottet", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "encore"],
  passes: ["opening", "ekeberg", "nabolaget"],
  old: []
};
// He is given all of it, from its first page on (ADR 0167).
TOLD.old = TOLD.reads;
/** Whoever has played line 1 before there was a story: its runes, its bracteates, and nothing of what has been told. */
const OLD = { "viking.progress": JSON.stringify({ v: 2, cleared: ORDER.slice(0, 10), best: Object.fromEntries(ORDER.slice(0, 10).map((l) => [l, 90000])), bracteates: [], skilling: {}, clean: [] }), "viking.told": "1", "viking.crowned": "1", "viking.quay": "1" };

const built = await Bun.build({ entrypoints: [join(import.meta.dir, "hands.ts")], format: "esm", target: "browser" });
if (!built.success) throw new AggregateError(built.logs);
const page = await openPage(dist, { phone: opt("phone", "360x780@3"), port: PORT, lang, hands: await built.outputs[0].text(), save: { ...(as === "old" ? OLD : kept), ...(feel === "classic" ? { "viking.feel": "classic" } : {}) } });
const began = Date.now();
await page.js(`window.__sit = window.__sitting(${JSON.stringify(as === "old" ? "reads" : as)});`);

const all: Met[] = [];
let n = 0;
let at: any = {};
/** A picture of the screen as it is, and a line in pics.jsonl that says when that was. */
const snap = async (name: string) => {
  if (!pics) return;
  const file = `${String(++n).padStart(4, "0")}-${name.replace(/[^\w-]+/g, "_").slice(0, 60)}.png`;
  writeFileSync(join(out, file), await page.shot());
  appendFileSync(join(out, "pics.jsonl"), JSON.stringify({ file, name, level: at.level, x: at.x, t: at.t, play: at.play, stood: at.stood }) + "\n");
};
const go = async (most: number): Promise<Met[]> => {
  const r = await page.js<{ met: Met[]; at: typeof at }>(`return window.__sit.go(${most});`);
  at = r.at;
  // Where he is, for whoever looks in on a sitting that is going on.
  writeFileSync(join(out, "at.json"), JSON.stringify(at) + "\n");
  for (const m of r.met) {
    all.push(m);
    writeFileSync(join(out, "met.jsonl"), all.map((x) => JSON.stringify(x)).join("\n") + "\n");
    console.log(`${clock(m.play)} ${m.level.padEnd(16)} ${String(m.x).padStart(5)}  ${m.what.padEnd(7)} ${m.of} ${(m.text ?? "").replace(/\s+/g, " ").slice(0, 150)}`);
  }
  return r.met;
};
const clock = (s: number) => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}`;
const stop = async (why: string): Promise<never> => {
  writeFileSync(join(out, "stopped.png"), await page.shot());
  writeFileSync(join(out, "stopped.json"), JSON.stringify({ why, at }, null, 1));
  console.error(`STOPPED: ${why}\n${JSON.stringify(at)}\n${join(out, "stopped.png")}`);
  await page.close();
  process.exit(1);
};

let quiet = 0;
let still = 0;
let last = -1;
let over = false;
let second = false;
let ended = false;
for (;;) {
  const met = await go(EVERY);
  for (const m of met) {
    quiet = 0;
    if (m.what === "broke") await stop(`the page broke: ${m.text}`);
    if (m.what === "lost") await stop("he lost a life on a way that loses none");
    // What has just come up is let come all the way up before its picture is taken.
    if (pics && ["page", "talk", "call", "way in", "card", "level", "map"].includes(m.what)) {
      met.push(...(await go(m.what === "level" ? 40 : m.what === "call" ? 20 : 30)));
      await snap(`${m.level}-${m.what}-${m.of}`);
    }
    if (m.what === "map") {
      const after = all.findLast((x) => x.what === "rune" || x.what === "card")?.level ?? "start";
      writeFileSync(join(out, `kept-${after}.json`), JSON.stringify(await page.js(`return JSON.stringify({ ...localStorage });`), null, 1));
    }
    // The last show is over and he is back on the map, and nobody has come home: there is no more, and that is said below.
    if (m.what === "map" && !over && all.some((x) => x.what === "card" && x.level === "encore")) ended = true;
    if (m.what === "told" && m.of === "encore") over = true;
    if (over && m.what === "level" && m.of === "langkaia") second = true;
  }
  if (!met.length) await snap(`${at.level}-${at.t}`);
  quiet = met.length || at.play !== last ? 0 : quiet + 1;
  last = at.play;
  still = quiet * EVERY;
  if (at.level !== "kart" && at.t > STUCK) await stop(`he has been ${Math.round(at.t / 60)} seconds in ${at.level}`);
  if (still > SILENT) await stop("nothing goes on, and nobody says anything");
  const back = all.at(-1)?.what === "map" ? all.filter((m) => m.what === "rune" || m.what === "card").at(-1)?.level : null;
  if (ended || (to && back === to)) break;
  if (second && all.some((m, i) => m.what === "call" && i > all.findLastIndex((x) => x.what === "level"))) {
    // The second time: on for as long as he listens, and an answer comes.
    await go(150), await snap("second-answer"), await go(200), await snap("second-after");
    break;
  }
}
const told = [...(JSON.parse(kept["viking.story"] ?? "[]") as string[]), ...all.filter((m) => m.what === "told").map((m) => m.of)];
const missing = to ? [] : TOLD[as].filter((s) => !told.includes(s));
writeFileSync(join(out, "told.md"), all.map((m) => `- ${clock(m.play)} (stood ${clock(m.stood)}) **${m.level}** ${m.x}: ${m.what} ${m.of} ${(m.text ?? "").replace(/\s+/g, " ")}`).join("\n") + "\n");
console.log(`${as}, ${lang}, ${feel}: ${clock(at.play)} played, ${clock(at.stood)} told, in ${Math.round((Date.now() - began) / 60000)} minutes. Told: ${told.join(", ")}`);
// (It is half a second late on a busy machine, and then it does not come, ADR 0160: no fault, but this sitting has not seen it where it belongs.)
if (!Object.keys(kept).length && told[0] !== "opening") console.log("The first page was not up in time, and did not come.");
if (missing.length) await stop(`never told: ${missing.join(", ")}`);
await page.close();
process.exit(0);
