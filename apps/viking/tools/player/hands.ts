// The player's only tool, as an MCP server on stdin and stdout: `play` presses keys for a while and gives back what the screen shows.
// It gives pictures and the time, nothing else. Everything it did goes to <out>/looks.jsonl, with facts the player never sees.
//
//   bun hands.ts <dist> <out> [--q=<query>] [--phone=iphone-side] [--port=5200] [--late=12] [--limit=14400]
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { KEYS, openPage, type Key, type Page } from "./page";

const args = process.argv.slice(2);
const opt = (n: string, or: string) => args.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? or;
const [dist, out] = args.filter((a) => !a.startsWith("--"));
/** A person's hands answer about a fifth of a second after the eyes: that long he goes on with what was held last. */
const LATE = Number(opt("late", "12"));
/** The most steps a session lasts. */
const LIMIT = Number(opt("limit", "14400"));
/** The newest picture is the phone's CSS size, the two before it half of that: enough to see what moves, and which way. */
const [W, H] = opt("phone", "iphone-side").endsWith("-side") ? [844, 390] : [390, 844];
const EARLIER = [16, 8];
mkdirSync(join(out, "pics"), { recursive: true });

const small = Bun.spawn(["python3", "-I", join(import.meta.dir, "small.py")], { stdin: "pipe", stdout: "pipe", stderr: "inherit" });
const lines = small.stdout.getReader();
let rest = "";
async function shrink(png: string, w: number, h: number): Promise<string> {
  small.stdin.write(`${w} ${h} ${png}\n`);
  small.stdin.flush();
  while (!rest.includes("\n")) rest += new TextDecoder().decode((await lines.read()).value);
  const at = rest.indexOf("\n");
  const line = rest.slice(0, at);
  rest = rest.slice(at + 1);
  return line;
}

const TOOL = {
  name: "play",
  description:
    "Press keys for a while, then look. The game stands still while you think. `press` is played one part after another; 60 steps are one second. " +
    "Your hands are a fifth of a second late, as anybody's: for the first 12 steps he goes on with what you held last, and only then does `press` begin. " +
    "So end with an empty `hold` when you want him to have stopped. You get three pictures: two small ones from just before (16 and 8 steps ago) and the screen now.",
  inputSchema: {
    type: "object",
    properties: {
      think: { type: "string", description: "One or two short sentences, said aloud before you press: what you see, what you believe, what you will try, and anything that confuses, annoys or pleases you." },
      press: {
        type: "array",
        minItems: 1,
        maxItems: 6,
        items: {
          type: "object",
          properties: { hold: { type: "array", items: { enum: Object.keys(KEYS) }, description: "The buttons held down together; empty for none." }, steps: { type: "integer", minimum: 1, maximum: 120 } },
          required: ["hold", "steps"]
        }
      }
    },
    required: ["think", "press"]
  }
};

let page: Page | null = null;
let held: Key[] = [];
let played = 0;
let looks = 0;
let over = 0;
const picture = (data: string) => ({ type: "image", data, mimeType: "image/png" });

async function play(a: { think?: string; press?: { hold: Key[]; steps: number }[] }) {
  if (over > 1) return [{ type: "text", text: "The session is over. Write your report now." }];
  page ??= await openPage(dist, opt("q", "?debug&told&level=radhuset&steps=0"), opt("phone", "iphone-side"), Number(opt("port", "5200")));
  const before = await page.facts();
  const parts = [...(looks ? [{ hold: held, steps: LATE }] : []), ...(a.press ?? []).map((p) => ({ hold: p.hold.filter((k) => k in KEYS), steps: Math.min(120, Math.max(1, Math.round(p.steps))) }))];
  const total = parts.reduce((n, p) => n + p.steps, 0);
  const cuts = EARLIER.map((e) => total - e).filter((n) => n > 0);
  const pics: string[] = [];
  let at = 0;
  for (const p of parts) {
    for (let left = p.steps; left > 0; ) {
      const next = cuts.find((c) => c > at) ?? Infinity;
      const n = Math.min(left, next - at);
      await page.run(p.hold, n);
      at += n;
      left -= n;
      if (cuts.includes(at)) pics.push(await shrink(await page.shot(), W / 2, H / 2));
    }
    held = p.hold;
  }
  const now = await shrink(await page.shot(), W, H);
  played += total;
  looks++;
  const facts = await page.facts();
  appendFileSync(join(out, "looks.jsonl"), JSON.stringify({ look: looks, at: Date.now(), played, think: a.think, parts, before, facts }) + "\n");
  writeFileSync(join(out, "pics", `${String(looks).padStart(4, "0")}.png`), Buffer.from(now, "base64"));
  // The level's end, or the last life: one more look at what the game shows then, and it is over.
  if (over || facts.finished || facts.lives <= 0 || played >= LIMIT) over++;
  const text = `${(played / 60).toFixed(1)} s played.${over > 1 ? " The session is over: write your report now." : ""}`;
  return [...pics.map(picture), picture(now), { type: "text", text }];
}

const answer = (id: unknown, result: object) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result }) + "\n");
const end = async () => {
  await page?.close().catch(() => undefined);
  small.kill();
  process.exit(0);
};
process.on("SIGTERM", end);
process.on("SIGINT", end);
for await (const line of console) {
  if (!line.trim()) continue;
  const m = JSON.parse(line);
  if (m.method === "initialize") answer(m.id, { protocolVersion: m.params.protocolVersion, capabilities: { tools: {} }, serverInfo: { name: "game", version: "1" } });
  else if (m.method === "tools/list") answer(m.id, { tools: [TOOL] });
  else if (m.method === "tools/call") {
    try {
      answer(m.id, { content: await play(m.params.arguments ?? {}) });
    } catch (e) {
      appendFileSync(join(out, "looks.jsonl"), JSON.stringify({ error: String(e) }) + "\n");
      answer(m.id, { content: [{ type: "text", text: `The game broke: ${e}` }], isError: true });
    }
  } else if (m.id !== undefined) answer(m.id, {});
}
await end();
