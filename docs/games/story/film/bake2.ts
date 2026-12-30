import { POSES, draw, leftBehind } from "../../../../apps/viking/src/show/loki.ts";
import { SHEET } from "../../../../apps/viking/src/alive/him.ts";
const out: Record<string, any> = {};
const add = (k: string, f: any) => { if (f?.runs) out[k] = { x: f.x0, y: f.y0, w: f.x1 - f.x0, h: f.y1 - f.y0, ink: f.ink, runs: Array.from(f.runs) }; };
add("hair", leftBehind({ up: 14, side: 14, down: 11, lean: 0 } as any, "hair"));
for (const [k, p] of Object.entries(POSES)) add("s_" + k, draw(p, k));
for (const [k, fs] of Object.entries(SHEET)) (Array.isArray(fs) ? fs : [fs]).slice(0, 2).forEach((f: any, i: number) => add(`him_${k}${i}`, f));
await Bun.write(process.argv[2], JSON.stringify(out)); console.log(Object.keys(out).length);
