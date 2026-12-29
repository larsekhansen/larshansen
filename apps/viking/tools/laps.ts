// Where a frame's time goes, drawer by drawer (order 123, #433 item 7; order 122's scratch patch, `lapon.py`, made a tool).
//
//   bun tools/laps.ts <outDir>                  a build of this page with the laps in, unminified, into <outDir>
//   bun tools/laps.ts --table <perf.tsv> [n]    the laps of the n heaviest places of a perf table (10 by default)
//
// The build: `src/main.ts` gets a lap at each drawer of its frame (the score, the sky, the far layers, the street's backdrop, the lane, the
// things, the dusk, the night, the sparks, the words, him, the foreground, the bar's art), `src/debug.ts`'s `perf` a clock that adds them
// up over its fifty frames, the kit's `stage.ts` its own pass's parts (`c.haze`, `c.tint`, `c.lights`, `c.copy`), the light file's pass its
// two (`l.haze`, `l.tint`) and feel's file what it draws between (the light that falls, what Loki put on, the ring; order 145); then the build, with
// the first script's budget lifted (it is unminified), and every file it touched written back as it was, byte for byte, whatever happens.
// Served (`vite preview --outDir <outDir>`) and opened at `?debug&perf` (`tools/glance/perf.ts` takes a list of places), the help line
// ends "| laps name=ms ...": each drawer's milliseconds a frame, a lap running from its name to the next one's. And `tools/first.ts <outDir>
// --runs --laps` plays each level's whole route with them and says the dearest stretches, drawer by drawer (order 145).
// Nothing of it is ever in a real build: the files are the tree's own again before the tool ends, and a test (`laps.test.ts`) holds that
// every place it patches is still found once, so the tool fails loudly rather than timing the wrong thing after the frame is changed.
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const APP = resolve(import.meta.dir, "..");
const KIT = resolve(APP, "../../packages/pixelkit/src/stage.ts");
const LAP = "(globalThis as unknown as { __lap?: (n: string) => void }).__lap";

/** Each change as [the text found once, what it becomes]. */
type Edit = [string, string];

/** The drawers of `main.ts`'s frame, each lapped just before the line that begins it. */
const DRAWERS: [string, string][] = [
  ["  const tuned = scored?.", "score"],
  ["  const keep = lit?.layers(kit,", "sky"],
  ["  if (upright) art.sky?.(v, barRows);", "tallsky"],
  ["  if (art.far && !keep", "far12"],
  ["  if (art.mid && !keep", "far20"],
  ["  if (art.near && !keep", "far40"],
  ["    feel.band(kit.depth(1.5)", "band"],
  ["  pass(street, () => (art.back(v)", "back"],
  ["  pass(street, () => {\n    TEXTURED", "lane"],
  ["  pass(street, () => {\n    freshRings();", "things"],
  ['  if (sky.phase !== "day") feelFile?.afterDark', "dusk"],
  ["  art.night?.(v, shown", "night"],
  ["  drawSparks(state.sparks);\n  feel?.world", "sparks"],
  ['  const door = state.mode === "play" && !state.flight', "words"],
  ["  const o = sceneOverlay(", "overlay"],
  ["  panel?.();\n  feel?.him(", "panel"],
  ["  feel?.him(p, body", "him"],
  ["  feel?.fore(scene.def", "fore"],
  ["  drawFlight();\n  follows(", "hud"]
];

export function mainEdits(): Edit[] {
  return [
    ["\nconst pass = (onto", `\nconst lap = (n: string) => ${LAP}?.(n);\nconst pass = (onto`],
    [".pass)(onto, draw, scene.skies", '.pass)(onto, () => (draw(), lap("compose")), scene.skies'],
    ["(camY) => feel?.skirt(up, camY, f, scene.def, scene.play.map)", '(camY) => (lap("skirt"), feel?.skirt(up, camY, f, scene.def, scene.play.map), lap("compose"))'],
    ...DRAWERS.map(([at, name]): Edit => [at, `${/^ */.exec(at)![0]}lap("${name}");\n${at}`]),
    ["    for (const f of [0.6, 0.8]) far(", '    for (const f of [0.6, 0.8]) lap("mid" + f), far(']
  ];
}

export function debugEdits(): Edit[] {
  return [
    [
      "  const N = 50;\n  const t0 = performance.now();\n  for (let i = 0; i < N; i++) frame(true);\n  const ms = (performance.now() - t0) / N;",
      `  const N = 50;
  const laps = new Map<string, number>();
  let cur = "", last = 0;
  const G = globalThis as unknown as { __lap?: (n: string) => void };
  G.__lap = (n: string) => {
    const t = performance.now();
    if (cur) laps.set(cur, (laps.get(cur) ?? 0) + t - last);
    cur = n;
    last = t;
  };
  const t0 = performance.now();
  for (let i = 0; i < N; i++) G.__lap("~"), frame(true), G.__lap("~");
  const ms = (performance.now() - t0) / N;
  delete G.__lap;`
    ],
    [
      ".slice(0, 6).map(([n, c]) => `${n} ${Math.round(c / N)}`).join(\", \");\n  help.hidden = false;",
      '.slice(0, 6).map(([n, c]) => `${n} ${Math.round(c / N)}`).join(", ") + " | laps " + [...laps].map(([n, t]) => `${n}=${(t / N).toFixed(2)}`).join(" ");\n  help.hidden = false;'
    ]
  ];
}

export function kitEdits(): Edit[] {
  const at = (name: string, ind: string) => `${ind}${LAP}?.("${name}");\n`;
  return [
    ["    const tint = TINT[phase];\n", `    const tint = TINT[phase];\n${at("c.haze", "    ")}`],
    ["      sg.globalAlpha = 1;\n    }\n    if (tint) {", `      sg.globalAlpha = 1;\n    }\n${at("c.tint", "    ")}    if (tint) {`],
    ['      sg.globalCompositeOperation = "source-over";\n      drawLights();', `      sg.globalCompositeOperation = "source-over";\n${at("c.lights", "      ")}      drawLights();`],
    ["    }\n    onto.drawImage(scratch, 0, 0);", `    }\n${at("c.copy", "    ")}    onto.drawImage(scratch, 0, 0);`]
  ];
}

/** What feel's file draws between the page's own drawers (order 145): the light that falls, what Loki put on at each layer, the flag's ring. */
export function feelEdits(): Edit[] {
  const at = (name: string) => `${LAP}?.("${name}");`;
  return [
    ["      fallen(...a);\n", `      ${at("fall")}\n      fallen(...a);\n`],
    ["      if (a[0] === 1) lateWorn(", `      ${at("late")}\n      if (a[0] === 1) lateWorn(`],
    ["      if (a[0] === 1 || a[0] === 2) drawRing(", `      ${at("ring")}\n      if (a[0] === 1 || a[0] === 2) drawRing(`],
    ["      glide(a[1]);\n", `      ${at("glide")}\n      glide(a[1]);\n`],
    ["      farWorn(a[1]", `      ${at("farworn")}\n      farWorn(a[1]`],
    ["      drawWorn(def, 1, v.t);\n", `      ${at("worn")}\n      drawWorn(def, 1, v.t);\n      ${at("back")}\n`]
  ];
}
/** The light file's own pass, the one a clean canvas gets (ADR 0101): its haze and its hour; and the copy of the one laid over what stands there (ADR 0126). */
export function lightEdits(): Edit[] {
  return [
    ["  draw();\n  const tint = TINT[phase];\n", `  draw();\n  ${LAP}?.("l.haze");\n  const tint = TINT[phase];\n`],
    ["    onto.globalAlpha = 1;\n  }\n  if (tint) {", `    onto.globalAlpha = 1;\n  }\n  ${LAP}?.("l.tint");\n  if (tint) {`],
    ["    const on = drawnOn(spare);\n", `    ${LAP}?.("l.copy");\n    const on = drawnOn(spare);\n`]
  ];
}

/** The edits made to a file's text: each place must be found exactly once (else the frame has changed and the tool must be mended). */
export function apply(text: string, edits: Edit[], file: string): string {
  for (const [a, b] of edits) {
    const n = text.split(a).length - 1;
    if (n !== 1) throw new Error(`laps: ${file} has ${n} of ${JSON.stringify(a.slice(0, 60))}, wants one: mend tools/laps.ts`);
    text = text.replace(a, () => b);
  }
  return text;
}

/** The laps of the n heaviest places of a `glance/perf.ts` table: each drawer's ms a frame, their sum, the whole frame's, the mean. */
export function table(tsv: string, n = 10): string {
  const rows: { name: string; ms: number; laps: Map<string, number> }[] = [];
  for (const line of tsv.split("\n")) {
    const c = line.split("\t");
    if (c.length < 6 || !c[4]) continue;
    const laps = new Map<string, number>();
    for (const kv of c[5].split("| laps ")[1]?.split(" ").filter(Boolean) ?? []) {
      const i = kv.lastIndexOf("=");
      laps.set(kv.slice(0, i), (laps.get(kv.slice(0, i)) ?? 0) + Number(kv.slice(i + 1)));
    }
    rows.push({ name: c[0], ms: Number(c[4]), laps });
  }
  const pick = rows.sort((a, b) => b.ms - a.ms).slice(0, n);
  const total = (k: string) => pick.reduce((s, r) => s + (r.laps.get(k) ?? 0), 0);
  const keys = [...new Set(pick.flatMap((r) => [...r.laps.keys()]))].sort((a, b) => total(b) - total(a));
  const sum = (r: (typeof pick)[number]) => [...r.laps.values()].reduce((s, v) => s + v, 0);
  const out = [["place", "ms", "sum", ...keys].join("\t")];
  for (const r of pick) out.push([r.name, r.ms.toFixed(1), sum(r).toFixed(1), ...keys.map((k) => (r.laps.get(k) ?? 0).toFixed(1))].join("\t"));
  const m = pick.length || 1;
  out.push(["mean", (pick.reduce((s, r) => s + r.ms, 0) / m).toFixed(1), (pick.reduce((s, r) => s + sum(r), 0) / m).toFixed(1), ...keys.map((k) => (total(k) / m).toFixed(1))].join("\t"));
  return out.join("\n");
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  if (args[0] === "--table") {
    if (!args[1]) throw new Error("usage: bun tools/laps.ts --table <perf.tsv> [n]");
    console.log(table(readFileSync(args[1], "utf8"), Number(args[2]) || 10));
    process.exit(0);
  }
  const out = args[0];
  if (!out || out.startsWith("--")) {
    console.error("usage: bun tools/laps.ts <outDir> | --table <perf.tsv> [n]");
    process.exit(2);
  }
  const files: [string, (s: string) => string][] = [
    [join(APP, "src/main.ts"), (s) => apply(s, mainEdits(), "main.ts")],
    [join(APP, "src/debug.ts"), (s) => apply(s, debugEdits(), "debug.ts")],
    [KIT, (s) => apply(s, kitEdits(), "stage.ts")],
    [join(APP, "src/render/feel.ts"), (s) => apply(s, feelEdits(), "feel.ts")],
    [join(APP, "src/render/light.ts"), (s) => apply(s, lightEdits(), "light.ts")],
    [join(APP, "vite.config.ts"), (s) => apply(s, [["const BUDGET_KB = 60;", "const BUDGET_KB = 600;"]], "vite.config.ts")]
  ];
  const was = files.map(([f]) => readFileSync(f));
  // Every edit is made in memory first: a place not found stops the tool before any file is touched.
  const made = files.map(([f, edit], i) => [f, edit(was[i].toString("utf8"))] as const);
  let code = 1;
  try {
    for (const [f, text] of made) writeFileSync(f, text);
    const vite = Bun.spawnSync([join(APP, "node_modules/.bin/vite"), "build", "--minify", "false", "--outDir", resolve(out), "--emptyOutDir"], { cwd: APP, stdout: "inherit", stderr: "inherit" });
    code = vite.exitCode ?? 1;
  } finally {
    files.forEach(([f], i) => writeFileSync(f, was[i]));
  }
  const same = files.every(([f], i) => readFileSync(f).equals(was[i]));
  console.log(`laps: build ${code === 0 ? "done" : `exit ${code}`} into ${resolve(out)}; the tree's files ${same ? "as they were" : "NOT AS THEY WERE"}`);
  process.exit(code === 0 && same ? 0 : 1);
}
